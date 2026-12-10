terraform {
  required_version = ">= 1.6.0"

  backend "gcs" {
    bucket = "phantom-css-components-website-tfstate"
    prefix = "envs/staging"
  }

  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 6.45"
    }
    google-beta = {
      source  = "hashicorp/google-beta"
      version = "~> 6.45"
    }
  }
}

provider "google" {
  project = var.project_id
  region  = var.region
}

provider "google-beta" {
  project = var.project_id
  region  = var.region
}
