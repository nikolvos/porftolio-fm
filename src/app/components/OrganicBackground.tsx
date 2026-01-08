export function OrganicBackground({
  variant = "orange",
}: {
  variant?: "orange" | "black";
}) {
  const isOrange = variant === "orange";

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large organic blob */}
      <div
        className={`absolute -top-20 -right-20 w-96 h-96 rounded-full blur-3xl opacity-30 ${
          isOrange ? "bg-orange-600" : "bg-orange-500"
        }`}
        style={{
          clipPath:
            "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
        }}
      />

      {/* Medium blob */}
      <div
        className={`absolute bottom-20 left-10 w-64 h-64 rounded-full blur-2xl opacity-20 ${
          isOrange ? "bg-orange-700" : "bg-black"
        }`}
        style={{
          clipPath: "circle(50% at 50% 50%)",
        }}
      />

      {/* Small decorative elements */}
      <div
        className={`absolute top-1/3 right-1/4 w-32 h-32 rounded-full blur-xl opacity-25 ${
          isOrange ? "bg-orange-500" : "bg-orange-600"
        }`}
      />

      {/* Abstract shapes */}
      <svg
        className="absolute top-0 right-0 w-full h-full opacity-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="goo">
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="10"
              result="blur"
            />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="goo"
            />
          </filter>
        </defs>
        <g filter="url(#goo)">
          <circle
            cx="80%"
            cy="20%"
            r="80"
            fill={isOrange ? "#ea580c" : "#000000"}
          />
          <circle
            cx="85%"
            cy="25%"
            r="60"
            fill={isOrange ? "#ea580c" : "#000000"}
          />
          <circle
            cx="75%"
            cy="15%"
            r="50"
            fill={isOrange ? "#ea580c" : "#000000"}
          />
        </g>
      </svg>
    </div>
  );
}
// import * as React from "react";

// type Variant = "orange" | "black";

// function usePrefersReducedMotion() {
//   const [reduced, setReduced] = React.useState(false);

//   React.useEffect(() => {
//     const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
//     const onChange = () => setReduced(mq.matches);
//     onChange();
//     mq.addEventListener?.("change", onChange);
//     return () => mq.removeEventListener?.("change", onChange);
//   }, []);

//   return reduced;
// }

// function clamp(n: number, min: number, max: number) {
//   return Math.max(min, Math.min(max, n));
// }

// export function OrganicBackground({
//   variant = "orange",
//   parallax = true,
//   mode = "scroll", // "scroll" | "mouse" | "both"
//   strength = 24, // overall movement in px (tune to taste)
// }: {
//   variant?: Variant;
//   parallax?: boolean;
//   mode?: "scroll" | "mouse" | "both";
//   strength?: number;
// }) {
//   const isOrange = variant === "orange";
//   const reducedMotion = usePrefersReducedMotion();

//   const ref = React.useRef<HTMLDivElement | null>(null);

//   const [scrollY, setScrollY] = React.useState(0);
//   const [mouse, setMouse] = React.useState({ x: 0, y: 0 }); // normalized -1..1

//   // Scroll parallax
//   React.useEffect(() => {
//     if (!parallax || reducedMotion) return;
//     if (mode !== "scroll" && mode !== "both") return;

//     let raf = 0;
//     const onScroll = () => {
//       cancelAnimationFrame(raf);
//       raf = requestAnimationFrame(() => setScrollY(window.scrollY || 0));
//     };

//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => {
//       cancelAnimationFrame(raf);
//       window.removeEventListener("scroll", onScroll);
//     };
//   }, [parallax, reducedMotion, mode]);

//   // Mouse parallax (subtle)
//   React.useEffect(() => {
//     if (!parallax || reducedMotion) return;
//     if (mode !== "mouse" && mode !== "both") return;

//     const el = ref.current;
//     if (!el) return;

//     let raf = 0;
//     const onMove = (e: PointerEvent) => {
//       const r = el.getBoundingClientRect();
//       const nx = ((e.clientX - r.left) / r.width) * 2 - 1; // -1..1
//       const ny = ((e.clientY - r.top) / r.height) * 2 - 1; // -1..1
//       cancelAnimationFrame(raf);
//       raf = requestAnimationFrame(() =>
//         setMouse({ x: clamp(nx, -1, 1), y: clamp(ny, -1, 1) })
//       );
//     };

//     el.addEventListener("pointermove", onMove, { passive: true });
//     return () => {
//       cancelAnimationFrame(raf);
//       el.removeEventListener("pointermove", onMove);
//     };
//   }, [parallax, reducedMotion, mode]);

//   // Convert inputs to offsets
//   // Scroll: gentle vertical drift
//   const scrollOffset = parallax && !reducedMotion ? scrollY * 0.02 : 0; // tune 0.01–0.04
//   // Mouse: subtle x/y drift
//   const mouseX = parallax && !reducedMotion ? mouse.x : 0;
//   const mouseY = parallax && !reducedMotion ? mouse.y : 0;

//   // Helper: combine scroll + mouse with a layer depth
//   const layerTransform = (depth: number) => {
//     const s = mode === "scroll" || mode === "both" ? scrollOffset : 0;
//     const mx = mode === "mouse" || mode === "both" ? mouseX : 0;
//     const my = mode === "mouse" || mode === "both" ? mouseY : 0;

//     const x = mx * strength * depth;
//     const y = s * depth + my * strength * depth;

//     return {
//       transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`,
//       willChange: parallax && !reducedMotion ? "transform" : undefined,
//       transition: reducedMotion ? "none" : undefined,
//     } as React.CSSProperties;
//   };

//   return (
//     <div
//       ref={ref}
//       className="absolute inset-0 overflow-hidden pointer-events-none"
//       aria-hidden="true"
//     >
//       {/* Large organic blob (farthest / slowest) */}
//       <div
//         className={`absolute -top-20 -right-20 w-96 h-96 rounded-full blur-3xl opacity-30 ${
//           isOrange ? "bg-orange-600" : "bg-orange-500"
//         }`}
//         style={{
//           ...layerTransform(0.35),
//           clipPath:
//             "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
//         }}
//       />

//       {/* Medium blob (mid depth) */}
//       <div
//         className={`absolute bottom-20 left-10 w-64 h-64 rounded-full blur-2xl opacity-20 ${
//           isOrange ? "bg-orange-700" : "bg-black"
//         }`}
//         style={{
//           ...layerTransform(0.6),
//           clipPath: "circle(50% at 50% 50%)",
//         }}
//       />

//       {/* Small element (closest / fastest) */}
//       <div
//         className={`absolute top-1/3 right-1/4 w-32 h-32 rounded-full blur-xl opacity-25 ${
//           isOrange ? "bg-orange-500" : "bg-orange-600"
//         }`}
//         style={layerTransform(0.9)}
//       />

//       {/* Abstract shapes (very subtle) */}
//       <svg
//         className="absolute top-0 right-0 w-full h-full opacity-10"
//         xmlns="http://www.w3.org/2000/svg"
//         style={layerTransform(0.25)}
//       >
//         <defs>
//           <filter id="goo">
//             <feGaussianBlur
//               in="SourceGraphic"
//               stdDeviation="10"
//               result="blur"
//             />
//             <feColorMatrix
//               in="blur"
//               mode="matrix"
//               values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 18 -7"
//               result="goo"
//             />
//           </filter>
//         </defs>
//         <g filter="url(#goo)">
//           <circle
//             cx="80%"
//             cy="20%"
//             r="80"
//             fill={isOrange ? "#ea580c" : "#000000"}
//           />
//           <circle
//             cx="85%"
//             cy="25%"
//             r="60"
//             fill={isOrange ? "#ea580c" : "#000000"}
//           />
//           <circle
//             cx="75%"
//             cy="15%"
//             r="50"
//             fill={isOrange ? "#ea580c" : "#000000"}
//           />
//         </g>
//       </svg>
//     </div>
//   );
// }
