# Architecture and service boundaries

Titan is developed as a set of related applications, native engines, SDK packages, plugins, and supporting services. The private monorepo is the source of truth for proprietary application and engine implementation.

## Architectural layers

- **Desktop applications:** user workflows for production preparation, print, cut, device management, and administration.
- **Native engines:** geometry, boolean operations, offsets, colour, nesting, raster and motion-related capabilities.
- **Service layer:** authentication, jobs, devices, telemetry, colour services, and integration APIs.
- **SDKs:** typed client contracts for external integrations.
- **Plugins:** separately versioned extensions that should interact through a narrow host API.
- **Installer:** distribution and installation of verified release artifacts.
- **Documentation:** public, versioned explanation of supported contracts and operational procedures.

## Trust boundaries

Private source code, production credentials, signing keys, customer data, and proprietary build artifacts must remain within approved private infrastructure. Public repository workflows should build and test only their own public source. Third-party plugins must not execute with unrestricted host privileges.

## Implementation status

The architecture is a map of intended product responsibilities, not a claim that every listed service is production-ready. For any integration, verify the service implementation, API version, authentication requirements, error semantics, and compatibility before depending on it.
