import type { Preview } from "@storybook/nextjs-vite";
import { Fonts } from "../src/fonts";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const withFonts = (Story: any) => {
  return (
    <>
      <Fonts />
      <Story />
    </>
  );
};

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
  },
};

export const decorators = [withFonts];

export default preview;
