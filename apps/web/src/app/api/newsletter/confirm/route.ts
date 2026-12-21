import { newsletterConfig, readConfirmation, subscribe } from "@/lib/newsletter";

// Only render static copy. Never echo the token or subscriber details into HTML.
function page(status: number, title: string, message: string, confirm = false) {
  return new Response(`<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · Trading Challenge 2027</title>
<style>
  body{background:#08070b;color:#f7f4ef;font:1rem/1.6 system-ui;margin:12vh auto;padding:1.5rem;max-width:30rem}
  h1{line-height:1.15}a{color:#c4a4fd}button{background:#ff8285;border:none;padding:.75rem 1rem;font:inherit;cursor:pointer}
</style></head>
<body><main><p>TUM Blockchain · Trading Challenge 2027</p>
<h1>${title}</h1><p>${message}</p>
${confirm ? '<form method="post"><button>Confirm subscription</button></form>' : ""}
<p><a href="/#register">Back to the Trading Challenge</a></p></main></body></html>`, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'",
    },
  });
}

async function confirmation(request: Request) {
  const config = newsletterConfig();
  if (!config) return page(503, "Confirmation unavailable", "Please try this link again later.");
  const signup = readConfirmation(config, new URL(request.url).searchParams.get("token"));
  if (!signup) return page(400, "Invalid or expired link", "Request a new link from the newsletter form.");

  // Email security scanners may follow links automatically. Require a deliberate submission.
  if (request.method === "GET") {
    return page(200, "Confirm your subscription", "Get Trading Challenge 2027 updates by email. You’ll still need to register separately to compete.", true);
  }
  try {
    await subscribe(config, signup);
    return page(200, "Subscription confirmed", "You’re signed up for Trading Challenge updates. Competition registration is separate.");
  } catch {
    return page(502, "Couldn’t confirm right now", "Open your email link again in a few minutes.");
  }
}

export { confirmation as GET, confirmation as POST };
