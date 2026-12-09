import { NextResponse } from "next/server";
import { getKeyTrekDownload } from "../release";

// A short link that always starts a download of the newest Windows installer: www.arshad-khan.com/keytrek/download
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const download = await getKeyTrekDownload();
  return NextResponse.redirect(new URL(download.href, request.url), {
    status: 302,
    headers: { "Cache-Control": "public, max-age=0, s-maxage=300" },
  });
}
