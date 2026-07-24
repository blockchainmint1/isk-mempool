import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use — ISK Mempool Explorer" },
      { name: "description", content: "Terms of use for the Iskander Coin (ISK) mempool explorer and its public API." },
      { property: "og:title", content: "Terms of Use — ISK Mempool" },
      { property: "og:description", content: "Terms of use for the ISK mempool explorer and its public API." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="font-display text-4xl mb-2">Terms of Use</h1>
      <p className="text-xs text-muted-foreground mb-8">Last updated: July 2026</p>
      <div className="space-y-6 text-muted-foreground leading-relaxed text-sm">
        <section>
          <h2 className="font-display text-xl text-foreground mb-2">1. What this service is</h2>
          <p>
            ISK Mempool is a free, informational block explorer for the Iskander Coin (ISK)
            blockchain, together with a public read-only REST and WebSocket API. It displays
            data read from public blockchain sources and our own node infrastructure.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-foreground mb-2">2. No financial advice</h2>
          <p>
            Nothing here is financial, investment, legal, or tax advice. Prices shown are
            sourced from third-party exchanges and may be delayed or inaccurate. You are
            solely responsible for decisions you make using this data.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-foreground mb-2">3. No warranty</h2>
          <p>
            The service is provided "as is" and "as available", without warranties of any
            kind. We do not guarantee uptime, accuracy, completeness, or that indexed data
            matches consensus state at any given moment. Always verify against your own node
            before acting on anything important.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-foreground mb-2">4. Acceptable use</h2>
          <p>
            You may query the public API for lawful purposes. Do not attempt to disrupt the
            service, circumvent rate limits, or use automated traffic that degrades access
            for others. We may rate-limit or block traffic that does. We reserve the right
            to change or discontinue endpoints at any time.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-foreground mb-2">5. No custody</h2>
          <p>
            This explorer never holds keys, funds, or custody of any assets. It cannot
            reverse, cancel, or recover transactions.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-foreground mb-2">6. Limitation of liability</h2>
          <p>
            To the maximum extent permitted by law, we are not liable for any loss or damage
            arising from use of, or inability to use, this service or its data.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-foreground mb-2">7. Changes</h2>
          <p>
            These terms may be updated from time to time. Continued use after an update
            constitutes acceptance of the revised terms.
          </p>
        </section>
      </div>
      <div className="mt-10">
        <Link to="/" className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
          ← Back to dashboard
        </Link>
      </div>
    </div>
  );
}
