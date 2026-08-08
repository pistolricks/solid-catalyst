/**
 * TODO: Update this component to use your client-side framework's link
 * component. This is a plain <a> element with support for a ref prop.
 */

import { type ComponentProps } from 'solid-js'

export function Link(props: { href: string } & ComponentProps<'a'>) {
  return <a {...props} />
}
