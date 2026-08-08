# solid-catalyst Port Conventions

This document defines how React Catalyst components are ported to SolidJS.

## File layout
- Source files under `src/components/<kebab-name>.tsx`, one file per Catalyst component group (same file names as the React source).
- Only export the public component functions — no default exports.

## React → Solid syntax mapping

| React | Solid |
|-------|-------|
| `import React, { forwardRef } from 'react'` | remove; Solid has no forwardRef |
| `React.forwardRef((props, ref) => …)` | `function Foo(props: FooProps) { … }`; the ref is passed as `props.ref` and forwarded to the underlying element via `ref={props.ref}` |
| `React.ComponentPropsWithoutRef<'div'>` | `ComponentProps<'div'>` (from `solid-js`) |
| `React.ComponentPropsWithoutRef<typeof X>` | `ComponentProps<typeof X>` |
| `React.ReactNode` | `JSX.Element` (from `solid-js`) |
| `className` | `class` |
| `htmlFor` | `for` |
| `props.children` destructured | do NOT destructure — always use `props.children` and `splitProps(props, [...])` for other props |
| Destructured JSX props | use `splitProps(props, ['x', 'y'])`; never destructure props directly in function signature |
| `useState`/`useContext` | `createSignal` / `createContext` + `useContext` from `solid-js` |
| Fragment `<>…</>` | same |
| Rendering dynamic tag `Element = 'h' + level` then `<Element/>` | `<Dynamic component={...} />` from `solid-js/web` |
| `key` on lists | Solid uses `<For each={list}>{(item) => …}</For>` — no `key` prop |

## Ref forwarding
Solid: pass `ref` as a normal prop.
```tsx
export function Input(props: { ref?: HTMLInputElement | ((el: HTMLInputElement) => void) } & ComponentProps<'input'>) {
  const [local, rest] = splitProps(props, ['ref', 'class'])
  return <input ref={local.ref} {...rest} class={...} />
}
```

## Headless UI React → Ark UI Solid mapping

| Headless UI React | Ark UI Solid |
|---|---|
| `<Headless.Button ...>` | native `<button ...>` (Ark UI has no headless button primitive; keep the same data attributes). Use `data-hover:`/`data-focus:`/`data-active:`/`data-disabled:` styles as-is (they still work as ordinary Tailwind arbitrary variants only on children where Ark UI applies them — for plain buttons drop these variants and use `hover:`/`focus:`/`active:`/`disabled:` variants if you need styling). For plain button behavior, use a native `<button type="button">` and keep Catalyst's classes; Tailwind `data-hover:` etc. still produce CSS that only takes effect when the attributes exist, so it's safe to keep them for consistency. |
| `<Headless.DataInteractive>` | just render children — no wrapper needed |
| `<Headless.Input>` | native `<input>` |
| `<Headless.Textarea>` | native `<textarea>` |
| `<Headless.Select>` | native `<select>` |
| `<Headless.Field>` | `<Field.Root>` from `@ark-ui/solid` |
| `<Headless.Label>` | `<Field.Label>` (or `<Fieldset.Legend>` inside a fieldset) |
| `<Headless.Description>` | `<Field.HelperText>` |
| `<Headless.ErrorMessage>` | `<Field.ErrorText>` |
| `<Headless.Fieldset>` | `<Fieldset.Root>` |
| `<Headless.Legend>` | `<Fieldset.Legend>` |
| `<Headless.Dialog>` + `DialogBackdrop`/`DialogPanel`/`DialogTitle` | `<Dialog.Root>` + `<Dialog.Backdrop>` + `<Dialog.Positioner><Dialog.Content>...</Dialog.Content></Dialog.Positioner>` + `<Dialog.Title>` |
| `<Headless.Menu>` + `MenuButton`/`MenuItems`/`MenuItem`/`MenuSection`/`MenuHeading`/`MenuDivider`/`MenuSeparator` | `<Menu.Root>` + `<Menu.Trigger>` + `<Menu.Positioner><Menu.Content>...</Menu.Content></Menu.Positioner>` + `<Menu.Item value=... >` + `<Menu.ItemGroup>` + `<Menu.ItemGroupLabel>` + `<Menu.Separator>` |
| `<Headless.Switch>` | `<Switch.Root>` + `<Switch.Control>` + `<Switch.Thumb>` + `<Switch.HiddenInput>` |
| `<Headless.Checkbox>` | `<Checkbox.Root>` + `<Checkbox.Control>` + `<Checkbox.Indicator>` + `<Checkbox.HiddenInput>` |
| `<Headless.RadioGroup>` + `Radio` + `RadioField` | `<RadioGroup.Root>` + `<RadioGroup.Item>` + `<RadioGroup.ItemControl>` + `<RadioGroup.ItemText>` + `<RadioGroup.ItemHiddenInput>` |
| `<Headless.Listbox>` | `<Listbox.Root>` + `<Listbox.Trigger>` + `<Listbox.Content>` + `<Listbox.Item>` — via `@ark-ui/solid` `Listbox` (or `Select` if only single-select w/ trigger button needed) |
| `<Headless.Combobox>` | `<Combobox.Root>` + `<Combobox.Control>` + `<Combobox.Input>` + `<Combobox.Trigger>` + `<Combobox.Positioner><Combobox.Content>...` + `<Combobox.Item>` |

Import Ark UI namespace primitives with:
```ts
import { Dialog } from '@ark-ui/solid/dialog'
import { Menu } from '@ark-ui/solid/menu'
import { Field } from '@ark-ui/solid/field'
import { Fieldset } from '@ark-ui/solid/fieldset'
import { Switch } from '@ark-ui/solid/switch'
import { Checkbox } from '@ark-ui/solid/checkbox'
import { RadioGroup } from '@ark-ui/solid/radio-group'
import { Combobox } from '@ark-ui/solid/combobox'
import { Listbox } from '@ark-ui/solid/listbox'
```

## Tailwind class token remapping (Headless data-* → Ark UI Zag data-state)

Catalyst uses Tailwind arbitrary variants like `data-open:opacity-100 data-closed:opacity-0`. Ark UI (Zag) exposes open/close as `data-state="open"` / `data-state="closed"`. Update classes:

| Catalyst variant | Ark UI equivalent |
|---|---|
| `data-open:*` | `data-[state=open]:*` |
| `data-closed:*` | `data-[state=closed]:*` |
| `data-enter:*` | `data-[state=open]:*` (drop enter/leave animations — Zag does not use enter/leave phases) |
| `data-leave:*` | `data-[state=closed]:*` |
| `data-active:*` | keep — Ark UI sets `data-active` when pressed |
| `data-hover:*` | keep — Ark UI sets `data-hover` |
| `data-focus:*` | keep — Ark UI sets `data-focus` |
| `data-disabled:*` | keep — Ark UI sets `data-disabled` |
| `data-invalid:*` | keep — Ark UI sets `data-invalid` |
| `data-checked:*` | `data-[state=checked]:*` (checkbox/switch) |
| `data-selected:*` | keep — for combobox/menu items |
| `data-slot=...` | keep — Catalyst-authored selectors |

If a component only wraps a native element (button, input) with no Ark UI state, keep Catalyst's `data-*` variants verbatim; they are dead CSS but preserve the source styling and Solid/Tailwind won't warn.

## `motion` → `solid-motionone` mapping
Only a few components use it (mostly transitions inside Dialog). Replace `motion.div` with `<Motion.div ...>` from `solid-motionone` — same `initial`/`animate`/`exit`/`transition` props apply. Prefer to just use Tailwind `transition duration-100 data-[state=closed]:opacity-0` instead of solid-motionone where possible for parity with Catalyst.

## Icons
Catalyst uses inline SVG. Preserve the inline SVG verbatim, converting SVG attributes to camelCase where React required it (Solid uses standard HTML attribute names — e.g. `stroke-width` in Solid, not `strokeWidth`). Convert:
- `strokeWidth={1.5}` → `stroke-width="1.5"`
- `strokeLinecap="round"` → `stroke-linecap="round"`
- `strokeLinejoin="round"` → `stroke-linejoin="round"`
- `fillRule` → `fill-rule`
- `clipRule` → `clip-rule`
- `viewBox` → `viewBox` (SVG attr keeps camelCase; Solid supports both)

## `clsx` usage
Named import: `import { clsx } from 'clsx'`.

## Reference example (canonical) — `src/components/text.tsx`
```tsx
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
```
