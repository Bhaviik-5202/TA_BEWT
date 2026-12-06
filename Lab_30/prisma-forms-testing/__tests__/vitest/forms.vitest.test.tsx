import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import HomePage from "@/app/page";
import { validateTaskInput, validateUserRegistration } from "@/lib/validation";

describe("Lab 30 Vitest Suite", () => {
  it("validates user registration fields", () => {
    expect(validateUserRegistration("ab", "123").valid).toBe(false);
    expect(validateUserRegistration("bhavik", "secret123").valid).toBe(true);
  });

  it("validates task input fields", () => {
    expect(validateTaskInput("Hi", 0).valid).toBe(false);
    expect(validateTaskInput("Write Vitest unit tests", 1).valid).toBe(true);
  });

  it("renders Next.js HomePage links", () => {
    const { getByText } = render(<HomePage />);
    expect(
      getByText(/Lab 30 – Prisma Insert\/Update Forms/i)
    ).toBeInTheDocument();
    expect(getByText("1. User Registration Form")).toBeInTheDocument();
  });
});
