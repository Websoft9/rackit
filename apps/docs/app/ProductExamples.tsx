import { useRef, useState } from 'react'
import { Alert, Button, Checkbox, ConfirmDialog, Field, Input, Table, Textarea } from '@websoft9/ui'

export function ServerForm({ zh = false }: { zh?: boolean }) {
  const t = (en: string, cn: string) => (zh ? cn : en)
  const input = useRef<HTMLInputElement>(null)
  const [result, setResult] = useState<'idle' | 'invalid' | 'saved'>('idle')
  return (
    <form
      className="product-example"
      data-w9="product"
      noValidate
      onChange={() => {
        if (result === 'saved' || input.current?.value.trim()) setResult('idle')
      }}
      onSubmit={(event) => {
        event.preventDefault()
        if (!input.current?.value.trim()) {
          setResult('invalid')
          input.current?.focus()
          return
        }
        setResult('saved')
      }}
    >
      <Field
        label={t('Server name', '服务器名称')}
        hint={t('Required. Use a name you can recognize.', '必填。请输入便于识别的名称。')}
        required
        error={result === 'invalid' ? t('Enter a server name.', '请输入服务器名称。') : undefined}
      >
        {(props) => <Input {...props} name="server" ref={input} />}
      </Field>
      <Field
        label={t('Deployment notes', '部署备注')}
        hint={t('Optional. Omit passwords and keys.', '选填。请勿填写密码或密钥。')}
      >
        {(props) => <Textarea {...props} name="notes" rows={3} />}
      </Field>
      <Checkbox name="backup" label={t('Include a backup before deployment', '部署前创建备份')} />
      <div>
        <Button type="submit">{t('Check settings', '检查设置')}</Button>
      </div>
      {result === 'saved' && (
        <Alert title={t('Settings checked', '设置检查通过')} tone="success">
          {t('Preview only. No changes were sent.', '仅供预览，未提交任何更改。')}
        </Alert>
      )}
    </form>
  )
}

export function Feedback({ zh = false }: { zh?: boolean }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="product-example" data-w9="product">
      {failed ? (
        <Alert tone="danger" title={zh ? '部署失败' : 'Deployment failed'}>
          {zh
            ? 'web-01 的端口 443 已被占用。请选择其他端口。'
            : 'Port 443 is in use on web-01. Choose another port.'}
        </Alert>
      ) : (
        <Alert title={zh ? '等待部署' : 'Deployment pending'}>
          {zh ? 'web-01 正在等待可用的执行器。' : 'web-01 is waiting for an available worker.'}
        </Alert>
      )}
      <div>
        <Button variant="outline" onClick={() => setFailed(!failed)}>
          {failed ? (zh ? '重置示例' : 'Reset example') : zh ? '模拟失败' : 'Simulate failure'}
        </Button>
      </div>
    </div>
  )
}

export function AppActions({ zh = false }: { zh?: boolean }) {
  const [removed, setRemoved] = useState<string[]>([])
  const example = useRef<HTMLDivElement>(null)
  function update(items: string[]) {
    setRemoved(items)
    requestAnimationFrame(() => example.current?.querySelector('button')?.focus())
  }
  const t = (en: string, cn: string) => (zh ? cn : en)
  return (
    <div className="product-example" data-w9="product" ref={example}>
      <Table
        label={t('Applications', '应用')}
        columns={zh ? ['应用', '版本', '操作'] : ['App', 'Version', 'Action']}
        rows={[
          ['PostgreSQL', '17'],
          ['Redis', '8'],
        ]
          .filter(([name]) => !removed.includes(name))
          .map(([name, version]) => [
            name,
            version,
            <ConfirmDialog
              trigger={
                <Button variant="outline" aria-label={t(`Delete ${name}`, `删除 ${name}`)}>
                  {t('Delete', '删除')}
                </Button>
              }
              title={t(`Delete ${name}?`, `删除 ${name}？`)}
              description={t(
                `This permanently removes ${name} and its data from this demo.`,
                `此操作会从示例中永久移除 ${name} 和它的数据。`,
              )}
              cancelLabel={t('Cancel', '取消')}
              confirmLabel={t('Delete app', '删除应用')}
              onConfirm={() => update([...removed, name])}
            />,
          ])}
      />
      {removed.length > 0 && (
        <>
          <Alert tone="success" title={t('Removed from preview', '已从预览中移除')}>
            {removed.join(', ')}
          </Alert>
          <div>
            <Button variant="outline" onClick={() => update([])}>
              {t('Reset example', '重置示例')}
            </Button>
          </div>
        </>
      )}
    </div>
  )
}

export function BackupAction({ zh = false }: { zh?: boolean }) {
  const [deleted, setDeleted] = useState(false)
  const target = useRef<HTMLButtonElement>(null)
  function change(value: boolean) {
    setDeleted(value)
    requestAnimationFrame(() => target.current?.focus())
  }
  return (
    <div className="product-example" data-w9="product">
      {deleted ? (
        <>
          <Alert tone="success" title={zh ? '已删除备份示例' : 'Sample backup deleted'}>
            web-01 · 2026-05-14
          </Alert>
          <div>
            <Button variant="outline" ref={target} onClick={() => change(false)}>
              {zh ? '重置示例' : 'Reset example'}
            </Button>
          </div>
        </>
      ) : (
        <div className="w9-row">
          <strong>web-01 · 2026-05-14</strong>
          <ConfirmDialog
            trigger={
              <Button ref={target} variant="danger">
                {zh ? '删除备份' : 'Delete backup'}
              </Button>
            }
            title={zh ? '删除 web-01 的备份？' : 'Delete the web-01 backup?'}
            description={
              zh
                ? '删除后无法再从 2026-05-14 的备份恢复。服务器不受影响。'
                : 'You will lose the restore point from 2026-05-14. The server will remain intact.'
            }
            cancelLabel={zh ? '取消' : 'Cancel'}
            confirmLabel={zh ? '删除备份' : 'Delete backup'}
            onConfirm={() => change(true)}
          />
        </div>
      )}
    </div>
  )
}
