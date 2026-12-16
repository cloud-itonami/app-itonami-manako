import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDetectionModel = defineObject({
  apiName: "DetectionModel",
  displayName: "Detection Model",
  pluralDisplayName: "Detection Models",
  description: "A YOLO26 ONNX model artifact registered for browser-local inference.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelFamily: str(),
    onnxVersion: str(),
    cocoClassCount: int(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInferenceSession = defineObject({
  apiName: "InferenceSession",
  displayName: "Inference Session",
  pluralDisplayName: "Inference Sessions",
  description: "A single browser-local inference run using a registered detection model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startedAt: ts(),
    endedAt: ts(),
    gpuBackendUsed: bool(),
    frameCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDetectionResult = defineObject({
  apiName: "DetectionResult",
  displayName: "Detection Result",
  pluralDisplayName: "Detection Results",
  description: "A single bounding-box detection output from an inference session.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cocoClassLabel: str(),
    confidenceScore: dbl(),
    boundingBoxX: dbl(),
    boundingBoxY: dbl(),
    boundingBoxWidth: dbl(),
    boundingBoxHeight: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDetectionWorker = defineObject({
  apiName: "DetectionWorker",
  displayName: "Detection Worker",
  pluralDisplayName: "Detection Workers",
  description: "A Web Worker instance managing model loading and inference execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerState: str(),
    spawnedAt: ts(),
    terminatedAt: ts(),
    isTerminated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProcedure = defineObject({
  apiName: "OperatorProcedure",
  displayName: "Operator Procedure",
  pluralDisplayName: "Operator Procedures",
  description: "A documented step-by-step procedure for operating the manako detection appview.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procedureTitle: str(),
    stepCount: int(),
    verifiedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCocoClass = defineObject({
  apiName: "CocoClass",
  displayName: "COCO Class",
  pluralDisplayName: "COCO Classes",
  description: "A COCO dataset class definition used for object detection categorization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    classId: int(),
    classLabel: str(),
    isPersonClass: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkModelSupportsSession = defineLink({
  apiName: "modelSupportsSession",
  one: {
    object: objDetectionModel,
    metadata: {
      apiName: "supportedSessions",
      displayName: "supportedSessions",
      pluralDisplayName: "supportedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceSession,
    metadata: {
      apiName: "supportingModel",
      displayName: "supportingModel",
      pluralDisplayName: "supportingModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionProducesResult = defineLink({
  apiName: "sessionProducesResult",
  one: {
    object: objInferenceSession,
    metadata: {
      apiName: "producedResults",
      displayName: "producedResults",
      pluralDisplayName: "producedResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDetectionResult,
    metadata: {
      apiName: "producingSession",
      displayName: "producingSession",
      pluralDisplayName: "producingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkerExecutesSession = defineLink({
  apiName: "workerExecutesSession",
  one: {
    object: objDetectionWorker,
    metadata: {
      apiName: "executedSessions",
      displayName: "executedSessions",
      pluralDisplayName: "executedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceSession,
    metadata: {
      apiName: "executingWorker",
      displayName: "executingWorker",
      pluralDisplayName: "executingWorker",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResultBelongsToClass = defineLink({
  apiName: "resultBelongsToClass",
  one: {
    object: objDetectionResult,
    metadata: {
      apiName: "classifiedResults",
      displayName: "classifiedResults",
      pluralDisplayName: "classifiedResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCocoClass,
    metadata: {
      apiName: "classifyingResult",
      displayName: "classifyingResult",
      pluralDisplayName: "classifyingResult",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcedureCoversWorker = defineLink({
  apiName: "procedureCoversWorker",
  one: {
    object: objOperatorProcedure,
    metadata: {
      apiName: "coveredWorkers",
      displayName: "coveredWorkers",
      pluralDisplayName: "coveredWorkers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDetectionWorker,
    metadata: {
      apiName: "coveringProcedure",
      displayName: "coveringProcedure",
      pluralDisplayName: "coveringProcedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "manakoBrowserDetectionToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "manakoBrowserDetectionGovernedRecords",
      displayName: "manakoBrowserDetectionGovernedRecords",
      pluralDisplayName: "manakoBrowserDetectionGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDetectionModel,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "manakoBrowserDetectionToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "manakoBrowserDetectionDomainItems",
      displayName: "manakoBrowserDetectionDomainItems",
      pluralDisplayName: "manakoBrowserDetectionDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDetectionModel,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterDetectionModel = defineCreateObjectAction({
  objectType: objDetectionModel,
  apiName: "register-detection-model",
  displayName: "Register Detection Model",
  description: "Register a new YOLO26 ONNX model artifact for browser-local inference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelFamily: reqStr(),
    onnxVersion: reqStr(),
    cocoClassCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartInferenceSession = defineCreateObjectAction({
  objectType: objInferenceSession,
  apiName: "start-inference-session",
  displayName: "Start Inference Session",
  description: "Begin a new browser-local inference session using a registered model.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    gpuBackendUsed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDetectionResult = defineCreateObjectAction({
  objectType: objDetectionResult,
  apiName: "record-detection-result",
  displayName: "Record Detection Result",
  description: "Record a single bounding-box detection output from an active session.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cocoClassLabel: reqStr(),
    confidenceScore: reqDbl(),
    boundingBoxX: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTerminateDetectionWorker = defineCreateObjectAction({
  objectType: objDetectionWorker,
  apiName: "terminate-detection-worker",
  displayName: "Terminate Detection Worker",
  description: "Terminate an active detection worker and release browser resources.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerState: reqStr(),
    spawnedAt: reqTs(),
    terminatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyOperatorProcedure = defineCreateObjectAction({
  objectType: objOperatorProcedure,
  apiName: "verify-operator-procedure",
  displayName: "Verify Operator Procedure",
  description: "Mark an operator procedure as verified after manual walkthrough.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    procedureTitle: reqStr(),
    stepCount: reqInt(),
    verifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
