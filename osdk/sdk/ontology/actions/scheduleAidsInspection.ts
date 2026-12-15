import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleAidsInspection {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    facilityId: {
      displayName: 'FacilityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    facilityType: {
      displayName: 'FacilityType';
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
    inspectionResult: {
      displayName: 'InspectionResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastInspectionTimestamp: {
      displayName: 'LastInspectionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    maintenanceDueDate: {
      displayName: 'MaintenanceDueDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    roboticsAssisted: {
      displayName: 'RoboticsAssisted';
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
  };

  /**
   * Schedules a robotics-assisted inspection for an aids-to-navigation facility, updating the maintenance due date and inspection result upon completion.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityId: ActionParam.PrimitiveType<'string'>;

    readonly facilityType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionResult: ActionParam.PrimitiveType<'string'>;

    readonly lastInspectionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly maintenanceDueDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly roboticsAssisted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedules a robotics-assisted inspection for an aids-to-navigation facility, updating the maintenance due date and inspection result upon completion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleAidsInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleAidsInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedules a robotics-assisted inspection for an aids-to-navigation facility, updating the maintenance due date and inspection result upon completion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityId
 * @param {ActionParam.PrimitiveType<"string">} facilityType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inspectionResult
 * @param {ActionParam.PrimitiveType<"timestamp">} lastInspectionTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [maintenanceDueDate]
 * @param {ActionParam.PrimitiveType<"boolean">} [roboticsAssisted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleAidsInspection extends ActionDefinition<scheduleAidsInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleAidsInspection';
    description: 'Schedules a robotics-assisted inspection for an aids-to-navigation facility, updating the maintenance due date and inspection result upon completion.';
    displayName: 'Schedule Aids-to-Navigation Inspection';
    modifiedEntities: {
      AidsToNavigationFacility: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleAidsInspection.ParamsDefinition;
    rid: 'ri.action.schedule-aids-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-aids-inspection';

    signatures: scheduleAidsInspection.Signatures;
  };
  apiName: 'scheduleAidsInspection';
  type: 'action';
  unsanitizedApiName: 'schedule-aids-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleAidsInspection: scheduleAidsInspection = {
  apiName: 'scheduleAidsInspection',
  type: 'action',
  unsanitizedApiName: 'schedule-aids-inspection',
  osdkMetadata: $osdkMetadata,
};
