export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7500" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-750-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.vetopscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7500" as const;
export const ONTOLOGY_DISPLAY_NAME = "Veterinary Practice Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for back-office operations coordination in veterinary practices, governing the proposal-advise-govern-decide-commit pipeline through structured oversight." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/vetops-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TreatmentProposal": "entityId",
  "GovernanceDecision": "entityId",
  "AdvisorOpinion": "entityId",
  "PracticeFacility": "entityId",
  "AuditLedgerEntry": "entityId",
  "CoordinationPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-treatment-proposal": {
    "objectType": "TreatmentProposal",
    "primaryKey": "entityId"
  },
  "issue-advisor-opinion": {
    "objectType": "AdvisorOpinion",
    "primaryKey": "entityId"
  },
  "render-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "activate-coordination-phase": {
    "objectType": "CoordinationPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
