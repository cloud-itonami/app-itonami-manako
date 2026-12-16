<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-manako — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-manako-v1`
- **Display Name**: Manako Browser-Local Object Detection
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `manakoBrowserDetectionToRepositoryAnchor` -> `gov.RepositoryAnchor`, `manakoBrowserDetectionToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DetectionModel` (PK: `entityId`) — A YOLO26 ONNX model artifact registered for browser-local inference.
- `InferenceSession` (PK: `entityId`) — A single browser-local inference run using a registered detection model.
- `DetectionResult` (PK: `entityId`) — A single bounding-box detection output from an inference session.
- `DetectionWorker` (PK: `entityId`) — A Web Worker instance managing model loading and inference execution.
- `OperatorProcedure` (PK: `entityId`) — A documented step-by-step procedure for operating the manako detection appview.
- `CocoClass` (PK: `entityId`) — A COCO dataset class definition used for object detection categorization.
