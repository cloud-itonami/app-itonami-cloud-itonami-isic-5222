import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VesselMovementRecord } from './VesselMovementRecord.js';
import type { NavigationClearanceHistory } from './NavigationClearanceHistory.js';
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

export namespace BerthAssignment {
  export type PropertyKeys =
    | 'arrivalTimestamp'
    | 'berthAssignmentId'
    | 'berthNumber'
    | 'clearanceEntryId'
    | 'createdAt'
    | 'departureTimestamp'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'movementRecordId'
    | 'pilotRequired'
    | 'tugRequired'
    | 'updatedAt'
    | 'validationDigest'
    | 'vesselImoNumber';

  export interface Links {
    readonly clearanceEntries: $SingleLinkAccessor<NavigationClearanceHistory>;
    readonly movementRecords: $SingleLinkAccessor<VesselMovementRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArrivalTimestamp'
     */
    readonly arrivalTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BerthAssignmentId'
     */
    readonly berthAssignmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BerthNumber'
     */
    readonly berthNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClearanceEntryId'
     */
    readonly clearanceEntryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DepartureTimestamp'
     */
    readonly departureTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'MovementRecordId'
     */
    readonly movementRecordId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PilotRequired'
     */
    readonly pilotRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TugRequired'
     */
    readonly tugRequired: $PropType['boolean'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VesselImoNumber'
     */
    readonly vesselImoNumber: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BerthAssignment, BerthAssignment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BerthAssignment.Props = keyof BerthAssignment.Props,
  > = $Osdk.Instance<BerthAssignment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BerthAssignment.Props = keyof BerthAssignment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BerthAssignment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BerthAssignment';
  primaryKeyApiName: 'berthAssignmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BerthAssignment.ObjectSet;
    props: BerthAssignment.Props;
    linksType: BerthAssignment.Links;
    strictProps: BerthAssignment.StrictProps;
    requiredProps: 'berthAssignmentId';
    apiName: 'BerthAssignment';
    description: 'A record of a specific berth allocated to a vessel for loading, unloading, or layover, including timing and tug/pilot requirements.';
    displayName: 'Berth Assignment';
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
      clearanceEntries: $ObjectMetadata.Link<NavigationClearanceHistory, false>;
      movementRecords: $ObjectMetadata.Link<VesselMovementRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'berthAssignmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArrivalTimestamp'
       */
      arrivalTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BerthAssignmentId'
       */
      berthAssignmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BerthNumber'
       */
      berthNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClearanceEntryId'
       */
      clearanceEntryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DepartureTimestamp'
       */
      departureTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'MovementRecordId'
       */
      movementRecordId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PilotRequired'
       */
      pilotRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TugRequired'
       */
      tugRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VesselImoNumber'
       */
      vesselImoNumber: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.BerthAssignment';
    status: 'ACTIVE';
    titleProperty: 'berthAssignmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const BerthAssignment = {
  type: 'object',
  apiName: 'BerthAssignment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'berthAssignmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BerthAssignment',
  },
} satisfies BerthAssignment & { internalDoNotUseMetadata: { rid: string } } as BerthAssignment;
