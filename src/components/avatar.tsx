import { clsx } from 'clsx'
import { splitProps, Show, type ComponentProps } from 'solid-js'
import { TouchTarget } from './button'
import { Link } from './link'

type AvatarProps = {
  src?: string | null
  square?: boolean
  initials?: string
  alt?: string
  class?: string
}

export function Avatar(props: AvatarProps & Omit<ComponentProps<'span'>, 'class'>) {
  const [local, rest] = splitProps(props, ['src', 'square', 'initials', 'alt', 'class'])

  return (
    <span
      data-slot="avatar"
      {...rest}
      class={clsx(
        local.class,
        // Basic layout
        'inline-grid shrink-0 align-middle [--avatar-radius:20%] *:col-start-1 *:row-start-1',
        'outline -outline-offset-1 outline-black/10 dark:outline-white/10',
        // Border radius
        local.square ? 'rounded-(--avatar-radius) *:rounded-(--avatar-radius)' : 'rounded-full *:rounded-full'
      )}
    >
      <Show when={local.initials}>
        <svg
          class="size-full fill-current p-[5%] text-[48px] font-medium uppercase select-none"
          viewBox="0 0 100 100"
          aria-hidden={local.alt ? undefined : 'true'}
        >
          <Show when={local.alt}>
            <title>{local.alt}</title>
          </Show>
          <text
            x="50%"
            y="50%"
            alignment-baseline="middle"
            dominant-baseline="middle"
            text-anchor="middle"
            dy=".125em"
          >
            {local.initials}
          </text>
        </svg>
      </Show>
      <Show when={local.src}>
        <img class="size-full" src={local.src ?? undefined} alt={local.alt ?? ''} />
      </Show>
    </span>
  )
}

type AvatarButtonBaseProps = AvatarProps

type AvatarButtonAsButton = AvatarButtonBaseProps & { href?: never } & Omit<
    ComponentProps<'button'>,
    'class'
  >
type AvatarButtonAsLink = AvatarButtonBaseProps & { href: string } & Omit<ComponentProps<typeof Link>, 'class'>

export type AvatarButtonProps = AvatarButtonAsButton | AvatarButtonAsLink

export function AvatarButton(props: AvatarButtonProps) {
  const [local, rest] = splitProps(
    props as AvatarButtonBaseProps & { href?: string } & Record<string, unknown>,
    ['src', 'square', 'initials', 'alt', 'class', 'href']
  )

  const classes = () =>
    clsx(
      local.class,
      local.square ? 'rounded-[20%]' : 'rounded-full',
      'relative inline-grid focus:not-data-focus:outline-hidden data-focus:outline-2 data-focus:outline-offset-2 data-focus:outline-blue-500'
    )

  if (typeof local.href === 'string') {
    return (
      <Link {...(rest as ComponentProps<'a'>)} href={local.href} class={classes()}>
        <TouchTarget>
          <Avatar src={local.src} square={local.square} initials={local.initials} alt={local.alt} />
        </TouchTarget>
      </Link>
    )
  }

  return (
    <button type="button" {...(rest as ComponentProps<'button'>)} class={classes()}>
      <TouchTarget>
        <Avatar src={local.src} square={local.square} initials={local.initials} alt={local.alt} />
      </TouchTarget>
    </button>
  )
}
