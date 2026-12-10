variable "project_id" {
  description = "GCP project ID."
  type        = string
}

variable "region" {
  description = "GCP region."
  type        = string
  default     = "europe-west2"
}

variable "image_digest" {
  description = "Immutable sha256 image digest produced by Cloud Build (sha256:...)."
  type        = string
}

variable "git_commit_sha" {
  description = "Git commit SHA of the deployed image."
  type        = string
  default     = ""
}

variable "site_url" {
  description = "Optional SITE_URL override for staging."
  type        = string
  default     = ""
}

variable "iap_accessors" {
  description = "Principals allowed through Cloud Run Direct IAP."
  type        = list(string)
  default     = ["group:team@phntms.com"]
}

variable "enable_public_tag" {
  description = "Optionally bind the public org-policy tag (tagKeys/281477460913651 -> tagValues/281483441117794)."
  type        = bool
  default     = false
}
