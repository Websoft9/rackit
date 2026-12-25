import type { ComponentProps } from 'react'

export function MarkdownTable({ children, ...props }: ComponentProps<'table'>) {
  return (
    <div className="doc-table-scroll" tabIndex={0}>
      <table {...props}>{children}</table>
    </div>
  )
}

export function MarkdownHeaderCell(props: ComponentProps<'th'>) {
  return <th scope="col" {...props} />
}
