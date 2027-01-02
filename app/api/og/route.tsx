import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const title = searchParams.get("title");
    const description = searchParams.get("description");
    const logo = await readFile(
      join(process.cwd(), "public/logo-horizontal-dark.svg"),
      "base64",
    );

    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 90px",
            backgroundColor: "#0f172a",
            position: "relative",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/svg+xml;base64,${logo}`}
            alt=""
            width={300}
            style={{ marginBottom: 48 }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 56,
              lineHeight: 1.18,
              color: "white",
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          {description && (
            <div
              style={{
                display: "block",
                lineClamp: 2,
                fontSize: 28,
                lineHeight: 1.35,
                color: "#57ff8f",
                marginTop: 32,
                maxWidth: 960,
              }}
            >
              {description}
            </div>
          )}
          <div
            style={{
              position: "absolute",
              left: 0,
              bottom: 0,
              width: 1200,
              height: 12,
              backgroundImage: "linear-gradient(90deg, #0000d3, #57ff8f)",
            }}
          />
        </div>
      ),
      { width: 1200, height: 630 },
    );
  } catch (e) {
    console.log(e instanceof Error ? e.message : e);
    return new Response("Failed to generate the image", { status: 500 });
  }
}
