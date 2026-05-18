import logo from "@/assets/nickhorn-logo.png";

interface Props {
  side?: "left" | "right" | "center";
  size?: number;
  duration?: number;
  reverse?: boolean;
  opacity?: number;
}

export function SectionWatermark({
  side = "right",
  size = 560,
  duration = 40,
  reverse = false,
  opacity = 0.05,
}: Props) {
  const positionStyle: React.CSSProperties = {
    width: size,
    height: size,
    top: "50%",
    marginTop: -size / 2,
    ...(side === "left"
      ? { left: -size / 3 }
      : side === "right"
      ? { right: -size / 3 }
      : { left: "50%", marginLeft: -size / 2 }),
  };

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute" style={positionStyle}>
        <img
          src={logo}
          alt=""
          aria-hidden
          className="h-full w-full invert"
          style={{
            opacity,
            animation: `wm-spin ${duration}s linear infinite${reverse ? " reverse" : ""}`,
          }}
        />
      </div>
      <style>{`
        @keyframes wm-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
