/**
 * This file MUST have file ending ".mjs"!
 *
 * Node.js needs .mjs extension to know this is a module.
 */

import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import yini, { parse, parseForTooling, YINI_SPEC_VERSION } from 'yini-parser'

// 1. Arrange.
const expectedSpecVersion = '1.0.0-RC.7'
const require = createRequire(import.meta.url)

// 2. Act.
const commonJsSpecVersion = require('yini-parser').YINI_SPEC_VERSION

// 3. Assert.
assert.equal(YINI_SPEC_VERSION, expectedSpecVersion)
assert.equal(commonJsSpecVersion, expectedSpecVersion)

// Test if import works.
export function doesImportWorkInESM() {
    const parsedFromDefault = yini.parse('^ App\nname = "Demo"')
    const parsedFromNamedExport = parse('^ App\nname = "Demo"')
    const toolingResult = parseForTooling('^ App\nname = "Demo"')

    const result =
        parsedFromDefault.App.name === 'Demo' &&
        parsedFromNamedExport.App.name === 'Demo' &&
        toolingResult.ok === true

    console.log('ESM:', typeof yini, 'Import works: ', result)
    return result
}

// console.log('qqqqqqqqqq: ' + process.argv[1])
// console.log('wwwwwwwwww: ' + `file://${process.argv[1]}`)

// Run directly if launched as main.
if (process.argv[1] && process.argv[1].endsWith('test-esm.mjs')) {
    const ok = doesImportWorkInESM()
    // Exit with 0 if true, 1 if false, so parent process (esm-smoke.js) can check
    // if (process.argv[1] && import.meta.url.endsWith(process.argv[1])) {
    process.exit(ok ? 0 : 1)
}
