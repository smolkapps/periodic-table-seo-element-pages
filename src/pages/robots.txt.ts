import type { APIContext } from "astro";
import { absUrl } from "../config";

export function GET(_context: APIContext) {
  const body = `User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${absUrl("sitemap-index.xml")}
Sitemap: ${absUrl("sitemap.xml")}
# LLMs: ${absUrl("llms.txt")}
# JSON: ${absUrl("index.json")}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
