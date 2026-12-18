# CHANGELOG

## Unreleased

### Changed

- **Test helper** – `createLoggerMock` now imports `LoggerAPI` from the public `@art-lib/logger` surface; published under `./test-helpers/*` instead of `./test/helpers/*`.

## 0.0.4

### Tested

- Cover logger buffering, output-mode filtering, and injected writers.

## 0.0.3

### Added

- Add `createLogger()` with `log()` and `setOutputMode()` for buffering messages until the output mode is selected.
- Add `quiet`, `normal`, and `verbose` modes to filter `debug`, `info`, `warning`, and `error` messages.
- Allow injecting a `LogWriter`; default to writing each message to the matching console method.
- Export the `Message`, `MessageLevel`, `OutputMode`, `LoggerOptions`, `LogWriter`, and `LoggerAPI` types.
