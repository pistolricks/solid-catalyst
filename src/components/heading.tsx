import { clsx } from 'clsx'
import { Dynamic } from 'solid-js/web'
import { splitProps, type JSX } from 'solid-js'

type HeadingProps = {
  level?: 1 | 2 | 3 | 4 | 5 | 6
  class?: string
} & Omit<JSX.HTMLAttributes<HTMLHeadingElement>, 'class'>

export function Heading(props: HeadingProps) {
  const [local, rest] = splitProps(props, ['class', 'level'])
  return (
    <Dynamic
      component={`h${local.level ?? 1}`}
      {...rest}
      class={clsx(local.class, 'text-2xl/8 font-semibold text-zinc-950 sm:text-xl/8 dark:text-white')}
    />
  )
}

export function Subheading(props: HeadingProps) {
  const [local, rest] = splitProps(props, ['class', 'level'])
  return (
    <Dynamic
      component={`h${local.level ?? 2}`}
      {...rest}
      class={clsx(local.class, 'text-base/7 font-semibold text-zinc-950 sm:text-sm/6 dark:text-white')}
    />
  )
}
