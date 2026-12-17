import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objTreatmentProposal = defineObject({
  apiName: "TreatmentProposal",
  displayName: "Treatment Proposal",
  pluralDisplayName: "Treatment Proposals",
  description: "A proposed clinical treatment plan submitted by a veterinary practice for governance review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalId: str(),
    submitterId: str(),
    submittedAt: ts(),
    treatmentSummary: str(),
    estimatedCost: dbl(),
    urgencyLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "The structured decision record produced by the Governor after reviewing advisor input.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    proposalRef: str(),
    decisionOutcome: str(),
    decidedAt: ts(),
    governorId: str(),
    rationale: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorOpinion = defineObject({
  apiName: "AdvisorOpinion",
  displayName: "Advisor Opinion",
  pluralDisplayName: "Advisor Opinions",
  description: "Structured advisory input provided by the Advisor phase before governance review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    opinionId: str(),
    proposalRef: str(),
    riskScore: dbl(),
    recommendation: str(),
    advisedAt: ts(),
    confidenceLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeFacility = defineObject({
  apiName: "PracticeFacility",
  displayName: "Practice Facility",
  pluralDisplayName: "Practice Facilitys",
  description: "A veterinary practice facility registered within the coordination system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityId: str(),
    facilityName: str(),
    licenseNumber: str(),
    capacity: int(),
    registeredAt: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the audit ledger capturing state transitions and governance events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    eventType: str(),
    occurredAt: ts(),
    actorId: str(),
    payloadHash: str(),
    verified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinationPhase = defineObject({
  apiName: "CoordinationPhase",
  displayName: "Coordination Phase",
  pluralDisplayName: "Coordination Phases",
  description: "A named phase in the proposal-to-decision pipeline (proposal, advise, govern, decide, commit/hold/escalate).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isActive: bool(),
    timeoutSeconds: int(),
    lastTransitionAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProposalHasAdvisorOpinion = defineLink({
  apiName: "proposalHasAdvisorOpinion",
  one: {
    object: objTreatmentProposal,
    metadata: {
      apiName: "opinions",
      displayName: "opinions",
      pluralDisplayName: "opinions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisorOpinion,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalHasGovernanceDecision = defineLink({
  apiName: "proposalHasGovernanceDecision",
  one: {
    object: objTreatmentProposal,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFacilitySubmitsProposals = defineLink({
  apiName: "facilitySubmitsProposals",
  one: {
    object: objPracticeFacility,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentProposal,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionRecordedInLedger = defineLink({
  apiName: "decisionRecordedInLedger",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseGovernsDecision = defineLink({
  apiName: "phaseGovernsDecision",
  one: {
    object: objCoordinationPhase,
    metadata: {
      apiName: "governedDecisions",
      displayName: "governedDecisions",
      pluralDisplayName: "governedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitTreatmentProposal = defineCreateObjectAction({
  objectType: objTreatmentProposal,
  apiName: "submit-treatment-proposal",
  displayName: "Submit Treatment Proposal",
  description: "Creates a new treatment proposal and transitions the coordination pipeline to the advise phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    submitterId: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueAdvisorOpinion = defineCreateObjectAction({
  objectType: objAdvisorOpinion,
  apiName: "issue-advisor-opinion",
  displayName: "Issue Advisor Opinion",
  description: "Records a structured advisory opinion against a pending treatment proposal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    opinionId: reqStr(),
    proposalRef: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "render-governance-decision",
  displayName: "Render Governance Decision",
  description: "Produces a commit, hold, or escalate decision based on accumulated advisor input.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    proposalRef: reqStr(),
    decisionOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable, hash-verified entry to the audit ledger for any governance event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryId: reqStr(),
    eventType: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateCoordinationPhase = defineCreateObjectAction({
  objectType: objCoordinationPhase,
  apiName: "activate-coordination-phase",
  displayName: "Activate Coordination Phase",
  description: "Transitions the pipeline to the specified phase and enforces timeout constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
