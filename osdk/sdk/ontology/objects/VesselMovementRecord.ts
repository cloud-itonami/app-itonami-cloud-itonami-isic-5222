import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BerthAssignment } from './BerthAssignment.js';
import type { PilotageBooking } from './PilotageBooking.js';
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

export namespace VesselMovementRecord {
  export type PropertyKeys =
    | 'bookingId'
    | 'clearanceGranted'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryTimestamp'
    | 'executionMode'
    | 'exitTimestamp'
    | 'governanceStatus'
    | 'movementRecordId'
    | 'reconciliationStatus'
    | 'updatedAt'
    | 'validationDigest'
    | 'vesselName';

  export interface Links {
    readonly berthAssignments: BerthAssignment.ObjectSet;
    readonly bookings: $SingleLinkAccessor<PilotageBooking>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BookingId'
     */
    readonly bookingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClearanceGranted'
     */
    readonly clearanceGranted: $PropType['boolean'] | undefined;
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
     *   display name: 'EntryTimestamp'
     */
    readonly entryTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExitTimestamp'
     */
    readonly exitTimestamp: $PropType['timestamp'] | undefined;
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
    readonly movementRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReconciliationStatus'
     */
    readonly reconciliationStatus: $PropType['string'] | undefined;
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
     *   display name: 'VesselName'
     */
    readonly vesselName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VesselMovementRecord, VesselMovementRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VesselMovementRecord.Props = keyof VesselMovementRecord.Props,
  > = $Osdk.Instance<VesselMovementRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VesselMovementRecord.Props = keyof VesselMovementRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VesselMovementRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VesselMovementRecord';
  primaryKeyApiName: 'movementRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VesselMovementRecord.ObjectSet;
    props: VesselMovementRecord.Props;
    linksType: VesselMovementRecord.Links;
    strictProps: VesselMovementRecord.StrictProps;
    requiredProps: 'movementRecordId';
    apiName: 'VesselMovementRecord';
    description: "A booking and reconciliation record tracking a vessel's entry, transit, and exit through the port authority's controlled waters.";
    displayName: 'Vessel Movement Record';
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
      bookings: $ObjectMetadata.Link<PilotageBooking, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'movementRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BookingId'
       */
      bookingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClearanceGranted'
       */
      clearanceGranted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'EntryTimestamp'
       */
      entryTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExitTimestamp'
       */
      exitTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      movementRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReconciliationStatus'
       */
      reconciliationStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'VesselName'
       */
      vesselName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.VesselMovementRecord';
    status: 'ACTIVE';
    titleProperty: 'movementRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const VesselMovementRecord = {
  type: 'object',
  apiName: 'VesselMovementRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'movementRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VesselMovementRecord',
  },
} satisfies VesselMovementRecord & { internalDoNotUseMetadata: { rid: string } } as VesselMovementRecord;
