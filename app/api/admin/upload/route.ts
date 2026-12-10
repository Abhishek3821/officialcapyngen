import { forwardAdminRequest } from "../../../admin/_lib/backend";

export async function POST(request: Request) {
  return forwardAdminRequest(request, "/api/upload");
}
