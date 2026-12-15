import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueAdvisorOpinion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisedAt: {
      displayName: 'AdvisedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    opinionId: {
      displayName: 'OpinionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalRef: {
      displayName: 'ProposalRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recommendation: {
      displayName: 'Recommendation';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Records a structured advisory opinion against a pending treatment proposal.
   */
  export interface Params {
    readonly advisedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly confidenceLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly opinionId: ActionParam.PrimitiveType<'string'>;

    readonly proposalRef: ActionParam.PrimitiveType<'string'>;

    readonly recommendation?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a structured advisory opinion against a pending treatment proposal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueAdvisorOpinion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueAdvisorOpinion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a structured advisory opinion against a pending treatment proposal.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [advisedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [confidenceLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} opinionId
 * @param {ActionParam.PrimitiveType<"string">} proposalRef
 * @param {ActionParam.PrimitiveType<"string">} [recommendation]
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueAdvisorOpinion extends ActionDefinition<issueAdvisorOpinion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueAdvisorOpinion';
    description: 'Records a structured advisory opinion against a pending treatment proposal.';
    displayName: 'Issue Advisor Opinion';
    modifiedEntities: {
      AdvisorOpinion: {
        created: true;
        modified: false;
      };
    };
    parameters: issueAdvisorOpinion.ParamsDefinition;
    rid: 'ri.action.issue-advisor-opinion';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-advisor-opinion';

    signatures: issueAdvisorOpinion.Signatures;
  };
  apiName: 'issueAdvisorOpinion';
  type: 'action';
  unsanitizedApiName: 'issue-advisor-opinion';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueAdvisorOpinion: issueAdvisorOpinion = {
  apiName: 'issueAdvisorOpinion',
  type: 'action',
  unsanitizedApiName: 'issue-advisor-opinion',
  osdkMetadata: $osdkMetadata,
};
