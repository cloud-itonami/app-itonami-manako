import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startInferenceSession {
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
    executionProvider: {
      displayName: 'ExecutionProvider';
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
    inputHeight: {
      displayName: 'InputHeight';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    inputWidth: {
      displayName: 'InputWidth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isWebGpuAvailable: {
      displayName: 'IsWebGpuAvailable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    startedAt: {
      displayName: 'StartedAt';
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
   * Create a new browser-side inference session, selecting between WebGPU and WASM execution providers based on availability.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly executionProvider: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inputHeight?: ActionParam.PrimitiveType<'integer'> | null;

    readonly inputWidth: ActionParam.PrimitiveType<'integer'>;

    readonly isWebGpuAvailable: ActionParam.PrimitiveType<'boolean'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new browser-side inference session, selecting between WebGPU and WASM execution providers based on availability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startInferenceSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startInferenceSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new browser-side inference session, selecting between WebGPU and WASM execution providers based on availability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} executionProvider
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [inputHeight]
 * @param {ActionParam.PrimitiveType<"integer">} inputWidth
 * @param {ActionParam.PrimitiveType<"boolean">} isWebGpuAvailable
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface startInferenceSession extends ActionDefinition<startInferenceSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startInferenceSession';
    description: 'Create a new browser-side inference session, selecting between WebGPU and WASM execution providers based on availability.';
    displayName: 'Start Inference Session';
    modifiedEntities: {
      InferenceSession: {
        created: true;
        modified: false;
      };
    };
    parameters: startInferenceSession.ParamsDefinition;
    rid: 'ri.action.start-inference-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-inference-session';

    signatures: startInferenceSession.Signatures;
  };
  apiName: 'startInferenceSession';
  type: 'action';
  unsanitizedApiName: 'start-inference-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const startInferenceSession: startInferenceSession = {
  apiName: 'startInferenceSession',
  type: 'action',
  unsanitizedApiName: 'start-inference-session',
  osdkMetadata: $osdkMetadata,
};
