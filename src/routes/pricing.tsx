import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Download, ShieldCheck } from "lucide-react";
import { PageHeader, Panel, Section, SectionHeading } from "@/components/primitives";
import { ARTICLE3_STATUS, CUSTODY_FENCE } from "@/content/legal";
import { submitPilotRequest } from "@/lib/pilot.functions";
import type { PilotSealResult } from "@/lib/pilot-seal";
import { downloadText } from "@/lib/apex-psi";

const ANCHOR_LABEL: Record<PilotSealResult["anchor"], string> = {
  confirmed: "Confirmed in a Bitcoin block",
  anchored: "Submitted for Bitcoin anchoring — confirms within a few hours",
  pending: "Bitcoin anchoring queued",
};

function PilotSealedPanel({ seal }: { seal: PilotSealResult | null }) {
  if (!seal) {
    return (
      <div className="rounded-md border border-gold/25 bg-gold/5 p-5 text-sm">
        <p className="font-medium text-foreground">Request received.</p>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          Your interest is recorded privately. We will be in touch when pilot places open. In the
          meantime, everything on this platform remains free to use.
        </p>
      </div>
    );
  }
  return (
    <div className="rounded-md border border-gold/25 bg-gold/5 p-5 text-sm">
      <p className="flex items-center gap-2 font-medium text-foreground">
        <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" />
        Request received — and sealed.
      </p>
      <p className="mt-2 leading-relaxed text-muted-foreground">
        Your request is stored privately. A fingerprint of it has been signed and added to the
        public ledger, so you can prove exactly what you sent and when. Your name, email and notes
        are not public — only the fingerprint is.
      </p>
      <dl className="mt-4 grid gap-2 text-xs">
        <div className="grid gap-1 sm:grid-cols-[8rem_1fr]">
          <dt className="text-muted-foreground">Receipt</dt>
          <dd className="break-all font-mono text-foreground">{seal.receiptId}</dd>
        </div>
        <div className="grid gap-1 sm:grid-cols-[8rem_1fr]">
          <dt className="text-muted-foreground">Fingerprint</dt>
          <dd className="break-all font-mono text-foreground">{seal.digest}</dd>
        </div>
        <div className="grid gap-1 sm:grid-cols-[8rem_1fr]">
          <dt className="text-muted-foreground">Ledger position</dt>
          <dd className="font-mono text-foreground">#{seal.sequence}</dd>
        </div>
        <div className="grid gap-1 sm:grid-cols-[8rem_1fr]">
          <dt className="text-muted-foreground">Bitcoin</dt>
          <dd className="text-foreground">{ANCHOR_LABEL[seal.anchor]}</dd>
        </div>
      </dl>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          to="/ledger"
          search={{ digest: seal.digest }}
          className="inline-flex items-center rounded-md bg-gold px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-gold/90"
        >
          View on the public ledger
        </Link>
        <button
          type="button"
          onClick={() => downloadText(`${seal.receiptId}.receipt.json`, seal.receipt)}
          className="inline-flex items-center gap-1.5 rounded-md border border-border px-4 py-2 text-xs text-foreground hover:border-gold/50"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          Download receipt
        </button>
        <button
          type="button"
          onClick={() => downloadText(`${seal.receiptId}.private-proof.json`, seal.opening)}
          className="inline-flex items-center gap-1.5 rounded-md border border-border px-4 py-2 text-xs text-foreground hover:border-gold/50"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          Download private proof
        </button>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Keep the private proof safe: it contains your details and the secret that links them to the
        public fingerprint. Hashing it with SHA-256 gives the fingerprint above. A receipt proves
        this request existed at this time — it is not a contract, an offer or a commitment by either
        side.
      </p>
    </div>
  );
}

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Free, Keyless, No Account | Sovereign AI Services" },
      {
        name: "description",
        content:
          "There is nothing to buy. Sealing, verification, Bitcoin anchoring and reading the public ledger are free, keyless and need no account. Paid tiers and the metered schedule were withdrawn on 3 September 2026.",
      },
      { property: "og:title", content: "Pricing — Sovereign AI Services" },
      {
        property: "og:description",
        content: "No plans, no tiers, no subscriptions, no charges. The platform is free to use.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://sovereign-ai.services/pricing" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://sovereign-ai.services/pricing" }],
  }),
  component: PricingPage,
});

// COMMERCE IS WITHDRAWN FROM THIS PLATFORM.
//
// Earlier versions of this page listed plans, a metered schedule and a revenue
// scale model. None of it was ever chargeable: there is no payment processor, no
// quota meter and no settlement queue. Rather than keep publishing prices for
// things that are not sold, the whole commercial layer is withdrawn. The platform
// is free.

const FREE_CAPABILITIES = [
  "Seal a digest and publish the receipt to the public record",
  "Verify any receipt locally, offline, with no account",
  "Submit an OpenTimestamps Bitcoin anchor",
  "Read the full public ledger and the public API",
  "Register a workspace in the public registry",
  "Mirror the entire record layer",
];

const FAQ = [
  [
    "What does it cost?",
    "Nothing. Sealing, verification, anchoring and reading the ledger are free, keyless and need no account. Local verification is free permanently because the maths is public and needs nothing from us.",
  ],
  [
    "Are there subscriptions, seats, plans or tiers?",
    "Not today. Nothing on this platform is chargeable and no payment processor is connected. Workspace features for teams are in design — see the roadmap below — and no price has been set.",
  ],
  [
    "What happened to the published fee schedule?",
    "It was withdrawn on 3 September 2026 and recorded as a correction on the amendments page. Publishing prices for a service nobody can buy told readers less than saying plainly that the platform is free.",
  ],
  [
    "What does Article III say, then?",
    "Article III is sealed charter text describing routing of surplus. It is not machinery: no value has ever been routed, no routing meter exists, and nothing is charged. Changing sealed text requires an amendment under /amendments.",
  ],
];

const ROADMAP = [
  {
    status: "Available today",
    title: "Free workspace",
    audience: "Single operators and small teams",
    items: [
      "Local, in-browser sealing for one operator",
      "Offline verification with no account",
      "Read the public commons ledger",
      "Basic entry in the public registry",
    ],
    note: "Free, keyless, accountless — and permanent.",
  },
  {
    status: "In design — not available yet",
    title: "Team & agent workspace",
    audience: "Organisations running AI agents",
    items: [
      "Deploy and manage multiple autonomous AI agent identities",
      "Webhook pipelines for continuous sealing of model decisions",
      "Exportable compliance vaults for audits",
    ],
    note: "No price published. No payment taken. Nothing to buy today.",
  },
  {
    status: "In design — not available yet",
    title: "Dedicated organisational node",
    audience: "Regulated and multi-team institutions",
    items: [
      "Dedicated namespace on this platform",
      "Custom governance charters with multi-signature controls",
      "Unlimited team seats and high-frequency agent event pipelines",
    ],
    note: "No price published. No payment taken. Nothing to buy today.",
  },
];

function PilotRequestForm() {
  const [tier, setTier] = useState<"team" | "enterprise" | "notify">("team");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [seal, setSeal] = useState<PilotSealResult | null>(null);

  const inputClass =
    "w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-gold/50";

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (state === "sending") return;
    setState("sending");
    setError("");
    try {
      const result = await submitPilotRequest({
        data: {
          email,
          name,
          organisation: organisation || null,
          tier,
          notes: notes || null,
          website: website || null,
        },
      });
      if (result.ok) {
        setSeal(result.seal);
        setState("done");
      } else {
        setError(result.error);
        setState("error");
      }
    } catch {
      setError("Your request could not be sent. Please check the fields and try again.");
      setState("error");
    }
  }

  if (state === "done") {
    return <PilotSealedPanel seal={seal} />;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs text-muted-foreground">
          Your name
          <input
            type="text"
            required
            minLength={2}
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`mt-1.5 ${inputClass}`}
          />
        </label>
        <label className="block text-xs text-muted-foreground">
          Work email
          <input
            type="email"
            required
            maxLength={200}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`mt-1.5 ${inputClass}`}
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs text-muted-foreground">
          Organisation (optional)
          <input
            type="text"
            maxLength={160}
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            className={`mt-1.5 ${inputClass}`}
          />
        </label>
        <label className="block text-xs text-muted-foreground">
          Interest
          <select
            value={tier}
            onChange={(e) => setTier(e.target.value as typeof tier)}
            className={`mt-1.5 ${inputClass}`}
          >
            <option value="team">Team &amp; agent workspace</option>
            <option value="enterprise">Dedicated organisational node</option>
            <option value="notify">Just notify me when places open</option>
          </select>
        </label>
      </div>
      <label className="block text-xs text-muted-foreground">
        What would your workspace need? (optional)
        <textarea
          rows={3}
          maxLength={2000}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className={`mt-1.5 resize-none ${inputClass}`}
        />
      </label>
      {/* Honeypot — hidden from humans, irresistible to bots. */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="pointer-events-none absolute h-0 w-0 opacity-0"
      />
      {state === "error" ? (
        <p className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs text-destructive">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex justify-self-start rounded-md bg-gold px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-gold/90 disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Register interest"}
      </button>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Non-binding. Your details are stored privately and handled under the{" "}
        <Link to="/privacy" className="text-gold hover:underline">
          Privacy Policy
        </Link>
        . No payment is requested and none can be taken.
      </p>
    </form>
  );
}

function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="There is nothing to buy"
        description="Sealing, verification, Bitcoin anchoring and reading the public ledger are free, keyless and need no account."
      />

      <Section className="pb-0 pt-10">
        <Panel className="border-warning/40 bg-warning/5 p-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-warning">
            Paid tiers withdrawn · 3 September 2026
          </p>
          <p className="mt-3.5 text-sm leading-relaxed text-foreground">
            Every paid tier, subscription and published price has been withdrawn from this platform.
            No payment processor is connected, no quota is enforced, and no invoice can be issued
            from this site. Everything the platform does is free at the point of use, for everyone,
            without an account or a key. The withdrawal is recorded as a correction on the{" "}
            <Link to="/amendments" className="text-gold hover:underline">
              amendments record
            </Link>
            .
          </p>
          <p className="mt-3.5 text-sm leading-relaxed text-foreground">{ARTICLE3_STATUS}</p>
          <p className="mt-3.5 text-sm leading-relaxed text-foreground">{CUSTODY_FENCE}</p>
        </Panel>
      </Section>

      <Section>
        <Panel className="glow-ring flex flex-col border-gold/40 p-8">
          <span className="mb-5 self-start rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
            Available today
          </span>
          <h2 className="text-lg font-semibold tracking-tight">Everything on this platform</h2>
          <p className="mt-5 text-4xl font-semibold tracking-tight text-gold">Free</p>
          <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            keyless, accountless, for everyone
          </p>
          <ul className="mt-7 grid flex-1 gap-3.5 sm:grid-cols-2">
            {FREE_CAPABILITIES.map((f) => (
              <li key={f} className="flex gap-3 text-sm text-muted-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="leading-relaxed">{f}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/deploy"
            className="mt-8 inline-flex self-start justify-center rounded-md bg-gold px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-gold/90"
          >
            Seal &amp; register a workspace
          </Link>
        </Panel>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          There are no plans, tiers, seats or entitlements, and no schedule of charges. Earlier
          versions of this page listed both. They are deleted rather than relabelled.
        </p>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Protocol vs platform"
          title="Two sites, two different jobs"
          description="APEX PSI is the open standard and its high-volume sealing service. Sovereign AI Services is the free workspace, registry and audit layer built on top of it."
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <Panel className="p-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
              APEX PSI · ai-governance-standard.com
            </p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
              <li>Canonical protocol specification and receipt format</li>
              <li>High-volume API sealing for developers</li>
              <li>Paid API plans are offered there, by that service, under its own terms</li>
            </ul>
            <a
              href="https://ai-governance-standard.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-sm text-gold hover:underline"
            >
              Visit the protocol site →
            </a>
          </Panel>
          <Panel className="p-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
              Sovereign AI Services · this site
            </p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
              <li>Workspaces, public registry and agent credentials</li>
              <li>Ledger reading, verification and audit views</li>
              <li>Free, keyless, no account — nothing is sold here</li>
            </ul>
          </Panel>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Roadmap"
          title="Workspace tiers are in design"
          description="The free platform stays free. These planned workspaces are under active design — no price is published and nothing can be bought, because no features are delivered yet. Organisations may register non-binding interest below."
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {ROADMAP.map((tier) => (
            <Panel key={tier.title} className="flex flex-col p-7">
              <span
                className={
                  tier.status === "Available today"
                    ? "self-start rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-gold"
                    : "self-start rounded-full border border-border bg-secondary/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
                }
              >
                {tier.status}
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">{tier.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{tier.audience}</p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {tier.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-border/60 pt-4 text-xs leading-relaxed text-muted-foreground">
                {tier.note}
              </p>
            </Panel>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          These tiers are plans, not products. They are listed so you can see where the platform is
          heading, not to sell anything. No price has been set, no payment processor is connected,
          and no delivery date is promised. Anything published here becomes chargeable only when the
          features exist and the commercial terms are final.
        </p>
      </Section>

      <Section className="bg-surface/30">
        <SectionHeading
          eyebrow="Pilot interest"
          title="Request a design pilot"
          description="For organisations that want to help shape the team and organisational workspaces. Non-binding: no payment, no contract, no commitment."
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-5">
          <Panel className="p-7 lg:col-span-3">
            <PilotRequestForm />
          </Panel>
          <Panel className="p-7 lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
              What to expect
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
              <li>Your request is stored privately — it is never published to the public record.</li>
              <li>We reply when pilot places open. There is no queue position to lose.</li>
              <li>Raw sealing capacity at higher volume is served by the protocol site.</li>
            </ul>
            <a
              href="https://ai-governance-standard.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-sm text-gold hover:underline"
            >
              High-volume API capacity at APEX PSI →
            </a>
          </Panel>
        </div>
      </Section>

      <Section className="bg-surface/30">
        <SectionHeading eyebrow="Questions" title="Frequently asked" />
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {FAQ.map(([q, a]) => (
            <Panel key={q}>
              <h3 className="text-base font-semibold tracking-tight text-foreground">{q}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a}</p>
            </Panel>
          ))}
        </div>
      </Section>
    </>
  );
}
