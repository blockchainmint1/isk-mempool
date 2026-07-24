import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — ISK Mempool Explorer" },
      { name: "description", content: "How the Iskander Coin (ISK) mempool explorer handles data: no accounts, no tracking, no wallet keys." },
      { property: "og:title", content: "Privacy Policy — ISK Mempool" },
      { property: "og:description", content: "No accounts, no tracking, no wallet keys — how ISK Mempool handles data." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="font-display text-4xl mb-2">Privacy Policy</h1>
      <p className="text-xs text-muted-foreground mb-8">Last updated: July 2026</p>
      <div className="space-y-6 text-muted-foreground leading-relaxed text-sm">
        <section>
          <h2 className="font-display text-xl text-foreground mb-2">No accounts, no keys</h2>
          <p>
            ISK Mempool has no sign-up, no login, and never asks for or stores private keys,
            seed phrases, or wallet credentials. Everything you see is public blockchain data.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-foreground mb-2">What we process</h2>
          <p>
            Our servers process the ordinary technical information required to answer a web
            request — IP address, user agent, requested path, timestamp — in transient logs
            used for reliability, abuse prevention, and rate limiting. We do not build user
            profiles, sell data, or run advertising networks.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-foreground mb-2">Searches are not linked to you</h2>
          <p>
            Addresses, transaction IDs, and blocks you look up are queried against our own
            node and indexer. We do not associate lookups with an identity, and we do not
            share them with third parties.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-foreground mb-2">Third-party data</h2>
          <p>
            Fiat prices are fetched server-side from a public exchange endpoint (BitMart).
            Your browser is not asked to contact that exchange directly, so no request of
            yours is exposed to it.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-foreground mb-2">Cookies and local storage</h2>
          <p>
            We use no advertising or cross-site tracking cookies. Any browser storage is
            limited to local UI preferences and never leaves your device.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-foreground mb-2">Blockchain data is permanent</h2>
          <p>
            Data written to the Iskander Coin blockchain is public and immutable by design.
            We cannot edit, hide, or delete on-chain records.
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
