import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitTreatmentProposal {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedCost: {
      displayName: 'EstimatedCost';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    proposalId: {
      displayName: 'ProposalId';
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
    submitterId: {
      displayName: 'SubmitterId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    treatmentSummary: {
      displayName: 'TreatmentSummary';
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
    urgencyLevel: {
      displayName: 'UrgencyLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new treatment proposal and transitions the coordination pipeline to the advise phase.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedCost?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly submitterId: ActionParam.PrimitiveType<'string'>;

    readonly treatmentSummary?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new treatment proposal and transitions the coordination pipeline to the advise phase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitTreatmentProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitTreatmentProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new treatment proposal and transitions the coordination pipeline to the advise phase.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedCost]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"string">} submitterId
 * @param {ActionParam.PrimitiveType<"string">} [treatmentSummary]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [urgencyLevel]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitTreatmentProposal extends ActionDefinition<submitTreatmentProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitTreatmentProposal';
    description: 'Creates a new treatment proposal and transitions the coordination pipeline to the advise phase.';
    displayName: 'Submit Treatment Proposal';
    modifiedEntities: {
      TreatmentProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitTreatmentProposal.ParamsDefinition;
    rid: 'ri.action.submit-treatment-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-treatment-proposal';

    signatures: submitTreatmentProposal.Signatures;
  };
  apiName: 'submitTreatmentProposal';
  type: 'action';
  unsanitizedApiName: 'submit-treatment-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitTreatmentProposal: submitTreatmentProposal = {
  apiName: 'submitTreatmentProposal',
  type: 'action',
  unsanitizedApiName: 'submit-treatment-proposal',
  osdkMetadata: $osdkMetadata,
};
