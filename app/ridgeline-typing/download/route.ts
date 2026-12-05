import { NextResponse } from "next/server";
import { getRidgelineDownload } from "../release";

// A short link that always points at the newest Windows installer: www.arshad-khan.com/ridgeline-typing/download
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const download = await getRidgelineDownload();
  const target = download.available ? download.href : new URL("/ridgeline-typing#download", request.url);
  return NextResponse.redirect(target, { status: 302, headers: { "Cache-Control": "public, max-age=0, s-maxage=300" } });
}
