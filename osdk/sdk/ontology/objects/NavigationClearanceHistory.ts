import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NavigationSafetyConcern } from './NavigationSafetyConcern.js';
import type { BerthAssignment } from './BerthAssignment.js';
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

export namespace NavigationClearanceHistory {
  export type PropertyKeys =
    | 'clearanceEntryId'
    | 'concernId'
    | 'createdAt'
    | 'decisionOutcome'
    | 'decisionTimestamp'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'immutable'
    | 'operatorSignatureId'
    | 'relatedConcernId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly berthAssignments: BerthAssignment.ObjectSet;
    readonly concern: $SingleLinkAccessor<NavigationSafetyConcern>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClearanceEntryId'
     */
    readonly clearanceEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ConcernId'
     */
    readonly concernId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionOutcome'
     */
    readonly decisionOutcome: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionTimestamp'
     */
    readonly decisionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'Immutable'
     */
    readonly immutable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorSignatureId'
     */
    readonly operatorSignatureId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelatedConcernId'
     */
    readonly relatedConcernId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<NavigationClearanceHistory, NavigationClearanceHistory.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NavigationClearanceHistory.Props = keyof NavigationClearanceHistory.Props,
  > = $Osdk.Instance<NavigationClearanceHistory, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NavigationClearanceHistory.Props = keyof NavigationClearanceHistory.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NavigationClearanceHistory extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NavigationClearanceHistory';
  primaryKeyApiName: 'clearanceEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NavigationClearanceHistory.ObjectSet;
    props: NavigationClearanceHistory.Props;
    linksType: NavigationClearanceHistory.Links;
    strictProps: NavigationClearanceHistory.StrictProps;
    requiredProps: 'clearanceEntryId';
    apiName: 'NavigationClearanceHistory';
    description: "An immutable audit-ledger entry recording navigation-safety clearance decisions made by qualified operators within the port authority's governance scope.";
    displayName: 'Navigation Clearance History';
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
      berthAssignments: $ObjectMetadata.Link<BerthAssignment, true>;
      concern: $ObjectMetadata.Link<NavigationSafetyConcern, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'clearanceEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClearanceEntryId'
       */
      clearanceEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConcernId'
       */
      concernId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionOutcome'
       */
      decisionOutcome: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionTimestamp'
       */
      decisionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'Immutable'
       */
      immutable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorSignatureId'
       */
      operatorSignatureId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelatedConcernId'
       */
      relatedConcernId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.NavigationClearanceHistory';
    status: 'ACTIVE';
    titleProperty: 'clearanceEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const NavigationClearanceHistory = {
  type: 'object',
  apiName: 'NavigationClearanceHistory',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'clearanceEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NavigationClearanceHistory',
  },
} satisfies NavigationClearanceHistory & { internalDoNotUseMetadata: { rid: string } } as NavigationClearanceHistory;
