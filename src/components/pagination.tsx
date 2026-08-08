import { clsx } from 'clsx'
import { splitProps, type ComponentProps, type JSX } from 'solid-js'
import { Button } from './button'

export function Pagination(props: ComponentProps<'nav'>) {
  const [local, rest] = splitProps(props, ['aria-label', 'class'])
  return (
    <nav
      aria-label={local['aria-label'] ?? 'Page navigation'}
      {...rest}
      class={clsx(local.class, 'flex gap-x-2')}
    />
  )
}

export function PaginationPrevious(props: { href?: string | null; class?: string; children?: JSX.Element }) {
  const [local] = splitProps(props, ['href', 'class', 'children'])
  return (
    <span class={clsx(local.class, 'grow basis-0')}>
      {local.href == null ? (
        <Button disabled plain aria-label="Previous page">
          <svg class="stroke-current" data-slot="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M2.75 8H13.25M2.75 8L5.25 5.5M2.75 8L5.25 10.5"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          {local.children ?? 'Previous'}
        </Button>
      ) : (
        <Button href={local.href} plain aria-label="Previous page">
          <svg class="stroke-current" data-slot="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M2.75 8H13.25M2.75 8L5.25 5.5M2.75 8L5.25 10.5"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          {local.children ?? 'Previous'}
        </Button>
      )}
    </span>
  )
}

export function PaginationNext(props: { href?: string | null; class?: string; children?: JSX.Element }) {
  const [local] = splitProps(props, ['href', 'class', 'children'])
  return (
    <span class={clsx(local.class, 'flex grow basis-0 justify-end')}>
      {local.href == null ? (
        <Button disabled plain aria-label="Next page">
          {local.children ?? 'Next'}
          <svg class="stroke-current" data-slot="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M13.25 8L2.75 8M13.25 8L10.75 10.5M13.25 8L10.75 5.5"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </Button>
      ) : (
        <Button href={local.href} plain aria-label="Next page">
          {local.children ?? 'Next'}
          <svg class="stroke-current" data-slot="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M13.25 8L2.75 8M13.25 8L10.75 10.5M13.25 8L10.75 5.5"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </Button>
      )}
    </span>
  )
}

export function PaginationList(props: ComponentProps<'span'>) {
  const [local, rest] = splitProps(props, ['class'])
  return <span {...rest} class={clsx(local.class, 'hidden items-baseline gap-x-2 sm:flex')} />
}

export function PaginationPage(props: {
  href: string
  class?: string
  current?: boolean
  children?: JSX.Element
}) {
  const [local] = splitProps(props, ['href', 'class', 'current', 'children'])
  return (
    <Button
      href={local.href}
      plain
      aria-label={`Page ${local.children}`}
      aria-current={local.current ? 'page' : undefined}
      class={clsx(
        local.class,
        'min-w-9 before:absolute before:-inset-px before:rounded-lg',
        local.current && 'before:bg-zinc-950/5 dark:before:bg-white/10'
      )}
    >
      <span class="-mx-0.5">{local.children}</span>
    </Button>
  )
}

export function PaginationGap(props: ComponentProps<'span'>) {
  const [local, rest] = splitProps(props, ['class', 'children'])
  return (
    <span
      aria-hidden="true"
      {...rest}
      class={clsx(local.class, 'w-9 text-center text-sm/6 font-semibold text-zinc-950 select-none dark:text-white')}
    >
      {local.children ?? <>&hellip;</>}
    </span>
  )
}
