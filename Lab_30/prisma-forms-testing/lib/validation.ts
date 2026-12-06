export function validateUserRegistration(userName: string, password: string) {
  const errors: string[] = [];
  if (!userName || userName.trim().length < 3) {
    errors.push("UserName must be at least 3 characters.");
  }
  if (!password || password.length < 6) {
    errors.push("Password must be at least 6 characters.");
  }
  return { valid: errors.length === 0, errors };
}

export function validateTaskInput(
  taskTitle: string,
  userId: number
) {
  const errors: string[] = [];
  if (!taskTitle || taskTitle.trim().length < 3) {
    errors.push("TaskTitle must be at least 3 characters.");
  }
  if (!Number.isInteger(userId) || userId <= 0) {
    errors.push("UserID must be a positive integer.");
  }
  return { valid: errors.length === 0, errors };
}

export function validatePasswordChange(
  userName: string,
  newPassword: string
) {
  const errors: string[] = [];
  if (!userName || userName.trim().length < 3) {
    errors.push("UserName is required.");
  }
  if (!newPassword || newPassword.length < 6) {
    errors.push("New password must be at least 6 characters.");
  }
  return { valid: errors.length === 0, errors };
}
