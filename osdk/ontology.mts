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

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An already-incorporated commercial operator seeking entry into Chinese public-sector procurement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    incorporationDate: ts(),
    domesticEntityStatus: bool(),
    usccCode: str(),
    registeredCapital: dbl(),
    directiveId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegulation = defineObject({
  apiName: "ProcurementRegulation",
  displayName: "Procurement Regulation",
  pluralDisplayName: "Procurement Regulations",
  description: "A statutory or regulatory instrument governing public-sector procurement in China.",
  primaryKeyPropertyApiName: "regulationId",
  titlePropertyApiName: "regulationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    regulationId: str(),
    regulationName: str(),
    issuingAuthority: str(),
    effectiveDate: ts(),
    isAmended: bool(),
    scopeLevel: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A discrete phase in the market-entry compliance lifecycle for an operator.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    isHardGate: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFinding = defineObject({
  apiName: "ComplianceFinding",
  displayName: "Compliance Finding",
  pluralDisplayName: "Compliance Findings",
  description: "A specific finding or deficiency identified during compliance assessment.",
  primaryKeyPropertyApiName: "findingId",
  titlePropertyApiName: "findingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    findingId: str(),
    findingCode: str(),
    severity: str(),
    detectedAt: ts(),
    isResolved: bool(),
    remediationDeadline: ts(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionalCultureRecord = defineObject({
  apiName: "RegionalCultureRecord",
  displayName: "Regional Culture Record",
  pluralDisplayName: "Regional Culture Records",
  description: "A catalog entry for a regional cultural attribute of China (national dishes, protected products, crafts, festivals, heritage sites).",
  primaryKeyPropertyApiName: "cultureRecordId",
  titlePropertyApiName: "cultureRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cultureRecordId: str(),
    category: str(),
    nameZh: str(),
    nameEn: str(),
    regionCode: str(),
    isProtected: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDirective = defineObject({
  apiName: "GovernanceDirective",
  displayName: "Governance Directive",
  pluralDisplayName: "Governance Directives",
  description: "A directive issued by the market-entry compliance governor to control actor behavior.",
  primaryKeyPropertyApiName: "directiveId",
  titlePropertyApiName: "directiveId",
  implementsInterfaces: interfaceMapping,
  properties: {
    directiveId: str(),
    directiveType: str(),
    issuedAt: ts(),
    isActive: bool(),
    rationale: str(),
    expiresAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasCompliancePhase = defineLink({
  apiName: "operatorHasCompliancePhase",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "compliancePhases",
      displayName: "compliancePhases",
      pluralDisplayName: "compliancePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompliancePhaseHasFinding = defineLink({
  apiName: "compliancePhaseHasFinding",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "findings",
      displayName: "findings",
      pluralDisplayName: "findings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFinding,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkCompliancePhaseGovernedByRegulation = defineLink({
  apiName: "compliancePhaseGovernedByRegulation",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "governingRegulations",
      displayName: "governingRegulations",
      pluralDisplayName: "governingRegulations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegulation,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkGovernanceDirectiveTargetsOperator = defineLink({
  apiName: "governanceDirectiveTargetsOperator",
  one: {
    object: objGovernanceDirective,
    metadata: {
      apiName: "targetedOperators",
      displayName: "targetedOperators",
      pluralDisplayName: "targetedOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorEntity,
    metadata: {
      apiName: "directives",
      displayName: "directives",
      pluralDisplayName: "directives",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "directiveId",
});

export const linkOperatorHasCultureRecord = defineLink({
  apiName: "operatorHasCultureRecord",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "cultureRecords",
      displayName: "cultureRecords",
      pluralDisplayName: "cultureRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegionalCultureRecord,
    metadata: {
      apiName: "operators",
      displayName: "operators",
      pluralDisplayName: "operators",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterOperatorEntity = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "register-operator-entity",
  displayName: "Register Operator Entity",
  description: "Create or update an operator entity record with incorporation and USCC details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    incorporationDate: reqTs(),
    domesticEntityStatus: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "initiate-compliance-phase",
  displayName: "Initiate Compliance Phase",
  description: "Start a new compliance phase for an operator, enforcing hard-gate prerequisites.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceFinding = defineCreateObjectAction({
  objectType: objComplianceFinding,
  apiName: "record-compliance-finding",
  displayName: "Record Compliance Finding",
  description: "Log a compliance deficiency detected during phase assessment.",
  status: "active",
  parameterConfiguration: {
    findingId: reqStr(),
    findingCode: reqStr(),
    severity: reqStr(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveComplianceFinding = defineCreateObjectAction({
  objectType: objComplianceFinding,
  apiName: "resolve-compliance-finding",
  displayName: "Resolve Compliance Finding",
  description: "Mark a compliance finding as resolved after remediation.",
  status: "active",
  parameterConfiguration: {
    findingId: reqStr(),
    findingCode: reqStr(),
    severity: reqStr(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernanceDirective = defineCreateObjectAction({
  objectType: objGovernanceDirective,
  apiName: "issue-governance-directive",
  displayName: "Issue Governance Directive",
  description: "Emit a governor directive to allow, block, escalate, or review an operator's market-entry posture.",
  status: "active",
  parameterConfiguration: {
    directiveId: reqStr(),
    directiveType: reqStr(),
    issuedAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogRegionalCulture = defineCreateObjectAction({
  objectType: objRegionalCultureRecord,
  apiName: "catalog-regional-culture",
  displayName: "Catalog Regional Culture",
  description: "Add or update a regional cultural attribute entry in the China culture catalog.",
  status: "active",
  parameterConfiguration: {
    cultureRecordId: reqStr(),
    category: reqStr(),
    nameZh: reqStr(),
    nameEn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
