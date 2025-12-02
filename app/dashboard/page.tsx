"use client";

import { useState } from "react";
import ProtectedRoute from "../../src/components/ProtectedRoute";
import { useAuth } from "../../src/context/AuthContext";
import { apiFetch } from "../../src/lib/api";

export default function DashboardPage() {
  const { token, logout } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [payload, setPayload] = useState<unknown>(null);

  const callProtectedEndpoint = async () => {
    setLoading(true);
    setError(null);
    setPayload(null);

    try {
      const response = await apiFetch("/protected", { token });
      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || "Request failed");
      }
      const data = await response.json();
      setPayload(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Request failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const tokenPreview = token ? `${token.slice(0, 6)}...${token.slice(-4)}` : "none";

  return (
    <ProtectedRoute>
      <div className="page-shell">
        <div className="card">
          <div className="header">
            <div>
              <p className="pill">Authenticated</p>
              <h1 className="title">Dashboard</h1>
              <p className="subtitle">Token is stored in context + localStorage and guards this route.</p>
            </div>
            <div className="nav-actions">
              <button type="button" className="nav-button" onClick={callProtectedEndpoint} disabled={loading}>
                {loading ? "Calling..." : "Call API"}
              </button>
              <button type="button" className="nav-button" onClick={logout}>
                Logout
              </button>
            </div>
          </div>

          <div className="card-sections">
            <div className="section">
              <strong>Token</strong>
              <p className="muted" style={{ margin: "6px 0 0" }}>
                {tokenPreview}
              </p>
            </div>

            <div className="section">
              <strong>Protected fetch</strong>
              <p className="muted" style={{ margin: "6px 0 12px" }}>
                Uses fetch with `x-api-key` + Bearer token (see `src/lib/api.ts`).
              </p>
              {error && <div className="error">{error}</div>}
              {payload && (
                <pre
                  style={{
                    marginTop: 8,
                    padding: 12,
                    background: "rgba(255,255,255,0.03)",
                    borderRadius: 10,
                    border: "1px solid rgba(255,255,255,0.06)",
                    overflowX: "auto"
                  }}
                >
                  {JSON.stringify(payload, null, 2)}
                </pre>
              )}
              {!payload && !error && <p className="muted">Press “Call API” to see a response.</p>}
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
