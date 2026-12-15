export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-852" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-852-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.secondaryeducationcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic852" as const;
export const ONTOLOGY_DISPLAY_NAME = "Secondary Education Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed coordination ontology for ISIC Rev.4 class 852 secondary education institutions, modelling student records, operational proposals, governor oversight decisions, and staged rollout phases." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/secondary-education-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StudentRecord": "entityId",
  "CoordinationProposal": "entityId",
  "GovernorDecision": "entityId",
  "RolloutPhase": "entityId",
  "AuditLedgerEntry": "entityId",
  "ScopeExclusionRule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-coordination-proposal": {
    "objectType": "CoordinationProposal",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "activate-rollout-phase": {
    "objectType": "RolloutPhase",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "register-scope-exclusion": {
    "objectType": "ScopeExclusionRule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
