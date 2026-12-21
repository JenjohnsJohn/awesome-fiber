# Awesome Fiber

A practical, tested guide to building Go APIs with Fiber.

> This is an independent learning resource, not an official project of the framework or language maintainers.

## Who this is for

Go developers considering Fiber for latency-sensitive HTTP applications.

## Decision notes

- A compact routing and middleware API supports quick service prototypes.
- Built-in middleware covers common HTTP concerns.
- `app.Test` exercises handlers without opening a network listener.

## Practical exercise

Create a small task API with grouped routes, validation, a central error handler, and request timing. Test success, malformed input, missing resources, and middleware ordering with `app.Test`.

### Review checklist

- [ ] Inputs are validated at the transport boundary.
- [ ] Error responses are intentional and covered by tests.
- [ ] Framework-specific state does not leak into the domain layer without a reason.
- [ ] Shutdown, timeouts, logging, and sensitive-data handling are documented.
- [ ] A small load test reflects the expected payload and middleware stack.

## Curated official resources

| Resource | Link |
|---|---|
| Fiber documentation | [Open](https://docs.gofiber.io/) |
| Application API | [Open](https://docs.gofiber.io/api/app/) |
| Testing patterns | [Open](https://docs.gofiber.io/blog/fiber-v3-testing-patterns/) |
| Fiber source | [Open](https://github.com/gofiber/fiber) |

The machine-readable version is in [resources.json](resources.json). Each entry records why it belongs in the path and when it was last reviewed.

## Verify the directory

Requires Node.js 20 or newer. No packages are installed and the check does not make network requests.

```bash
npm test
```

The test checks the resource schema, unique HTTPS URLs, README coverage, project-specific notes, and required community files.

## Limitations

- Fiber uses fasthttp semantics; do not assume every net/http pattern transfers unchanged.
- Prefork and shared state require deliberate deployment design.
- Benchmarks are meaningful only when they model your middleware and payloads.
- Links are curated, not mirrored; upstream pages can move between review cycles.
- Inclusion is based on practical usefulness and official provenance, not sponsorship.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) for link and content proposals. Please use [SECURITY.md](SECURITY.md) for private vulnerability reports. This project follows the [Contributor Covenant](CODE_OF_CONDUCT.md).

## License

MIT © 2026 Jen Johns John. See [LICENSE](LICENSE).
