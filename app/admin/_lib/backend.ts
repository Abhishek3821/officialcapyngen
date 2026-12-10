import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifySessionToken } from "./session";

export async function forwardAdminRequest(request: Request, path: string) {
  if (!verifySessionToken((await cookies()).get(ADMIN_COOKIE)?.value)) {
    return Response.json({ message: "Please sign in to the admin panel." }, { status: 401 });
  }
  const origin = request.headers.get("origin");
  if (request.method !== "GET" && origin && origin !== new URL(request.url).origin) {
    return Response.json({ message: "Request origin is not allowed." }, { status: 403 });
  }
  const headers = new Headers({ Accept: "application/json" });
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("Content-Type", contentType);
  try {
    const response = await fetch(`https://api.capyngen.com${path}`, {
      method: request.method, headers,
      body: request.method === "GET" ? undefined : await request.arrayBuffer(),
      cache: "no-store", signal: AbortSignal.timeout(20000), redirect: "error",
    });
    return new Response(response.body, { status: response.status,
      headers: { "Content-Type": response.headers.get("content-type") || "application/json", "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ message: "The content service is unavailable. Please try again." }, { status: 503 });
  }
}
