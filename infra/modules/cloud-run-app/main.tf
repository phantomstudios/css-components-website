locals {
  required_apis = toset(concat(
    [
      "run.googleapis.com",
      "artifactregistry.googleapis.com",
      "cloudresourcemanager.googleapis.com",
      "iam.googleapis.com",
      "cloudbuild.googleapis.com",
    ],
    var.iap_enabled ? ["iap.googleapis.com"] : []
  ))

  image_uri = "${var.region}-docker.pkg.dev/${var.project_id}/${google_artifact_registry_repository.app.repository_id}/${var.service_name}@${var.image_digest}"

  service_labels = merge(
    {
      environment = var.environment
      managed-by  = "terraform"
    },
    var.git_commit_sha != "" ? { git-commit-sha = substr(var.git_commit_sha, 0, 63) } : {}
  )
}

data "google_project" "current" {
  project_id = var.project_id
}

resource "google_project_service" "apis" {
  for_each = local.required_apis

  project            = var.project_id
  service            = each.value
  disable_on_destroy = false
}

resource "google_artifact_registry_repository" "app" {
  project       = var.project_id
  location      = var.region
  repository_id = var.artifact_registry_repo
  description   = "Container images for ${var.service_name} (${var.environment})"
  format        = "DOCKER"

  cleanup_policies {
    id     = "keep-recent-versions"
    action = "KEEP"

    most_recent_versions {
      keep_count = 10
    }
  }

  depends_on = [google_project_service.apis["artifactregistry.googleapis.com"]]
}

resource "google_service_account" "runtime" {
  project      = var.project_id
  account_id   = "css-components-${var.environment}-sa"
  display_name = "Cloud Run runtime SA for ${var.service_name}"

  depends_on = [google_project_service.apis["iam.googleapis.com"]]
}

resource "google_cloud_run_v2_service" "app" {
  provider = google-beta

  project             = var.project_id
  name                = var.service_name
  location            = var.region
  ingress             = "INGRESS_TRAFFIC_ALL"
  launch_stage        = var.iap_enabled ? "BETA" : "GA"
  iap_enabled         = var.iap_enabled
  deletion_protection = var.environment == "prod"
  labels              = local.service_labels

  template {
    service_account = google_service_account.runtime.email

    scaling {
      min_instance_count = var.min_instance_count
      max_instance_count = var.max_instance_count
    }

    containers {
      image = local.image_uri

      ports {
        container_port = var.container_port
      }

      resources {
        limits = {
          cpu    = var.cpu
          memory = var.memory
        }
        cpu_idle          = true
        startup_cpu_boost = true
      }

      dynamic "env" {
        for_each = var.env_vars
        content {
          name  = env.key
          value = env.value
        }
      }

      startup_probe {
        http_get {
          path = "/"
          port = var.container_port
        }
        initial_delay_seconds = 2
        period_seconds        = 5
        failure_threshold     = 6
      }

      liveness_probe {
        http_get {
          path = "/"
          port = var.container_port
        }
        period_seconds    = 30
        failure_threshold = 3
      }
    }
  }

  depends_on = [
    google_project_service.apis["run.googleapis.com"],
    google_artifact_registry_repository.app,
  ]
}

# Bind the org-policy public tag (tagKeys/281477460913651 -> tagValues/281483441117794)
# directly to the Cloud Run service before granting public invoker access.
resource "google_tags_location_tag_binding" "public" {
  count = var.enable_public_tag ? 1 : 0

  parent    = "//run.googleapis.com/projects/${data.google_project.current.number}/locations/${google_cloud_run_v2_service.app.location}/services/${google_cloud_run_v2_service.app.name}"
  tag_value = var.public_tag_value
  location  = var.region

  depends_on = [google_project_service.apis["cloudresourcemanager.googleapis.com"]]
}

# Public unauthenticated access (used for prod once public tag is attached)
resource "google_cloud_run_v2_service_iam_member" "public_invoker" {
  count = var.allow_unauthenticated && !var.iap_enabled ? 1 : 0

  project  = google_cloud_run_v2_service.app.project
  location = google_cloud_run_v2_service.app.location
  name     = google_cloud_run_v2_service.app.name
  role     = "roles/run.invoker"
  member   = "allUsers"

  depends_on = [google_tags_location_tag_binding.public]
}

# Cloud Run Direct IAP service identity + IAM bindings (used for staging)
resource "google_project_service_identity" "iap" {
  provider = google-beta
  count    = var.iap_enabled ? 1 : 0

  project = var.project_id
  service = "iap.googleapis.com"

  depends_on = [google_project_service.apis["iap.googleapis.com"]]
}

resource "google_cloud_run_v2_service_iam_member" "iap_invoker" {
  count = var.iap_enabled ? 1 : 0

  project  = google_cloud_run_v2_service.app.project
  location = google_cloud_run_v2_service.app.location
  name     = google_cloud_run_v2_service.app.name
  role     = "roles/run.invoker"
  member   = "serviceAccount:${google_project_service_identity.iap[0].email}"
}

resource "google_iap_web_cloud_run_service_iam_member" "accessors" {
  provider = google-beta
  for_each = var.iap_enabled ? toset(var.iap_accessors) : toset([])

  project                = var.project_id
  location               = var.region
  cloud_run_service_name = google_cloud_run_v2_service.app.name
  role                   = "roles/iap.httpsResourceAccessor"
  member                 = each.value

  depends_on = [google_cloud_run_v2_service_iam_member.iap_invoker]
}
