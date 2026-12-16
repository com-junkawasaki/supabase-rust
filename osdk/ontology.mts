import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWorkspaceCrate = defineObject({
  apiName: "WorkspaceCrate",
  displayName: "Workspace Crate",
  pluralDisplayName: "Workspace Crates",
  description: "A Rust crate within the supabase-rust workspace, representing a service module or example package.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crateName: str(),
    crateVersion: str(),
    isWorkspaceMember: bool(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceModule = defineObject({
  apiName: "ServiceModule",
  displayName: "Service Module",
  pluralDisplayName: "Service Modules",
  description: "A logical service boundary within the library (auth, postgrest, realtime, storage, functions, migration).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    compatibilityStatus: str(),
    apiCoveragePercent: dbl(),
    hasIntegrationTests: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntegrationSurface = defineObject({
  apiName: "IntegrationSurface",
  displayName: "Integration Surface",
  pluralDisplayName: "Integration Surfaces",
  description: "An external integration point or API boundary exposed by a service module, such as a REST endpoint or WebSocket channel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surfaceName: str(),
    protocolType: str(),
    isPublicApi: bool(),
    createdDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExampleProgram = defineObject({
  apiName: "ExampleProgram",
  displayName: "Example Program",
  pluralDisplayName: "Example Programs",
  description: "A runnable example demonstrating usage of a specific service module within the supabase-rust library.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exampleName: str(),
    sourceFilePath: str(),
    requiresEnvSetup: bool(),
    lastRunDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSharedDependency = defineObject({
  apiName: "SharedDependency",
  displayName: "Shared Dependency",
  pluralDisplayName: "Shared Dependencys",
  description: "A workspace-level dependency declared in the root Cargo.toml and shared across multiple crates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dependencyName: str(),
    versionConstraint: str(),
    featureFlags: str(),
    consumerCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompatibilityRecord = defineObject({
  apiName: "CompatibilityRecord",
  displayName: "Compatibility Record",
  pluralDisplayName: "Compatibility Records",
  description: "A record tracking the compatibility status of a service module against the supabase-js reference implementation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    referenceVersion: str(),
    overallStatus: str(),
    missingApis: str(),
    reviewDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrateProvidesModule = defineLink({
  apiName: "crateProvidesModule",
  one: {
    object: objWorkspaceCrate,
    metadata: {
      apiName: "providedModules",
      displayName: "providedModules",
      pluralDisplayName: "providedModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceModule,
    metadata: {
      apiName: "providingCrates",
      displayName: "providingCrates",
      pluralDisplayName: "providingCrates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModuleExposesSurface = defineLink({
  apiName: "moduleExposesSurface",
  one: {
    object: objServiceModule,
    metadata: {
      apiName: "exposedSurfaces",
      displayName: "exposedSurfaces",
      pluralDisplayName: "exposedSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntegrationSurface,
    metadata: {
      apiName: "exposingModule",
      displayName: "exposingModule",
      pluralDisplayName: "exposingModule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExampleDemonstratesModule = defineLink({
  apiName: "exampleDemonstratesModule",
  one: {
    object: objExampleProgram,
    metadata: {
      apiName: "demonstratedModules",
      displayName: "demonstratedModules",
      pluralDisplayName: "demonstratedModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceModule,
    metadata: {
      apiName: "demonstratingExamples",
      displayName: "demonstratingExamples",
      pluralDisplayName: "demonstratingExamples",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDependencyUsedByCrate = defineLink({
  apiName: "dependencyUsedByCrate",
  one: {
    object: objSharedDependency,
    metadata: {
      apiName: "consumingCrates",
      displayName: "consumingCrates",
      pluralDisplayName: "consumingCrates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkspaceCrate,
    metadata: {
      apiName: "usedDependency",
      displayName: "usedDependency",
      pluralDisplayName: "usedDependency",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordTracksModule = defineLink({
  apiName: "recordTracksModule",
  one: {
    object: objCompatibilityRecord,
    metadata: {
      apiName: "trackedModules",
      displayName: "trackedModules",
      pluralDisplayName: "trackedModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceModule,
    metadata: {
      apiName: "trackingRecord",
      displayName: "trackingRecord",
      pluralDisplayName: "trackingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "supabaseRustOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "supabaseRustOntologyGovernedRecords",
      displayName: "supabaseRustOntologyGovernedRecords",
      pluralDisplayName: "supabaseRustOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkspaceCrate,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "supabaseRustOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "supabaseRustOntologyDomainItems",
      displayName: "supabaseRustOntologyDomainItems",
      pluralDisplayName: "supabaseRustOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkspaceCrate,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterWorkspaceCrate = defineCreateObjectAction({
  objectType: objWorkspaceCrate,
  apiName: "register-workspace-crate",
  displayName: "Register Workspace Crate",
  description: "Registers a new crate into the supabase-rust workspace ontology with version and membership metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crateName: reqStr(),
    crateVersion: reqStr(),
    isWorkspaceMember: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateCompatibilityStatus = defineCreateObjectAction({
  objectType: objCompatibilityRecord,
  apiName: "update-compatibility-status",
  displayName: "Update Compatibility Status",
  description: "Updates the compatibility assessment of a service module against the supabase-js reference implementation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    referenceVersion: reqStr(),
    overallStatus: reqStr(),
    missingApis: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagIntegrationSurface = defineCreateObjectAction({
  objectType: objIntegrationSurface,
  apiName: "flag-integration-surface",
  displayName: "Flag Integration Surface",
  description: "Marks an integration surface as public API or internal, updating its governance classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surfaceName: reqStr(),
    protocolType: reqStr(),
    isPublicApi: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateExampleProgram = defineCreateObjectAction({
  objectType: objExampleProgram,
  apiName: "validate-example-program",
  displayName: "Validate Example Program",
  description: "Runs validation checks on an example program to confirm it compiles and executes against the current library version.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    exampleName: reqStr(),
    sourceFilePath: reqStr(),
    requiresEnvSetup: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuditSharedDependency = defineCreateObjectAction({
  objectType: objSharedDependency,
  apiName: "audit-shared-dependency",
  displayName: "Audit Shared Dependency",
  description: "Audits a workspace-level dependency for version conflicts, security advisories, and consumer impact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dependencyName: reqStr(),
    versionConstraint: reqStr(),
    featureFlags: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
