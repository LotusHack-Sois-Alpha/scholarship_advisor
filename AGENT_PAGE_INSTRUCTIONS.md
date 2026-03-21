# Agent Instructions: Building Pages in Next.js

When building or modifying pages in this application (specifically within the `apps/web` Next.js frontend), you must follow these rules strictly:

## 1. Fetch API in Server Components ONLY

- All data fetching must be done inside **Server Components**.
- Avoid client-side data fetching (e.g., inside `useEffect`) for initial page loads.
- Next.js 14+ app router pattern should be utilized, making page components `async`.

## 2. Use `apiRequest` Utility

- All requests to the backend API **must** use the provided `apiRequest` utility function.
- Do not use raw `fetch` or `axios` or other libraries to interact with our backend API.
- The utility is located at `apps/web/src/app/api/apiRequest.ts`.

### Example: Server Component Fetching

```tsx
import { apiRequest } from "@/app/api/apiRequest";

// Must be an async Server Component
export default async function Page() {
  // Use the apiRequest utility to fetch data
  const data = await apiRequest<MyDataType>("/my-endpoint");

  return <main>{/* render data */}</main>;
}
```

## 3. React Fetch and Send API Convention

- Maintain standard React / Next.js app router conventions for sending data.
- When mutating data (POST, PUT, DELETE), use **Server Actions** (`"use server";` directive) to handle the mutation securely on the server.
- The Server Action should wrap the `apiRequest` call and can trigger revalidations.

### Example: Mutating Data via Server Actions

```tsx
"use server";

import { apiRequest } from "@/app/api/apiRequest";
import { revalidatePath } from "next/cache";

export async function submitData(formData: FormData) {
  const payload = { search: formData.get("search") };

  await apiRequest("/endpoint", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  // Revalidate the cache for the page
  revalidatePath("/your-path");
}
```
