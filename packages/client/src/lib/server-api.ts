import { cookies } from "next/headers";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL!;
export const AUTH_COOKIE_NAME = "latoon-auth.session_token";

type ServerApiOptions = Omit<RequestInit, "body"> & {
  auth?: boolean;
  cache?: RequestCache;
};

type ServerApiParams = {
  path: string;
  options?: ServerApiOptions;
};

// build headers
async function buildHeaders(options: ServerApiOptions): Promise<HeadersInit> {
  const { auth, headers } = options;

  const baseHeaders: HeadersInit = {
    "Content-Type": "application/json",
    ...headers,
  };

  if (!auth) return baseHeaders;

  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) return baseHeaders;

  return {
    ...baseHeaders,
    Cookie: `${AUTH_COOKIE_NAME}=${token}`,
  };
}

// handle response
async function handleResponse<T>(res: Response): Promise<T> {
  const json = await res.json();

  if (!res.ok) {
    const message = json?.message || `Request failed: ${res.status}`;
    console.log(json);
    throw new Error(message);
  }

  return json.data;
}

// main function
export async function serverApiGet<T>({
  path,
  options = {},
}: ServerApiParams): Promise<T> {
  const { cache = "no-store", ...rest } = options;

  const headers = await buildHeaders(options);

  const res = await fetch(`${BASE_URL}${path}`, {
    ...rest,
    cache,
    headers,
  });

  return handleResponse<T>(res);
}
