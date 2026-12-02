# Plugin security requirements

Plugins are executable, untrusted extensions. A manifest is metadata; it is not a security boundary.

## Required controls before third-party execution

- Validate manifests against the versioned plugin schema and reject unknown capabilities.
- Verify package digests and publisher signatures against trusted, revocable keys.
- Require explicit user or administrator approval for requested permissions.
- Grant only the intersection of requested permissions, user approval, and host policy.
- Execute third-party code out of process or in a hardened sandbox with a narrow RPC interface.
- Keep device credentials, signing keys, application tokens, and unrestricted filesystem access out of plugin processes.
- Enforce resource limits, API compatibility, timeouts, and cancellation.
- Audit installation, permission changes, activation, updates, and failures.
- Re-verify integrity before activation and after updates.

## Safe defaults

No declared capability should be granted automatically. Missing or invalid signatures must fail closed for packages that require publisher verification. Unknown API versions, path traversal, symlinks escaping the package root, and malformed manifests must be rejected.

## Current status

The public `titan-plugins` repository contains a v1 manifest schema and contract documentation. That does not mean the host runtime, package verifier, permission manager, sandbox, or registry has been implemented. Treat third-party plugin execution as unsupported until those controls are present and tested end-to-end.
