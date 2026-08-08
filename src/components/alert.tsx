import { Dialog as ArkDialog } from '@ark-ui/solid/dialog'
import { clsx } from 'clsx'
import { splitProps, type ComponentProps, type JSX } from 'solid-js'
import { Text } from './text'

const sizes = {
  xs: 'sm:max-w-xs',
  sm: 'sm:max-w-sm',
  md: 'sm:max-w-md',
  lg: 'sm:max-w-lg',
  xl: 'sm:max-w-xl',
  '2xl': 'sm:max-w-2xl',
  '3xl': 'sm:max-w-3xl',
  '4xl': 'sm:max-w-4xl',
  '5xl': 'sm:max-w-5xl',
}

type AlertProps = {
  size?: keyof typeof sizes
  class?: string
  open: boolean
  onClose: (open: false) => void
  children?: JSX.Element
}

export function Alert(props: AlertProps) {
  const [local] = splitProps(props, ['size', 'class', 'open', 'onClose', 'children'])
  const size = () => local.size ?? 'md'
  return (
    <ArkDialog.Root
      open={local.open}
      onOpenChange={(details) => {
        if (!details.open) local.onClose(false)
      }}
    >
      <ArkDialog.Backdrop class="fixed inset-0 flex w-screen justify-center overflow-y-auto bg-zinc-950/15 px-2 py-2 transition duration-100 focus:outline-0 data-[state=closed]:opacity-0 sm:px-6 sm:py-8 lg:px-8 lg:py-16 dark:bg-zinc-950/50" />
      <ArkDialog.Positioner class="fixed inset-0 w-screen overflow-y-auto pt-6 sm:pt-0">
        <div class="grid min-h-full grid-rows-[1fr_auto_1fr] justify-items-center p-8 sm:grid-rows-[1fr_auto_3fr] sm:p-4">
          <ArkDialog.Content
            class={clsx(
              local.class,
              sizes[size()],
              'row-start-2 w-full rounded-2xl bg-white p-8 shadow-lg ring-1 ring-zinc-950/10 sm:rounded-2xl sm:p-6 dark:bg-zinc-900 dark:ring-white/10 forced-colors:outline',
              'transition duration-100 will-change-transform data-[state=closed]:opacity-0 data-[state=closed]:scale-95'
            )}
          >
            {local.children}
          </ArkDialog.Content>
        </div>
      </ArkDialog.Positioner>
    </ArkDialog.Root>
  )
}

export function AlertTitle(props: ComponentProps<typeof ArkDialog.Title>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <ArkDialog.Title
      {...rest}
      class={clsx(
        local.class,
        'text-center text-base/6 font-semibold text-balance text-zinc-950 sm:text-left sm:text-sm/6 sm:text-wrap dark:text-white'
      )}
    />
  )
}

export function AlertDescription(props: ComponentProps<typeof Text>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <ArkDialog.Description>
      <Text {...rest} class={clsx(local.class, 'mt-2 text-center text-pretty sm:text-left')} />
    </ArkDialog.Description>
  )
}

export function AlertBody(props: ComponentProps<'div'>) {
  const [local, rest] = splitProps(props, ['class'])
  return <div {...rest} class={clsx(local.class, 'mt-4')} />
}

export function AlertActions(props: ComponentProps<'div'>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <div
      {...rest}
      class={clsx(
        local.class,
        'mt-6 flex flex-col-reverse items-center justify-end gap-3 *:w-full sm:mt-4 sm:flex-row sm:*:w-auto'
      )}
    />
  )
}
