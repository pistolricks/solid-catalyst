import { clsx } from 'clsx'
import { Show, splitProps, type ComponentProps, type JSX } from 'solid-js'
import { TouchTarget } from './button'
import { Link } from './link'

export function Navbar(props: ComponentProps<'nav'>) {
  const [local, rest] = splitProps(props, ['class'])
  return <nav {...rest} class={clsx(local.class, 'flex flex-1 items-center gap-4 py-2.5')} />
}

export function NavbarDivider(props: ComponentProps<'div'>) {
  const [local, rest] = splitProps(props, ['class'])
  return <div aria-hidden="true" {...rest} class={clsx(local.class, 'h-6 w-px bg-zinc-950/10 dark:bg-white/10')} />
}

export function NavbarSection(props: ComponentProps<'div'>) {
  const [local, rest] = splitProps(props, ['class'])
  return <div {...rest} class={clsx(local.class, 'flex items-center gap-3')} />
}

export function NavbarSpacer(props: ComponentProps<'div'>) {
  const [local, rest] = splitProps(props, ['class'])
  return <div aria-hidden="true" {...rest} class={clsx(local.class, '-ml-4 flex-1')} />
}

type NavbarItemBaseProps = {
  current?: boolean
  class?: string
  children?: JSX.Element
}

type NavbarItemAsButton = NavbarItemBaseProps & { href?: never } & Omit<ComponentProps<'button'>, 'class' | 'children'>
type NavbarItemAsLink = NavbarItemBaseProps & { href: string } & Omit<ComponentProps<typeof Link>, 'class' | 'children'>

export type NavbarItemProps = NavbarItemAsButton | NavbarItemAsLink

export function NavbarItem(props: NavbarItemProps) {
  const [local, rest] = splitProps(props as NavbarItemBaseProps & { href?: string } & Record<string, unknown>, [
    'current',
    'class',
    'children',
    'href',
  ])

  const classes = clsx(
    // Base
    'relative flex min-w-0 items-center gap-3 rounded-lg p-2 text-left text-base/6 font-medium text-zinc-950 sm:text-sm/5',
    // Leading icon/icon-only
    '*:data-[slot=icon]:size-6 *:data-[slot=icon]:shrink-0 *:data-[slot=icon]:fill-zinc-500 sm:*:data-[slot=icon]:size-5',
    // Trailing icon (down chevron or similar)
    '*:not-nth-2:last:data-[slot=icon]:ml-auto *:not-nth-2:last:data-[slot=icon]:size-5 sm:*:not-nth-2:last:data-[slot=icon]:size-4',
    // Avatar
    '*:data-[slot=avatar]:-m-0.5 *:data-[slot=avatar]:size-7 *:data-[slot=avatar]:[--avatar-radius:var(--radius-md)] sm:*:data-[slot=avatar]:size-6',
    // Hover
    'data-hover:bg-zinc-950/5 data-hover:*:data-[slot=icon]:fill-zinc-950',
    // Active
    'data-active:bg-zinc-950/5 data-active:*:data-[slot=icon]:fill-zinc-950',
    // Dark mode
    'dark:text-white dark:*:data-[slot=icon]:fill-zinc-400',
    'dark:data-hover:bg-white/5 dark:data-hover:*:data-[slot=icon]:fill-white',
    'dark:data-active:bg-white/5 dark:data-active:*:data-[slot=icon]:fill-white'
  )

  return (
    <span class={clsx(local.class, 'relative')}>
      <Show when={local.current}>
        <span class="absolute inset-x-2 -bottom-2.5 h-0.5 rounded-full bg-zinc-950 dark:bg-white" />
      </Show>
      {typeof local.href === 'string' ? (
        <Link
          {...(rest as unknown as Omit<ComponentProps<typeof Link>, 'href'>)}
          href={local.href}
          class={classes}
          data-current={local.current ? 'true' : undefined}
        >
          <TouchTarget>{local.children}</TouchTarget>
        </Link>
      ) : (
        <button
          type="button"
          {...(rest as unknown as ComponentProps<'button'>)}
          class={clsx('cursor-default', classes)}
          data-current={local.current ? 'true' : undefined}
        >
          <TouchTarget>{local.children}</TouchTarget>
        </button>
      )}
    </span>
  )
}

export function NavbarLabel(props: ComponentProps<'span'>) {
  const [local, rest] = splitProps(props, ['class'])
  return <span {...rest} class={clsx(local.class, 'truncate')} />
}
