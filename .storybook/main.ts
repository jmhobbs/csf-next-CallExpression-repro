import { defineMain } from "@storybook/react-vite/node";

function addonsConfig({}) {
  return {
    "addons": [],
  }
}

export default defineMain({
  ...addonsConfig({}),
  "stories": [
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "framework": "@storybook/react-vite"
});
