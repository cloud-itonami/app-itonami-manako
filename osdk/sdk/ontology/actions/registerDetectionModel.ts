import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDetectionModel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isQuantized: {
      displayName: 'IsQuantized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    modelFamily: {
      displayName: 'ModelFamily';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    onnxFileSizeBytes: {
      displayName: 'OnnxFileSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    parameterCount: {
      displayName: 'ParameterCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Register a new YOLO26 ONNX model artifact into the ontology with metadata about size, quantization, and parameter count.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isQuantized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly modelFamily: ActionParam.PrimitiveType<'string'>;

    readonly onnxFileSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly parameterCount: ActionParam.PrimitiveType<'integer'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new YOLO26 ONNX model artifact into the ontology with metadata about size, quantization, and parameter count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDetectionModel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDetectionModel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new YOLO26 ONNX model artifact into the ontology with metadata about size, quantization, and parameter count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isQuantized]
 * @param {ActionParam.PrimitiveType<"string">} modelFamily
 * @param {ActionParam.PrimitiveType<"integer">} onnxFileSizeBytes
 * @param {ActionParam.PrimitiveType<"integer">} parameterCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerDetectionModel extends ActionDefinition<registerDetectionModel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDetectionModel';
    description: 'Register a new YOLO26 ONNX model artifact into the ontology with metadata about size, quantization, and parameter count.';
    displayName: 'Register Detection Model';
    modifiedEntities: {
      DetectionModel: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDetectionModel.ParamsDefinition;
    rid: 'ri.action.register-detection-model';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-detection-model';

    signatures: registerDetectionModel.Signatures;
  };
  apiName: 'registerDetectionModel';
  type: 'action';
  unsanitizedApiName: 'register-detection-model';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDetectionModel: registerDetectionModel = {
  apiName: 'registerDetectionModel',
  type: 'action',
  unsanitizedApiName: 'register-detection-model',
  osdkMetadata: $osdkMetadata,
};
