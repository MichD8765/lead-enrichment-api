"use client";

import { useState } from "react";

export default function Home() {
  const [emailOrDomain, setEmailOrDomain] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function enrichLead() {
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("https://lead-enrichment-api-8963.onrender.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email_or_domain: emailOrDomain
        })
      });

      const data = await response.json();
      setResult(data);
    } catch {
      alert("Backend connection failed.");
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-8">
        <h1 className="text-3xl font-bold mb-2">Lead Enrichment Tool</h1>

        <p className="text-gray-600 mb-8">
          Enter an email or company domain to get lead details, score, and outreach angle.
        </p>

        <div className="flex flex-col md:flex-row gap-3">
          <input
            className="border rounded-xl p-3 flex-1"
            placeholder="example: sarah@shopify.com or shopify.com"
            value={emailOrDomain}
            onChange={(e) => setEmailOrDomain(e.target.value)}
          />

          <button
            onClick={enrichLead}
            disabled={loading || !emailOrDomain}
            className="bg-black text-white px-6 py-3 rounded-xl disabled:bg-gray-400"
          >
            {loading ? "Enriching..." : "Enrich Lead"}
          </button>
        </div>

        {result && (
          <div className="mt-8 border rounded-2xl p-6 bg-gray-50">
            <h2 className="text-2xl font-bold mb-4">{result.company_name}</h2>

            <p><strong>Domain:</strong> {result.domain}</p>
            <p><strong>Industry:</strong> {result.industry}</p>
            <p><strong>Company Size:</strong> {result.company_size}</p>
            <p><strong>Lead Score:</strong> {result.lead_score}/100</p>

            <div className="w-full bg-gray-200 rounded-full h-4 mt-4">
              <div
                className="bg-black h-4 rounded-full"
                style={{ width: `${result.lead_score}%` }}
              />
            </div>

            <h3 className="font-semibold mt-6">Suggested Outreach Angle</h3>
            <p className="mt-2">{result.outreach_angle}</p>
          </div>
        )}
      </div>
    </main>
  );
}