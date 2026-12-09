import type { MetadataRoute } from "next";

const SITE_URL = "https://llm-azure-tau.vercel.app";

export default function robots(): MetadataRoute.Robots {
  const disallow = [
    "/chat", "/chat/",
    "/admin", "/admin/",
    "/agents", "/agents/",
    "/brand", "/brand/",
    "/signin",
    "/signup",
    "/verify",
    "/forgot-password",
    "/reset-password",
    "/auth/",
    "/api/",
    "/settings/",
  ];

  const allow = ["/", "/privacy", "/terms", "/docs/api", "/llms.txt"];

  return {
    rules: [
      { userAgent: "*",                  allow, disallow },
      { userAgent: "Googlebot",          allow, disallow },
      { userAgent: "Bingbot",            allow, disallow },
      { userAgent: "GPTBot",             allow, disallow },
      { userAgent: "OAI-SearchBot",      allow, disallow },
      { userAgent: "ChatGPT-User",       allow, disallow },
      { userAgent: "Google-Extended",    allow, disallow },
      { userAgent: "Google-CloudVertexBot", allow, disallow },
      { userAgent: "PerplexityBot",      allow, disallow },
      { userAgent: "ClaudeBot",          allow, disallow },
      { userAgent: "anthropic-ai",       allow, disallow },
      { userAgent: "CCBot",              allow, disallow },
      { userAgent: "Applebot",           allow, disallow },
      { userAgent: "Applebot-Extended",  allow, disallow },
      { userAgent: "cohere-ai",          allow, disallow },
      { userAgent: "Diffbot",            allow, disallow },
      { userAgent: "Meta-ExternalAgent", allow, disallow },
      { userAgent: "FacebookBot",        allow, disallow },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
