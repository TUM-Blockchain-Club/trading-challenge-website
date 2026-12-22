import { newsletterConfig, parseSignup, sendConfirmation } from "@/lib/newsletter";

export function GET(request: Request) {
  const config = newsletterConfig();
  const enabled = config?.origin === new URL(request.url).origin;
  // Direct alternate hosts to the public form before collecting any information.
  const signupUrl = config && !enabled ? config.origin + "/#newsletter" : undefined;
  return Response.json({ enabled, signupUrl }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const config = newsletterConfig();
  if (!config) return new Response(null, { status: 503 });
  if (request.headers.get("origin") !== config.origin || new URL(request.url).origin !== config.origin) {
    return new Response(null, { status: 403 });
  }
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return new Response(null, { status: 415 });
  }
  const body = await request.json().catch(() => null);
  if (body?.website) return new Response(null, { status: 202 });
  const signup = parseSignup(body);
  if (!signup) return new Response(null, { status: 400 });

  try {
    await sendConfirmation(config, signup);
    return new Response(null, { status: 202 });
  } catch {
    return new Response(null, { status: 502 });
  }
}
