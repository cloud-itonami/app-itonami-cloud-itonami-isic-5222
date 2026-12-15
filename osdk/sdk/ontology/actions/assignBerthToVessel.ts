import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignBerthToVessel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrivalTimestamp: {
      displayName: 'ArrivalTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    berthAssignmentId: {
      displayName: 'BerthAssignmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    berthNumber: {
      displayName: 'BerthNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    clearanceEntryId: {
      displayName: 'ClearanceEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departureTimestamp: {
      displayName: 'DepartureTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    movementRecordId: {
      displayName: 'MovementRecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pilotRequired: {
      displayName: 'PilotRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    tugRequired: {
      displayName: 'TugRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    vesselImoNumber: {
      displayName: 'VesselImoNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Allocates a specific berth to a vessel for a defined time window, checking for conflicts with existing assignments and verifying tug/pilot requirements.
   */
  export interface Params {
    readonly arrivalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly berthAssignmentId: ActionParam.PrimitiveType<'string'>;

    readonly berthNumber: ActionParam.PrimitiveType<'string'>;

    readonly clearanceEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly movementRecordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly pilotRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly tugRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselImoNumber: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Allocates a specific berth to a vessel for a defined time window, checking for conflicts with existing assignments and verifying tug/pilot requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignBerthToVessel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignBerthToVessel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Allocates a specific berth to a vessel for a defined time window, checking for conflicts with existing assignments and verifying tug/pilot requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} arrivalTimestamp
 * @param {ActionParam.PrimitiveType<"string">} berthAssignmentId
 * @param {ActionParam.PrimitiveType<"string">} berthNumber
 * @param {ActionParam.PrimitiveType<"string">} [clearanceEntryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [departureTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [movementRecordId]
 * @param {ActionParam.PrimitiveType<"boolean">} [pilotRequired]
 * @param {ActionParam.PrimitiveType<"boolean">} [tugRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselImoNumber
 */
export interface assignBerthToVessel extends ActionDefinition<assignBerthToVessel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignBerthToVessel';
    description: 'Allocates a specific berth to a vessel for a defined time window, checking for conflicts with existing assignments and verifying tug/pilot requirements.';
    displayName: 'Assign Berth to Vessel';
    modifiedEntities: {
      BerthAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: assignBerthToVessel.ParamsDefinition;
    rid: 'ri.action.assign-berth-to-vessel';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-berth-to-vessel';

    signatures: assignBerthToVessel.Signatures;
  };
  apiName: 'assignBerthToVessel';
  type: 'action';
  unsanitizedApiName: 'assign-berth-to-vessel';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignBerthToVessel: assignBerthToVessel = {
  apiName: 'assignBerthToVessel',
  type: 'action',
  unsanitizedApiName: 'assign-berth-to-vessel',
  osdkMetadata: $osdkMetadata,
};
