import { clsx } from 'clsx'
import { createContext, createSignal, splitProps, useContext, type ComponentProps } from 'solid-js'
import { Link } from './link'

const TableContext = createContext<{ bleed: boolean; dense: boolean; grid: boolean; striped: boolean }>({
  bleed: false,
  dense: false,
  grid: false,
  striped: false,
})

export function Table(
  props: { bleed?: boolean; dense?: boolean; grid?: boolean; striped?: boolean } & ComponentProps<'div'>
) {
  const [local, rest] = splitProps(props, ['bleed', 'dense', 'grid', 'striped', 'class', 'children'])

  return (
    <TableContext.Provider
      value={{
        bleed: local.bleed ?? false,
        dense: local.dense ?? false,
        grid: local.grid ?? false,
        striped: local.striped ?? false,
      }}
    >
      <div class="flow-root">
        <div {...rest} class={clsx(local.class, '-mx-(--gutter) overflow-x-auto whitespace-nowrap')}>
          <div class={clsx('inline-block min-w-full align-middle', !local.bleed && 'sm:px-(--gutter)')}>
            <table class="min-w-full text-left text-sm/6 text-zinc-950 dark:text-white">{local.children}</table>
          </div>
        </div>
      </div>
    </TableContext.Provider>
  )
}

export function TableHead(props: ComponentProps<'thead'>) {
  const [local, rest] = splitProps(props, ['class'])
  return <thead {...rest} class={clsx(local.class, 'text-zinc-500 dark:text-zinc-400')} />
}

export function TableBody(props: ComponentProps<'tbody'>) {
  return <tbody {...props} />
}

const TableRowContext = createContext<{ href?: string; target?: string; title?: string }>({
  href: undefined,
  target: undefined,
  title: undefined,
})

export function TableRow(
  props: { href?: string; target?: string; title?: string } & ComponentProps<'tr'>
) {
  const [local, rest] = splitProps(props, ['href', 'target', 'title', 'class'])
  const ctx = useContext(TableContext)

  return (
    <TableRowContext.Provider value={{ href: local.href, target: local.target, title: local.title }}>
      <tr
        {...rest}
        class={clsx(
          local.class,
          local.href &&
            'has-[[data-row-link][data-focus]]:outline-2 has-[[data-row-link][data-focus]]:-outline-offset-2 has-[[data-row-link][data-focus]]:outline-blue-500 dark:focus-within:bg-white/2.5',
          ctx.striped && 'even:bg-zinc-950/2.5 dark:even:bg-white/2.5',
          local.href && ctx.striped && 'hover:bg-zinc-950/5 dark:hover:bg-white/5',
          local.href && !ctx.striped && 'hover:bg-zinc-950/2.5 dark:hover:bg-white/2.5'
        )}
      />
    </TableRowContext.Provider>
  )
}

export function TableHeader(props: ComponentProps<'th'>) {
  const [local, rest] = splitProps(props, ['class'])
  const ctx = useContext(TableContext)

  return (
    <th
      {...rest}
      class={clsx(
        local.class,
        'border-b border-b-zinc-950/10 px-4 py-2 font-medium first:pl-(--gutter,--spacing(2)) last:pr-(--gutter,--spacing(2)) dark:border-b-white/10',
        ctx.grid && 'border-l border-l-zinc-950/5 first:border-l-0 dark:border-l-white/5',
        !ctx.bleed && 'sm:first:pl-1 sm:last:pr-1'
      )}
    />
  )
}

export function TableCell(props: ComponentProps<'td'>) {
  const [local, rest] = splitProps(props, ['class', 'children'])
  const ctx = useContext(TableContext)
  const rowCtx = useContext(TableRowContext)
  const [cellRef, setCellRef] = createSignal<HTMLElement | null>(null)

  return (
    <td
      ref={rowCtx.href ? setCellRef : undefined}
      {...rest}
      class={clsx(
        local.class,
        'relative px-4 first:pl-(--gutter,--spacing(2)) last:pr-(--gutter,--spacing(2))',
        !ctx.striped && 'border-b border-zinc-950/5 dark:border-white/5',
        ctx.grid && 'border-l border-l-zinc-950/5 first:border-l-0 dark:border-l-white/5',
        ctx.dense ? 'py-2.5' : 'py-4',
        !ctx.bleed && 'sm:first:pl-1 sm:last:pr-1'
      )}
    >
      {rowCtx.href && (
        <Link
          data-row-link
          href={rowCtx.href}
          target={rowCtx.target}
          aria-label={rowCtx.title}
          tabIndex={cellRef()?.previousElementSibling === null ? 0 : -1}
          class="absolute inset-0 focus:outline-hidden"
        />
      )}
      {local.children}
    </td>
  )
}
