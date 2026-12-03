import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { expect, fn } from "storybook/test";
const meta = {
  title: "WorkHub/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "danger", "outline", "ghost"],
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
    },
    isLoading: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
    children: {
      control: "text",
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: "primary",
    children: "Add employee",
  },
};

export const ClickInteraction: Story = {
  args: {
    variant: "primary",
    children: "Add employee",
    onClick: fn(),
  },

  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", {
      name: "Add employee",
    });

    await userEvent.click(button);

    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const DisabledInteraction: Story = {
  args: {
    variant: "primary",
    disabled: true,
    children: "Add employee",
    onClick: fn(),
  },

  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", {
      name: "Add employee",
    });

    await expect(button).toBeDisabled();

    await userEvent.click(button);

    await expect(args.onClick).not.toHaveBeenCalled();
  },
};
