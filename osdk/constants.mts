export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-chn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chnmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Chn" as const;
export const ONTOLOGY_DISPLAY_NAME = "China Public-Sector Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for independent public-sector market-entry and procurement-compliance governance of an operator entering Chinese public contracts under CCGP, Government Procurement Law, and USCC frameworks." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/chn-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "ProcurementRegulation": "regulationId",
  "CompliancePhase": "phaseId",
  "ComplianceFinding": "findingId",
  "RegionalCultureRecord": "cultureRecordId",
  "GovernanceDirective": "directiveId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  },
  "initiate-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "record-compliance-finding": {
    "objectType": "ComplianceFinding",
    "primaryKey": "findingId"
  },
  "resolve-compliance-finding": {
    "objectType": "ComplianceFinding",
    "primaryKey": "findingId"
  },
  "issue-governance-directive": {
    "objectType": "GovernanceDirective",
    "primaryKey": "directiveId"
  },
  "catalog-regional-culture": {
    "objectType": "RegionalCultureRecord",
    "primaryKey": "cultureRecordId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
