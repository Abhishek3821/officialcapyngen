import { forwardAdminRequest } from "../../../admin/_lib/backend";

export async function GET(request: Request) {
  return forwardAdminRequest(request, `/api/blogs${new URL(request.url).search}`);
}

export async function POST(request: Request) {
  return forwardAdminRequest(request, "/api/blogs");
}
