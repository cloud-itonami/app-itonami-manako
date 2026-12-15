import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InferenceSession } from './InferenceSession.js';
import type { CocoClass } from './CocoClass.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DetectionResult {
  export type PropertyKeys =
    | 'boxXmax'
    | 'boxXmin'
    | 'boxYmax'
    | 'boxYmin'
    | 'confidenceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'producedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly identifiedResults: CocoClass.ObjectSet;
    readonly producedResults: InferenceSession.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BoxXmax'
     */
    readonly boxXmax: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BoxXmin'
     */
    readonly boxXmin: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BoxYmax'
     */
    readonly boxYmax: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BoxYmin'
     */
    readonly boxYmin: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceScore'
     */
    readonly confidenceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProducedAt'
     */
    readonly producedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DetectionResult, DetectionResult.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DetectionResult.Props = keyof DetectionResult.Props,
  > = $Osdk.Instance<DetectionResult, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DetectionResult.Props = keyof DetectionResult.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DetectionResult extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DetectionResult';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DetectionResult.ObjectSet;
    props: DetectionResult.Props;
    linksType: DetectionResult.Links;
    strictProps: DetectionResult.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DetectionResult';
    description: 'A single bounding-box detection produced by running a model on an image frame.';
    displayName: 'Detection Result';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      identifiedResults: $ObjectMetadata.Link<CocoClass, true>;
      producedResults: $ObjectMetadata.Link<InferenceSession, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BoxXmax'
       */
      boxXmax: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BoxXmin'
       */
      boxXmin: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BoxYmax'
       */
      boxYmax: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BoxYmin'
       */
      boxYmin: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceScore'
       */
      confidenceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProducedAt'
       */
      producedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DetectionResult';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DetectionResult = {
  type: 'object',
  apiName: 'DetectionResult',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DetectionResult',
  },
} satisfies DetectionResult & { internalDoNotUseMetadata: { rid: string } } as DetectionResult;
