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
  description = "Canonical site URL for sitemap generation."
  type        = string
  default     = "https://www.css-components.net"
}

variable "enable_public_tag" {
  description = "Bind the org-policy public tag (tagKeys/281477460913651 -> tagValues/281483441117794)."
  type        = bool
  default     = true
}

variable "allow_unauthenticated" {
  description = "Allow public unauthenticated traffic to the production Cloud Run service."
  type        = bool
  default     = true
}
