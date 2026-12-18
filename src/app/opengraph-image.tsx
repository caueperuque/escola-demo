import { ImageResponse } from "next/og";
import { school } from "@/data/school";

export const alt = `${school.name}, ${school.kind.toLowerCase()} em ${school.city}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const cubes = [150, 120, 96, 76, 60, 46];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#2e6b4f", padding: 80, color: "#fff" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1 }}>
          <div style={{ fontSize: 34, opacity: 0.85 }}>{`${school.kind} em ${school.city}`}</div>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.02, marginTop: 20, letterSpacing: -2 }}>
            {school.name}
          </div>
          <div style={{ fontSize: 38, marginTop: 28, maxWidth: 640, lineHeight: 1.25, opacity: 0.92 }}>
            Aqui a criança aprende fazendo, no ritmo dela.
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column-reverse", alignItems: "center", justifyContent: "flex-start", width: 260 }}>
          {cubes.map((s, i) => (
            <div key={s} style={{ width: s, height: s, background: i % 2 ? "#f6cbd2" : "#eaa3ae" }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
