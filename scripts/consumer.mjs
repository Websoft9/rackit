import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'
import { readFileSync, writeFileSync } from 'node:fs'
const cwd = resolve('dist/consumer')
execFileSync('pnpm', ['-r', '--filter', './packages/*', 'pack', '--pack-destination', cwd], {
  stdio: 'inherit',
})
const packages = {}
for (const pkg of ['blocks', 'brand', 'components', 'styles', 'tokens', 'ui']) {
  const { version } = JSON.parse(readFileSync(`packages/${pkg}/package.json`, 'utf8'))
  packages[`@websoft9/${pkg}`] = `file:./websoft9-${pkg}-${version}.tgz`
}
writeFileSync(
  cwd + '/package.json',
  JSON.stringify({
    private: true,
    type: 'module',
    dependencies: { react: '19.3.1', 'react-dom': '19.3.1', ...packages },
    pnpm: { overrides: packages },
  }),
)
execFileSync('pnpm', ['install', '--ignore-workspace', '--prefer-offline', '--no-frozen-lockfile'], {
  cwd,
  stdio: 'inherit',
})
execFileSync(
  'node',
  [
    '--input-type=module',
    '-e',
    `
import {createElement} from 'react';import {renderToString} from 'react-dom/server';
import {Dashboard} from '@websoft9/components';import {Hero} from '@websoft9/blocks';import {Button, Field, Textarea, Checkbox, Alert, ConfirmDialog} from '@websoft9/ui';
for (const [C,props] of [
  [Field,{label:'Notes',children:props=>createElement(Textarea,props)}],
  [Checkbox,{label:'Back up'}], [Alert,{title:'Saved'}],
  [ConfirmDialog,{trigger:createElement(Button,null,'Delete'),title:'Delete?',description:'Remove data',cancelLabel:'Cancel',confirmLabel:'Delete',onConfirm:()=>{}}],
]) if(!renderToString(createElement(C,props)))throw Error('Product UI render failed')
import {accessSync} from 'node:fs';
for(const id of ['tokens/tokens.css','styles/theme.css','brand/mark.svg'])accessSync(new URL(import.meta.resolve('@websoft9/'+id)))
for(const [C,props] of [[Button,{}],[Hero,{title:'Demo'}],[Dashboard,{servers:[{name:'db',status:'Running',cpu:5}]}]])if(!renderToString(createElement(C,props)))throw Error('render failed')`,
  ],
  { cwd, stdio: 'inherit' },
)
