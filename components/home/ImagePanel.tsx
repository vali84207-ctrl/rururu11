type ImagePanelProps = {
  variant: "desert-dusk" | "mountain-pass" | "tilework" | "bazaar" | "caravan" | "oasis" | "homestay" | "dawn";
  className?: string;
  label: string;
};

const variants: Record<ImagePanelProps["variant"], string> = {
  "desert-dusk":
    "bg-[linear-gradient(165deg,#1a2438_0%,#3d2e1f_35%,#8f5e3a_65%,#c4a97d_100%)]",
  "mountain-pass":
    "bg-[linear-gradient(180deg,#4a6a8a_0%,#6a7b6e_40%,#2a3a5c_70%,#1a2438_100%)]",
  tilework:
    "bg-[linear-gradient(135deg,#2a5a7c_0%,#3a7a9c_30%,#1a4a6c_60%,#0d2a40_100%)]",
  bazaar:
    "bg-[linear-gradient(160deg,#5c3d2e_0%,#8f5e3a_40%,#b85c38_70%,#d4a574_100%)]",
  caravan:
    "bg-[linear-gradient(180deg,#2a2418_0%,#4a3d28_50%,#7a6540_80%,#a68b5b_100%)]",
  oasis:
    "bg-[linear-gradient(145deg,#3a5a4a_0%,#6a7560_45%,#8a9a7a_75%,#c4b89a_100%)]",
  homestay:
    "bg-[linear-gradient(170deg,#3a2a20_0%,#6a5040_50%,#9a7a60_80%,#d4c4a8_100%)]",
  dawn:
    "bg-[linear-gradient(180deg,#1a2438_0%,#4a3a5c_25%,#b85c38_55%,#e2c4a0_85%,#f4efe4_100%)]",
};

export function ImagePanel({ variant, className = "", label }: ImagePanelProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative overflow-hidden ${variants[variant]} ${className}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,0,0,0.35)_0%,transparent_70%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}