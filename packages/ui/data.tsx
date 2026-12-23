'use client'
import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  flexRender,
} from '@tanstack/react-table'
import { useVirtualizer } from '@tanstack/react-virtual'

type DataColumn<T> = {
  id: string
  label: string
  value: (row: T) => string | number
  render?: (row: T) => ReactNode
}
export function DataTable<T extends { id: string }>({
  label,
  rows,
  columns,
  query = '',
  page = 1,
  pageSize,
  empty = 'No results',
  selected,
  onSelectionChange,
  selectionLabel = 'Select',
  rowLabel,
}: {
  label: string
  rows: T[]
  columns: DataColumn<T>[]
  query?: string
  page?: number
  pageSize?: number
  empty?: string
  selected?: string[]
  onSelectionChange?: (ids: string[]) => void
  selectionLabel?: string
  rowLabel?: (row: T) => string
}) {
  const table = useReactTable<T>({
    data: rows,
    getRowId: (row) => row.id,
    columns: columns.map((c) => ({
      id: c.id,
      sortDescFirst: false,
      header: c.label,
      accessorFn: c.value,
      cell: (ctx) => (c.render ? c.render(ctx.row.original) : String(ctx.getValue())),
    })),
    state: { globalFilter: query },
    autoResetPageIndex: false,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })
  const filtered = table.getRowModel().rows
  const size = Math.max(1, pageSize ?? filtered.length)
  const start = (Math.max(1, Math.min(page, Math.ceil(filtered.length / size))) - 1) * size
  const visible = filtered.slice(start, start + size)
  const keys = new Set(selected)
  return (
    <div className="w9-overflow" role="region" aria-label={label} tabIndex={0}>
      <table className="w9-table" aria-label={label}>
        <thead>
          <tr>
            {onSelectionChange && <th scope="col">{selectionLabel}</th>}
            {table.getFlatHeaders().map((header) => {
              const sort = header.column.getIsSorted()
              return (
                <th
                  key={header.id}
                  scope="col"
                  aria-sort={sort === 'asc' ? 'ascending' : sort === 'desc' ? 'descending' : undefined}
                >
                  <button
                    type="button"
                    className="w9-sort"
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    {header.column.columnDef.header as string}{' '}
                    <span aria-hidden>{sort === 'asc' ? '↑' : sort === 'desc' ? '↓' : '↕'}</span>
                  </button>
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {visible.map((row) => (
            <tr key={row.id}>
              {onSelectionChange && (
                <td>
                  <input
                    type="checkbox"
                    aria-label={`${selectionLabel} ${rowLabel?.(row.original) ?? row.id}`}
                    checked={keys.has(row.id)}
                    onChange={(e) => {
                      const next = new Set(keys)
                      if (e.target.checked) next.add(row.id)
                      else next.delete(row.id)
                      onSelectionChange([...next])
                    }}
                  />
                </td>
              )}
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
              ))}
            </tr>
          ))}
          {!visible.length && (
            <tr>
              <td colSpan={columns.length + (onSelectionChange ? 1 : 0)}>{empty}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export function VirtualList<T extends { id: string }>({
  label,
  items,
  render,
  height = 240,
  estimate = 40,
  showAll = 'Show all',
  windowed = 'Window rows',
}: {
  label: string
  items: T[]
  render: (item: T) => ReactNode
  height?: number
  estimate?: number
  showAll?: string
  windowed?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [all, setAll] = useState(false)
  const list = useVirtualizer({
    count: items.length,
    getScrollElement: () => ref.current,
    estimateSize: () => estimate,
    getItemKey: (index) => items[index].id,
    overscan: 5,
    enabled: !all,
  })
  return (
    <div>
      <button
        type="button"
        className="w9-btn"
        data-variant="outline"
        onClick={() => {
          if (ref.current) ref.current.scrollTop = 0
          setAll(!all)
        }}
      >
        {all ? windowed : showAll}
      </button>
      <div
        ref={ref}
        className="w9-overflow"
        role="region"
        aria-label={label}
        tabIndex={0}
        style={{ height }}
      >
        <div role="list" style={{ position: 'relative', height: all ? 'auto' : list.getTotalSize() }}>
          {all
            ? items.map((item) => (
                <div role="listitem" key={item.id}>
                  {render(item)}
                </div>
              ))
            : list.getVirtualItems().map((row) => (
                <div
                  key={row.key}
                  ref={list.measureElement}
                  data-index={row.index}
                  role="listitem"
                  aria-posinset={row.index + 1}
                  aria-setsize={items.length}
                  style={{
                    position: 'absolute',
                    width: '100%',
                    top: 0,
                    transform: `translateY(${row.start}px)`,
                  }}
                >
                  {render(items[row.index])}
                </div>
              ))}
        </div>
      </div>
    </div>
  )
}
