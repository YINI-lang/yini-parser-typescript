// src/index.ts

/*
    This file is a pure barrel file.

    https://github.com/YINI-lang/yini-parser-typescript/blob/main/docs/Project-Setup.md

    Run the code with the following command:
        npm start
    or
        npm run start:main
    or
        npm run start:main:dev:debug
	
	/END
*/

import YINI from './YINI'

/**
 * Main entry point for the YINI parser.
 *
 * Provides static methods for parsing YINI configuration files and strings.
 *
 * @example Parse inline content
 * ```ts
 * import YINI from 'yini-parser'
 *
 * const config = YINI.parse(`
 *   ^ App
 *   name = 'Demo'
 *   version = "1.0.0"
 * `)
 * ```
 *
 * @example Parse from a file
 * ```ts
 * import YINI from 'yini-parser'
 *
 * const config = YINI.parseFile('./config/app.yini')
 * ```
 */
// export { default as YINI } from './YINI' // NOTE: This line fail to export correctly!
export default YINI // Public package API.

export const parse = YINI.parse
export const parseFile = YINI.parseFile
export const parseForTooling = YINI.parseForTooling.bind(YINI)
export const getTabSize = YINI.getTabSize
export const setTabSize = YINI.setTabSize

export { YiniParseError } from './core/errorDataHandler'
export type { YiniParseErrorDetails } from './core/errorDataHandler'
export { YINI_SPEC_VERSION } from './version'

/**
 * Public type exports for the YINI parser.
 *
 * These types define the shape of parse results, configuration options,
 * and metadata returned by `YINI.parse(..)` and `YINI.parseFile(..)`.
 *
 * @remarks
 * Import these directly from the main package entry:
 *
 * ```ts
 * import type { YiniParseResult, ParseOptions, ResultMetadata } from 'yini-parser'
 * ```
 *
 * @packageDocumentation
 */
// NOTE: The public (user-facing) types only!
// Re-exported public types as *types* (so they erase at runtime).
export type {
    ParsedObject,
    AllUserOptions,
    YiniParseResult,
    YiniToolingParseResult,
    ToolingDiagnostic,
    ToolingDiagnosticSeverity,
    OnDuplicateKey,
    DuplicateKeyPolicy,
    DocumentTerminatorRule,
    EmptyValueRule,
    FailLevelKey,
    PreferredFailLevel,
    BasicOptions,
    PrimaryUserParams,
    ParseOptions,
    ParseForToolingOptions,
    IssuePayload,
    MetaSchemaVersion,
    OrderGuarantee,
    ResultMetadata,
} from './types'
