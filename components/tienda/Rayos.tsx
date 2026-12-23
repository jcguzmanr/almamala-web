/** El sol del logo: rayos que se dibujan una vez detrás de la botella. */
const RAYOS = Array.from({ length: 23 }, (_, i) => {
  const angulo = Math.PI + (Math.PI * i) / 22;
  const largo = i % 2 === 0 ? 480 : 410;
  const punto = (radio: number) =>
    [500 + Math.cos(angulo) * radio, 500 + Math.sin(angulo) * radio].map((n) => n.toFixed(1));
  const [x1, y1] = punto(190);
  const [x2, y2] = punto(largo);
  return { x1, y1, x2, y2, retraso: Math.abs(i - 11) * 45 };
});

export default function Rayos({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 510" aria-hidden="true" className={className}>
      {RAYOS.map((r) => (
        <line
          key={`${r.x2}-${r.y2}`}
          x1={r.x1}
          y1={r.y1}
          x2={r.x2}
          y2={r.y2}
          pathLength={1}
          className="rayo"
          style={{ animationDelay: `${500 + r.retraso}ms` }}
        />
      ))}
    </svg>
  );
}
