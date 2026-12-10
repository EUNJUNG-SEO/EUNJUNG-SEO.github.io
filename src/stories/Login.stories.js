import preview from './../../.storybook/preview.js';
import { expect, userEvent, within } from 'storybook/test';

import Login from '@/components/Login.vue';

const meta = preview.meta({
  title: 'Example/Login',
  component: Login,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'fullscreen',
  },
});

export const LoggedOut = meta.story();

// More on component testing: https://storybook.js.org/docs/writing-tests/interaction-testing
export const LoggedIn = meta.story({
  render: () => ({
    components: {
      Login,
    },
    template: '<Login />',
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const loginButton = canvas.getByRole('button', { name: /Log in/i });
    await expect(loginButton).toBeInTheDocument();
    await userEvent.click(loginButton);
    await expect(loginButton).not.toBeInTheDocument();

    const logoutButton = canvas.getByRole('button', { name: /Log out/i });
    await expect(logoutButton).toBeInTheDocument();
  },
});
