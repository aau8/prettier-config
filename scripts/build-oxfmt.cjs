const { writeFileSync } = require('node:fs')
const { resolve } = require('node:path')
const prettierConfig = require('../.prettierrc.json')

// Oxfmt does not support Prettier's pragma options.
const { requirePragma, insertPragma, ...oxfmtConfig } = prettierConfig

writeFileSync(
  resolve(__dirname, '../oxfmt.json'),
  `${JSON.stringify(oxfmtConfig, null, 2)}\n`,
)
