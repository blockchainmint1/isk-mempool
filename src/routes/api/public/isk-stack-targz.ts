import { createFileRoute } from "@tanstack/react-router";
import { ISK_STACK_TARBALL_BASE64 } from "@/lib/isk-stack-tarball";

export const Route = createFileRoute("/api/public/isk-stack-targz")({
  server: {
    handlers: {
      GET: async () => {
        const clean = ISK_STACK_TARBALL_BASE64.replace(/\s+/g, "");
        const bin = Uint8Array.from(atob(clean), (c) => c.charCodeAt(0));
        return new Response(bin, {
          headers: {
            "content-type": "application/gzip",
            "content-disposition": 'attachment; filename="isk-stack.tar.gz"',
            "cache-control": "no-store",
          },
        });
      },
    },
  },
});
