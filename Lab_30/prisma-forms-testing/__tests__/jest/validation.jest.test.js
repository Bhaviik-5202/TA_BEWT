import { render } from "@testing-library/react";
import HomePage from "@/app/page";
import { validatePasswordChange } from "@/lib/validation";

describe("Lab 30 Jest Suite", () => {
  test("validates password change input", () => {
    expect(validatePasswordChange("aarav", "123").valid).toBe(false);
    expect(validatePasswordChange("aarav", "newpass123").valid).toBe(true);
  });

  test("renders all 4 Prisma form cards on HomePage", () => {
    const { getByText } = render(<HomePage />);
    expect(getByText("1. User Registration Form")).toBeInTheDocument();
    expect(getByText("2. Add Task Form")).toBeInTheDocument();
    expect(getByText("3. Change Password Form")).toBeInTheDocument();
    expect(getByText("4. Edit Task Form")).toBeInTheDocument();
  });
});
