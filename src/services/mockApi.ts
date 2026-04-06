export async function simulateRequest<T>(data: T, delay = 250): Promise<T> {
  await new Promise((resolve) => window.setTimeout(resolve, delay));
  return data;
}
