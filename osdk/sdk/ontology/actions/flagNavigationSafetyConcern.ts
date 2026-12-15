import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagNavigationSafetyConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concernId: {
      displayName: 'ConcernId';
      multiplicity: false;
      nullable: false;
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
    facilityId: {
      displayName: 'FacilityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    locationCoordinates: {
      displayName: 'LocationCoordinates';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportedByOperatorId: {
      displayName: 'ReportedByOperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportTimestamp: {
      displayName: 'ReportTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    resolved: {
      displayName: 'Resolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Creates a new navigation safety concern record with severity classification per the incident-severity DMN, assigned to the reporting qualified operator.
   */
  export interface Params {
    readonly concernId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly locationCoordinates: ActionParam.PrimitiveType<'string'>;

    readonly reportedByOperatorId: ActionParam.PrimitiveType<'string'>;

    readonly reportTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly resolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new navigation safety concern record with severity classification per the incident-severity DMN, assigned to the reporting qualified operator.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagNavigationSafetyConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagNavigationSafetyConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new navigation safety concern record with severity classification per the incident-severity DMN, assigned to the reporting qualified operator.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} concernId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [facilityId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} locationCoordinates
 * @param {ActionParam.PrimitiveType<"string">} reportedByOperatorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [resolved]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagNavigationSafetyConcern extends ActionDefinition<flagNavigationSafetyConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagNavigationSafetyConcern';
    description: 'Creates a new navigation safety concern record with severity classification per the incident-severity DMN, assigned to the reporting qualified operator.';
    displayName: 'Flag Navigation Safety Concern';
    modifiedEntities: {
      NavigationSafetyConcern: {
        created: true;
        modified: false;
      };
    };
    parameters: flagNavigationSafetyConcern.ParamsDefinition;
    rid: 'ri.action.flag-navigation-safety-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-navigation-safety-concern';

    signatures: flagNavigationSafetyConcern.Signatures;
  };
  apiName: 'flagNavigationSafetyConcern';
  type: 'action';
  unsanitizedApiName: 'flag-navigation-safety-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagNavigationSafetyConcern: flagNavigationSafetyConcern = {
  apiName: 'flagNavigationSafetyConcern',
  type: 'action',
  unsanitizedApiName: 'flag-navigation-safety-concern',
  osdkMetadata: $osdkMetadata,
};
