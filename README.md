<p>
  <img width="100%" src="https://assets.solidjs.com/banner?type=solid-catalyst&background=tiles&project=%20" alt="solid-catalyst">
</p>

# solid-catalyst

[![pnpm](https://img.shields.io/badge/maintained%20with-pnpm-cc00ff.svg?style=for-the-badge&logo=pnpm)](https://pnpm.io/)

A [SolidJS](https://solidjs.com/) port of the [Tailwind Catalyst](https://catalyst.tailwindui.com) UI kit. The React components from Catalyst are re-implemented on top of [Ark UI Solid](https://ark-ui.com/solid) and [Tailwind CSS v4](https://tailwindcss.com/), keeping the same visual language, layout, and component API surface where possible.

> **License notice.** The original Catalyst UI kit is a [Tailwind Plus](https://tailwindcss.com/plus) commercial product. This port only publishes source code you already have a license to use from Tailwind Plus. Do not redistribute the ported components publicly unless you have the appropriate license for the Catalyst UI kit itself.

## Quick start

Install it:

```bash
npm i solid-catalyst @ark-ui/solid solid-js
# or
yarn add solid-catalyst @ark-ui/solid solid-js
# or
pnpm add solid-catalyst @ark-ui/solid solid-js
```

You also need Tailwind CSS v4 in your app:

```bash
pnpm add -D tailwindcss @tailwindcss/vite
```

Then, in your app entry stylesheet:

```css
@import 'tailwindcss';
```

## Use it

```tsx
import { Field, FieldGroup, Label } from 'solid-catalyst'
import { Input } from 'solid-catalyst'
import { Button } from 'solid-catalyst'

export default function SettingsForm() {
  return (
    <form>
      <FieldGroup>
        <Field>
          <Label>Name</Label>
          <Input name="name" />
        </Field>
        <Field>
          <Label>Email</Label>
          <Input type="email" name="email" />
        </Field>
        <Button type="submit">Save changes</Button>
      </FieldGroup>
    </form>
  )
}
```

## Available components

Ported from Catalyst:

- `Alert`, `AlertTitle`, `AlertDescription`, `AlertBody`, `AlertActions`
- `Avatar`, `AvatarButton`
- `Badge`, `BadgeButton`
- `Button`, `TouchTarget`
- `Checkbox`, `CheckboxField`, `CheckboxGroup`
- `Combobox`, and its subparts
- `DescriptionList`, `DescriptionTerm`, `DescriptionDetails`
- `Dialog`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogActions`
- `Divider`
- `Dropdown`, `DropdownButton`, `DropdownMenu`, `DropdownItem`, `DropdownHeader`, `DropdownSection`, `DropdownHeading`, `DropdownDivider`, `DropdownLabel`, `DropdownDescription`, `DropdownShortcut`
- `Field`, `FieldGroup`, `Fieldset`, `Label`, `Legend`, `Description`, `ErrorMessage`
- `Heading`, `Subheading`
- `Input`, `InputGroup`
- `Link`
- `Listbox`, and its subparts
- `Navbar`, `NavbarDivider`, `NavbarSection`, `NavbarSpacer`, `NavbarItem`, `NavbarLabel`
- `Pagination`, `PaginationPrevious`, `PaginationNext`, `PaginationList`, `PaginationPage`, `PaginationGap`
- `Radio`, `RadioField`, `RadioGroup`
- `Select`
- `Sidebar`, `SidebarHeader`, `SidebarBody`, `SidebarFooter`, `SidebarSection`, `SidebarDivider`, `SidebarSpacer`, `SidebarHeading`, `SidebarItem`, `SidebarLabel`
- `SidebarLayout`, `StackedLayout`, `AuthLayout`
- `Switch`, `SwitchField`, `SwitchGroup`
- `Table`, `TableHead`, `TableBody`, `TableRow`, `TableHeader`, `TableCell`
- `Text`, `TextLink`, `Strong`, `Code`
- `Textarea`

## Local development

```bash
pnpm install
pnpm dev
```

Then open <http://localhost:3000>.

## Credits & license

- Original design and React implementation © Tailwind Labs, licensed under the [Tailwind Plus license](https://tailwindcss.com/plus/license).
- Solid port © 2026, licensed the same way — you must own a Tailwind Plus license to use it in production.
