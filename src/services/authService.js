// Mock auth + pairing. Replace with real API calls without touching the UI.

export async function signUpParent({ name, email }) {
  await new Promise((r) => setTimeout(r, 500));
  return { name: name.trim(), email: email.trim().toLowerCase() };
}

export async function signInParent({ email }) {
  await new Promise((r) => setTimeout(r, 500));
  const clean = email.trim().toLowerCase();
  const prefix = clean.split('@')[0] || 'Parent';
  return { name: prefix.charAt(0).toUpperCase() + prefix.slice(1), email: clean };
}

// Any 6 digits connect, except 000000 which is treated as invalid for demo purposes.
export async function connectDevice(code) {
  await new Promise((r) => setTimeout(r, 900));
  return /^\d{6}$/.test(code) && code !== '000000';
}
