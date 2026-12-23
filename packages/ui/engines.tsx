'use client'
import { useEffect, useRef, useState } from 'react'

export function Chart({
  label,
  points,
  unit,
  unknown = 'Unknown',
  tableLabel = 'View data',
  axis = 'Time',
}: {
  label: string
  points: { label: string; value: number | null }[]
  unit: string
  unknown?: string
  tableLabel?: string
  axis?: string
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const el = canvas.current
    if (!el) return
    let disposed = false
    let destroy: (() => void) | undefined
    import('chart.js/auto')
      .then(({ default: Engine }) => {
        if (disposed) return
        const style = getComputedStyle(el)
        const color = (role: string) => style.getPropertyValue('--w9-color-' + role).trim()
        const graph = new Engine(el, {
          type: 'line',
          data: {
            labels: points.map((p) => p.label),
            datasets: [
              {
                label: `${label} (${unit})`,
                data: points.map((p) => p.value),
                spanGaps: false,
                borderColor: color('primary'),
                backgroundColor: color('primary'),
                pointRadius: 4,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { ticks: { color: color('ink') }, grid: { color: color('line') } },
              y: { ticks: { color: color('ink') }, grid: { color: color('line') }, beginAtZero: true },
            },
          },
        })
        const observer = new MutationObserver(() => {
          graph.data.datasets[0].borderColor = color('primary')
          graph.data.datasets[0].backgroundColor = color('primary')
          for (const scale of Object.values(graph.options.scales ?? {})) {
            if (scale?.ticks) scale.ticks.color = color('ink')
            if (scale?.grid) scale.grid.color = color('line')
          }
          graph.update('none')
        })
        for (let node: HTMLElement | null = el; node; node = node.parentElement)
          observer.observe(node, { attributes: true, attributeFilter: ['data-theme'] })
        destroy = () => {
          observer.disconnect()
          graph.destroy()
        }
      })
      .catch(() => {
        if (!disposed) setFailed(true)
      })
    return () => {
      disposed = true
      destroy?.()
    }
  }, [points, label, unit])
  return (
    <figure className="w9-chart">
      <figcaption>
        {label} ({unit})
      </figcaption>
      <div hidden={failed} style={{ height: 200, position: 'relative' }}>
        <canvas aria-hidden ref={canvas} />
      </div>
      <details open={failed || undefined}>
        <summary>{tableLabel}</summary>
        <table className="w9-table">
          <thead>
            <tr>
              <th scope="col">{axis}</th>
              <th scope="col">
                {label} ({unit})
              </th>
            </tr>
          </thead>
          <tbody>
            {points.map((p, i) => (
              <tr key={i}>
                <th scope="row">{p.label}</th>
                <td>{p.value ?? unknown}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}

export function CodeEditor({
  label,
  value,
  onChange,
  readOnly = false,
}: {
  label: string
  value: string
  onChange?: (text: string) => void
  readOnly?: boolean
}) {
  const root = useRef<HTMLDivElement>(null)
  const current = useRef(value)
  const change = useRef(onChange)
  const replace = useRef<((text: string) => void) | null>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    change.current = onChange
  }, [onChange])
  useEffect(() => {
    current.current = value
    replace.current?.(value)
  }, [value])
  useEffect(() => {
    let disposed = false
    let cleanup: (() => void) | undefined
    setReady(false)
    Promise.all([
      import('@codemirror/view'),
      import('@codemirror/state'),
      import('@codemirror/commands'),
      import('@codemirror/lang-json'),
      import('@codemirror/lint'),
    ])
      .then(
        ([
          { EditorView, keymap, lineNumbers },
          { EditorState },
          { defaultKeymap, history, historyKeymap },
          { json, jsonParseLinter },
          { linter, lintGutter },
        ]) => {
          if (disposed || !root.current) return
          let syncing = false
          const view = new EditorView({
            parent: root.current,
            doc: current.current,
            extensions: [
              lineNumbers(),
              history(),
              keymap.of([...defaultKeymap, ...historyKeymap]),
              json(),
              linter(jsonParseLinter()),
              lintGutter(),
              EditorView.lineWrapping,
              EditorState.readOnly.of(readOnly),
              EditorView.editable.of(!readOnly),
              EditorView.contentAttributes.of({
                'aria-label': label,
                'aria-readonly': String(readOnly),
                tabindex: '0',
              }),
              EditorView.updateListener.of((update) => {
                if (update.docChanged && !syncing) change.current?.(update.state.doc.toString())
              }),
            ],
          })
          replace.current = (text) => {
            if (text === view.state.doc.toString()) return
            syncing = true
            view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: text } })
            syncing = false
          }
          cleanup = () => view.destroy()
          setReady(true)
        },
      )
      .catch(() => {
        if (!disposed) setReady(false)
      })
    return () => {
      disposed = true
      replace.current = null
      cleanup?.()
    }
  }, [label, readOnly])
  return (
    <div className="w9-editor">
      <strong>{label}</strong>
      <div ref={root} />
      {!ready && (
        <textarea
          className="w9-input"
          aria-label={label}
          readOnly={readOnly}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
        />
      )}
    </div>
  )
}

export function TerminalEmulator({
  label,
  output,
  rows = 8,
  cols = 72,
  transcript = 'Transcript',
}: {
  label: string
  output: string
  rows?: number
  cols?: number
  transcript?: string
}) {
  const host = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let disposed = false
    let cleanup: (() => void) | undefined
    Promise.all([
      import('@xterm/xterm'),
      // @ts-ignore The consumer bundler loads xterm's stylesheet on demand.
      import('@xterm/xterm/css/xterm.css'),
    ])
      .then(([engine]) => {
        if (disposed || !host.current) return
        const style = getComputedStyle(host.current)
        const term = new engine.Terminal({
          disableStdin: true,
          convertEol: true,
          rows,
          cols,
          theme: {
            background: style.getPropertyValue('--w9-color-log').trim(),
            foreground: style.getPropertyValue('--w9-color-on-log').trim(),
          },
        })
        cleanup = () => term.dispose()
        term.open(host.current)
        term.write(output)
      })
      .catch(() => {
        if (!disposed) setFailed(true)
      })
    return () => {
      disposed = true
      cleanup?.()
    }
  }, [rows, cols, output])
  return (
    <div>
      <strong>{label}</strong>
      <div className="w9-overflow" hidden={failed} role="region" aria-label={label} tabIndex={0}>
        <div inert ref={host} className="w9-terminal" />
      </div>
      <details open={failed || undefined}>
        <summary>{transcript}</summary>
        <pre className="w9-log" tabIndex={0}>
          {output.replace(/\x1b\[[0-9;]*m/g, '')}
        </pre>
      </details>
    </div>
  )
}
