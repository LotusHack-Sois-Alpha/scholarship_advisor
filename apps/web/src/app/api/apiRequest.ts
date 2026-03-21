export async function apiRequest<T>(url: string, options?: RequestInit) {
  const apiBase =
    // process.env.API_URL ??
    // process.env.NEXT_PUBLIC_API_URL ??
    "http://localhost:4000";

  const headers = new Headers(options?.headers);
  const isFormData =
    typeof FormData !== "undefined" && options?.body instanceof FormData;

  if (!isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(`${apiBase}${url}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (res.ok) {
    return (await res.json()) as T;
  }

  const contentType = res.headers.get("content-type");
  const isJson = contentType?.includes("application/json");

  if (isJson) {
    try {
      const errorData = await res.json();

      throw new Error(
        errorData?.error || errorData?.message || "Unknown error",
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      throw new Error(`${message}`);
    }
  } else {
    throw new Error(`${res.status} - ${res.statusText || "Request failed"}`);
  }
}
