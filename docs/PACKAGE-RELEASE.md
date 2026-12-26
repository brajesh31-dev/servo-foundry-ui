# Package and release process

Servo Foundry distributes original browser code and original documentation. Development source previews are public on GitHub Pages, but that does not establish a public package or a production release. The original production plan remains gated by the complete target library, required documentation and actual verification. The currently authorized delivery scope is a separately labelled code-only preview of the 54 existing controls. npm staging is permitted for the two existing scopes; direct npm publication and owner-stage approval are not part of the preview delivery process.

## Package content

Each independently usable component has its own scoped manifest, JavaScript entry, HTML demonstration, CSS, README, original license and where implemented typed declaration/tested consumer examples. The umbrella manifest exports separate component paths. Review the actual manifest and tarball rather than assuming contents from the filesystem. A package's private flag stays true during development. Do not include screenshots, fan art, other media, credential files, unrelated archives, build caches or private data in code-only package archives.

Use from the repository root:

```sh
npm pack ./example-component --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/generated-archive.tgz
node tools/verify-pack.cjs
```

Replace example-component with an actual registered folder. The verifier builds local archives, checks the expected entries and license, prevents standalone media files, installs into isolated temporary projects and checks the installed manifest and entry. Manifests require no production dependencies. Development-only browser/compiler dependencies are pinned within the hosted workflow and must not be copied into package runtime contents.

## Release checklist

1. Confirm the real registry inventory equals the authorized target, each component is independent and functional, and the published Pages gallery matches the intended source.
2. Confirm exact source head and all interaction, declaration, artifact and offline archive checks; inspect the actual CodeQL and dependency alert state.
3. Review each package's files, actual contents, exports, declarations where present, original code MIT license and authoring provenance. Never redistribute unreviewed third-party art or audio.
4. Prepare a specific version, record changelog and intended package scope. Make any manifest and release workflow changes explicitly and separately, including the GitHub Packages registry destination, not npm public.
5. Run the full gate from the exact release candidate before any registry request. Build archives, inspect the file inventory and record checksums.
6. Publish original code-only packages with the approved GitHub registry permissions. Verify actual per-package version, visibility and download/install path. If a package fails or has an uncertain outcome, inspect it and preserve the receipt; don't publish a duplicate or use an alternate registry.
7. Create a meaningful GitHub release with exact source reference, reviewed release assets, archive checksums, current Pages link, known limitations and actual test evidence. Verify the release and registry independently.

## Consumer registry configuration

Only after an actual GitHub package is published, use the scope-specific GitHub Packages registry mapping in the consumer's own npm configuration and a properly authorized credential where the service requires one. Do not commit access tokens, display tokens in logs, store credentials in public files, or require a consumer to disable registry/transport safeguards. Public visibility and installation authorization must be checked on the actual service. Until publication is verified, advertise only local pack/install commands.

Do not silently count a prepared name, private manifest, uploaded artifact or GitHub Pages preview as a registry package or GitHub release. The owner may release the verified candidate through the ordinary GitHub workflow after the target and checks are met.

## Read-only release readiness workflow

The [release readiness workflow](../.github/workflows/release-readiness.yml) is manually dispatched on the main branch using an exact reviewed commit SHA and semantic version. It has no package or release write permission. The [preflight](../tools/release-preflight.cjs) fails when the target inventory is incomplete, a component remains pending, required component developer files are missing, or the 600-file target is not met. It also checks the main revision's actual successful Pages workflow before preparing artifacts. The [offline archive builder](../tools/build-release-archives.cjs) copies reviewed manifest content to an isolated staging directory, sets the release version and GitHub Packages destination there, builds and installs each code-only archive offline, and writes a checksum receipt. The resulting workflow artifact is evidence for inspection, not a package publication. Review archive contents and actual security findings; the final publication operation is separate and must target the exact examined versions.

GitHub's [npm registry documentation](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry) explains authentication, package visibility and associating a package with a repository. Verify every package's actual visibility after publication; an uploaded archive or public repository alone does not prove public package access.

## Guarded GitHub Packages and GitHub release publication

The historical 50-control production workflow predates the revised 167-control roadmap and still fails closed when checking the different current inventory. It is not a valid shortcut for a preview. For a future complete production release, the manually dispatched [package publication workflow](../.github/workflows/package-publication.yml) requires an exact verified main SHA, an explicit version, and an affirmative code-only input. It uses the GitHub workflow token only inside the registry job. The [publisher](../tools/publish-release-archives.cjs) uses only https://npm.pkg.github.com, verifies each archive against its receipt, checks existing version integrity instead of automatically republishing, installs each exact version through the authorized GitHub registry, and records incremental results. If a lookup or publication result is uncertain, the operation stops rather than switching registries or blindly retrying. It does not claim public visibility from a successful authenticated installation.

The manually dispatched [GitHub release workflow](../.github/workflows/github-release.yml) separately requires the exact successful package-publication workflow receipt, an identical rebuilt archive set and the repository's actual public package visibility metadata. The [visibility verifier](../tools/verify-public-release.cjs) will not create the release receipt unless all 51 package names (50 components plus umbrella) are public and the recorded installed integrity and SHA-256 match the rebuilt exact archive. The resulting versioned GitHub release links the exact source and test history, and includes the code-only archive checksums and public-visibility proof. It stops if a release lookup is uncertain or a release already exists.

GitHub's [package visibility documentation](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry) states that visibility and linked-repository access can differ; [the package metadata API](https://docs.github.com/en/rest/packages/packages) provides visibility information. Verify public visibility rather than asserting it. Both publication workflows remain unrun while any required source, documentation, verification or visibility is incomplete.


## Independent 54-control preview delivery scope

The public gallery contains 54 actual registered controls. The historical production workflows remain separate from preview work; none should be dispatched merely because the gallery is live. The 167-control roadmap remains unchanged. An independently tested preview may be built only after every currently included control has meaningful developer documentation and verified runtime behavior. The approved distribution request is for the original existing code, not for creating more controls.

| Delivery surface | Planned preview result | Required evidence |
| --- | --- | --- |
| GitHub Packages | One umbrella plus 54 independent packages | Exact archive inventory, verified code, public visibility |
| GitHub Releases | One named umbrella preview and 54 named individual component previews | Exact tag revision, actual archive, evidence, SHA-256 |
| npm personal | 55 stages in the existing personal scope | Matching staged version, archive hash, registry validation |
| npm organization | 55 stages in the existing organization scope | Matching stage IDs, archive hash, registry validation |
| jsDelivr (GitHub-backed) | 54 pinned runtime module links | Direct byte comparison against the exact Git commit |
| npm-backed CDN | Only after owner-approved public npm versions exist | Separate public registry and CDN verification |

The exact package names derive from the verified development manifests. See the [preview delivery matrix](DELIVERY-MATRIX.md) for the full package and release directory. Scope changes for preview archives must take place in isolated output directories; the committed manifests stay private. The no-dependency standalone JavaScript entry and its declaration are checked against source bytes. Package documentation should identify the actual scoped name and exact preview version, with no assumption that a prepared archive is public.

~~~mermaid
flowchart TD
    A[Exact 54-control source] --> B[Runtime and browser verification]
    A --> C[Documentation and type verification]
    B --> D[Verified Pages]
    C --> E[Code-only archive inventory and offline consumers]
    D --> E
    E --> F[GitHub Packages and named prereleases]
    E --> G[Personal and organization npm stages]
    G --> H[Owner approval required for public npm]
    A --> I[Immutable GitHub CDN byte checks]
~~~

Only authored software and relevant documentation belong in registry packages. Servo Foundry's original graphics are procedural vector rendering in the runtime, rather than separate copied illustrations or external media. The gallery's independent artwork is deliberately excluded under the [source and media notice](../NOTICE.md). No audio files, external images, gallery files, caches or credentials are allowed. A staged registry record is not a live public npm version: the maintainer must independently approve it according to npm's ordinary authentication and stage review requirements. No direct public npm publishing or registry-security change is in scope.


## Verified preview delivery checkpoint

The independently verified code-only preview v0.0.1 uses exact source 4f2135b1c64e9df8488af64d581f0e4f6210cead. The [successful preview workflow](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51902154134) published one umbrella plus 54 independent GitHub Packages, and created 55 versioned prereleases. All package names were confirmed in the public visibility-filtered [registry inventory](https://github.com/brajesh31-dev?tab=packages&repo_name=servo-foundry-ui) and each release archive and evidence digest matched the independent local rebuild. 165 package variants and 324 installed module resolutions passed, including declarations. Each runtime file matched a pinned GitHub-backed jsDelivr resource. 110 exact hash-verified npm stage submissions (55 per scope); registry validation and separate owner approval are required before public npm availability. Direct npm publication and owner approval are intentionally outside this workflow. The historical production gate remains separate and the 167-control roadmap is unchanged.
