import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NavigationSafetyConcern } from './NavigationSafetyConcern.js';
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

export namespace AidsToNavigationFacility {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'facilityId'
    | 'facilityType'
    | 'governanceStatus'
    | 'inspectionResult'
    | 'lastInspectionTimestamp'
    | 'maintenanceDueDate'
    | 'roboticsAssisted'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly safetyConcerns: NavigationSafetyConcern.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FacilityId'
     */
    readonly facilityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FacilityType'
     */
    readonly facilityType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InspectionResult'
     */
    readonly inspectionResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectionTimestamp'
     */
    readonly lastInspectionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaintenanceDueDate'
     */
    readonly maintenanceDueDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoboticsAssisted'
     */
    readonly roboticsAssisted: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AidsToNavigationFacility, AidsToNavigationFacility.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AidsToNavigationFacility.Props = keyof AidsToNavigationFacility.Props,
  > = $Osdk.Instance<AidsToNavigationFacility, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AidsToNavigationFacility.Props = keyof AidsToNavigationFacility.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AidsToNavigationFacility extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AidsToNavigationFacility';
  primaryKeyApiName: 'facilityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AidsToNavigationFacility.ObjectSet;
    props: AidsToNavigationFacility.Props;
    linksType: AidsToNavigationFacility.Links;
    strictProps: AidsToNavigationFacility.StrictProps;
    requiredProps: 'facilityId';
    apiName: 'AidsToNavigationFacility';
    description: 'A physical aid-to-navigation asset (buoy, lighthouse, beacon, signal station) under port authority inspection and maintenance coordination.';
    displayName: 'Aids to Navigation Facility';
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
      safetyConcerns: $ObjectMetadata.Link<NavigationSafetyConcern, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'facilityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FacilityId'
       */
      facilityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FacilityType'
       */
      facilityType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InspectionResult'
       */
      inspectionResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectionTimestamp'
       */
      lastInspectionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaintenanceDueDate'
       */
      maintenanceDueDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoboticsAssisted'
       */
      roboticsAssisted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.AidsToNavigationFacility';
    status: 'ACTIVE';
    titleProperty: 'facilityId';
    type: 'object';
    visibility: undefined;
  };
}

export const AidsToNavigationFacility = {
  type: 'object',
  apiName: 'AidsToNavigationFacility',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'facilityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AidsToNavigationFacility',
  },
} satisfies AidsToNavigationFacility & { internalDoNotUseMetadata: { rid: string } } as AidsToNavigationFacility;
