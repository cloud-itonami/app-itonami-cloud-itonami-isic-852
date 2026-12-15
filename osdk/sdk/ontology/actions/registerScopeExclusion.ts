import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerScopeExclusion {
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
    enforcedSince: {
      displayName: 'EnforcedSince';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    excludedCategory: {
      displayName: 'ExcludedCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isPermanent: {
      displayName: 'IsPermanent';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ruleVersion: {
      displayName: 'RuleVersion';
      multiplicity: false;
      nullable: true;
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
   * Registers a permanent, un-overridable scope exclusion rule that blocks a specific category of operations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcedSince: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly excludedCategory: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPermanent: ActionParam.PrimitiveType<'boolean'>;

    readonly ruleVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a permanent, un-overridable scope exclusion rule that blocks a specific category of operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerScopeExclusion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerScopeExclusion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a permanent, un-overridable scope exclusion rule that blocks a specific category of operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enforcedSince
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} excludedCategory
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPermanent
 * @param {ActionParam.PrimitiveType<"integer">} [ruleVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerScopeExclusion extends ActionDefinition<registerScopeExclusion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerScopeExclusion';
    description: 'Registers a permanent, un-overridable scope exclusion rule that blocks a specific category of operations.';
    displayName: 'Register Scope Exclusion';
    modifiedEntities: {
      ScopeExclusionRule: {
        created: true;
        modified: false;
      };
    };
    parameters: registerScopeExclusion.ParamsDefinition;
    rid: 'ri.action.register-scope-exclusion';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-scope-exclusion';

    signatures: registerScopeExclusion.Signatures;
  };
  apiName: 'registerScopeExclusion';
  type: 'action';
  unsanitizedApiName: 'register-scope-exclusion';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerScopeExclusion: registerScopeExclusion = {
  apiName: 'registerScopeExclusion',
  type: 'action',
  unsanitizedApiName: 'register-scope-exclusion',
  osdkMetadata: $osdkMetadata,
};
