'use client'
import type { ReactElement, ReactNode } from 'react'
import {
  Dialog,
  DropdownMenu as Menu,
  Tooltip as Tip,
  Popover as Pop,
  Collapsible as Disclosure,
  Accordion as Fold,
  ScrollArea as Scroll,
} from 'radix-ui'
import { ChevronDown, X } from 'lucide-react'

type OverlayProps = {
  trigger: ReactElement
  title: string
  children: ReactNode
  closeLabel?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function Sheet({ trigger, title, children, closeLabel = 'Close', ...control }: OverlayProps) {
  return (
    <Dialog.Root {...control}>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="w9-overlay" />
        <Dialog.Content className="w9-dialog w9-sheet" data-w9="product" aria-describedby={undefined}>
          <Dialog.Title className="w9-title">{title}</Dialog.Title>
          <Dialog.Close className="w9-close" aria-label={closeLabel}>
            <X size={18} />
          </Dialog.Close>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export function DropdownMenu({
  trigger,
  label,
  items,
}: {
  trigger: ReactElement
  label: string
  items: { id: string; label: string; disabled?: boolean; onSelect: () => void }[]
}) {
  return (
    <Menu.Root>
      <Menu.Trigger asChild>{trigger}</Menu.Trigger>
      <Menu.Portal>
        <Menu.Content
          data-w9="product"
          aria-label={label}
          className="w9-float"
          sideOffset={6}
          collisionPadding={12}
        >
          {items.map((item) => (
            <Menu.Item
              key={item.id}
              className="w9-option"
              disabled={item.disabled}
              onSelect={item.onSelect}
            >
              {item.label}
            </Menu.Item>
          ))}
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  )
}

export function Tooltip({ children, content }: { children: ReactElement; content: string }) {
  return (
    <Tip.Provider delayDuration={350}>
      <Tip.Root>
        <Tip.Trigger asChild>{children}</Tip.Trigger>
        <Tip.Portal>
          <Tip.Content className="w9-tip" sideOffset={7} collisionPadding={12}>
            {content}
          </Tip.Content>
        </Tip.Portal>
      </Tip.Root>
    </Tip.Provider>
  )
}

export function Popover({ trigger, title, children, closeLabel = 'Close', ...control }: OverlayProps) {
  return (
    <Pop.Root {...control}>
      <Pop.Trigger asChild>{trigger}</Pop.Trigger>
      <Pop.Portal>
        <Pop.Content
          data-w9="product"
          className="w9-float w9-pop"
          aria-label={title}
          sideOffset={8}
          collisionPadding={12}
        >
          <strong>{title}</strong>
          <Pop.Close className="w9-close" aria-label={closeLabel}>
            <X size={16} />
          </Pop.Close>
          {children}
        </Pop.Content>
      </Pop.Portal>
    </Pop.Root>
  )
}

export function Collapsible({
  label,
  children,
  ...control
}: {
  label: string
  children: ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  return (
    <Disclosure.Root {...control}>
      <Disclosure.Trigger className="w9-disclosure">
        {label}
        <ChevronDown size={16} />
      </Disclosure.Trigger>
      <Disclosure.Content>{children}</Disclosure.Content>
    </Disclosure.Root>
  )
}

export function Accordion({
  items,
  defaultValue,
}: {
  items: { id: string; label: string; content: ReactNode }[]
  defaultValue?: string
}) {
  return (
    <Fold.Root type="single" collapsible defaultValue={defaultValue}>
      {items.map((item) => (
        <Fold.Item value={item.id} key={item.id}>
          <Fold.Header className="w9-fold">
            <Fold.Trigger className="w9-disclosure">
              {item.label}
              <ChevronDown size={16} />
            </Fold.Trigger>
          </Fold.Header>
          <Fold.Content>{item.content}</Fold.Content>
        </Fold.Item>
      ))}
    </Fold.Root>
  )
}

export function ScrollArea({
  label,
  height = 240,
  children,
}: {
  label: string
  height?: number
  children: ReactNode
}) {
  return (
    <Scroll.Root className="w9-scroll" style={{ height }}>
      <Scroll.Viewport role="region" aria-label={label} tabIndex={0}>
        {children}
      </Scroll.Viewport>
      <Scroll.Scrollbar orientation="vertical">
        <Scroll.Thumb />
      </Scroll.Scrollbar>
      <Scroll.Scrollbar orientation="horizontal">
        <Scroll.Thumb />
      </Scroll.Scrollbar>
      <Scroll.Corner />
    </Scroll.Root>
  )
}
