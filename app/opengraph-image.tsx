import { ImageResponse } from "next/og";

export const alt = "PM Play Book";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          position: "relative",
          overflow: "hidden",
          background:
            "radial-gradient(circle at 18% 12%, rgba(196, 146, 42, 0.20), transparent 24%), radial-gradient(circle at 84% 18%, rgba(42, 106, 122, 0.26), transparent 30%), linear-gradient(180deg, #15120d 0%, #0f0e0b 62%, #0c0b08 100%)",
          color: "#f5f0e8",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            opacity: 0.16,
          }}
        />

        <div
          style={{
            position: "absolute",
            left: 72,
            top: 64,
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#b8aa8d",
            fontSize: 24,
            letterSpacing: 10,
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 999,
              border: "2px solid #c4922a",
              boxShadow: "0 0 0 4px rgba(196, 146, 42, 0.14)",
            }}
          />
          <div style={{ display: "flex" }}>Product Development Lifecycle</div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            padding: "150px 72px 58px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", gap: 36 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                maxWidth: 760,
                gap: 28,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  fontSize: 84,
                  lineHeight: 0.92,
                  letterSpacing: -3.2,
                  color: "#f7f3ec",
                }}
              >
                <div style={{ display: "flex" }}>The Complete PM</div>
                <div style={{ display: "flex" }}>Playbook</div>
              </div>

              <div
                style={{
                  display: "flex",
                  maxWidth: 760,
                  fontSize: 30,
                  lineHeight: 1.45,
                  color: "#c5baa6",
                }}
              >
                Interactive guidance across discovery, prioritization, design, execution, testing, launch, and iteration.
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                minWidth: 290,
                borderRadius: 28,
                border: "1px solid rgba(196, 146, 42, 0.30)",
                background: "linear-gradient(180deg, rgba(24, 22, 17, 0.92), rgba(16, 15, 12, 0.82))",
                padding: "28px 28px 24px",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
                gap: 18,
              }}
            >
              <div
                style={{
                  display: "flex",
                  color: "#8c7e64",
                  fontSize: 20,
                  letterSpacing: 6,
                  textTransform: "uppercase",
                }}
              >
                7 phases
              </div>
              {[
                "Discovery",
                "Strategy & Prioritization",
                "Design & Specification",
                "Launch & Iteration",
              ].map((item, index) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    color: index === 1 ? "#f5f0e8" : "#b6ab97",
                    fontSize: 26,
                  }}
                >
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 999,
                      background: index === 1 ? "#2a7a3b" : "rgba(255,255,255,0.18)",
                      boxShadow: index === 1 ? "0 0 0 6px rgba(42, 122, 59, 0.15)" : "none",
                    }}
                  />
                  <div style={{ display: "flex" }}>{item}</div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 24,
              paddingTop: 28,
              borderTop: "1px solid rgba(255,255,255,0.09)",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: 18,
                color: "#8c7e64",
                fontSize: 22,
                letterSpacing: 3,
                textTransform: "uppercase",
              }}
            >
              <div style={{ display: "flex" }}>7 phases</div>
              <div style={{ display: "flex" }}>·</div>
              <div style={{ display: "flex" }}>28 sub-steps</div>
              <div style={{ display: "flex" }}>·</div>
              <div style={{ display: "flex" }}>Next.js app</div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                color: "#dfd3bf",
                fontSize: 26,
              }}
            >
              <div
                style={{
                  width: 16,
                  height: 16,
                  background: "linear-gradient(180deg, #c4922a, #2a6a7a)",
                  transform: "rotate(45deg)",
                  borderRadius: 2,
                }}
              />
              <div style={{ display: "flex" }}>pm-play-book.vercel.app</div>
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}