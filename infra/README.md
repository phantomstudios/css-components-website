# Infrastructure (`phantom-css-components-website`)

Modular Terraform configuration for deploying `css-components-website` to **Google Cloud Run** (`europe-west2`), aligned with the `pstack-cli` Project lifecycle:

- **Staging (`infra/envs/staging`)**: Protected behind **Cloud Run Direct IAP** (`iap_enabled = true`, no extra Load Balancer) granting `roles/iap.httpsResourceAccessor` to `group:team@phntms.com`.
- **Production (`infra/envs/prod`)**: Public Cloud Run service with Resource Manager tag binding `tagKeys/281477460913651` → `tagValues/281483441117794` (`google_tags_location_tag_binding`) attached prior to granting `roles/run.invoker` to `allUsers`.

## 1. One-Time Remote State Bucket Bootstrap

Create the versioned GCS bucket for Terraform remote state:

```bash
gcloud storage buckets create gs://phantom-css-components-website-tfstate \
  --project=phantom-css-components-website \
  --location=europe-west2 \
  --uniform-bucket-level-access

gcloud storage buckets update gs://phantom-css-components-website-tfstate \
  --versioning
```

## 2. Build an Immutable Image via Cloud Build (BCID / SLSA)

Submit a verified Cloud Build from a clean, pushed Git commit:

```bash
GIT_SHA=$(git rev-parse HEAD)

# Staging build
gcloud builds submit \
  --project=phantom-css-components-website \
  --config=cloudbuild.yaml \
  --substitutions="_ARTIFACT_REGISTRY_REPO=css-components-website-staging,_SERVICE_NAME=css-components-website-staging,_IMAGE_TAG=${GIT_SHA}" \
  .

# Production build
gcloud builds submit \
  --project=phantom-css-components-website \
  --config=cloudbuild.yaml \
  --substitutions="_ARTIFACT_REGISTRY_REPO=css-components-website-prod,_SERVICE_NAME=css-components-website,_IMAGE_TAG=${GIT_SHA},_SITE_URL=https://www.css-components.net" \
  .
```

Retrieve the immutable `@sha256` digest:

```bash
IMAGE_DIGEST=$(gcloud artifacts docker images describe \
  "europe-west2-docker.pkg.dev/phantom-css-components-website/css-components-website-prod/css-components-website:${GIT_SHA}" \
  --format='value(image_summary.digest)')
```

## 3. Deploy with Terraform

```bash
# Staging (Cloud Run Direct IAP -> group:team@phntms.com)
cd infra/envs/staging
terraform init
terraform apply -var="image_digest=${IMAGE_DIGEST}" -var="git_commit_sha=${GIT_SHA}"

# Production (public tag tagValues/281483441117794 + allUsers invoker)
cd infra/envs/prod
terraform init
terraform apply -var="image_digest=${IMAGE_DIGEST}" -var="git_commit_sha=${GIT_SHA}"
```

> **Note:** On the very first deploy to a fresh project, create the Artifact Registry repository first with `terraform apply -target=module.app.google_artifact_registry_repository.app -var="image_digest=sha256:0000000000000000000000000000000000000000000000000000000000000000"` before running `gcloud builds submit`.
