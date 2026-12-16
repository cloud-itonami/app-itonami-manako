export const REPO_FULL_NAME = "cloud-itonami/app-itonami-manako" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-manako-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.manakobrowserdetection" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiManako" as const;
export const ONTOLOGY_DISPLAY_NAME = "Manako Browser-Local Object Detection" as const;
export const ONTOLOGY_SUMMARY = "Ontology for browser-local YOLO26 object detection covering model registration, inference sessions, detection results, worker lifecycle, and operator procedures." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "manakoBrowserDetectionToRepositoryAnchor",
    "fromObject": "DetectionModel",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "manakoBrowserDetectionToCanonicalParent",
    "fromObject": "DetectionModel",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/manako-browser-detection-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DetectionModel": "entityId",
  "InferenceSession": "entityId",
  "DetectionResult": "entityId",
  "DetectionWorker": "entityId",
  "OperatorProcedure": "entityId",
  "CocoClass": "entityId"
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
