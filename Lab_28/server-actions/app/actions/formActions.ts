"use server";

export interface ValidationState {
  success: boolean;
  message: string;
  errors: Record<string, string>;
  submitted?: {
    name: string;
    email: string;
    age: number;
    mobile: string;
  };
}

export async function logSeparateFormDataAction(formData: FormData): Promise<void> {
  const payload = Object.fromEntries(formData.entries());
  console.log("[Separate File Server Action] Form Data:", payload);
}

export async function validateStudentFormAction(
  _prevState: ValidationState,
  formData: FormData
): Promise<ValidationState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const ageRaw = String(formData.get("age") ?? "").trim();
  const mobile = String(formData.get("mobile") ?? "").trim();

  const errors: Record<string, string> = {};

  if (!/^[A-Za-z ]{3,50}$/.test(name)) {
    errors.name = "Name must be 3–50 alphabetic characters.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const age = Number(ageRaw);
  if (!Number.isInteger(age) || age < 16 || age > 100) {
    errors.age = "Age must be an integer between 16 and 100.";
  }

  if (!/^[6-9]\d{9}$/.test(mobile)) {
    errors.mobile = "Mobile must be a 10-digit Indian number starting with 6–9.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Validation failed. Fix the highlighted fields.",
      errors,
    };
  }

  console.log("[Validated Server Action] Accepted:", { name, email, age, mobile });

  return {
    success: true,
    message: "Form validated and submitted successfully on the server!",
    errors: {},
    submitted: { name, email, age, mobile },
  };
}
