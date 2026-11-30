const { spawn } = require('node:child_process')
const fs = require('node:fs')
const path = require('node:path')

const repoRoot = path.resolve(__dirname, '..')
const reportPath = path.join(
    repoRoot,
    'reports/conformance/yini-test-suite.txt',
)

fs.mkdirSync(path.dirname(reportPath), { recursive: true })
// Replace the previous report so the file always describes the latest run.
const reportFile = fs.openSync(reportPath, 'w')

const suite = spawn(
    'yini-test-suite',
    [
        'all',
        '--all-modes',
        '--adapter',
        process.execPath,
        './dist-tools/tools/yini-test-adapter.js',
        '--input',
        '{input}',
        '--mode',
        '{mode}',
    ],
    {
        cwd: repoRoot,
        env: { ...process.env, PYTHONUNBUFFERED: '1' },
        stdio: ['inherit', 'pipe', 'pipe'],
    },
)

const writeOutput = (output, chunk) => {
    output.write(chunk)
    fs.writeSync(reportFile, chunk)
}

suite.stdout.on('data', (chunk) => writeOutput(process.stdout, chunk))
suite.stderr.on('data', (chunk) => writeOutput(process.stderr, chunk))
suite.on('error', (error) => {
    writeOutput(
        process.stderr,
        `Unable to run yini-test-suite: ${error.message}\n`,
    )
})
// Wait for both output streams to close before closing the report.
suite.on('close', (code) => {
    fs.closeSync(reportFile)
    process.exitCode = code === null || code < 0 ? 1 : code
})
