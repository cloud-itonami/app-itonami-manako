import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordDetectionResult {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundingBoxHeight: {
      displayName: 'BoundingBoxHeight';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    boundingBoxWidth: {
      displayName: 'BoundingBoxWidth';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    boundingBoxX: {
      displayName: 'BoundingBoxX';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    boundingBoxY: {
      displayName: 'BoundingBoxY';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cocoClassLabel: {
      displayName: 'CocoClassLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a single bounding-box detection output from an active session.
   */
  export interface Params {
    readonly boundingBoxHeight?: ActionParam.PrimitiveType<'double'> | null;

    readonly boundingBoxWidth?: ActionParam.PrimitiveType<'double'> | null;

    readonly boundingBoxX: ActionParam.PrimitiveType<'double'>;

    readonly boundingBoxY?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cocoClassLabel: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a single bounding-box detection output from an active session.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordDetectionResult.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordDetectionResult.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a single bounding-box detection output from an active session.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [boundingBoxHeight]
 * @param {ActionParam.PrimitiveType<"double">} [boundingBoxWidth]
 * @param {ActionParam.PrimitiveType<"double">} boundingBoxX
 * @param {ActionParam.PrimitiveType<"double">} [boundingBoxY]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} cocoClassLabel
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordDetectionResult extends ActionDefinition<recordDetectionResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordDetectionResult';
    description: 'Record a single bounding-box detection output from an active session.';
    displayName: 'Record Detection Result';
    modifiedEntities: {
      DetectionResult: {
        created: true;
        modified: false;
      };
    };
    parameters: recordDetectionResult.ParamsDefinition;
    rid: 'ri.action.record-detection-result';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-detection-result';

    signatures: recordDetectionResult.Signatures;
  };
  apiName: 'recordDetectionResult';
  type: 'action';
  unsanitizedApiName: 'record-detection-result';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordDetectionResult: recordDetectionResult = {
  apiName: 'recordDetectionResult',
  type: 'action',
  unsanitizedApiName: 'record-detection-result',
  osdkMetadata: $osdkMetadata,
};
