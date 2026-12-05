import { NextResponse } from "next/server";
import { getRidgelineDownload } from "../release";

// A short link that always starts a download of the newest Windows installer: www.arshad-khan.com/ridgeline-typing/download
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const download = await getRidgelineDownload();
  return NextResponse.redirect(new URL(download.href, request.url), {
    status: 302,
    headers: { "Cache-Control": "public, max-age=0, s-maxage=300" },
  });
}
