import { clsx } from 'clsx'
import { splitProps, type ComponentProps, type JSX } from 'solid-js'
import { TouchTarget } from './button'
import { Link } from './link'

export function Sidebar(props: ComponentProps<'nav'>) {
  const [local, rest] = splitProps(props, ['class'])
  return <nav {...rest} class={clsx(local.class, 'flex h-full min-h-0 flex-col')} />
}

export function SidebarHeader(props: ComponentProps<'div'>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <div
      {...rest}
      class={clsx(
        local.class,
        'flex flex-col border-b border-zinc-950/5 p-4 dark:border-white/5 [&>[data-slot=section]+[data-slot=section]]:mt-2.5'
      )}
    />
  )
}

export function SidebarBody(props: ComponentProps<'div'>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <div
      {...rest}
      class={clsx(
        local.class,
        'flex flex-1 flex-col overflow-y-auto p-4 [&>[data-slot=section]+[data-slot=section]]:mt-8'
      )}
    />
  )
}

export function SidebarFooter(props: ComponentProps<'div'>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <div
      {...rest}
      class={clsx(
        local.class,
        'flex flex-col border-t border-zinc-950/5 p-4 dark:border-white/5 [&>[data-slot=section]+[data-slot=section]]:mt-2.5'
      )}
    />
  )
}

export function SidebarSection(props: ComponentProps<'div'>) {
  const [local, rest] = splitProps(props, ['class'])
  return <div {...rest} data-slot="section" class={clsx(local.class, 'flex flex-col gap-0.5')} />
}

export function SidebarDivider(props: ComponentProps<'hr'>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <hr
      {...rest}
      class={clsx(local.class, 'my-4 border-t border-zinc-950/5 lg:-mx-4 dark:border-white/5')}
    />
  )
}

export function SidebarSpacer(props: ComponentProps<'div'>) {
  const [local, rest] = splitProps(props, ['class'])
  return <div aria-hidden="true" {...rest} class={clsx(local.class, 'mt-8 flex-1')} />
}

export function SidebarHeading(props: ComponentProps<'h3'>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <h3
      {...rest}
      class={clsx(local.class, 'mb-1 px-2 text-xs/6 font-medium text-zinc-500 dark:text-zinc-400')}
    />
  )
}

type SidebarItemBaseProps = {
  current?: boolean
  class?: string
  children?: JSX.Element
}

type SidebarItemButtonProps = SidebarItemBaseProps &
  Omit<ComponentProps<'button'>, 'class' | 'children'> & { href?: never }

type SidebarItemLinkProps = SidebarItemBaseProps &
  Omit<ComponentProps<'a'>, 'class' | 'children' | 'href'> & { href: string }

export function SidebarItem(props: SidebarItemButtonProps | SidebarItemLinkProps) {
  const classes = clsx(
    // Base
    'flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left text-base/6 font-medium text-zinc-950 sm:py-2 sm:text-sm/5',
    // Leading icon/icon-only
    '*:data-[slot=icon]:size-6 *:data-[slot=icon]:shrink-0 *:data-[slot=icon]:fill-zinc-500 sm:*:data-[slot=icon]:size-5',
    // Trailing icon (down chevron or similar)
    '*:last:data-[slot=icon]:ml-auto *:last:data-[slot=icon]:size-5 sm:*:last:data-[slot=icon]:size-4',
    // Avatar
    '*:data-[slot=avatar]:-m-0.5 *:data-[slot=avatar]:size-7 sm:*:data-[slot=avatar]:size-6',
    // Hover
    'data-hover:bg-zinc-950/5 data-hover:*:data-[slot=icon]:fill-zinc-950 hover:bg-zinc-950/5',
    // Active
    'data-active:bg-zinc-950/5 data-active:*:data-[slot=icon]:fill-zinc-950 active:bg-zinc-950/5',
    // Current
    'data-current:*:data-[slot=icon]:fill-zinc-950',
    // Dark mode
    'dark:text-white dark:*:data-[slot=icon]:fill-zinc-400',
    'dark:data-hover:bg-white/5 dark:data-hover:*:data-[slot=icon]:fill-white dark:hover:bg-white/5',
    'dark:data-active:bg-white/5 dark:data-active:*:data-[slot=icon]:fill-white',
    'dark:data-current:*:data-[slot=icon]:fill-white'
  )

  return (
    <span class={clsx(props.class, 'relative')}>
      {props.current && (
        <span class="absolute inset-y-2 -left-4 w-0.5 rounded-full bg-zinc-950 dark:bg-white" />
      )}
      {typeof props.href === 'string' ? (
        (() => {
          const [, rest] = splitProps(props as SidebarItemLinkProps, ['class', 'children', 'current'])
          return (
            <Link
              {...rest}
              class={classes}
              data-current={props.current ? 'true' : undefined}
            >
              <TouchTarget>{props.children}</TouchTarget>
            </Link>
          )
        })()
      ) : (
        (() => {
          const [, rest] = splitProps(props as SidebarItemButtonProps, ['class', 'children', 'current'])
          return (
            <button
              type="button"
              {...rest}
              class={clsx('cursor-default', classes)}
              data-current={props.current ? 'true' : undefined}
            >
              <TouchTarget>{props.children}</TouchTarget>
            </button>
          )
        })()
      )}
    </span>
  )
}

export function SidebarLabel(props: ComponentProps<'span'>) {
  const [local, rest] = splitProps(props, ['class'])
  return <span {...rest} class={clsx(local.class, 'truncate')} />
}
