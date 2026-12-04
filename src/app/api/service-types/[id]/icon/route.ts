import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isIconMediaType } from "@/lib/service-types";

// The uploaded icon of a service type. The catalogue is behind sign-in, but the icon itself is not private:
// it is served to anyone, cached for a day, and the URL changes whenever the row changes (see serviceTypeIconUrl).

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const row = await db.serviceType.findUnique({ where: { id }, select: { iconData: true, iconType: true } });
  if (!row?.iconData || !row.iconType || !isIconMediaType(row.iconType)) {
    return new NextResponse(null, { status: 404 });
  }
  return new NextResponse(Buffer.from(row.iconData), {
    headers: {
      "Content-Type": row.iconType,
      "Content-Length": String(row.iconData.byteLength),
      "Cache-Control": "public, max-age=86400, immutable",
      "X-Content-Type-Options": "nosniff",
      // An SVG opened on its own may carry scripts: this keeps them from running, while <img> never runs them anyway.
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
      "Content-Disposition": "inline",
    },
  });
}
