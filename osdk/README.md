<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/supabase-rust — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-supabase-rust-v1`
- **Display Name**: Supabase Rust Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `supabaseRustOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `supabaseRustOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 10 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `WorkspaceCrate` (PK: `entityId`) — A Rust crate within the supabase-rust workspace, representing a service module or example package.
- `ServiceModule` (PK: `entityId`) — A logical service boundary within the library (auth, postgrest, realtime, storage, functions, migration).
- `IntegrationSurface` (PK: `entityId`) — An external integration point or API boundary exposed by a service module, such as a REST endpoint or WebSocket channel.
- `ExampleProgram` (PK: `entityId`) — A runnable example demonstrating usage of a specific service module within the supabase-rust library.
- `SharedDependency` (PK: `entityId`) — A workspace-level dependency declared in the root Cargo.toml and shared across multiple crates.
- `CompatibilityRecord` (PK: `entityId`) — A record tracking the compatibility status of a service module against the supabase-js reference implementation.
