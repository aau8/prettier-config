const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { join, resolve } = require('node:path')
const { test } = require('node:test')

const project = process.env.FORMATTER_PROJECT

for (const formatter of ['prettier', 'oxfmt']) {
  test(
    `${formatter} использует настройки пакета в проекте-потребителе`,
    { skip: !project && 'нужно задать FORMATTER_PROJECT' },
    () => {
      const cwd = resolve(project)
      const executable = join(
        cwd,
        'node_modules',
        '.bin',
        process.platform === 'win32' ? `${formatter}.cmd` : formatter,
      )
      const result = spawnSync(
        executable,
        ['--stdin-filepath', 'src/config-smoke.ts'],
        {
          cwd,
          input: 'const value = "text";\n',
          encoding: 'utf8',
          shell: process.platform === 'win32',
        },
      )

      assert.ifError(result.error)
      assert.equal(result.status, 0, result.stderr)
      assert.equal(result.stdout, "const value = 'text'\n")
    },
  )
}
