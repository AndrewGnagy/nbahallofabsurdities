# Deploy to Google Cloud Run

This app is a static Vite/React build served by nginx in a container. Use **Cloud Run** (not Cloud Functions) to run the container.

## Prerequisites

- [Google Cloud SDK](https://cloud.google.com/sdk/docs/install) (`gcloud`) installed and logged in
- A GCP project with Cloud Run and Artifact Registry (or Container Registry) enabled

```bash
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
```

Enable APIs (if not already):

```bash
gcloud services enable run.googleapis.com
gcloud services enable artifactregistry.googleapis.com
gcloud services enable cloudbuild.googleapis.com
```

---

## Option A: Deploy from source (simplest)

Cloud Run builds the image from the Dockerfile in this repo and deploys:

```bash
gcloud run deploy nbahallofabsurdities \
  --source . \
  --region us-central1 \
  --allow-unauthenticated
```

Use `--region` to match your preferred region. You’ll get a URL like  
`https://nbahallofabsurdities-xxxxx-uc.a.run.app`.

---

## Option B: Cloud Build (CI/CD)

Uses `cloudbuild.yaml` to build, push to Artifact Registry, and deploy.

1. Create an Artifact Registry repo (one-time):

```bash
gcloud artifacts repositories create default \
  --repository-format=docker \
  --location=us-central1
```

2. Submit the build:

```bash
gcloud builds submit --config=cloudbuild.yaml
```

Override defaults if needed:

```bash
gcloud builds submit --config=cloudbuild.yaml \
  --substitutions=_SERVICE_NAME=nbahallofabsurdities,_REGION=us-central1,_ARTIFACT_REPO=default
```

---

## Option C: Local Docker build and deploy

Build and push the image yourself, then deploy:

```bash
export PROJECT_ID=$(gcloud config get-value project)
export REGION=us-central1
export REPO=default
export IMAGE=${REGION}-docker.pkg.dev/${PROJECT_ID}/${REPO}/nbahallofabsurdities

docker build -t ${IMAGE}:latest .
docker push ${IMAGE}:latest

gcloud run deploy nbahallofabsurdities \
  --image ${IMAGE}:latest \
  --region ${REGION} \
  --platform managed \
  --allow-unauthenticated
```

---

## Notes

- **Port**: The container listens on **8080** (Cloud Run’s default).
- **Scaling**: Cloud Run scales to zero when there’s no traffic; first request may have a short cold start.
- **Custom domain**: In Cloud Console, Cloud Run → your service → “Manage custom domains” to attach a domain.
