"use client"; // samo za Next.js

export type GradientBlob = {
  left?: string;
  top?: string;
  color?: string;
  size?: number;
  blur?: number;
  float?: "a" | "b" | "c";
  duration?: number;
  delay?: number;
};

const DEFAULT_BLOBS: GradientBlob[] = [
  { left: "65%", top: "50%", color: "rgba(59,130,246,0.2)" },
  { left: "5%", top: "20%", color: "rgba(59,130,246,0.2)" },
  { left: "55%", top: "0%", color: "rgba(250,204,21,0.2)" },
  { left: "25%", top: "50%", color: "rgba(250,204,21,0.2)" },
];

const FLOATS = ["a", "b", "c"];

export default function GradientBg({
  blobs = DEFAULT_BLOBS,
  className = "",
}: {
  blobs?: GradientBlob[];
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
    >
      <style>{`
        @keyframes gbg-fade {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes gbg-float-a {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50%      { transform: translate(40px, -30px) scale(1.12); }
        }
        @keyframes gbg-float-b {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50%      { transform: translate(-35px, 40px) scale(0.92); }
        }
        @keyframes gbg-float-c {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33%      { transform: translate(30px, 35px) scale(1.08); }
          66%      { transform: translate(-25px, -20px) scale(0.95); }
        }
        .gbg-blob {
          position: absolute;
          border-radius: 9999px;
          opacity: 0;
          will-change: transform, opacity;
        }
        @media (prefers-reduced-motion: reduce) {
          .gbg-blob { animation: none !important; opacity: 1; }
        }
      `}</style>

      {blobs.map((b, i) => {
        const {
          left = "50%",
          top = "50%",
          color = "rgba(59,130,246,0.2)",
          size = 384,
          blur = 64,
          float = FLOATS[i % FLOATS.length],
          duration = 14 + i * 3,
          delay = i * 0.3,
        } = b;

        return (
          <div
            key={i}
            className="gbg-blob"
            style={{
              left,
              top,
              width: size,
              height: size,
              backgroundColor: color,
              filter: `blur(${blur}px)`,
              animation: `gbg-fade 2s ease-out ${delay}s forwards, gbg-float-${float} ${duration}s ease-in-out ${delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}
