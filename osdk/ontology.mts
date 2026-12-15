import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-manako under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDetectionModel = defineObject({
  apiName: "DetectionModel",
  displayName: "Detection Model",
  pluralDisplayName: "Detection Models",
  description: "A YOLO26 ONNX model artifact loaded into the browser for inference.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelFamily: str(),
    parameterCount: int(),
    onnxFileSizeBytes: int(),
    isQuantized: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCocoClass = defineObject({
  apiName: "CocoClass",
  displayName: "COCO Class",
  pluralDisplayName: "COCO Classes",
  description: "One of the 80 COCO object classes that manako can detect.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    classId: int(),
    classLabel: str(),
    isCrowdClass: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDetectionResult = defineObject({
  apiName: "DetectionResult",
  displayName: "Detection Result",
  pluralDisplayName: "Detection Results",
  description: "A single bounding-box detection produced by running a model on an image frame.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    confidenceScore: dbl(),
    boxXmin: dbl(),
    boxYmin: dbl(),
    boxXmax: dbl(),
    boxYmax: dbl(),
    producedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInferenceSession = defineObject({
  apiName: "InferenceSession",
  displayName: "Inference Session",
  pluralDisplayName: "Inference Sessions",
  description: "A browser-side ONNX Runtime session that executes model inference.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    executionProvider: str(),
    isWebGpuAvailable: bool(),
    inputWidth: int(),
    inputHeight: int(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDetectionWorker = defineObject({
  apiName: "DetectionWorker",
  displayName: "Detection Worker",
  pluralDisplayName: "Detection Workers",
  description: "A Web Worker that hosts model loading and session.run execution off the main thread.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerScriptPath: str(),
    isTerminated: bool(),
    messageQueueDepth: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProcedure = defineObject({
  apiName: "OperatorProcedure",
  displayName: "Operator Procedure",
  pluralDisplayName: "Operator Procedures",
  description: "A documented step-by-step procedure for running manako locally, including expected outputs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procedureTitle: str(),
    documentPath: str(),
    stepCount: int(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkModelSupportsClass = defineLink({
  apiName: "modelSupportsClass",
  one: {
    object: objDetectionModel,
    metadata: {
      apiName: "supportedClasses",
      displayName: "supportedClasses",
      pluralDisplayName: "supportedClasses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCocoClass,
    metadata: {
      apiName: "supportingModel",
      displayName: "supportingModel",
      pluralDisplayName: "supportingModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionUsesModel = defineLink({
  apiName: "sessionUsesModel",
  one: {
    object: objInferenceSession,
    metadata: {
      apiName: "activeSessions",
      displayName: "activeSessions",
      pluralDisplayName: "activeSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDetectionModel,
    metadata: {
      apiName: "model",
      displayName: "model",
      pluralDisplayName: "model",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionHostedByWorker = defineLink({
  apiName: "sessionHostedByWorker",
  one: {
    object: objInferenceSession,
    metadata: {
      apiName: "hostedSessions",
      displayName: "hostedSessions",
      pluralDisplayName: "hostedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDetectionWorker,
    metadata: {
      apiName: "hostingWorker",
      displayName: "hostingWorker",
      pluralDisplayName: "hostingWorker",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResultFromSession = defineLink({
  apiName: "resultFromSession",
  one: {
    object: objDetectionResult,
    metadata: {
      apiName: "producedResults",
      displayName: "producedResults",
      pluralDisplayName: "producedResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceSession,
    metadata: {
      apiName: "sourceSession",
      displayName: "sourceSession",
      pluralDisplayName: "sourceSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResultIdentifiesClass = defineLink({
  apiName: "resultIdentifiesClass",
  one: {
    object: objDetectionResult,
    metadata: {
      apiName: "identifiedResults",
      displayName: "identifiedResults",
      pluralDisplayName: "identifiedResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCocoClass,
    metadata: {
      apiName: "identifiedClass",
      displayName: "identifiedClass",
      pluralDisplayName: "identifiedClass",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterDetectionModel = defineCreateObjectAction({
  objectType: objDetectionModel,
  apiName: "register-detection-model",
  displayName: "Register Detection Model",
  description: "Register a new YOLO26 ONNX model artifact into the ontology with metadata about size, quantization, and parameter count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelFamily: reqStr(),
    parameterCount: reqInt(),
    onnxFileSizeBytes: reqInt(),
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
  description: "Create a new browser-side inference session, selecting between WebGPU and WASM execution providers based on availability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    executionProvider: reqStr(),
    isWebGpuAvailable: reqBool(),
    inputWidth: reqInt(),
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
  description: "Record a single bounding-box detection with confidence score and normalized coordinates from a completed inference run.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    confidenceScore: reqDbl(),
    boxXmin: reqDbl(),
    boxYmin: reqDbl(),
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
  description: "Mark a detection worker as terminated and flush any pending messages.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerScriptPath: reqStr(),
    isTerminated: reqBool(),
    messageQueueDepth: reqInt(),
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
  description: "Update the last-verified timestamp for an operator procedure after confirming its documented outputs match actual test and build results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    procedureTitle: reqStr(),
    documentPath: reqStr(),
    stepCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
