import { clsx } from 'clsx'
import { splitProps, type ComponentProps } from 'solid-js'
import { Link } from './link'

export function Text(props: ComponentProps<'p'>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <p
      data-slot="text"
      {...rest}
      class={clsx(local.class, 'text-base/6 text-zinc-500 sm:text-sm/6 dark:text-zinc-400')}
    />
  )
}

export function TextLink(props: ComponentProps<typeof Link>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <Link
      {...rest}
      class={clsx(
        local.class,
        'text-zinc-950 underline decoration-zinc-950/50 data-hover:decoration-zinc-950 dark:text-white dark:decoration-white/50 dark:data-hover:decoration-white'
      )}
    />
  )
}

export function Strong(props: ComponentProps<'strong'>) {
  const [local, rest] = splitProps(props, ['class'])
  return <strong {...rest} class={clsx(local.class, 'font-medium text-zinc-950 dark:text-white')} />
}

export function Code(props: ComponentProps<'code'>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <code
      {...rest}
      class={clsx(
        local.class,
        'rounded-sm border border-zinc-950/10 bg-zinc-950/2.5 px-0.5 text-sm font-medium text-zinc-950 sm:text-[0.8125rem] dark:border-white/20 dark:bg-white/5 dark:text-white'
      )}
    />
  )
}
