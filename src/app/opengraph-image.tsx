import { ImageResponse } from "next/og";

export const alt = "tiagodevs — Tiago Santos, full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BAYER_8 = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4,
  36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9,
  41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31,
  55, 23, 61, 29, 53, 21,
];

const COLUMNS = 96;
const ROWS = 5;
const CELL = 11;

const cells = Array.from({ length: COLUMNS * ROWS }, (_, index) => {
  const x = index % COLUMNS;
  const y = Math.floor(index / COLUMNS);
  const threshold = (BAYER_8[(y % 8) * 8 + (x % 8)] ?? 0) / 64;
  const tone = 0.08 + 0.38 * Math.sin((x / (COLUMNS - 1)) * Math.PI);
  return tone > threshold;
});

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#0e0f12",
          color: "#ecebe6",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            color: "#8b8a86",
          }}
        >
          <span>tiagodevs</span>
          <span>Portugal</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 84,
              letterSpacing: "-0.055em",
              lineHeight: 0.98,
            }}
          >
            Tiago Santos
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              lineHeight: 1.25,
              color: "#8b8a86",
            }}
          >
            Full-stack developer building clear, considered products.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            width: COLUMNS * CELL,
            height: ROWS * CELL,
            overflow: "hidden",
          }}
        >
          {cells.map((on, index) => (
            <div
              key={index}
              style={{
                width: CELL,
                height: CELL,
                backgroundColor: on ? "#ecebe6" : "transparent",
              }}
            />
          ))}
        </div>
      </div>
    ),
    size
  );
}
