import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantNavigationClearance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clearanceEntryId: {
      displayName: 'ClearanceEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    concernId: {
      displayName: 'ConcernId';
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
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionTimestamp: {
      displayName: 'DecisionTimestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    immutable: {
      displayName: 'Immutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorSignatureId: {
      displayName: 'OperatorSignatureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relatedConcernId: {
      displayName: 'RelatedConcernId';
      multiplicity: false;
      nullable: true;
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
   * Records an immutable audit-ledger entry for a navigation clearance decision, requiring qualified operator identity verification and linking to relevant safety concerns.
   */
  export interface Params {
    readonly clearanceEntryId: ActionParam.PrimitiveType<'string'>;

    readonly concernId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly decisionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly immutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorSignatureId: ActionParam.PrimitiveType<'string'>;

    readonly relatedConcernId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an immutable audit-ledger entry for a navigation clearance decision, requiring qualified operator identity verification and linking to relevant safety concerns.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantNavigationClearance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantNavigationClearance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an immutable audit-ledger entry for a navigation clearance decision, requiring qualified operator identity verification and linking to relevant safety concerns.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} clearanceEntryId
 * @param {ActionParam.PrimitiveType<"string">} [concernId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"timestamp">} decisionTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [immutable]
 * @param {ActionParam.PrimitiveType<"string">} operatorSignatureId
 * @param {ActionParam.PrimitiveType<"string">} [relatedConcernId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface grantNavigationClearance extends ActionDefinition<grantNavigationClearance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantNavigationClearance';
    description: 'Records an immutable audit-ledger entry for a navigation clearance decision, requiring qualified operator identity verification and linking to relevant safety concerns.';
    displayName: 'Grant Navigation Clearance';
    modifiedEntities: {
      NavigationClearanceHistory: {
        created: true;
        modified: false;
      };
    };
    parameters: grantNavigationClearance.ParamsDefinition;
    rid: 'ri.action.grant-navigation-clearance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-navigation-clearance';

    signatures: grantNavigationClearance.Signatures;
  };
  apiName: 'grantNavigationClearance';
  type: 'action';
  unsanitizedApiName: 'grant-navigation-clearance';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantNavigationClearance: grantNavigationClearance = {
  apiName: 'grantNavigationClearance',
  type: 'action',
  unsanitizedApiName: 'grant-navigation-clearance',
  osdkMetadata: $osdkMetadata,
};
