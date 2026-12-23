import ts from 'typescript'
import { readFileSync } from 'node:fs'

// Keep the registry and npm implementations in sync. Each export gets its own
// file with the local declarations it uses, so installing a second item never
// overwrites a customized first one.
export function registryItems(pkg, file = 'index') {
  const path = `packages/${pkg}/${file}.tsx`
  const manifest = JSON.parse(readFileSync(`packages/${pkg}/package.json`, 'utf8'))
  const source = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true)
  const children = source.statements.filter(ts.isExportDeclaration).flatMap((node) => {
    const match = /^\.\/(\w+)\.js$/.exec(node.moduleSpecifier?.text ?? '')
    if (!match || node.exportClause || file !== 'index') throw Error(`Unsupported re-export in ${path}`)
    return registryItems(pkg, match[1])
  })
  const symbols = new Map(),
    exports = []
  for (const node of source.statements) {
    const name = ts.isVariableStatement(node)
      ? node.declarationList.declarations[0].name.getText()
      : node.name?.text
    if (!name) continue
    symbols.set(name, node)
    if (
      !ts.isTypeAliasDeclaration(node) &&
      node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
    )
      exports.push(name)
  }
  const items = exports.map((key) => {
    const used = new Set()
    const lazy = new Set()
    function collect(node) {
      if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
        const name = node.arguments[0].text
        lazy.add(
          name
            .split('/')
            .slice(0, name.startsWith('@') ? 2 : 1)
            .join('/'),
        )
      }
      if (ts.isIdentifier(node) && !used.has(node.text)) {
        used.add(node.text)
        if (symbols.has(node.text)) collect(symbols.get(node.text))
      }
      ts.forEachChild(node, collect)
    }
    collect(symbols.get(key))
    const lines = pkg === 'blocks' ? [] : [`'use client'`],
      dependencies = ['@websoft9/styles']
    for (const node of source.statements.filter(ts.isImportDeclaration)) {
      const imports = node.importClause.namedBindings.elements.filter((e) => used.has(e.name.text))
      if (!imports.length) continue
      const module = node.moduleSpecifier.text
      lines.push(
        `import ${node.importClause.isTypeOnly ? 'type ' : ''}{ ${imports.map((i) => i.getText()).join(', ')} } from '${module}'`,
      )
      if (module !== 'react') dependencies.push(module)
    }
    for (const [name, node] of symbols) if (used.has(name)) lines.push(node.getText())
    const name = key.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
    const type =
      pkg === 'blocks' ? 'registry:block' : pkg === 'ui' ? 'registry:ui' : 'registry:component'
    return {
      name,
      type,
      // Pin adapters to the API generation tested by this package (Table v9 differs from v8).
      dependencies: [...new Set([...dependencies, ...lazy])].map((name) => {
        if (
          name === 'react-aria-components' ||
          name.startsWith('@tanstack/') ||
          name.startsWith('@codemirror/') ||
          name === 'chart.js' ||
          name === '@internationalized/date' ||
          name === '@xterm/xterm'
        ) {
          const version = manifest.dependencies?.[name]
          if (!version) throw Error(`Undeclared provider ${name} in ${file}`)
          return `${name}@${version}`
        }
        return name
      }),
      files: [{ type, path: `components/websoft9/${name}.tsx`, content: lines.join('\n') + '\n' }],
    }
  })
  return [...items, ...children]
}
