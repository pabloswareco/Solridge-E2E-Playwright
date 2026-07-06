export function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export function getOptionalEnv(name: string, fallback: string): string {
  return process.env[name] ?? fallback;
}

export function hasEnv(name: string): boolean {
  return Boolean(process.env[name]);
}

export function hasAllEnv(names: string[]): boolean {
  return names.every((name) => hasEnv(name));
}
