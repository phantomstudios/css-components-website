module "app" {
  source = "../../modules/cloud-run-app"

  project_id             = var.project_id
  region                 = var.region
  environment            = "prod"
  service_name           = "css-components-website"
  artifact_registry_repo = "css-components-website-prod"
  image_digest           = var.image_digest
  git_commit_sha         = var.git_commit_sha

  # Production is public once css-components.net is migrated, with the required org tag bound
  iap_enabled           = false
  enable_public_tag     = var.enable_public_tag
  allow_unauthenticated = var.allow_unauthenticated

  env_vars = {
    SITE_URL = var.site_url
  }

  min_instance_count = 0
  max_instance_count = 10
}
