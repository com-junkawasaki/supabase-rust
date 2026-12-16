export const REPO_FULL_NAME = "com-junkawasaki/supabase-rust" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-supabase-rust-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.supabaserustontology" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiSupabaseRust" as const;
export const ONTOLOGY_DISPLAY_NAME = "Supabase Rust Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology modeling the crate architecture, service modules, and integration surfaces of the supabase-rust library workspace." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "supabaseRustOntologyToRepositoryAnchor",
    "fromObject": "WorkspaceCrate",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "supabaseRustOntologyToCanonicalParent",
    "fromObject": "WorkspaceCrate",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 10 as const;
export const SDK_PACKAGE_NAME = "@itonami/supabase-rust-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkspaceCrate": "entityId",
  "ServiceModule": "entityId",
  "IntegrationSurface": "entityId",
  "ExampleProgram": "entityId",
  "SharedDependency": "entityId",
  "CompatibilityRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-workspace-crate": {
    "objectType": "WorkspaceCrate",
    "primaryKey": "entityId"
  },
  "update-compatibility-status": {
    "objectType": "CompatibilityRecord",
    "primaryKey": "entityId"
  },
  "flag-integration-surface": {
    "objectType": "IntegrationSurface",
    "primaryKey": "entityId"
  },
  "validate-example-program": {
    "objectType": "ExampleProgram",
    "primaryKey": "entityId"
  },
  "audit-shared-dependency": {
    "objectType": "SharedDependency",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
