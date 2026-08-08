import { Field as ArkField } from '@ark-ui/solid/field'
import { Fieldset as ArkFieldset } from '@ark-ui/solid/fieldset'
import { clsx } from 'clsx'
import { splitProps, type ComponentProps } from 'solid-js'

export function Fieldset(props: ComponentProps<typeof ArkFieldset.Root>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <ArkFieldset.Root
      {...rest}
      class={clsx(local.class, '*:data-[slot=text]:mt-1 [&>*+[data-slot=control]]:mt-6')}
    />
  )
}

export function Legend(props: ComponentProps<typeof ArkFieldset.Legend>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <ArkFieldset.Legend
      data-slot="legend"
      {...rest}
      class={clsx(
        local.class,
        'text-base/6 font-semibold text-zinc-950 data-disabled:opacity-50 sm:text-sm/6 dark:text-white'
      )}
    />
  )
}

export function FieldGroup(props: ComponentProps<'div'>) {
  const [local, rest] = splitProps(props, ['class'])
  return <div data-slot="control" {...rest} class={clsx(local.class, 'space-y-8')} />
}

export function Field(props: ComponentProps<typeof ArkField.Root>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <ArkField.Root
      {...rest}
      class={clsx(
        local.class,
        '[&>[data-slot=label]+[data-slot=control]]:mt-3',
        '[&>[data-slot=label]+[data-slot=description]]:mt-1',
        '[&>[data-slot=description]+[data-slot=control]]:mt-3',
        '[&>[data-slot=control]+[data-slot=description]]:mt-3',
        '[&>[data-slot=control]+[data-slot=error]]:mt-3',
        '*:data-[slot=label]:font-medium'
      )}
    />
  )
}

export function Label(props: ComponentProps<typeof ArkField.Label>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <ArkField.Label
      data-slot="label"
      {...rest}
      class={clsx(
        local.class,
        'text-base/6 text-zinc-950 select-none data-disabled:opacity-50 sm:text-sm/6 dark:text-white'
      )}
    />
  )
}

export function Description(props: ComponentProps<typeof ArkField.HelperText>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <ArkField.HelperText
      data-slot="description"
      {...rest}
      class={clsx(local.class, 'text-base/6 text-zinc-500 data-disabled:opacity-50 sm:text-sm/6 dark:text-zinc-400')}
    />
  )
}

export function ErrorMessage(props: ComponentProps<typeof ArkField.ErrorText>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <ArkField.ErrorText
      data-slot="error"
      {...rest}
      class={clsx(local.class, 'text-base/6 text-red-600 data-disabled:opacity-50 sm:text-sm/6 dark:text-red-500')}
    />
  )
}
