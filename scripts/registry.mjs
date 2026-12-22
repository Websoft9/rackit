import ts from 'typescript'
import { readFileSync } from 'node:fs'

// Keep the registry and npm implementations in sync. Each export gets its own
// file with the local declarations it uses, so installing a second item never
// overwrites a customized first one.
export function registryItems(pkg) {
  const path = `packages/${pkg}/index.tsx`
  const source = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true)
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
  return exports.map((key) => {
    const used = new Set()
    function collect(node) {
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
      dependencies,
      files: [{ type, path: `components/websoft9/${name}.tsx`, content: lines.join('\n') + '\n' }],
    }
  })
}
