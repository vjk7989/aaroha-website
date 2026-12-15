import { cn } from "@/lib/utils";

const petal = "M 200.0,154.0 C 150.0,122.8 150.0,77.0 200.0,50.0 C 250.0,77.0 250.0,122.8 200.0,154.0 Z";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" fill="none" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="200" cy="200" r="176" strokeWidth={7} />
        {[0, 120, 240].map((a) => (
          <g key={a} transform={`rotate(${a} 200 200)`}>
            <path d={petal} strokeWidth={9} />
            <circle cx="200" cy="104" r="7" fill="currentColor" stroke="none" />
          </g>
        ))}
        <path
          d="M 200.0,154.0 L 206.5,184.3 L 232.5,167.5 L 215.7,193.5 L 246.0,200.0 L 215.7,206.5 L 232.5,232.5 L 206.5,215.7 L 200.0,246.0 L 193.5,215.7 L 167.5,232.5 L 184.3,206.5 L 154.0,200.0 L 184.3,193.5 L 167.5,167.5 L 193.5,184.3 Z"
          strokeWidth={7}
          fill="currentColor"
          fillOpacity={0.16}
        />
        <path
          d="M 200.0,170.0 L 205.7,194.3 L 230.0,200.0 L 205.7,205.7 L 200.0,230.0 L 194.3,205.7 L 170.0,200.0 L 194.3,194.3 Z"
          fill="currentColor"
          stroke="none"
        />
        <circle cx="200" cy="200" r="6.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

export function Logo({
  className,
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Mark className="size-9 shrink-0" />
      {showWordmark && (
        <span className="font-display text-lg uppercase tracking-[0.25em]">NAKSHATRA</span>
      )}
    </span>
  );
}

const fullPetal = "M 200.0,156.0 C 154.0,124.2 154.0,77.6 200.0,50.0 C 246.0,77.6 246.0,124.2 200.0,156.0 Z";
const innerPetal = "M 200.0,142.0 C 176.0,120.4 176.0,88.7 200.0,70.0 C 224.0,88.7 224.0,120.4 200.0,142.0 Z";
const smallPetal = "M 200.0,154.0 C 174.0,130.2 174.0,105.0 200.0,84.0 C 226.0,105.0 226.0,130.2 200.0,154.0 Z";

export function MarkFull({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="200" cy="200" r="192" strokeWidth={1.4} />
        <circle cx="200" cy="200" r="184" strokeWidth={2.6} />
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i * 15 * Math.PI) / 180;
          return (
            <circle
              key={i}
              cx={(200 + 173 * Math.sin(a)).toFixed(1)}
              cy={(200 - 173 * Math.cos(a)).toFixed(1)}
              r={i % 2 === 0 ? 2.3 : 1.1}
              fill="currentColor"
              stroke="none"
            />
          );
        })}
        <circle cx="200" cy="200" r="150" strokeWidth={1.2} />
        {[60, 180, 300].map((a) => (
          <g key={a} transform={`rotate(${a} 200 200)`}>
            <path d={smallPetal} strokeWidth={1.6} />
          </g>
        ))}
        {[0, 120, 240].map((a) => (
          <g key={a} transform={`rotate(${a} 200 200)`}>
            <path d={fullPetal} strokeWidth={2.4} />
            <path d={innerPetal} strokeWidth={1.4} />
            <path d="M 200,144.0 L 200,62.0" strokeWidth={1.2} />
            <circle cx="200" cy="108" r="3" fill="currentColor" stroke="none" />
            <circle cx="200" cy="50" r="2.6" fill="currentColor" stroke="none" />
          </g>
        ))}
        <circle cx="200" cy="200" r="40" strokeWidth={1.4} />
        <path
          d="M 200.0,167.0 L 204.8,188.5 L 223.3,176.7 L 211.5,195.2 L 233.0,200.0 L 211.5,204.8 L 223.3,223.3 L 204.8,211.5 L 200.0,233.0 L 195.2,211.5 L 176.7,223.3 L 188.5,204.8 L 167.0,200.0 L 188.5,195.2 L 176.7,176.7 L 195.2,188.5 Z"
          strokeWidth={2}
          fill="currentColor"
          fillOpacity={0.14}
        />
        <path
          d="M 200.0,178.0 L 203.5,196.5 L 222.0,200.0 L 203.5,203.5 L 200.0,222.0 L 196.5,203.5 L 178.0,200.0 L 196.5,196.5 Z"
          strokeWidth={1.4}
          fill="currentColor"
          stroke="none"
        />
        <circle cx="200" cy="200" r="4.6" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}
