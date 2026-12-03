import { describe, it, expect, vi, afterEach } from "vitest";
import userEvent from "@testing-library/user-event";
import { cleanup, render, screen } from "@testing-library/react";
import { Button } from "./Button";

describe("Button", () => {
  //   afterEach(() => {
  //     cleanup();
  //   });
  it("should render the button text", () => {
    render(<Button>Add employee</Button>);

    expect(
      screen.getByRole("button", {
        name: "Add employee",
      }),
    ).toBeInTheDocument();
  });

  it("should disable the button when disabled is true", () => {
    render(<Button disabled>Add employee</Button>);

    expect(
      screen.getByRole("button", {
        name: "Add employee",
      }),
    ).toBeDisabled();
    // À compléter
  });

  it("should call onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<Button onClick={handleClick}>Add employee</Button>);

    await user.click(
      screen.getByRole("button", {
        name: "Add employee",
      }),
    );

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("should not call onClick when disabled", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button disabled onClick={handleClick}>
        Add employee
      </Button>,
    );

    await user.click(
      screen.getByRole("button", {
        name: "Add employee",
      }),
    );

    expect(handleClick).not.toHaveBeenCalled();
  });

  it("should display loading text and disable the button", () => {
    // Arrange
    render(<Button isLoading={true}>Save employee</Button>);

    const button = screen.getByRole("button", {
      name: "Loading...",
    });
    expect(button).toBeInTheDocument();
    expect(button).toBeDisabled();

    // Assert
  });

  it("should override default Tailwind classes", () => {
    // Arrange
    render(<Button className="px-8">Save employee</Button>);
    const button = screen.getByRole("button", {
      name: "Save employee",
    });
    expect(button).toHaveClass("px-8");
    expect(button).not.toHaveClass("px-4");
    // Assert
  });
});
