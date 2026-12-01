type AmbientMotionProps = {
  variant?: "hero" | "story";
};

const motes = Array.from({ length: 12 }, (_, index) => index);

export function AmbientMotion({ variant = "hero" }: AmbientMotionProps) {
  return (
    <div className={`ambient-motion ambient-motion--${variant}`} aria-hidden="true">
      <div className="ambient-motion__glow" />
      <svg
        className="ambient-motion__contours"
        viewBox="0 0 1600 900"
        preserveAspectRatio="none"
      >
        <path d="M-120 600C160 450 390 715 690 545S1190 320 1730 480" />
        <path d="M-160 690C170 520 410 810 760 625S1270 405 1760 560" />
        <path d="M-90 780C230 620 490 880 850 720S1320 520 1710 650" />
      </svg>
      <div className="ambient-motion__orbit" />
      <div className="ambient-motion__motes">
        {motes.map((mote) => (
          <span key={mote} />
        ))}
      </div>
    </div>
  );
}
