
"use client";

import { useEffect, useState } from "react";

interface ApiResponse {
  message?: string;
  status?: string;
  version?: string;
}

export default function ApiTestPage() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend request failed");
        }
        return response.json();
      })
      .then((result: ApiResponse) => {
        setData(result);
        setError("");
      })
      .catch(() => {
        setError("Could not connect to the OmniSight backend.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 p-8 text-slate-900">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 text-3xl font-bold">
          OmniSight Backend Connection
        </h1>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          {loading && <p>Connecting to backend...</p>}

          {data && (
            <div className="space-y-3">
              <p className="font-semibold text-green-600">
                Backend connected successfully!
              </p>
              <p>Message: {data.message}</p>
              <p>Status: {data.status}</p>
              <p>Version: {data.version}</p>
            </div>
          )}

          {error && (
            <p className="font-medium text-red-600">{error}</p>
          )}
        </div>
      </div>
    </main>
  );
}
