import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitCoordinationProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effect: {
      displayName: 'Effect';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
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
    isSafetyConcern: {
      displayName: 'IsSafetyConcern';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    payloadSummary: {
      displayName: 'PayloadSummary';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalKind: {
      displayName: 'ProposalKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Creates a new coordination proposal targeting a student record, restricted to the closed allowlist of proposal kinds with :propose effect.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effect: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSafetyConcern?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly payloadSummary?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalKind: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new coordination proposal targeting a student record, restricted to the closed allowlist of proposal kinds with :propose effect.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitCoordinationProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitCoordinationProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new coordination proposal targeting a student record, restricted to the closed allowlist of proposal kinds with :propose effect.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} effect
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSafetyConcern]
 * @param {ActionParam.PrimitiveType<"string">} [payloadSummary]
 * @param {ActionParam.PrimitiveType<"string">} proposalKind
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitCoordinationProposal extends ActionDefinition<submitCoordinationProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitCoordinationProposal';
    description: 'Creates a new coordination proposal targeting a student record, restricted to the closed allowlist of proposal kinds with :propose effect.';
    displayName: 'Submit Coordination Proposal';
    modifiedEntities: {
      CoordinationProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitCoordinationProposal.ParamsDefinition;
    rid: 'ri.action.submit-coordination-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-coordination-proposal';

    signatures: submitCoordinationProposal.Signatures;
  };
  apiName: 'submitCoordinationProposal';
  type: 'action';
  unsanitizedApiName: 'submit-coordination-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitCoordinationProposal: submitCoordinationProposal = {
  apiName: 'submitCoordinationProposal',
  type: 'action',
  unsanitizedApiName: 'submit-coordination-proposal',
  osdkMetadata: $osdkMetadata,
};
