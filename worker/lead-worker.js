import { EmailMessage } from "cloudflare:email";

// Receives the givequest.org contact form (POST /api/lead), checks Cloudflare Turnstile,
// then emails it to the LEAD_TO address (a secret, so no inbox is written in this public repo).
// Must be an address on a domain with Cloudflare Email Routing enabled.
const FROM = "leads@givequest.org";
const SITE = "https://www.givequest.org";

const clean = (v, max = 500) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
const back = (req, query) => Response.redirect(`${SITE}/contact${query}`, 303);

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname !== "/api/lead") return new Response("Not found", { status: 404 });
    if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

    // Browsers send Origin on form POSTs; reject ones that come from another site.
    const origin = req.headers.get("Origin");
    if (origin && !/^https:\/\/(www\.)?givequest\.org$/.test(origin)) return new Response("Forbidden", { status: 403 });

    const f = Object.fromEntries(await req.formData());

    // Honeypot: real visitors never see this field. Pretend it worked so bots don't retry.
    if (f.website) return back(req, "?sent=1");

    const ts = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET,
        response: String(f["cf-turnstile-response"] || ""),
        remoteip: req.headers.get("CF-Connecting-IP") || "",
      }),
    }).then((r) => r.json()).catch(() => ({ success: false }));
    if (!ts.success) return back(req, "?error=1");

    const name = clean(f.name, 120);
    const email = clean(f.email, 200);
    if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !clean(f.message, 4000)) return back(req, "?error=1");

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      String(f.message).replace(/\r\n?/g, "\n").trim().slice(0, 4000).replace(/\n/g, "\r\n"),
      "",
      `Sent from ${SITE}/contact`,
    ].join("\r\n");

    const id = crypto.randomUUID();
    let delivered = 0;
    for (const [i, to] of String(env.LEAD_TO || "").split(",").filter(Boolean).entries()) {
      const raw =
        `From: Give Quest website <${FROM}>\r\nTo: ${to}\r\nReply-To: ${email}\r\n` +
        `Subject: New givequest.org message: ${name}\r\nMessage-ID: <${id}-${i}@givequest.org>\r\n` +
        `Date: ${new Date().toUTCString()}\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=utf-8\r\n\r\n${body}\r\n`;
      try {
        await env.LEADS.send(new EmailMessage(FROM, to, raw));
        delivered++;
      } catch (err) {
        console.error(`lead send to ${to} failed:`, err && err.message);
      }
    }
    return back(req, delivered ? "?sent=1" : "?error=1");
  },
};
