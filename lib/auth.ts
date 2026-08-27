// Validate phone format (10-15 digits)
export function validatePhone(phone: string): boolean {
  const phoneRegex = /^\d{10,15}$/;
  return phoneRegex.test(phone.replace(/\D/g, ""));
}

// Validate password (minimum 6 characters)
export function validatePassword(password: string): boolean {
  return password.length >= 6;
}

// Validate registration data
export function validateRegistrationData(
  name: string,
  phone: string,
  password: string,
  confirmPassword: string
): {
  valid: boolean;
  error?: string;
} {
  if (!name.trim()) {
    return { valid: false, error: "El nombre es requerido" };
  }

  if (!validatePhone(phone)) {
    return {
      valid: false,
      error: "El teléfono debe tener entre 10-15 dígitos",
    };
  }

  if (!validatePassword(password)) {
    return {
      valid: false,
      error: "La contraseña debe tener al menos 6 caracteres",
    };
  }

  if (password !== confirmPassword) {
    return { valid: false, error: "Las contraseñas no coinciden" };
  }

  return { valid: true };
}

// Validate login data
export function validateLoginData(
  identifier: string,
  password: string
): {
  valid: boolean;
  error?: string;
} {
  const normalized = identifier.trim();
  if (!normalized) {
    return { valid: false, error: "El teléfono o usuario es requerido" };
  }

  const isPhone = validatePhone(normalized);
  const isUsername = /^[A-Za-z0-9_-]{3,36}$/.test(normalized);

  if (!isPhone && !isUsername) {
    return {
      valid: false,
      error:
        "Ingresa un teléfono válido (10-15 dígitos) o un nombre de usuario alfanumérico",
    };
  }

  if (!password) {
    return { valid: false, error: "La contraseña es requerida" };
  }

  return { valid: true };
}

// Format phone number for display
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  return phone;
}

// Get today's date in YYYY-MM-DD format
export function getTodayDayGroup(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Get yesterday's date in YYYY-MM-DD format
export function getYesterdayDayGroup(): string {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const year = yesterday.getFullYear();
  const month = String(yesterday.getMonth() + 1).padStart(2, "0");
  const day = String(yesterday.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
