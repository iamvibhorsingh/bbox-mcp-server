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

        if (url.pathname === "/" || url.pathname === "/health") {
            if (request.method !== "GET" && request.method !== "HEAD") {
                return jsonResponse({ error: "Method Not Allowed" }, 405, { Allow: "GET, HEAD, OPTIONS" });
            }
            return jsonResponse({
                name: "bbox-mcp-server",
                version: pkg.version,
                transport: "streamable-http",
                mcp_endpoint: `${url.origin}/mcp`,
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
