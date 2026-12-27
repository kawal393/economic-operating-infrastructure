import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { PageHeader, Panel, Section, SectionHeading } from "@/components/primitives";

export const Route = createFileRoute("/docs")({
  head: () => ({
    meta: [
      { title: "API Documentation — Free, Keyless Verification | Sovereign AI Services" },
      {
        name: "description",
        content:
          "Free public API for verifying sealed records, reading the ledger and checking inclusion proofs. No API key, no account, nothing to pay.",
      },
      { property: "og:title", content: "Sovereign AI Services API Documentation" },
      {
        property: "og:description",
        content: "Verify records, read the ledger and check proofs — no key, no account.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://sovereign-ai.services/docs" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://sovereign-ai.services/docs" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: "Sovereign AI Services API Documentation",
          description:
            "Free, keyless public API for verifying sealed records and reading the ledger.",
          isAccessibleForFree: true,
          url: "https://sovereign-ai.services/docs",
        }),
      },
    ],
  }),
  component: DocsPage,
});

const BASE = "https://sovereign-ai.services";
const SAMPLE_DIGEST = "95f71359ba0c30e6ad54f8b740c834ca5060704447eb8bfdee0e4d876648250c";
const SAMPLE_RECEIPT = "psi_95f71359ba0c30e6061904";
const QUICKSTART = `curl "${BASE}/api/public/v1/verify?digest=${SAMPLE_DIGEST}"`;

// Every path below is a live, public endpoint. The example responses are real
// answers from the public ledger, shortened only where marked with "...".
const ENDPOINTS = [
  {
    method: "GET",
    path: "/api/public/v1/verify?digest={sha256}",
    summary:
      "Check whether a SHA-256 fingerprint has been sealed on the public ledger. Only the fingerprint is sent — never the content itself.",
    body: "// no body — pass ?digest= a 64-character SHA-256 hex digest",
    response: `{
  "sealed": true,
  "occurrences": 1,
  "entries": [
    {
      "receipt_id": "${SAMPLE_RECEIPT}",
      "sequence": 4,
      "anchor_status": "anchored",
      "created_at": "2026-11-02T06:19:05.156508+00:00",
      "permalink": "${BASE}/r/${SAMPLE_RECEIPT}"
    }
  ],
  "assertion": "These bytes were sealed at the stated time and have not changed since.",
  "limitation": "Integrity proven. Truth not verified."
}`,
  },
  {
    method: "POST",
    path: "/api/public/v1/verify",
    summary:
      "Verify a full receipt: checks its signature and whether it sits on the ledger, and returns an inclusion proof when it does.",
    body: `{ "receipt": { ...the receipt you downloaded... } }

// or simply
{ "digest": "${SAMPLE_DIGEST.slice(0, 12)}..." }`,
    response: `{
  "receipt_id": "${SAMPLE_RECEIPT}",
  "signature_valid": true,
  "on_ledger": true,
  "sequence": 4,
  "anchor_status": "anchored",
  "inclusion_proof": { "leafIndex": 1, "treeSize": 2, "rootHash": "a15f90c7...", "path": ["729fb184..."] },
  "verdict": "PASS",
  "limitation": "Integrity proven. Truth not verified."
}`,
  },
  {
    method: "GET",
    path: "/api/public/v1/receipt/{receipt_id}",
    summary: "Fetch one public ledger record by its receipt ID.",
    body: "// no body",
    response: `{
  "receipt_id": "${SAMPLE_RECEIPT}",
  "content_hash": "${SAMPLE_DIGEST.slice(0, 12)}...",
  "chain_hash": "a561a413daa6...",
  "prior_hash": "2944e4ee7fe9...",
  "sequence": 4,
  "anchor_status": "anchored",
  "created_at": "2026-11-02T06:19:05.156508+00:00",
  "permalink": "${BASE}/r/${SAMPLE_RECEIPT}"
}`,
  },
  {
    method: "GET",
    path: "/api/public/v1/proof/{receipt_id}",
    summary:
      "Inclusion proof (RFC 6962) that a record is part of the ledger. Recompute it yourself — no trust in us required.",
    body: "// no body",
    response: `{
  "receiptId": "${SAMPLE_RECEIPT}",
  "leafIndex": 1,
  "leafHash": "bdd0698ed95d...",
  "treeSize": 2,
  "rootHash": "a15f90c71e6d...",
  "path": ["729fb184b567..."],
  "checkpoint": { "origin": "sovereign-ai.services/ledger", "size": 2, "signature": "..." }
}`,
  },
  {
    method: "GET",
    path: "/api/public/v1/ledger?limit={1-500}",
    summary: "Read or mirror the append-only public ledger, newest entries first.",
    body: "// no body",
    response: `{
  "origin": "sovereign-ai.services/ledger",
  "count": 1,
  "entries": [
    { "receipt_id": "${SAMPLE_RECEIPT}", "sequence": 4, "anchor_status": "anchored", "...": "..." }
  ],
  "mirror_policy": "Replicate freely. A mirror that disagrees with our signed checkpoint is evidence against us, and we publish the checkpoint anyway."
}`,
  },
  {
    method: "GET",
    path: "/api/public/v1/checkpoint",
    summary:
      "The signed summary of the whole ledger at this moment. Add ?format=text for the transparency-log text form.",
    body: "// no body",
    response: `{
  "origin": "sovereign-ai.services/ledger",
  "size": 2,
  "rootHash": "a15f90c71e6d...",
  "timestamp": "2026-12-27T01:15:16.315Z",
  "keyId": "8eb5f3f6",
  "signature": "VoD66Tssb7iZ..."
}`,
  },
  {
    method: "GET",
    path: "/api/public/v1/jwks.json",
    summary: "The platform's public signing keys, for checking signatures independently.",
    body: "// no body",
    response: `{ "keys": [ { "kty": "OKP", "crv": "Ed25519", "...": "..." } ] }`,
  },
  {
    method: "GET",
    path: "/api/public/badge/{sha256}.svg",
    summary: "A live verification badge image you can embed next to any sealed content.",
    body: "// no body",
    response: `<svg>…</svg>   // image/svg+xml`,
  },
];

const ERRORS = [
  ["400", "invalid_digest", "The digest is not a 64-character SHA-256 hex value."],
  ["400", "invalid_json", "The request body is not valid JSON."],
  ["400", "invalid_receipt", "The body must be { receipt } or { digest }."],
  ["404", "not_found", "No ledger record carries that receipt ID."],
];

function DocsPage() {
  const [active, setActive] = useState(ENDPOINTS[0]!.path);
  const endpoint = ENDPOINTS.find((e) => e.path === active) ?? ENDPOINTS[0]!;

  const copy = (text: string) => {
    void navigator.clipboard?.writeText(text);
    toast("Copied to clipboard");
  };

  return (
    <>
      <PageHeader
        eyebrow="API Documentation"
        title="A free public API. No key. No account."
        description="Verify any sealed record, read the public ledger and check proofs straight from your own code. Every response is signed, so you can recompute it without asking us for permission."
      />

      <Section>
        <SectionHeading
          eyebrow="Getting started"
          title="Try it in ten seconds"
          description="There is nothing to sign up for. Copy this request and run it — it checks a real record on the public ledger."
        />
        <Panel className="mt-8 p-7">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
            <pre className="min-w-0 overflow-x-auto font-mono text-xs leading-relaxed text-gold">
              {QUICKSTART}
            </pre>
            <button
              type="button"
              onClick={() => copy(QUICKSTART)}
              className="shrink-0 rounded-md border border-border p-2 text-muted-foreground transition-colors hover:border-gold/40 hover:text-gold"
              aria-label="Copy example request"
            >
              <Copy className="h-3.5 w-3.5" />
            </button>
          </div>
        </Panel>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          To seal something new, use the{" "}
          <Link to="/seal" className="text-gold hover:underline">
            Seal page
          </Link>
          : your file is fingerprinted in your own browser and only the fingerprint is recorded. The
          machine-readable description of this API is at{" "}
          <a href="/openapi.json" className="text-gold hover:underline">
            /openapi.json
          </a>
          .
        </p>
      </Section>

      <Section className="bg-surface/30">
        <SectionHeading eyebrow="Reference" title="Endpoints" />
        <div className="mt-10 grid gap-4 lg:grid-cols-[340px_minmax(0,1fr)]">
          <nav className="space-y-2">
            {ENDPOINTS.map((e) => (
              <button
                key={e.path}
                type="button"
                onClick={() => setActive(e.path)}
                className={`flex w-full items-center gap-3 rounded-md border px-4 py-3 text-left transition-colors ${
                  active === e.path
                    ? "border-gold/40 bg-gold/10"
                    : "border-border bg-secondary/30 hover:border-gold/25"
                }`}
              >
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                    e.method === "GET" ? "text-success" : "text-gold"
                  }`}
                >
                  {e.method}
                </span>
                <span className="min-w-0 break-all font-mono text-xs text-foreground">
                  {e.path}
                </span>
              </button>
            ))}
          </nav>

          <Panel className="p-7">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${
                  endpoint.method === "GET"
                    ? "border-success/40 text-success"
                    : "border-gold/40 text-gold"
                }`}
              >
                {endpoint.method}
              </span>
              <code className="min-w-0 break-all font-mono text-sm text-foreground">
                {endpoint.path}
              </code>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{endpoint.summary}</p>

            <div className="mt-7 grid gap-4 lg:grid-cols-2">
              {[
                ["Request", endpoint.body],
                ["Response", endpoint.response],
              ].map(([label, code]) => (
                <div key={label}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    {label}
                  </p>
                  <pre className="mt-3 overflow-x-auto rounded-md border border-border bg-background/70 p-4 font-mono text-xs leading-relaxed text-gold">
                    {code}
                  </pre>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Failure modes"
          title="Error codes"
          description="Errors are explicit and come back as plain JSON."
        />
        <Panel className="mt-10 overflow-x-auto p-7">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                {["Status", "Code", "Meaning"].map((h) => (
                  <th
                    key={h}
                    className="py-3 pr-6 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {ERRORS.map((row) => (
                <tr key={row[1]}>
                  <td className="py-3.5 pr-6 font-mono text-sm text-gold">{row[0]}</td>
                  <td className="py-3.5 pr-6 font-mono text-xs text-foreground">{row[1]}</td>
                  <td className="py-3.5 text-sm text-muted-foreground">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          A verification result proves a record existed at a stated time and has not changed since.
          It does not prove that the content is true or lawful. What is and is not available is set
          out on the{" "}
          <Link to="/pricing" className="text-gold hover:underline">
            availability page
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
