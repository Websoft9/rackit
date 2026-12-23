'use client'
import type { ReactNode } from 'react'
import {
  ComboBox,
  Input,
  Label,
  ListBox,
  ListBoxItem,
  Button,
  Popover,
  DatePicker as DateRoot,
  DateRangePicker as RangeRoot,
  DateInput,
  DateSegment,
  Calendar,
  RangeCalendar,
  CalendarGrid,
  CalendarCell,
  Heading,
  Dialog,
  Group,
  FieldError,
  I18nProvider,
} from 'react-aria-components'
import { parseDate } from '@internationalized/date'
import { ChevronDown, CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'

export function Breadcrumb({
  label = 'Breadcrumb',
  items,
}: {
  label?: string
  items: { label: string; href?: string }[]
}) {
  return (
    <nav aria-label={label} className="w9-crumb">
      <ol>
        {items.map(({ label, href }, i) => (
          <li key={i}>
            {i > 0 && <span aria-hidden>/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page">{label}</span>
            ) : href ? (
              <a href={href}>{label}</a>
            ) : (
              label
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function Skeleton({ label = 'Loading', lines = 3 }: { label?: string; lines?: number }) {
  return (
    <div role="status" className="w9-skeleton">
      <span>{label}</span>
      {Array.from({ length: lines }, (_, i) => (
        <div key={i} aria-hidden />
      ))}
    </div>
  )
}

export function Separator({
  vertical = false,
  decorative = false,
}: {
  vertical?: boolean
  decorative?: boolean
}) {
  return (
    <div
      className="w9-separator"
      role={decorative ? 'presentation' : 'separator'}
      aria-orientation={decorative ? undefined : vertical ? 'vertical' : 'horizontal'}
      data-vertical={vertical}
    />
  )
}

export function Pagination({
  page,
  pages,
  onChange,
  label = 'Pagination',
  previous = 'Previous',
  next = 'Next',
}: {
  page: number
  pages: number
  onChange: (page: number) => void
  label?: string
  previous?: string
  next?: string
}) {
  if (pages < 1) return null
  const current = Math.max(1, Math.min(page, pages))
  return (
    <nav className="w9-row" aria-label={label}>
      <button
        type="button"
        className="w9-btn"
        data-variant="outline"
        disabled={current === 1}
        onClick={() => onChange(current - 1)}
      >
        {previous}
      </button>
      <span aria-live="polite">
        <b aria-current="page">{current}</b> / {pages}
      </span>
      <button
        type="button"
        className="w9-btn"
        data-variant="outline"
        disabled={current === pages}
        onClick={() => onChange(current + 1)}
      >
        {next}
      </button>
    </nav>
  )
}

export function Combobox({
  label,
  items,
  value,
  onChange,
  empty = 'No matches',
  placeholder,
  locale = 'en',
  required = false,
}: {
  label: string
  items: { id: string; label: string; disabled?: boolean; description?: string }[]
  value: string | null
  onChange: (id: string | null) => void
  empty?: string
  placeholder?: string
  locale?: string
  required?: boolean
}) {
  return (
    <I18nProvider locale={locale}>
      <ComboBox
        className="w9-picker"
        defaultItems={items}
        selectedKey={value}
        onSelectionChange={(key) => onChange(key == null ? null : String(key))}
        allowsEmptyCollection
        isRequired={required}
      >
        <Label>{label}</Label>
        <Group className="w9-picker-input">
          <Input placeholder={placeholder} />
          <Button>
            <ChevronDown size={16} />
          </Button>
        </Group>
        <Popover className="w9-float w9-options" data-w9="product">
          <ListBox renderEmptyState={() => empty}>
            {(item: (typeof items)[number]) => (
              <ListBoxItem
                id={item.id}
                textValue={item.label}
                isDisabled={item.disabled}
                className="w9-option"
              >
                {item.label}
                {item.description && <small>{item.description}</small>}
              </ListBoxItem>
            )}
          </ListBox>
        </Popover>
        <FieldError />
      </ComboBox>
    </I18nProvider>
  )
}

type DateOptions = { label: string; locale?: string; min?: string; max?: string; required?: boolean }
function calendarOptions({ min, max, required }: DateOptions) {
  return {
    minValue: min ? parseDate(min) : undefined,
    maxValue: max ? parseDate(max) : undefined,
    isRequired: required,
    className: 'w9-picker',
  }
}
function CalendarFields({
  label,
  range = false,
  children,
}: {
  label: string
  range?: boolean
  children: ReactNode
}) {
  return (
    <>
      <Label>{label}</Label>
      <Group className="w9-picker-input">
        <DateInput slot={range ? 'start' : undefined}>
          {(segment) => <DateSegment segment={segment} />}
        </DateInput>
        {range && (
          <>
            <span aria-hidden>–</span>
            <DateInput slot="end">{(segment) => <DateSegment segment={segment} />}</DateInput>
          </>
        )}
        <Button>
          <CalendarDays size={16} />
        </Button>
      </Group>
      <FieldError />
      <Popover data-w9="product" className="w9-float">
        <Dialog>{children}</Dialog>
      </Popover>
    </>
  )
}
function CalendarBody() {
  return (
    <>
      <div className="w9-calendar-nav">
        <Button slot="previous">
          <ChevronLeft size={16} />
        </Button>
        <Heading />
        <Button slot="next">
          <ChevronRight size={16} />
        </Button>
      </div>
      <CalendarGrid>{(date) => <CalendarCell date={date} />}</CalendarGrid>
    </>
  )
}
export function DatePicker({
  value,
  onChange,
  ...props
}: DateOptions & { value: string | null; onChange: (value: string | null) => void }) {
  return (
    <I18nProvider locale={props.locale ?? 'en'}>
      <DateRoot
        {...calendarOptions(props)}
        value={value ? parseDate(value) : null}
        onChange={(date) => onChange(date?.toString() ?? null)}
      >
        <CalendarFields label={props.label}>
          <Calendar>
            <CalendarBody />
          </Calendar>
        </CalendarFields>
      </DateRoot>
    </I18nProvider>
  )
}
type Interval = { start: string; end: string }
export function DateRangePicker({
  value,
  onChange,
  ...props
}: DateOptions & { value: Interval | null; onChange: (value: Interval | null) => void }) {
  return (
    <I18nProvider locale={props.locale ?? 'en'}>
      <RangeRoot
        {...calendarOptions(props)}
        value={value ? { start: parseDate(value.start), end: parseDate(value.end) } : null}
        onChange={(v) => onChange(v ? { start: v.start.toString(), end: v.end.toString() } : null)}
      >
        <CalendarFields label={props.label} range>
          <RangeCalendar>
            <CalendarBody />
          </RangeCalendar>
        </CalendarFields>
      </RangeRoot>
    </I18nProvider>
  )
}
