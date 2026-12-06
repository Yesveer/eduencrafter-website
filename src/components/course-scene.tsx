/**
 * Animated, hand-built SVG cover art for each course (no external images needed).
 * Each scene keeps moving subtly and speeds up on hover via the parent `group` class.
 */

const W = "rgba(255,255,255,";

function CloudScene() {
  return (
    <svg viewBox="0 0 320 180" className="size-full" aria-hidden>
      <g fill={`${W}0.95)`}>
        <path d="M206 70a26 26 0 0 0-50-8 20 20 0 0 0-6 39h56a16 16 0 0 0 0-31z">
          <animateTransform attributeName="transform" type="translate" values="0 0;6 -3;0 0" dur="6s" repeatCount="indefinite" />
        </path>
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${118 + i * 38} 120)`}>
          <rect width="28" height="40" rx="5" fill={`${W}0.22)`} stroke={`${W}0.6)`} />
          {[8, 18, 28].map((y) => (
            <circle key={y} cx="7" cy={y} r="2" fill={`${W}0.9)`}>
              <animate attributeName="opacity" values="1;0.2;1" dur={`${1 + i * 0.3 + y / 40}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <line x1={132 + i * 38} y1="101" x2={132 + i * 38} y2="120" stroke={`${W}0.6)`} strokeDasharray="3 3">
            <animate attributeName="stroke-dashoffset" values="0;-12" dur="0.8s" repeatCount="indefinite" />
          </line>
        </g>
      ))}
    </svg>
  );
}

function StackScene() {
  return (
    <svg viewBox="0 0 320 180" className="size-full" aria-hidden>
      <g transform="translate(110 34)">
        <rect width="170" height="110" rx="10" fill={`${W}0.18)`} stroke={`${W}0.6)`} />
        <rect width="170" height="18" rx="10" fill={`${W}0.3)`} />
        {[10, 22, 34].map((x) => <circle key={x} cx={x} cy="9" r="3" fill={`${W}0.9)`} />)}
        <rect x="12" y="30" width="60" height="68" rx="6" fill={`${W}0.3)`} />
        {[30, 46, 62, 78].map((y, i) => (
          <rect key={y} x="82" y={y} height="8" rx="4" fill={`${W}0.85)`}>
            <animate attributeName="width" values={`10;${70 - i * 10};${70 - i * 10};10`} dur="4s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
          </rect>
        ))}
      </g>
      <text x="120" y="168" fontFamily="monospace" fontSize="14" fill={`${W}0.9)`}>{"</>"}</text>
    </svg>
  );
}

function K8sScene() {
  return (
    <svg viewBox="0 0 320 180" className="size-full" aria-hidden>
      <g transform="translate(205 90)">
        <g>
          <animateTransform attributeName="transform" type="rotate" values="0;360" dur="18s" repeatCount="indefinite" />
          <polygon points="0,-48 37,-30 46,10 20,43 -20,43 -46,10 -37,-30" fill={`${W}0.2)`} stroke={`${W}0.8)`} strokeWidth="2" />
          {Array.from({ length: 7 }).map((_, i) => {
            const a = (i * 2 * Math.PI) / 7 - Math.PI / 2;
            return <line key={i} x1="0" y1="0" x2={(Math.cos(a) * 34).toFixed(1)} y2={(Math.sin(a) * 34).toFixed(1)} stroke={`${W}0.9)`} strokeWidth="3" strokeLinecap="round" />;
          })}
          <circle r="9" fill={`${W}0.95)`} />
        </g>
      </g>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={40 + (i % 2) * 44} y={50 + Math.floor(i / 2) * 44} width="36" height="36" rx="6" fill={`${W}0.25)`} stroke={`${W}0.7)`}>
          <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
        </rect>
      ))}
    </svg>
  );
}

function NeuralScene() {
  const layers = [3, 5, 5, 2];
  const pos = layers.map((n, l) => Array.from({ length: n }).map((_, i) => ({ x: 120 + l * 56, y: 90 + (i - (n - 1) / 2) * 26 })));
  return (
    <svg viewBox="0 0 320 180" className="size-full" aria-hidden>
      {pos.slice(0, -1).map((layer, l) =>
        layer.map((a, i) =>
          pos[l + 1].map((b, j) => (
            <line key={`${l}${i}${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={`${W}0.35)`} strokeWidth="1">
              <animate attributeName="stroke-opacity" values="0.15;0.8;0.15" dur={`${2 + ((i + j) % 3) * 0.7}s`} begin={`${l * 0.3}s`} repeatCount="indefinite" />
            </line>
          )),
        ),
      )}
      {pos.flat().map((p, k) => (
        <circle key={k} cx={p.x} cy={p.y} r="6" fill={`${W}0.95)`}>
          <animate attributeName="r" values="5;7;5" dur={`${1.6 + (k % 4) * 0.3}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
  );
}

function ShieldScene() {
  return (
    <svg viewBox="0 0 320 180" className="size-full" aria-hidden>
      <g transform="translate(200 90)">
        {[30, 50, 70].map((r) => <circle key={r} r={r} fill="none" stroke={`${W}0.25)`} />)}
        <path d="M0 0 L70 0 A70 70 0 0 1 49 49 Z" fill={`${W}0.25)`}>
          <animateTransform attributeName="transform" type="rotate" values="0;360" dur="4s" repeatCount="indefinite" />
        </path>
        <path d="M0-34 28-22v20c0 18-12 30-28 36-16-6-28-18-28-36v-20z" fill={`${W}0.95)`} />
        <path d="M-10 0l7 7 14-15" stroke="#1e3a8a" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {[[-50, -30], [40, 40], [-30, 50]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3.5" fill="#fca5a5">
            <animate attributeName="opacity" values="0;1;0" dur="2s" begin={`${i * 0.7}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </g>
    </svg>
  );
}

function DataScene() {
  const bars = [40, 70, 55, 90, 65];
  return (
    <svg viewBox="0 0 320 180" className="size-full" aria-hidden>
      {bars.map((h, i) => (
        <rect key={i} x={130 + i * 30} width="20" rx="4" fill={`${W}0.85)`}>
          <animate attributeName="height" values={`${h * 0.4};${h};${h * 0.7};${h}`} dur="3.5s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
          <animate attributeName="y" values={`${150 - h * 0.4};${150 - h};${150 - h * 0.7};${150 - h}`} dur="3.5s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
        </rect>
      ))}
      <polyline points="120,110 160,80 190,95 220,50 250,65 290,30" fill="none" stroke={`${W}0.95)`} strokeWidth="3" strokeLinecap="round" strokeDasharray="260" strokeDashoffset="260">
        <animate attributeName="stroke-dashoffset" values="260;0;0;260" dur="5s" repeatCount="indefinite" />
      </polyline>
    </svg>
  );
}

function AwsScene() {
  const nodes = [[150, 60], [250, 55], [200, 120], [280, 120], [130, 130]];
  return (
    <svg viewBox="0 0 320 180" className="size-full" aria-hidden>
      <ellipse cx="205" cy="90" rx="105" ry="65" fill="none" stroke={`${W}0.3)`} strokeDasharray="4 6">
        <animate attributeName="stroke-dashoffset" values="0;-40" dur="3s" repeatCount="indefinite" />
      </ellipse>
      {nodes.map(([x, y], i) => nodes.slice(i + 1).map(([x2, y2], j) => <line key={`${i}${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke={`${W}0.25)`} />))}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="12" fill={`${W}0.2)`}>
            <animate attributeName="r" values="10;16;10" dur="2.4s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
          </circle>
          <circle cx={x} cy={y} r="6" fill={`${W}0.95)`} />
        </g>
      ))}
    </svg>
  );
}

function MeshScene() {
  const hex = (cx: number, cy: number, r: number) =>
    Array.from({ length: 6 }).map((_, i) => `${(cx + r * Math.cos((Math.PI / 3) * i)).toFixed(1)},${(cy + r * Math.sin((Math.PI / 3) * i)).toFixed(1)}`).join(" ");
  const cells = [[200, 90], [240, 67], [240, 113], [160, 67], [160, 113], [200, 44], [200, 136]];
  return (
    <svg viewBox="0 0 320 180" className="size-full" aria-hidden>
      {cells.map(([x, y], i) => (
        <polygon key={i} points={hex(x, y, 24)} fill={i === 0 ? `${W}0.9)` : `${W}0.2)`} stroke={`${W}0.7)`}>
          {i > 0 && <animate attributeName="fill-opacity" values="0.2;0.7;0.2" dur="3s" begin={`${i * 0.4}s`} repeatCount="indefinite" />}
        </polygon>
      ))}
      <text x="190" y="95" fontFamily="monospace" fontSize="14" fontWeight="bold" fill="#7c2d12">{"{ }"}</text>
    </svg>
  );
}

const scenes: Record<string, () => React.ReactElement> = {
  "cloud-computing-architect": CloudScene,
  "fullstack-nextjs-mern": StackScene,
  "devops-kubernetes-masterclass": K8sScene,
  "ai-machine-learning-engineering": NeuralScene,
  "cybersecurity-analyst-soc": ShieldScene,
  "data-science-big-data": DataScene,
  "aws-solutions-architect": AwsScene,
  "enterprise-java-microservices": MeshScene,
};

export function CourseScene({ slug }: { slug: string }) {
  const S = scenes[slug] ?? CloudScene;
  return (
    <div aria-hidden className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
      <S />
    </div>
  );
}
