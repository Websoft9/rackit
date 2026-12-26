import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'
import { readFileSync, writeFileSync } from 'node:fs'
import root from '../package.json' with { type: 'json' }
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
    dependencies: {
      react: '19.3.1',
      'react-dom': '19.3.1',
      '@fontsource-variable/inter': root.dependencies['@fontsource-variable/inter'],
      ...packages,
    },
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
import * as ui from '@websoft9/ui';import * as cloud from '@websoft9/components';
import {readFileSync} from 'node:fs';
const kit=JSON.parse(readFileSync('../../apps/docs/public/component-catalog.json','utf8'));
for(const c of kit.available.filter(c=>c.when)){
  if(typeof (c.package==='@websoft9/ui'?ui:cloud)[c.name]!=='function')throw Error('Missing export: '+c.name);
}
for(const [C,props] of [
  [ui.DatePicker,{label:'Date',value:'2026-05-10',onChange:()=>{}}],
  [ui.DataTable,{label:'Items',rows:[{id:'1'}],columns:[{id:'key',label:'Key',value:r=>r.id}]}],
  [ui.Chart,{label:'CPU',points:[{label:'May',value:null}],unit:'%'}],
  [ui.CodeEditor,{label:'JSON',value:'{}',readOnly:true}],
  [ui.TerminalEmulator,{label:'Replay',output:'Ready'}],
  [cloud.ObjectPicker,{label:'Host',items:[],value:null,onChange:()=>{}}],
  [cloud.StatusIndicator,{axis:'Runtime',label:'Running',tone:'success'}],
])if(!renderToString(createElement(C,props)))throw Error('Pattern render failed');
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
