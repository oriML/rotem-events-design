import type { SVGProps } from "react";

interface BalloonProps extends SVGProps<SVGSVGElement> {
  fillColor?: string;
  stringColor?: string;
}

export function BalloonSvg({
  fillColor = "#F48AA8",
  stringColor = "#29252B",
  className = "",
  ...props
}: BalloonProps) {
  return (
    <svg
      viewBox="0 0 88 156"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M44 98C44 98 35 114 45 126C55 138 40 154 40 154"
        stroke={stringColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      <ellipse cx="44" cy="48" rx="35" ry="44" fill={fillColor} />
      <path
        d="M27 25C22 33 21 44 24 53"
        stroke="#FFF9F2"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      <circle cx="29" cy="18" r="2.5" fill="#FFF9F2" fillOpacity="0.7" />
      <path d="M39 92L44 99L49 92H39Z" fill={fillColor} />
    </svg>
  );
}

export function SparkleStarSvg({
  fillColor = "#FFD76A",
  className = "",
  ...props
}: SVGProps<SVGSVGElement> & { fillColor?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M20 2C21.8 12.2 27.8 18.2 38 20C27.8 21.8 21.8 27.8 20 38C18.2 27.8 12.2 21.8 2 20C12.2 18.2 18.2 12.2 20 2Z"
        fill={fillColor}
      />
    </svg>
  );
}

export function RibbonSwirlSvg({
  strokeColor = "#FFB38A",
  className = "",
  ...props
}: SVGProps<SVGSVGElement> & { strokeColor?: string }) {
  return (
    <svg
      viewBox="0 0 120 64"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M6 48C22 14 44 10 54 32C62 50 42 56 38 40C34 22 64 6 88 22C102 31 108 42 115 36"
        stroke={strokeColor}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ConfettiClusterSvg({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 140 90"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect
        x="12"
        y="18"
        width="14"
        height="7"
        rx="3.5"
        transform="rotate(-24 12 18)"
        fill="#F48AA8"
      />
      <circle cx="52" cy="14" r="5" fill="#FFD76A" />
      <rect
        x="86"
        y="24"
        width="16"
        height="7"
        rx="3.5"
        transform="rotate(32 86 24)"
        fill="#A9DCCB"
      />
      <circle cx="122" cy="48" r="4.5" fill="#B8A6E8" />
      <rect
        x="34"
        y="58"
        width="13"
        height="6"
        rx="3"
        transform="rotate(18 34 58)"
        fill="#FFB38A"
      />
      <path
        d="M74 62C79 56 85 57 88 64"
        stroke="#F48AA8"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ScallopDivider({
  fill = "#FFF9F2",
  className = "",
}: {
  fill?: string;
  className?: string;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-9 sm:h-12 md:h-16 block"
      >
        <path
          d="M0 36C60 72 120 72 180 36C240 0 300 0 360 36C420 72 480 72 540 36C600 0 660 0 720 36C780 72 840 72 900 36C960 0 1020 0 1080 36C1140 72 1200 72 1260 36C1320 0 1380 0 1440 36V72H0V36Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2C6.508 2 2.016 6.492 2.016 12.015c0 1.765.461 3.489 1.337 5.012L2 22l5.107-1.339a9.97 9.97 0 0 0 4.924 1.298h.004c5.522 0 10.015-4.492 10.015-10.015 0-2.675-1.042-5.19-2.933-7.081A9.95 9.95 0 0 0 12.031 2Zm5.822 14.132c-.244.688-1.425 1.316-1.969 1.396-.503.075-1.14.106-1.838-.116-.424-.135-.969-.314-1.665-.615-2.93-1.264-4.844-4.215-4.99-4.41-.146-.195-1.19-1.584-1.19-3.021 0-1.437.752-2.144 1.02-2.437.268-.293.585-.366.78-.366.195 0 .39.002.56.01.18.009.422-.068.66.504.244.585.83 2.022.903 2.168.073.146.122.317.024.512-.097.195-.146.317-.292.487-.146.17-.308.38-.44.512-.146.146-.299.305-.128.598.17.293.758 1.25 1.628 2.025 1.119.998 2.062 1.307 2.354 1.454.293.146.463.122.634-.073.17-.195.731-.853.926-1.146.195-.293.39-.244.658-.146.268.097 1.706.804 1.999.95.292.146.487.22.56.341.073.122.073.707-.17 1.395Z" />
    </svg>
  );
}
