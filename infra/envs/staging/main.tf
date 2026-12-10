module "app" {
  source = "../../modules/cloud-run-app"

  project_id             = var.project_id
  region                 = var.region
  environment            = "staging"
  service_name           = "css-components-website-staging"
  artifact_registry_repo = "css-components-website-staging"
  image_digest           = var.image_digest
  git_commit_sha         = var.git_commit_sha

  # Staging is protected behind Cloud Run Direct IAP (no extra Load Balancer)
  iap_enabled           = true
  iap_accessors         = var.iap_accessors
  enable_public_tag     = var.enable_public_tag
  allow_unauthenticated = false

  env_vars = var.site_url != "" ? { SITE_URL = var.site_url } : {}

  min_instance_count = 0
  max_instance_count = 3
}
