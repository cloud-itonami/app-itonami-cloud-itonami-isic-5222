import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace bookPilotageService {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedPilotId: {
      displayName: 'AssignedPilotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bookingId: {
      displayName: 'BookingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bookingStatus: {
      displayName: 'BookingStatus';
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
    feeAmount: {
      displayName: 'FeeAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestedStartTimestamp: {
      displayName: 'RequestedStartTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requestedVesselImo: {
      displayName: 'RequestedVesselImo';
      multiplicity: false;
      nullable: false;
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
   * Initiates a pilotage booking for a vessel, validating the vessel's IMO number and checking berth availability before confirming the request.
   */
  export interface Params {
    readonly assignedPilotId: ActionParam.PrimitiveType<'string'>;

    readonly bookingId: ActionParam.PrimitiveType<'string'>;

    readonly bookingStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feeAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requestedStartTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly requestedVesselImo: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a pilotage booking for a vessel, validating the vessel's IMO number and checking berth availability before confirming the request.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: bookPilotageService.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<bookPilotageService.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a pilotage booking for a vessel, validating the vessel's IMO number and checking berth availability before confirming the request.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedPilotId
 * @param {ActionParam.PrimitiveType<"string">} bookingId
 * @param {ActionParam.PrimitiveType<"string">} [bookingStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [feeAmount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} requestedStartTimestamp
 * @param {ActionParam.PrimitiveType<"string">} requestedVesselImo
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface bookPilotageService extends ActionDefinition<bookPilotageService.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'bookPilotageService';
    description: "Initiates a pilotage booking for a vessel, validating the vessel's IMO number and checking berth availability before confirming the request.";
    displayName: 'Book Pilotage Service';
    modifiedEntities: {
      PilotageBooking: {
        created: true;
        modified: false;
      };
    };
    parameters: bookPilotageService.ParamsDefinition;
    rid: 'ri.action.book-pilotage-service';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'book-pilotage-service';

    signatures: bookPilotageService.Signatures;
  };
  apiName: 'bookPilotageService';
  type: 'action';
  unsanitizedApiName: 'book-pilotage-service';
  osdkMetadata: typeof $osdkMetadata;
}

export const bookPilotageService: bookPilotageService = {
  apiName: 'bookPilotageService',
  type: 'action',
  unsanitizedApiName: 'book-pilotage-service',
  osdkMetadata: $osdkMetadata,
};
