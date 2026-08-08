import { clsx } from 'clsx'
import { splitProps, type ComponentProps } from 'solid-js'

export function DescriptionList(props: ComponentProps<'dl'>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <dl
      {...rest}
      class={clsx(
        local.class,
        'grid grid-cols-1 text-base/6 sm:grid-cols-[min(50%,--spacing(80))_auto] sm:text-sm/6'
      )}
    />
  )
}

export function DescriptionTerm(props: ComponentProps<'dt'>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <dt
      {...rest}
      class={clsx(
        local.class,
        'col-start-1 border-t border-zinc-950/5 pt-3 text-zinc-500 first:border-none sm:border-t sm:border-zinc-950/5 sm:py-3 dark:border-white/5 dark:text-zinc-400 sm:dark:border-white/5'
      )}
    />
  )
}

export function DescriptionDetails(props: ComponentProps<'dd'>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <dd
      {...rest}
      class={clsx(
        local.class,
        'pt-1 pb-3 text-zinc-950 sm:border-t sm:border-zinc-950/5 sm:py-3 sm:nth-2:border-none dark:text-white dark:sm:border-white/5'
      )}
    />
  )
}
