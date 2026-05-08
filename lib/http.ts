export async function readJsonResponse<T extends Record<string, unknown>>(response: Response): Promise<T> {
  const raw = await response.text();

  if (!raw) {
    return {} as T;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    return { message: "Server returned an invalid JSON response." } as unknown as T;
  }
}
