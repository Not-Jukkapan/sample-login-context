const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001";
const API_KEY = process.env.NEXT_PUBLIC_API_KEY || "change-me-api-key";

type ApiOptions = RequestInit & {
  token?: string;
};

/**
 * Fetch helper that applies the base URL, JSON defaults, x-api-key, and Authorization header when a token is present.
 */
export function apiFetch(path: string, options: ApiOptions = {}) {
  const { token, headers, ...rest } = options;

  const mergedHeaders: HeadersInit = {
    "Content-Type": "application/json",
    ...(API_KEY ? { "x-api-key": API_KEY } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...headers
  };

  const url = path.startsWith("http") ? path : `${API_BASE_URL}${path}`;

  return fetch(url, {
    ...rest,
    headers: mergedHeaders
  });
}
