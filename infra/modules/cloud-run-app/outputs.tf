output "service_name" {
  description = "Deployed Cloud Run service name."
  value       = google_cloud_run_v2_service.app.name
}

output "service_url" {
  description = "Default Cloud Run service URL."
  value       = google_cloud_run_v2_service.app.uri
}

output "artifact_registry_repo" {
  description = "Full Artifact Registry Docker repository path."
  value       = "${var.region}-docker.pkg.dev/${var.project_id}/${google_artifact_registry_repository.app.repository_id}"
}

output "service_account_email" {
  description = "Runtime service account email attached to Cloud Run."
  value       = google_service_account.runtime.email
}

output "public_tag_binding_id" {
  description = "Resource Manager location tag binding ID (if enable_public_tag is true)."
  value       = var.enable_public_tag ? google_tags_location_tag_binding.public[0].id : null
}
