# Developer quick start

## Prerequisites

Use the Node.js version declared by the repository's `.nvmrc` or toolchain configuration, and the package manager version declared by the workspace. For the private Titan monorepo, follow its workspace setup instructions and access policy.

## Working safely

1. Clone only repositories you are authorized to access.
2. Install dependencies from the committed lockfile using the repository's documented frozen-lockfile mode.
3. Read the package README and CI workflow before running scripts.
4. Run lint, type-check, unit tests, and build before submitting changes.
5. Never commit credentials, device secrets, customer artwork, production data, or generated signing material.
6. Keep hardware integration tests isolated from production devices unless an approved test plan is in place.

## SDK status

The SDK currently exposes a substantial set of TypeScript data contracts. A complete runtime client and stable, published service contract are separate implementation work. Check the SDK package documentation and service API definitions before relying on a method being available.
