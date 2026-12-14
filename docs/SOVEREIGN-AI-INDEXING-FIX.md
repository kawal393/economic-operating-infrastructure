# sovereign-ai.services — Indexing Fix (Step 1, nothing changed)

Checked 15 Dec 2026, ~06:55 AEDT, after the Gemini agent report.

## Verified state
- The site is LIVE. Homepage fetched successfully: "Sovereign AI Services — The Global Verification Layer", full content present, ending "Sealing, verification and reading the ledger are free, keyless and need no account."
- Search visibility is ZERO in the check run: `site:sovereign-ai.services "Sovereign AI Services"` returned "No results found." A general search for the domain returned a LobeHub listing that mentions the domain, but no page from the domain itself.
- Conclusion: Gemini's "unverified" verdict was an indexing failure, not a dead domain. Any evaluator searching first will reach the same wrong conclusion until this is fixed. This matters doubly because Consent of the Dead (Asset 1, first in the queue) is slated to open on this domain.

## Fix, in order (each step on Master's word; nothing applied yet)
1. Confirm the homepage HTML carries: a unique `<title>`, meta description, canonical URL `https://sovereign-ai.services/`, and Open Graph tags. (SPA shells often ship an empty shell to crawlers — if so, prerender/SSR the homepage text.)
2. Publish `/robots.txt` allowing all crawlers, pointing to `/sitemap.xml`; publish the sitemap listing every public route.
3. Add one visible link to sovereign-ai.services from an already-indexed page on ai-governance-standard.com (search result confirmed that domain is indexed and crawled within the last 2–5 days), and one from apex-infrastructure.com. Indexed neighbours are the fastest discovery path.
4. Verify the domain in Google Search Console (DNS TXT record — Master's registrar step, one record) and submit the sitemap; request indexing for the homepage.
5. Re-run the `site:` search after 7 days; the fix is proven only when the homepage appears.

## Wording risk found on the live page (Master's call, not changed)
- "The method is public. The code is open. Anyone may inspect it." — the verifier is MIT-licensed, but the sealing engine is licensed, never open. An evaluator reading "the code is open" will test that claim.
- "No one holds the master key." — the headline ledger key apex-psi-2026 exists and seals the ledger. The sentence is about the standard, but read cold it overclaims.
- Suggested tightening, only if Master approves: "The method is public and the verifier code is open — anyone may inspect and check a receipt without us." and "No one can rewrite the anchors — they are public."

## What this does not do
No site change, no DNS change, no Search Console action has been taken. This sheet is Step 1 only.
