# CHANGELOG

**Changelog** for `yini-parser-typescript`.

## Unreleased
- **Added:** Exported `YINI_SPEC_VERSION` so consumers can read the YINI specification snapshot the installed parser targets.

## 2.0.1 - 2026 Dec
- **Security:** Updated dependencies to address a newly discovered critical vulnerability.

## 2.0.0 - 2026 Nov
- **Fixed:** Accept multiline block comments after section headers, including assignments following the comment's closing delimiter on the next logical line.
- Implement parser updates to align with YINI Spec RC7:
  * **Fixed:** Recognize compact inline object members such as `hex:10` as key `hex` and decimal value `10`, while preserving hexadecimal literals in value positions.
  * **Added:** Warn about the deprecated `%` binary prefix in both modes, including lenient concatenation operands; use `0b` instead.
  * **Changed:** Following the current RC.7, `@yini lenient` parsed in strict mode warns and continues strict validation; `@yini strict` parsed in lenient mode remains an error.
  * **Changed:** Duplicate sections produce errors in both modes. Duplicate keys still keep the first value and warn in lenient mode.

- **Fixed:** Regenerated the parser from the updated authoritative grammar to accept compact concatenation such as `"a"+42` and `"a"++42`; separated numeric signs remain invalid.
- **Fixed:** Accept underscore-prefixed section names without marker whitespace and escaped backticks in escaped strings.
- **Fixed:** Reject values moved onto another logical line by block comments and invalid UTF-8 file bytes.
- **Fixed:** Warn on empty values in lenient mode, report misplaced shebang comments in both modes, and identify mixed-line-ending diagnostics with `mixed-line-endings`.
- **Changed:** Integers outside JavaScript's safe integer range are returned as `bigint` to preserve the signed 64-bit YINI range exactly. The test adapter emits them as JSON numbers.
- **Fixed:** Reject signed 64-bit overflow, floating-point underflow to zero, and mixed line endings in strict mode; normalize numeric source spelling in lenient concatenation.
- **Fixed:** Decode escaped backticks in identifiers and accept literal tabs in raw strings.
- **Added:** `E` and `e` prefixes for escaped strings, including triple-quoted strings, as aliases for `C` and `c`.
- **Added:** Command strings using the multiline `command"""` form, with structural indentation removed and literal content preserved.
- **Changed:** Triple-quoted and command strings normalize source `CRLF` and `CR` line endings to `LF`, following the current RC.6x draft. Escape results such as `\r\n` remain unchanged.
- **Fixed:** Section headers now handle block comments between markers and names or after names, while preserving comment-like text inside backticked names.
- **Fixed:** Boolean and null spellings now work as inline object keys in both lenient and strict modes.
- **Changed:** Moved ANTLR generation from Makefile to Taskfile. CI now tests Node.js 22 and 24, pins `yini-test-suite` to 0.4.0rc1, and includes `tests/unit` in unit test runs.
- **Tests:** Added regression coverage for multiline header comments, compact object keys, binary-prefix warnings, and mode declarations. All 542 cases in `yini-test-suite` 0.4.0rc1 now pass across lenient and strict modes.

## 1.7.0 / 1.7.0-beta - 2026 Oct
- **Fixed:** `parse(..)` and `parseFile(..)` again print human-readable errors and warnings to `stderr` by default, restoring the behavior that was unintentionally changed in v1.6.0. Set `logDiagnostics: false` to suppress them; `parseForTooling` remains silent and returns structured diagnostics.  
Report bugs and other issues [here](https://github.com/YINI-lang/yini-parser-typescript/discussions).
- **Improved:** Construct parser results during the parse-tree visit, removing the separate `AST-to-object pass`. Local benchmarks of three large workloads measured 24–33% faster median parsing; incremental peak memory varied from 7.3% lower to 43.5% higher. See [ADR-001](docs/adr/adr-001-pipeline-single-pass-result-construction.md).
- **Changed:** With `includeTiming`, `phase3` is named `Validation and Result Construction` and measures the parse-tree visit, validation, and result construction. Removed the unused `phase4` timing field and raised `metaSchemaVersion` to `2.0.0`; consumers of timing metadata need to stop reading `phase4`.
- **Fixed:** The named `parseForTooling` export now retains its class binding, so named imports return structured tooling results instead of a `parser-error`.

## 1.6.3 - 2026 Oct
- **Fixed:** Backticked member keys, section names, and inline object keys now decode `\\` to one backslash.
- **Added:** Added **CI coverage** for `yini-test-suite`, so future changes are tested against the shared YINI conformance suite automatically.
- **Security:** Updated dependencies, reducing reported vulnerabilities from 35 to 21 and clearing all high and critical findings.

## 1.6.2 - 2026 Aug  
- **Fixed:** Raw single-line strings now reject literal control characters, such as tabs, and report a clearer string diagnostic.
- **Fixed:** Initial UTF-8 BOMs are still accepted and ignored, but now produce a structured compatibility warning.
- **Security:** Updated dependency packages and the Lychee GitHub Action to resolve security advisories, reducing known high/moderate vulnerabilities to zero.
- **Added:** Added runnable local examples via `npm run example1`, `npm run example2`, and `npm run example3`.

## 1.6.1 - 2026 June  
- **Fixed:** Aligned parser behavior with the external `yini-test` conformance suite for shebang-like comment lines, misplaced `@yini` directives, and triple-quoted string line endings.
- **Fixed:** `#!` lines after an opening `@yini` marker are now treated as comment trivia, while `@yini` directives after document content are reported as syntax errors in both lenient and strict mode.
- **Fixed:** Triple-quoted raw and Classic strings now normalize physical `CRLF`/`CR` line endings to `LF`, producing stable output across platforms.
- **Fixed:** Diagnostic line numbers no longer shift by one after a valid shebang line; strict-mode trailing-comma errors now point to the actual physical source line.
- **Fixed:** Removed the outdated warning `Warning: Strict initialMode is not yet fully implemented.` Strict mode is now implemented against the latest YINI Specification RC 6.
- **Improved:** Parse errors now use a concise `YiniParseError`, and missing `/END` messages clearly explain that `/END` is required in strict mode but optional in the default lenient mode.

## 1.6.0 - 2026 May
- **Improved:** Reduced the published npm package contents by excluding development-only build output, internal tool output, and duplicate `dist/src` declaration files from the package tarball.
- **Added:** Implemented a `yini-test-suite` adapter (`tools/yini-test-adapter.ts`) for testing this parser against an external conformance corpus. The `yini-test` corpus/test runner is planned to be made public and released separately in the future.
- **Updated:** Parser behavior aligned with YINI Specification `v1.0.0-RC.6`, including:
  * **Changed:** `#` now always starts a comment outside string literals. No whitespace is required before or after `#`.
  * **Added:** Support for explicit hexadecimal notation using `hex:` as an alternative to `0x...`.
  * **Removed:** Support for `#` as a hexadecimal number prefix. Hexadecimal numbers must now use `0x...` or `hex:...`.
  * **Removed:** Internal handling of Hyper Strings (H-Strings), simplifying string parsing and reducing parser complexity.
  * **Added:** Lenient mode now accepts `=` as an alternative inline object member separator. The canonical form remains `key: value`.
  * **Changed:** Strict mode rejects `=` inside inline objects; inline object members must use `:`.
  * **Changed:** String concatenation now uses the updated grammar model:
  - `+` performs explicit string concatenation only; it does not define numeric addition.
  - In strict mode, all operands must be string literals.
  - In lenient mode, the first operand must be a string literal; later operands may be string, number, boolean, or null literals.
  - If the expression does not begin with a string literal, it is rejected rather than treated as arithmetic.
  - A line break is allowed after `+`, but not before it.
  - Lists and inline objects are invalid concatenation operands.
  * **Added:** Empty-document handling by mode:
    - In lenient mode, empty documents now parse successfully with a warning.
    - In strict mode, empty documents now produce an error.
  * **Improved:** Orphan root-level members in lenient mode are mounted directly on the resulting top-level object.
  * **Improved:** Parser/runtime handling of empty inline input and final newline normalization.
  * **Updated:** Tests for string concatenation, empty documents, inline object separators, hash comments, and hex notation.
  * **Added:** Support for YINI mode declarations: `@yini strict` and `@yini lenient`. Mode declarations validate the active parser mode; they do not switch parser mode. `@yini strict` parsed in lenient mode produces a mode-mismatch error, while `@yini lenient` parsed in strict mode remains valid but produces a mode-mismatch warning.
  * **Updated:** Shebang handling. A shebang is recognized only when `#!` is the first two non-BOM characters of the document. Valid shebang lines are ignored. Misplaced shebang-like sequences are no longer treated as shebangs; they may produce warnings in lenient mode and errors in strict mode. Only the first misplaced sequence is reported.
  * **Updated:** Section marker handling. Repeated section markers now support levels 1–9; level 10 and deeper must use numeric shorthand, for example `^10 Section`. Marker separators using `_` are supported inside repeated marker sequences, invalid separator placement and mixed marker characters are rejected, the obsolete `€` marker has been removed, and `>` is supported as an alternative marker.
  * **Updated:** Numeric shorthand section headers. Numeric shorthand now keeps marker and depth parsing separate, requires a positive section depth, uses a single marker followed by a number, and rejects repeated markers combined with numeric shorthand, such as `^^1 Section`.
  * **Improved:** Section header parsing and validation. Backticked section names are normalized, invalid simple names such as names with dots, hyphens, or leading digits are rejected, and parsing is aligned with the updated marker separator and alternative marker rules.
  * **Updated:** String literal handling. Raw strings remain the default; `R`/`r` explicit raw prefixes, `C`/`c` Classic prefixes, raw triple-quoted strings, and C-triple-quoted strings are supported. C-triple-quoted strings preserve real line breaks while interpreting escape sequences. Invalid Classic string escapes are reported as errors, and invalid string members are omitted from recovered partial results in lenient `ignore-errors` mode.
  * **Improved:** Escape sequence validation. Unicode escapes must represent valid Unicode scalar values, surrogate code points are rejected, and invalid hex, Unicode, UTF-32, and octal escapes are rejected.
  * **Improved:** Duplicate inline object member handling. Duplicate members are no longer silently overwritten: lenient mode keeps the first member and reports duplicates; strict mode treats duplicates as errors.
  * **Updated:** Comment and disabled-line handling. `;` is full-line only, `--` disables a line only when it is the first non-whitespace content, and `#` / `//` remain inline comment markers outside string literals.

## 1.5.0 - 2026 Apr
- **Updated:** Parser behavior aligned with YINI Specification `v1.0.0-RC.5`.
- **Changed:** In strict mode, YINI documents must now end with the document terminator `/END`.
- **Changed:** Strict mode now requires exactly one explicit top-level section.
- **Updated:** Section header parsing now reflects the latest horizontal whitespace (`HSPACE`) rules from the specification.
- **Improved:** Refined how members outside explicit sections are handled in lenient mode, and added stricter checks for top-level structure in strict mode.
- **Improved:** Clarified and tightened how empty values and explicit `null` are handled in lenient and strict mode.
- **Improved:** Fixed `throwOnError` option detection, clarified the related documentation, and cleaned up public parameter names.
- **Fixed:** Made `throwOnError` work consistently together with the selected fail level.
- **Updated:** Synced to the latest lexer and parser grammar files from the Specification Package `v1.0.0-RC.5`, with cleaned up and refined grammar files for better consistency and maintainability.
- **Added:** Expanded validation and tests for section headers, including shorthand markers, backticked names, and invalid dotted section names.
- **Expanded:** Improved integration and smoke test coverage for error recovery, throw behavior, null handling, fixture parsing, and section/header edge cases.
- **Updated:** Added and validated a new large smoke/golden fixture:
  - `tests/fixtures/smoke-fixtures/c-industrial-monitoring-and-automation-platform.smoke.yini`
- **Improved:** Fixed and re-enabled previously skipped smoke tests:
  - `tests/fixtures/smoke-fixtures/8-api-keys-integration.smoke.yini`
  - `tests/fixtures/smoke-fixtures/9-app-preferences.smoke.yini`

## 1.4.3 - 2026 Apr
- **Promoted:** YINI Parser TypeScript is now considered stable (non-beta) after iterative beta releases and refinements.
- **Fixed:** Rebuilt the project and reduced reported vulnerabilities from 4 to 0.
  
## 1.4.3-beta - 2026 Mar
- **Fixed:** Error messages and thrown parse errors now include correct line and column information again.
- **Improved:** Syntax and string-related parse errors are now clearer and more consistent.
- **Improved:** Reduced some duplicate follow-up errors during recovery after invalid input.
- **Added:** Regression tests for diagnostics, thrown errors, and line/column reporting.

## 1.4.2-beta - 2026 Mar
- **Fixed:** Error messages now include line and column information again. This was unintentionally missing after the previous update.
- **Added:** Test cases to help ensure line and column information is preserved in future updates.

## 1.4.1-beta - 2026 Mar
- **Improved:** Error reporting now provides more accurate line and column positions in parser diagnostics.
- **Improved:** Invalid escape sequences in C-strings are now reported as proper user-facing syntax errors instead of internal/raw runtime errors.
- **Improved:** Parser diagnostics and metadata now use clearer and more consistent error/advice wording.
- **Fixed:** Several error paths that previously produced confusing internal stack traces or less precise locations now surface clearer parse-time messages.

## 1.4.0-beta - 2026 Feb

### ✨ Added
- Full implementation of **Classic (C) string literals** (`c"..."`, `C'...'`) according to specification section 6.2.
- Complete support for all defined escape sequences:
  - `\\`, `\'`, `\"`, `\/`
  - `\0`, `\?`, `\a`, `\b`, `\f`, `\n`, `\r`, `\t`, `\v`
  - `\xhh` (2-digit hex)
  - `\uhhhh` (UTF-16)
  - `\Uhhhhhhhh` (UTF-32)
  - `\oOOO` (octal, up to 3 digits, range `\o0`–`\o377`)

### 🔒 Improved
- Strict validation of invalid escape sequences (e.g. `\z`, malformed `\x`, `\u`, `\U`, `\o`).
- Enforcement of control character rules (U+0000–U+001F must be escaped in Classic strings).
- Proper handling of Classic string concatenation (`+`) including mixed raw + classic combinations.

### 🧪 Tests
- Expanded integration test coverage for Classic strings.
- Added validation tests for all escape types and error conditions.

---

## 1.3.3-beta - 2025 Dec
This release strengthens correctness and reliability, while preserving the existing API and improving guarantees.
- **Added:** 
  - Added comprehensive smoke tests (F-5.a-d and F-6.a-d) matching YINI parsing against expected JSON output using two large, production-style configuration examples.
    - **Corporate SaaS Platform** — [YINI](./tests/fixtures/smoke-fixtures/a-corporate-saas-platform.smoke.yini) and [JSON](./tests/fixtures/smoke-fixtures/a-corporate-saas-platform.smoke.json)
    - **High-Security Distributed Control System** — [YINI](./tests/fixtures/smoke-fixtures/b-high-security-distributed-control-system.smoke.yini) and [JSON](./tests/fixtures/smoke-fixtures/b-high-security-distributed-control-system.smoke.json)
  - Tests verify consistent results across:
    - default parsing.
    - strict mode parsing.
    - strict mode with metadata enabled.
  - These tests now serve as regression contracts for parser correctness, metadata inclusion, and cross-format consistency.
- **Added:** Smoke test (F-7) verifying that parsing a YINI file returns metadata when `includeMetadata: true` is enabled.
- **Added:** Smoke test (F-8) verifying that parsing a defect YINI produces diagnostics metadata given proper parse options.
- **Fixed:** Miscellaneous smaller fixes and improvements
  
## 1.3.2-beta - 2025 Dec
- **Added:** Implemented UTF-8 BOM support (safe U+FEFF stripping) and added complete test fixtures for BOM/no-BOM, BOM+newline, and mid-file scenarios.
- **Added:** Implemented support for shebang (`#!`), which is ignored by the parser and the line skipped.  
(If the parser sees `#!` at first line, instead of breaking the parsing, the parsing will continue on the next line.)
- **Updated:** all (~14) project dependencies to their latest versions, including TypeScript and packages with reported security vulnerabilities. Node type definitions remain unchanged.

## 1.3.0-beta - 2025 Sep
- **Fixed:** bug where `buildResultMetadata(..)` could occasionally produce an `undefined` error.
- **Renamed:** some public (user facing) interfaces to be more ergonomic for end users:
  * `AllUserOptions` to `ParseOptions`
  * `PrimaryUserParams` to `BasicOptions`
- **Renamed:** public (user facing) parsing rule type to be more ergonomic for end users:
  * `OnDuplicateKey` to `DuplicateKeyPolicy`
- **Clarified:** the `strictMode` parameter in TSDoc: it defines the baseline
  ruleset (true = strict, false = lenient). It's only a starting
  point—rule-specific options (e.g., `treatEmptyValueAsNull`, `onDuplicateKey`)
  may override parts of that ruleset. When overrides are provided, the
   effective mode becomes custom.
- **New:** Added user facing parsing rule value types `DocumentTerminatorRule` and `EmptyValueRule`.
- **New:** Added `quiet` option, prints only errors to the console and warnings/info/etc. are not printed. This does not affect diagnostics captured in metadata.
- **New:** Added `silent` option, no console output will be outputted at all, not even errors. Programmatic callers should rely on returned metadata, CLI users should rely on the exit code.
- **(Heads-up) New:** Added `throwOnError` option, when `true` (default) the parser throws on parse errors, when `false` errors are reported via diagnostics without throwing.
  - **Current default:** `true`.
  - **Planned change:** Next release will switch the default to `false`.
  - **Action:** Set throwOnError: true (to keep throwing) or `throwOnError: false` (to adopt the future behavior) explicitly.
- **Updated:** Metadata now includes `effectiveMode` in `meta.diagnostics.effectiveOptions`, and the metadata version has been bumped to `1.1.1`.
  The fields `strictMode` and `effectiveOptions` in `meta.diagnostics` now correctly reflect when any rules have been overridden from the initially selected mode.
- **CI/Tooling (GitHub Actions):** Added security and quality checks:
  - **Security:** CodeQL, dependency checke (`npm audit`) + lockfile-lint, Gitleaks (SARIF), Semgrep (SARIF).
  - **Grammar drift check:** ANTLR-based verification to ensure generated sources are committed.
  - **Regression tests:** run across a Node/OS matrix.
  - **Releases:** npm publish with provenance (tag-driven).
- **Updated** the logic and message(s) when parser summary is shown.

## 1.2.0-beta - 2025 Sep
- **Fixed:** `parseFile()` now correctly passes through all options (e.g. `includeDiagnostics`) so they work and matches as in `parse(..)`.
- **Fixed:** typo (`in in`) in file parsing error message.
- **Updated:** metadata structure bumped to version 1.1.0, and below added (among other things):
    ```ts
    preservesOrder: true // Member/section order: platform-, implementation-, and language-specific. Not mandated by the YINI spec.
    orderGuarantee: 'implementation-defined'
    orderNotes?: string
    ```
- **Refactored:** the static public (user-facing) YINI class to use per-invocation runtime state, preventing race conditions in runtime info when multiple calls to `parse(..)` / `parseFile(..)` run in parallel.
- **Refactored file layout:** Moved and renamed files in `src/`
  * File `src/parseEntry.ts` renamed and moved to `src/src/pipeline.ts`, 
      - And in that file, rename the method/function `_parseEntry(..)` to `runPipeline(..)`.
  * Renamed the file `core/types.ts` to `core/internalTypes.ts`
      - And moved public (user-facing) types and interfaces into its own file `src/types/index.ts`.
  * Moved the file `src/yiniHelpers.ts` to `src/utils/yiniHelpers.ts`.
- **Renamed:** `includeMetaData` to `includeMetadata`.
- **Updated:** Codebase now consistently uses the `ParsedObject` type,
replacing the older `TJSObject` type for representing parsed YINI.
- **Docs:** Expanded and improved TSDoc of several of the functions in the public API.
- **Internal:** Unit tests are now colocated with their source code files in `src/**`. So there is 1:1 visibility between code and its unit tests, and less chance of missing coverage, etc.

## 1.1.0-beta - 2025 Sep
### Parser
- **Reimplemented parser from scratch** (`core/ASTBuilder.ts`) using the refactored grammar for a much cleaner and more maintainable design.  
- **Build logic reimplemented** (`core/objectBuilder.ts`) for improved reliability and consistency.  
- **Error reporting enhanced** to be more user-friendly and informative.  
- **Fixed bug sometimes wrong line** Sometimes incorrect line number in error messages are now reported accurately.
- Renamed option `bailSensitivity` to a more shorter and user-friendly name `failLevel`.
- **Extended `parse` and `parseFile` methods** to support an options-object form.  
  Example:
  ```ts
  const config= YINI.parse(yini, {
            strictMode: false,
            failLevel: 'auto',
            includeMetadata: false,
            requireDocTerminator: false,
        })  
  ```  
### Specification Alignment
- Updated to follow the **latest YINI specification (v1.0.0-rc.3)**.  
  - Document terminator `/END` is now optional in both lenient and strict mode.
### Meta Data
- The optional returned **meta data structure** has been redesigned.  
  - Now includes improved organization.  
  - **Timing support** added for detailed performance insight.
  - Grouping with **source**, **structure**, **diagnostics**, etc.

## 1.0.2-beta - 2025 Aug
- Fixed issues with floats, including negative and exponential numbers with new test files here: `tests/fixed-issues/issue-32/*`
- Fixed an issue where parseFile(..) did not output a warning when parsing a file missing a newline at EOF. Plus added test cases to check that it is fixed (in `tests/fixed-issues/issue-30`).
- Fixed and improved number parsing to fully support negative values and edge cases for integers, floats, hex, bin, octal, duodecimal, and exponential numbers. Based on updated lexer and parser grammar files, and added extensive tests to ensure correct and robust handling. Here: `tests/integration/6-number-literals/*`

## 1.0.1-beta - 2025 Aug
- Fixed catching lexer related errors correctly.
- Improves error and test handling for invalid YINI syntax.
- Grammar logic updated to catch bad systax specifically related to bad syntax for (key-value) members.
- Added another testing suite for reported and fixed tests.
- Added another testing suite for golden tests.
- Updated to the latest grammar (logic) version 1.0.0-rc.2.

## 1.0.0-beta.1 - 2025-07-26
- Package updated to **beta**. The core API is stabilizing, some more advanced features may still change.
- Bugfix, fixed exports cleanly (so this lib can be imported in CJS and in full ESM).
- Implemented support for colon lists, both empty and with elements, including nested lists. Also updated to the latest grammar, which fixes handling of empty lists with or without spaces or tabs between the brackets.
- Optimized the top part of readme for npmjs Short Page.
- Added a dir `examples/` with a few example Yini files, `compare-formats.md` and TS file.
- Updated to the latest grammar (logic) version 1.0.0-rc.1.

## 1.0.0-alpha.7
- Fixed serious bug that on error did exit process.
- Pached and updated JSDoc for remaing params for the functions parse(..) and parseFile(..).
- Changed the WIPs in the readme to "Planned – not yet implemented"-tag.
- Updated readme and especially "Intro to YINI Config Format".

## 1.0.0-alpha.6
- The YINI specificaiton discontinued alternative marker character `~` (visually ambiguous) in favor of `<`.
- The parser can now detect invalid . characters in identifiers (both keys and section names), allowing it to emit a clear error message to the user.
- Detect and emit error on defining already existing key or section name in a scope/section.
- Updated readme with "Intro to YINI Config Format" among other misc. updates.

## 1.0.0-alpha.5
- Readme updated with correct examples for CommonJS.

## 1.0.0-alpha.4 - 2025-07-20

First public release.

---

**^YINI ≡**  
> A simple, structured, and human-friendly configuration format.  

[yini-lang.org](https://yini-lang.org) · [YINI on GitHub](https://github.com/YINI-lang)  
