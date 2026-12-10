import { forwardAdminRequest } from "../../../../admin/_lib/backend";

type Context = { params: Promise<{ id: string }> };
export async function PUT(request: Request, { params }: Context) {
  return forwardAdminRequest(request, `/api/blogs/${encodeURIComponent((await params).id)}`);
}

export async function DELETE(request: Request, { params }: Context) {
  return forwardAdminRequest(request, `/api/blogs/${encodeURIComponent((await params).id)}`);
}
