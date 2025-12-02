"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../src/context/AuthContext";

export default function LoginPage() {
  const { login, token, isLoading, error } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    if (token) {
      router.replace("/dashboard");
    }
  }, [token, router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLocalError(null);
    try {
      await login(email, password);
      router.push("/dashboard");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to login";
      setLocalError(message);
    }
  };

  return (
    <div className="page-shell">
      <div className="card">
        <div className="stack">
          <div>
            <p className="pill">Token demo</p>
            <h1 className="title">Welcome back</h1>
            <p className="subtitle">Sign in with your email and password to access the dashboard.</p>
          </div>

          {(localError || error) && <div className="error">{localError || error}</div>}

          <form className="stack" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Login"}
            </button>
          </form>

          <p className="muted" style={{ marginTop: 4 }}>
            This example keeps the token in context and localStorage. Update the API URL and key in
            `src/lib/api.ts` to point at your backend.
          </p>
        </div>
      </div>
    </div>
  );
}
