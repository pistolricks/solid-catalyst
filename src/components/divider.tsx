import { clsx } from 'clsx'
import { splitProps, type ComponentProps } from 'solid-js'

export function Divider(props: { soft?: boolean } & ComponentProps<'hr'>) {
  const [local, rest] = splitProps(props, ['soft', 'class'])
  return (
    <hr
      role="presentation"
      {...rest}
      class={clsx(
        local.class,
        'w-full border-t',
        local.soft && 'border-zinc-950/5 dark:border-white/5',
        !local.soft && 'border-zinc-950/10 dark:border-white/10'
      )}
    />
  )
}
