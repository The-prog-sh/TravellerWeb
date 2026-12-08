# Traveller — Azure AKS Kubernetes & CI/CD Pipeline

Production-grade Kubernetes architecture and GitHub Actions CI/CD pipeline tailored for the **Traveller** tourism and hotel booking web application (featuring destinations like Vietnam, Greece, Norway, and Egypt) [cite: 12, 13, 14, 15, 16].

## Architecture Features
- **Deployments & Replicas**: Scalable frontend pods with automated rolling updates.
- **StatefulSets**: Persistent caching layer (Redis) with Persistent Volume Claims (PVC).
- **Services & Ingress**: ClusterIP internal networking exposed via Azure Application Gateway / Ingress controller.
- **CI/CD Automation**: GitHub Actions workflow executing Playwright E2E tests, building Docker images, pushing to Azure Container Registry (ACR), and deploying to Azure Kubernetes Service (AKS).

## Helm deployment

The Kubernetes resources are packaged in `helm/traveller`.

```bash
helm lint ./helm/traveller
helm upgrade --install traveller ./helm/traveller \
  --namespace production \
  --create-namespace \
  --set image.repository=<ACR_NAME>.azurecr.io/traveller \
  --set image.tag=<IMAGE_TAG>
```

Key settings can be overridden in `helm/traveller/values.yaml`, including replicas, resources, ingress host/class, Redis persistence, and storage class.
