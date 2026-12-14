import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getStore } from "@/lib/store";
import { SITE } from "@/lib/content";

export const alt = "Thư mời lễ tốt nghiệp";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (pkg: string, file: string) => readFile(join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

// Ảnh xem trước khi dán link vào Messenger/Zalo: có tên người nhận.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guest = await getStore().getGuestBySlug(slug);
  const name = guest?.displayName ?? "bạn";
  const [photo, fl, fv, fil, fiv, bl, bv] = await Promise.all([
    readFile(join(process.cwd(), "public/images/toa-nha.jpg"), "base64"),
    font("fraunces", "fraunces-latin-400-normal.woff"),
    font("fraunces", "fraunces-vietnamese-400-normal.woff"),
    font("fraunces", "fraunces-latin-400-italic.woff"),
    font("fraunces", "fraunces-vietnamese-400-italic.woff"),
    font("be-vietnam-pro", "be-vietnam-pro-latin-500-normal.woff"),
    font("be-vietnam-pro", "be-vietnam-pro-vietnamese-500-normal.woff"),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F7F4EC", color: "#1A2747" }}>
        <div style={{ width: 470, height: "100%", display: "flex", padding: 28, background: "#1D3B6E" }}>
          <img src={`data:image/jpeg;base64,${photo}`} width={414} height={574} style={{ objectFit: "cover", objectPosition: "50% 20%" }} alt="" />
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px", gap: 14 }}>
          <div style={{ fontFamily: "FrL, FrV", fontStyle: "italic", fontSize: 76, lineHeight: 1 }}>{SITE.title}</div>
          <div style={{ fontFamily: "BvL, BvV", fontSize: 24, color: "#4A5470", letterSpacing: 4 }}>KÍNH GỬI</div>
          <div style={{ fontFamily: "FrL, FrV", fontSize: 54, lineHeight: 1.1 }}>{name}</div>
          <div style={{ fontFamily: "BvL, BvV", fontSize: 26, color: "#1D3B6E", marginTop: 18 }}>
            {`Lễ tốt nghiệp của ${SITE.name} · ${SITE.major} · ${SITE.cohort}`}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "FrL", data: fl, style: "normal", weight: 400 },
        { name: "FrV", data: fv, style: "normal", weight: 400 },
        { name: "FrL", data: fil, style: "italic", weight: 400 },
        { name: "FrV", data: fiv, style: "italic", weight: 400 },
        { name: "BvL", data: bl, style: "normal", weight: 500 },
        { name: "BvV", data: bv, style: "normal", weight: 500 },
      ],
    },
  );
}
