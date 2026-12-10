variable "project_id" {
  description = "GCP project ID."
  type        = string
}

variable "region" {
  description = "GCP region for Cloud Run and Artifact Registry."
  type        = string
  default     = "europe-west2"
}

variable "environment" {
  description = "Deployment environment name (e.g. staging, prod)."
  type        = string
}

variable "service_name" {
  description = "Cloud Run service name."
  type        = string
}

variable "artifact_registry_repo" {
  description = "Artifact Registry Docker repository ID."
  type        = string
}

variable "image_digest" {
  description = "Immutable sha256 image digest produced by Cloud Build (e.g. sha256:...)."
  type        = string

  validation {
    condition     = can(regex("^sha256:[a-f0-9]{64}$", var.image_digest))
    error_message = "image_digest must be a valid immutable sha256 digest (sha256:<64 hex chars>)."
  }
}

variable "git_commit_sha" {
  description = "Git commit SHA used to build the deployed image (for BCID traceability)."
  type        = string
  default     = ""
}

variable "container_port" {
  description = "Port exposed by the container."
  type        = number
  default     = 8080
}

variable "cpu" {
  description = "CPU limit per Cloud Run container instance."
  type        = string
  default     = "1"
}

variable "memory" {
  description = "Memory limit per Cloud Run container instance."
  type        = string
  default     = "512Mi"
}

variable "min_instance_count" {
  description = "Minimum number of Cloud Run instances."
  type        = number
  default     = 0
}

variable "max_instance_count" {
  description = "Maximum number of Cloud Run instances."
  type        = number
  default     = 10
}

variable "env_vars" {
  description = "Non-secret environment variables injected into the Cloud Run container."
  type        = map(string)
  default     = {}
}

variable "iap_enabled" {
  description = "Enable Cloud Run Direct IAP (no external Load Balancer required)."
  type        = bool
  default     = false
}

variable "iap_accessors" {
  description = "IAM principals granted roles/iap.httpsResourceAccessor when iap_enabled is true (e.g. group:team@phntms.com)."
  type        = list(string)
  default     = []
}

variable "enable_public_tag" {
  description = "Bind the org-policy public tag (tagKeys/281477460913651 -> tagValues/281483441117794) to the Cloud Run service."
  type        = bool
  default     = false
}

variable "public_tag_key" {
  description = "Resource Manager tag key name for public Cloud Run services."
  type        = string
  default     = "tagKeys/281477460913651"
}

variable "public_tag_value" {
  description = "Resource Manager tag value name bound when enable_public_tag is true."
  type        = string
  default     = "tagValues/281483441117794"
}

variable "allow_unauthenticated" {
  description = "Grant roles/run.invoker to allUsers (ignored when iap_enabled is true)."
  type        = bool
  default     = false
}
