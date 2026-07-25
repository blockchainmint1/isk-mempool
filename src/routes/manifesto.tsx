import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/manifesto")({
  head: () => ({
    meta: [
      { title: "Manifesto — Iskander Coin (ISK)" },
      { name: "description", content: "Why Iskander Coin exists: honest money, open infrastructure, and verifiable data for everyone." },
      { property: "og:title", content: "Iskander Coin Manifesto" },
      { property: "og:description", content: "Honest money, open infrastructure, and verifiable data for everyone." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ManifestoPage,
});

function ManifestoPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="font-display text-4xl mb-6">Manifesto</h1>
      <div className="space-y-4 text-muted-foreground leading-relaxed">
        <p>
          Money should be honest. It should be countable, verifiable, and impossible to
          quietly inflate away. Iskander Coin (ISK) is proof-of-work money issued on an
          open ledger that anyone can audit — including through this explorer.
        </p>
        <p>
          <strong className="text-foreground">Verify, don't trust.</strong> Every number on
          this site is read from our own fully-synced node and indexer. No third-party
          data vendors sit between you and the chain, and the same REST and WebSocket API
          we consume is public for you to consume too.
        </p>
        <p>
          <strong className="text-foreground">Individuals first.</strong> Mining, running a
          node, holding keys, and moving value must remain accessible to individuals, not
          just to institutions. Tools that make the chain legible are part of that.
        </p>
        <p>
          <strong className="text-foreground">Open by default.</strong> The chain, the Omni
          layer-2 token protocol on top of it, and the infrastructure that serves them are
          documented publicly at{" "}
          <a href="https://iskandercoin.com/build" target="_blank" rel="noreferrer" className="text-primary hover:underline">iskandercoin.com/build</a>.
        </p>
        <p>
          Iskander Coin is part of the{" "}
          <a href="https://honest.money" target="_blank" rel="noreferrer" className="text-primary hover:underline">honest.money</a>{" "}
          ecosystem.
        </p>
      </div>
      <div className="mt-10">
        <Link to="/" className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
          ← Back to dashboard
        </Link>
      </div>
    </div>
  );
}
