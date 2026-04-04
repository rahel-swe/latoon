import { cookies } from "next/headers";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL!;
const AUTH_COOKIE_NAME = "better-auth.session_token";

type ServerApiOptions = Omit<RequestInit, "body"> & {
  auth?: boolean;
  cache?: RequestCache;
  body?: unknown;
};

export async function serverApiGet<T>({
  path,
  options = {},
}: {
  path: string;
  options: ServerApiOptions;
}): Promise<T> {
  const { auth, cache = "no-store", headers, body, ...rest } = options;

  let finalHeaders: HeadersInit = {
    "Content-Type": "application/json",
    ...headers,
  };

  // attach auth cookie only when needed
  if (auth) {
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

    if (token) {
      finalHeaders = {
        ...finalHeaders,
        Cookie: `${AUTH_COOKIE_NAME}=${token}`,
      };
    }
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    ...rest,
    cache,
    headers: finalHeaders,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    let errorMessage = `Request failed: ${res.status}`;

    const errorData = await res.json();
    errorMessage = errorData?.message || errorMessage;

    throw new Error(errorMessage);
  }

  const { data } = await res.json();
  return data;
}
