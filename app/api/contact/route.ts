const CONTACT_API = "https://api.capyngen.com/api/contact";
const SERVICES = new Set(["Web development", "Branding & design", "Digital marketing"]);
const TOPICS: Record<string, string> = {
  "Web development": "Web Development",
  "Branding & design": "Branding & Identity Design",
  "Digital marketing": "Digital Marketing",
};

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ error: "Please submit the form as JSON." }, { status: 415 });
  }

  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > 16000) return Response.json({ error: "Your message is too long." }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: "The form data could not be read." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Please check the form details." }, { status: 400 });
  }

  const input = body as Record<string, unknown>;
  const field = (key: string) => typeof input[key] === "string" ? input[key].trim() : "";
  const name = field("name");
  const email = field("email");
  const phone = field("phone");
  const subject = field("subject");
  const message = field("message");
  const service = field("service");
  if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200 ||
      phone.length > 40 || !subject || subject.length > 200 || message.length < 10 || message.length > 5000 || !SERVICES.has(service)) {
    return Response.json({ error: "Please enter your name, a valid email, subject, service, and a message of at least 10 characters." }, { status: 400 });
  }
  if (phone && (!/^[+\d\s().-]+$/.test(phone) || phone.replace(/\D/g, "").length < 7 || phone.replace(/\D/g, "").length > 15)) {
    return Response.json({ error: "Please enter a valid phone number or leave it blank." }, { status: 400 });
  }

  const [firstName, ...rest] = name.split(/\s+/);
  try {
    const upstream = await fetch(CONTACT_API, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        firstName,
        lastName: rest.join(" "),
        email,
        phoneNumber: phone,
        topic: TOPICS[service],
        message: `Subject: ${subject}\nService: ${service}\n\n${message}`,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
      redirect: "error",
    });
    const result = await upstream.json().catch(() => null);
    if (!upstream.ok || !result || typeof result !== "object" || Array.isArray(result) || result.success === false || result.error) {
      const status = upstream.status === 429 ? 429 : 502;
      return Response.json({ error: status === 429
        ? "Too many requests. Please wait before sending another message."
        : "Your request could not be confirmed. Please contact sales@capyngen.com for help." }, { status });
    }
    // A successful API response confirms acceptance, not delivery to an inbox.
    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "We couldn't confirm your request because the contact service is unavailable. Please contact sales@capyngen.com." }, { status: 503 });
  }
}
