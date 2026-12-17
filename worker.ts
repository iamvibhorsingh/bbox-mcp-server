import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { createServer } from "./index.js";
import pkg from "./package.json" with { type: "json" };

const CORS_HEADERS: Record<string, string> = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID, Authorization",
    "Access-Control-Expose-Headers": "Mcp-Session-Id, Mcp-Protocol-Version",
    "Access-Control-Max-Age": "86400",
};

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
  <defs>
    <linearGradient id="bbox-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0066FF"/>
      <stop offset="55%" stop-color="#0095DA"/>
      <stop offset="100%" stop-color="#00C4A7"/>
    </linearGradient>
  </defs>
  <rect x="24" y="24" width="208" height="208" rx="46" fill="url(#bbox-bg)"/>
  <rect x="56" y="56" width="144" height="144" rx="30" fill="none" stroke="#FFFFFF" stroke-width="15"/>
  <circle cx="128" cy="128" r="22" fill="none" stroke="#FFFFFF" stroke-width="8"/>
  <circle cx="128" cy="128" r="6.5" fill="#FFFFFF"/>
  <g stroke="#FFFFFF" stroke-width="8" stroke-linecap="round">
    <line x1="128" y1="92" x2="128" y2="106"/>
    <line x1="128" y1="150" x2="128" y2="164"/>
    <line x1="92" y1="128" x2="106" y2="128"/>
    <line x1="150" y1="128" x2="164" y2="128"/>
  </g>
</svg>`;

const PRIVACY_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Privacy Policy for BBox Spatial Intelligence MCP Server.">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <title>Privacy Policy — BBox Spatial Intelligence MCP</title>
  <style>
    :root { color-scheme: light dark; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.65; max-width: 740px; margin: 0 auto; padding: 2rem 1.25rem 4rem; }
    h1 { margin-bottom: 0.25rem; }
    h2 { margin-top: 2rem; border-bottom: 1px solid rgba(128,128,128,0.25); padding-bottom: 0.3rem; }
    code { font-size: 0.92em; padding: 0.1em 0.35em; border-radius: 4px; background: rgba(128,128,128,0.14); }
    nav { display: flex; gap: 1rem; margin-bottom: 1.5rem; font-size: 0.95rem; }
    a { color: #0077cc; }
    @media (prefers-color-scheme: dark) { a { color: #4db2ff; } }
  </style>
</head>
<body>
  <nav aria-label="BBox">
    <a href="https://vibhorsingh.com/boundingbox/">BoundingBox Map</a>
    <a href="https://vibhorsingh.com/boundingbox/mcp/">MCP Docs</a>
    <a href="https://github.com/iamvibhorsingh/bbox-mcp-server">GitHub</a>
  </nav>
  <main>
    <h1>Privacy Policy</h1>
    <p><strong>Effective date:</strong> December 16, 2026<br>
    <strong>Service:</strong> BBox Spatial Intelligence MCP Server (<code>mcp.vibhorsingh.com</code> and <code>bbox-mcp-server</code>)<br>
    <strong>Operator:</strong> Vibhor Singh</p>

    <h2>Summary</h2>
    <p>BBox Spatial Intelligence is a read-only geospatial toolkit for AI assistants. It requires no account, no sign-in, and no API keys. We do not collect user profiles, use tracking cookies, sell data, or train AI models on your queries.</p>

    <h2>Information Processed</h2>
    <ul>
      <li><strong>Tool inputs:</strong> When your AI client calls a tool on <code>https://mcp.vibhorsingh.com/mcp</code>, the server receives only the geospatial parameters needed to fulfill the request—such as place names, coordinates, bounding boxes, route endpoints, H3 resolutions, or OpenStreetMap tag selectors.</li>
      <li><strong>No account or identity data:</strong> The server does not require authentication and does not collect your name, email address, or account credentials.</li>
      <li><strong>Local npm usage:</strong> When you run <code>bbox-mcp-server</code> locally via npm, no requests or data are sent to our servers.</li>
    </ul>

    <h2>Storage &amp; Retention</h2>
    <ul>
      <li><strong>No persistent database:</strong> The hosted MCP server runs statelessly on Cloudflare Workers and does not store user queries or results in any database.</li>
      <li><strong>Temporary in-memory caching:</strong> To respect public upstream rate limits, the server may briefly cache public geographic lookup responses in ephemeral isolate memory for up to 15–60 minutes.</li>
      <li><strong>Operational logs:</strong> Standard Cloudflare Workers operational logs and traces may be retained for up to 7 days for service reliability, abuse prevention, and debugging. Logs are never sold, shared for advertising, or used for profiling.</li>
    </ul>

    <h2>Third-Party Geographic Data Providers</h2>
    <p>Offline tools (<code>spatial_calc</code>, explicit-coordinate <code>get_h3_indices</code>, <code>generate_share_url</code>, and bundled EPSG conversions) run without calling external services. Other tools forward only the relevant geographic query parameters—never your user identity—to public open-data services:</p>
    <ul>
      <li><strong>OpenStreetMap Nominatim</strong> &amp; <strong>Photon</strong> — geocoding and reverse geocoding.</li>
      <li><strong>Overpass API</strong> &amp; <strong>Taginfo</strong> — OpenStreetMap feature and tag queries.</li>
      <li><strong>OSRM / FOSSGIS Routing</strong> — driving, walking, and cycling routes.</li>
      <li><strong>Open-Meteo</strong> — 90m Copernicus DEM terrain elevation.</li>
      <li><strong>Overture Maps</strong> (public AWS/Azure GeoParquet mirrors) — commercial place (POI) search.</li>
      <li><strong>epsg.io</strong> — fallback projection lookup only when an EPSG code is not in the 3,900+ bundled definitions.</li>
      <li><strong>Cloudflare</strong> — edge hosting and network delivery for <code>mcp.vibhorsingh.com</code>.</li>
    </ul>
    <p>Each upstream provider processes requests under its own privacy policy and terms of service.</p>

    <h2>Shareable Map Links</h2>
    <p>Spatial tools return <code>share_url</code> links to <a href="https://vibhorsingh.com/boundingbox/">vibhorsingh.com/boundingbox</a>. Coordinates and visual previews are encoded in the URL fragment (<code>#...</code>) and rendered locally in your browser when you open the link.</p>

    <h2>Children’s Privacy</h2>
    <p>This service is a general-purpose developer and geospatial tool and is not directed at children under 18. We do not knowingly collect personal information from minors.</p>

    <h2>Changes &amp; Contact</h2>
    <p>We may update this policy if the server’s data handling practices change. Because no personal accounts or persistent user profiles are stored, there is no personal account data retained to delete. For privacy questions or requests, contact <a href="mailto:contact@vibhorsingh.com">contact@vibhorsingh.com</a> or open an issue on <a href="https://github.com/iamvibhorsingh/bbox-mcp-server">GitHub</a>.</p>
  </main>
</body>
</html>`;

function withCors(response: Response): Response {
    const headers = new Headers(response.headers);
    for (const [key, value] of Object.entries(CORS_HEADERS)) {
        headers.set(key, value);
    }
    return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
    });
}

function jsonResponse(body: unknown, status: number = 200, extraHeaders?: Record<string, string>): Response {
    return new Response(JSON.stringify(body), {
        status,
        headers: {
            "Content-Type": "application/json",
            ...CORS_HEADERS,
            ...extraHeaders,
        },
    });
}

export default {
    async fetch(request: Request, _env: Env, ctx: ExecutionContext): Promise<Response> {
        const url = new URL(request.url);

        if (request.method === "OPTIONS") {
            return new Response(null, { status: 204, headers: CORS_HEADERS });
        }

        if (url.pathname === "/favicon.svg") {
            return new Response(FAVICON_SVG, {
                status: 200,
                headers: {
                    "Content-Type": "image/svg+xml; charset=utf-8",
                    "Cache-Control": "public, max-age=86400",
                    ...CORS_HEADERS,
                },
            });
        }

        if (url.pathname === "/favicon.ico") {
            return Response.redirect("https://vibhorsingh.com/boundingbox/images/apple-touch-icon.png", 302);
        }

        if (url.pathname === "/privacy" || url.pathname === "/privacy/") {
            if (request.method !== "GET" && request.method !== "HEAD") {
                return jsonResponse({ error: "Method Not Allowed" }, 405, { Allow: "GET, HEAD, OPTIONS" });
            }
            return new Response(request.method === "HEAD" ? null : PRIVACY_HTML, {
                status: 200,
                headers: {
                    "Content-Type": "text/html; charset=utf-8",
                    "Cache-Control": "public, max-age=3600",
                    ...CORS_HEADERS,
                },
            });
        }

        if (url.pathname === "/" || url.pathname === "/health") {
            if (request.method !== "GET" && request.method !== "HEAD") {
                return jsonResponse({ error: "Method Not Allowed" }, 405, { Allow: "GET, HEAD, OPTIONS" });
            }
            return jsonResponse({
                name: "bbox-mcp-server",
                version: pkg.version,
                transport: "streamable-http",
                mcp_endpoint: `${url.origin}/mcp`,
                privacy_policy: `${url.origin}/privacy`,
                homepage: "https://vibhorsingh.com/boundingbox/",
                repository: "https://github.com/iamvibhorsingh/bbox-mcp-server",
            });
        }

        if (url.pathname !== "/mcp" && url.pathname !== "/mcp/") {
            return jsonResponse({ error: "Not Found", mcp_endpoint: `${url.origin}/mcp` }, 404);
        }

        // Stateless Streamable HTTP: no standalone GET SSE stream or stateful DELETE sessions
        if (request.method !== "POST") {
            return jsonResponse(
                {
                    jsonrpc: "2.0",
                    error: {
                        code: -32000,
                        message: "Method not allowed. Use POST /mcp for stateless Streamable HTTP JSON-RPC requests.",
                    },
                    id: null,
                },
                405,
                { Allow: "POST, OPTIONS" }
            );
        }

        const transport = new WebStandardStreamableHTTPServerTransport({
            sessionIdGenerator: undefined,
            enableJsonResponse: true,
        });
        const server = createServer();

        try {
            await server.connect(transport);
            const response = await transport.handleRequest(request);
            return withCors(response);
        } catch (err) {
            console.error(JSON.stringify({
                level: "error",
                server: "bbox-mcp-server",
                message: "Worker MCP request failed",
                path: url.pathname,
                error: err instanceof Error ? err.message : String(err),
            }));
            return jsonResponse(
                {
                    jsonrpc: "2.0",
                    error: {
                        code: -32603,
                        message: "Internal server error",
                    },
                    id: null,
                },
                500
            );
        } finally {
            ctx.waitUntil(
                server.close().catch(() => {})
            );
        }
    },
} satisfies ExportedHandler<Env>;
