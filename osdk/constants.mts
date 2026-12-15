export const REPO_FULL_NAME = "cloud-itonami/app-itonami-manako" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-manako-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.manakoobjectdetection" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiManako" as const;
export const ONTOLOGY_DISPLAY_NAME = "Manako — Browser-Local Object Detection" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the manako (眼) appview: browser-local YOLO26 object detection over COCO-80 classes with no server-side inference, no upload, and no telemetry." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/manako-object-detection-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DetectionModel": "entityId",
  "CocoClass": "entityId",
  "DetectionResult": "entityId",
  "InferenceSession": "entityId",
  "DetectionWorker": "entityId",
  "OperatorProcedure": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-detection-model": {
    "objectType": "DetectionModel",
    "primaryKey": "entityId"
  },
  "start-inference-session": {
    "objectType": "InferenceSession",
    "primaryKey": "entityId"
  },
  "record-detection-result": {
    "objectType": "DetectionResult",
    "primaryKey": "entityId"
  },
  "terminate-detection-worker": {
    "objectType": "DetectionWorker",
    "primaryKey": "entityId"
  },
  "verify-operator-procedure": {
    "objectType": "OperatorProcedure",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
