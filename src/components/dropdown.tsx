import { Menu } from '@ark-ui/solid/menu'
import { clsx } from 'clsx'
import { For, splitProps, type ComponentProps, type JSX } from 'solid-js'
import { Link } from './link'

export function Dropdown(props: ComponentProps<typeof Menu.Root>) {
  return <Menu.Root {...props} />
}

export function DropdownButton(props: ComponentProps<typeof Menu.Trigger>) {
  return <Menu.Trigger {...props} />
}

export function DropdownMenu(props: ComponentProps<typeof Menu.Content>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <Menu.Positioner>
      <Menu.Content
        {...rest}
        class={clsx(
          local.class,
          // Anchor positioning
          '[--anchor-gap:--spacing(2)] [--anchor-padding:--spacing(1)]',
          // Base styles
          'isolate w-max rounded-xl p-1',
          // Invisible border that is only visible in `forced-colors` mode for accessibility purposes
          'outline outline-transparent focus:outline-hidden',
          // Handle scrolling when menu won't fit in viewport
          'overflow-y-auto',
          // Popover background
          'bg-white/75 backdrop-blur-xl dark:bg-zinc-800/75',
          // Shadows
          'shadow-lg ring-1 ring-zinc-950/10 dark:ring-white/10 dark:ring-inset',
          // Define grid at the menu level if subgrid is supported
          'supports-[grid-template-columns:subgrid]:grid supports-[grid-template-columns:subgrid]:grid-cols-[auto_1fr_1.5rem_0.5rem_auto]',
          // Transitions
          'transition data-[state=closed]:duration-100 data-[state=closed]:opacity-0'
        )}
      />
    </Menu.Positioner>
  )
}

type DropdownItemProps = {
  class?: string
  href?: string
  value?: string
  children?: JSX.Element
} & Omit<ComponentProps<typeof Menu.Item>, 'class' | 'value' | 'children'>

let dropdownItemCounter = 0

export function DropdownItem(props: DropdownItemProps) {
  const [local, rest] = splitProps(props, ['class', 'href', 'value', 'children'])
  const generatedValue = `dropdown-item-${++dropdownItemCounter}`
  const itemValue = () => local.value ?? generatedValue

  const classes = clsx(
    local.class,
    // Base styles
    'group cursor-default rounded-lg px-3.5 py-2.5 focus:outline-hidden sm:px-3 sm:py-1.5',
    // Text styles
    'text-left text-base/6 text-zinc-950 sm:text-sm/6 dark:text-white forced-colors:text-[CanvasText]',
    // Highlight (Ark UI Menu uses data-highlighted, not data-focus)
    'data-highlighted:bg-blue-500 data-highlighted:text-white',
    // Disabled state
    'data-disabled:opacity-50',
    // Forced colors mode
    'forced-color-adjust-none forced-colors:data-highlighted:bg-[Highlight] forced-colors:data-highlighted:text-[HighlightText] forced-colors:data-highlighted:*:data-[slot=icon]:text-[HighlightText]',
    // Use subgrid when available but fallback to an explicit grid layout if not
    'col-span-full grid grid-cols-[auto_1fr_1.5rem_0.5rem_auto] items-center supports-[grid-template-columns:subgrid]:grid-cols-subgrid',
    // Icons
    '*:data-[slot=icon]:col-start-1 *:data-[slot=icon]:row-start-1 *:data-[slot=icon]:mr-2.5 *:data-[slot=icon]:-ml-0.5 *:data-[slot=icon]:size-5 sm:*:data-[slot=icon]:mr-2 sm:*:data-[slot=icon]:size-4',
    '*:data-[slot=icon]:text-zinc-500 data-highlighted:*:data-[slot=icon]:text-white dark:*:data-[slot=icon]:text-zinc-400 dark:data-highlighted:*:data-[slot=icon]:text-white',
    // Avatar
    '*:data-[slot=avatar]:mr-2.5 *:data-[slot=avatar]:-ml-1 *:data-[slot=avatar]:size-6 sm:*:data-[slot=avatar]:mr-2 sm:*:data-[slot=avatar]:size-5'
  )

  return (
    <Menu.Item {...rest} value={itemValue()} class={classes}>
      {typeof local.href === 'string' ? <Link href={local.href}>{local.children}</Link> : local.children}
    </Menu.Item>
  )
}

export function DropdownHeader(props: ComponentProps<'div'>) {
  const [local, rest] = splitProps(props, ['class'])
  return <div {...rest} class={clsx(local.class, 'col-span-5 px-3.5 pt-2.5 pb-1 sm:px-3')} />
}

export function DropdownSection(props: ComponentProps<typeof Menu.ItemGroup>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <Menu.ItemGroup
      {...rest}
      class={clsx(
        local.class,
        // Define grid at the section level instead of the item level if subgrid is supported
        'col-span-full supports-[grid-template-columns:subgrid]:grid supports-[grid-template-columns:subgrid]:grid-cols-[auto_1fr_1.5rem_0.5rem_auto]'
      )}
    />
  )
}

export function DropdownHeading(props: ComponentProps<typeof Menu.ItemGroupLabel>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <Menu.ItemGroupLabel
      {...rest}
      class={clsx(
        local.class,
        'col-span-full grid grid-cols-[1fr_auto] gap-x-12 px-3.5 pt-2 pb-1 text-sm/5 font-medium text-zinc-500 sm:px-3 sm:text-xs/5 dark:text-zinc-400'
      )}
    />
  )
}

export function DropdownDivider(props: ComponentProps<typeof Menu.Separator>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <Menu.Separator
      {...rest}
      class={clsx(
        local.class,
        'col-span-full mx-3.5 my-1 h-px border-0 bg-zinc-950/5 sm:mx-3 dark:bg-white/10 forced-colors:bg-[CanvasText]'
      )}
    />
  )
}

export function DropdownLabel(props: ComponentProps<'div'>) {
  const [local, rest] = splitProps(props, ['class'])
  return <div {...rest} data-slot="label" class={clsx(local.class, 'col-start-2 row-start-1')} />
}

export function DropdownDescription(props: ComponentProps<'div'>) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <div
      {...rest}
      data-slot="description"
      class={clsx(
        local.class,
        'col-span-2 col-start-2 row-start-2 text-sm/5 text-zinc-500 group-data-focus:text-white sm:text-xs/5 dark:text-zinc-400 forced-colors:group-data-focus:text-[HighlightText]'
      )}
    />
  )
}

type DropdownShortcutProps = {
  keys: string | string[]
  class?: string
} & Omit<ComponentProps<'kbd'>, 'class' | 'children'>

export function DropdownShortcut(props: DropdownShortcutProps) {
  const [local, rest] = splitProps(props, ['keys', 'class'])
  const chars = () => (Array.isArray(local.keys) ? local.keys : local.keys.split(''))
  return (
    <kbd {...rest} class={clsx(local.class, 'col-start-5 row-start-1 flex justify-self-end')}>
      <For each={chars()}>
        {(char, index) => (
          <kbd
            class={clsx(
              'min-w-[2ch] text-center font-sans text-zinc-400 capitalize group-data-focus:text-white forced-colors:group-data-focus:text-[HighlightText]',
              // Make sure key names that are longer than one character (like "Tab") have extra space
              index() > 0 && char.length > 1 && 'pl-1'
            )}
          >
            {char}
          </kbd>
        )}
      </For>
    </kbd>
  )
}
