import type { Component } from 'solid-js'
import { createSignal } from 'solid-js'
import {
  Badge,
  Button,
  Code,
  DescriptionDetails,
  DescriptionList,
  DescriptionTerm,
  Divider,
  Heading,
  Strong,
  Subheading,
  Text,
  TextLink,
} from 'src'

const App: Component = () => {
  const [dark, setDark] = createSignal(false)

  return (
    <div classList={{ dark: dark() }}>
      <div class="min-h-full bg-white text-zinc-950 dark:bg-zinc-900 dark:text-white">
        <div class="mx-auto max-w-3xl space-y-10 p-8">
          <div class="flex items-center justify-between">
            <Heading>solid-catalyst</Heading>
            <Button plain onClick={() => setDark(!dark())}>
              Toggle {dark() ? 'light' : 'dark'} mode
            </Button>
          </div>

          <Text>
            A <Strong>SolidJS</Strong> port of the Tailwind Catalyst UI kit. See the{' '}
            <TextLink href="https://catalyst.tailwindui.com/docs">Catalyst docs</TextLink> for the original React API.
          </Text>

          <Divider />

          <section class="space-y-4">
            <Subheading>Buttons</Subheading>
            <div class="flex flex-wrap gap-2">
              <Button>Primary</Button>
              <Button color="indigo">Indigo</Button>
              <Button color="red">Red</Button>
              <Button color="green">Green</Button>
              <Button outline>Outline</Button>
              <Button plain>Plain</Button>
              <Button href="#">Link button</Button>
            </div>
          </section>

          <section class="space-y-4">
            <Subheading>Badges</Subheading>
            <div class="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge color="red">Red</Badge>
              <Badge color="green">Green</Badge>
              <Badge color="blue">Blue</Badge>
              <Badge color="amber">Amber</Badge>
              <Badge color="purple">Purple</Badge>
            </div>
          </section>

          <section class="space-y-4">
            <Subheading>Description list</Subheading>
            <DescriptionList>
              <DescriptionTerm>Framework</DescriptionTerm>
              <DescriptionDetails>SolidJS</DescriptionDetails>
              <DescriptionTerm>Headless primitives</DescriptionTerm>
              <DescriptionDetails>
                <Code>@ark-ui/solid</Code>
              </DescriptionDetails>
              <DescriptionTerm>Styling</DescriptionTerm>
              <DescriptionDetails>Tailwind CSS v4</DescriptionDetails>
            </DescriptionList>
          </section>
        </div>
      </div>
    </div>
  )
}

export default App
