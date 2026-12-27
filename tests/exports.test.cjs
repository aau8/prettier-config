const assert = require('node:assert/strict')
const { test } = require('node:test')
const prettierConfig = require('../.prettierrc.json')

test('корневой экспорт сохраняет конфигурацию Prettier', () => {
  assert.deepEqual(require('@aau8/prettier-config'), prettierConfig)
})

test('старые пути к JSON и package.json остаются доступны', () => {
  assert.deepEqual(
    require('@aau8/prettier-config/.prettierrc.json'),
    prettierConfig,
  )
  assert.equal(
    require('@aau8/prettier-config/package.json').name,
    '@aau8/prettier-config',
  )
})

test('экспорт Oxfmt содержит общие настройки без неподдерживаемых pragma', () => {
  const expected = { ...prettierConfig }
  delete expected.requirePragma
  delete expected.insertPragma

  assert.deepEqual(require('@aau8/prettier-config/oxfmt'), expected)
})

test('настройка Prettier самого пакета указывает на существующий конфиг', () => {
  assert.deepEqual(
    require(`../${require('../package.json').prettier}`),
    prettierConfig,
  )
})
