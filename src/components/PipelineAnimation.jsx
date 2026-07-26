import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { pipelineNodes, pipelineEdges } from "../data/content";

const nodeById = Object.fromEntries(pipelineNodes.map((n) => [n.id, n]));

/**
 * The signature "wow" element: a small node-graph depicting how the work
 * actually flows — natural language in, an embedding/vector search or LLM
 * agent step, a structured result out. Used as a low-opacity, non-blocking
 * hero backdrop with a light mouse-parallax, and individually hoverable
 * nodes reveal their label — so it's ambient decoration AND the one
 * interactive element unique to this site, without building two things.
 */
export default function PipelineAnimation({ className = "" }) {
  const prefersReducedMotion = useReducedMotion();
  const wrapRef = useRef(null);
  const [hovered, setHovered] = useState(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = wrapRef.current;
    if (!el) return;

    function onMove(e) {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      setParallax({ x: px * 10, y: py * 10 });
    }
    function onLeave() {
      setParallax({ x: 0, y: 0 });
    }

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <div ref={wrapRef} className={`relative ${className}`} aria-hidden="true">
      <motion.svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full overflow-visible"
        animate={{ x: parallax.x, y: parallax.y }}
        transition={{ type: "spring", stiffness: 40, damping: 12 }}
      >
        <defs>
          <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="1.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Edges */}
        {pipelineEdges.map(([fromId, toId], i) => {
          const from = nodeById[fromId];
          const to = nodeById[toId];
          return (
            <motion.line
              key={`${fromId}-${toId}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="var(--color-accent)"
              strokeWidth="0.25"
              strokeOpacity="0.35"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: i * 0.15, ease: "easeOut" }}
            />
          );
        })}

        {/* Flowing dots along each edge */}
        {!prefersReducedMotion &&
          pipelineEdges.map(([fromId, toId], i) => {
            const from = nodeById[fromId];
            const to = nodeById[toId];
            return (
              <motion.circle
                key={`dot-${fromId}-${toId}`}
                r="0.6"
                fill="var(--color-accent)"
                filter="url(#glow)"
                animate={{ cx: [from.x, to.x], cy: [from.y, to.y], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.5, ease: "linear" }}
              />
            );
          })}

        {/* Nodes */}
        {pipelineNodes.map((node) => (
          <g
            key={node.id}
            className="cursor-pointer"
            style={{ pointerEvents: "auto" }}
            onPointerEnter={() => setHovered(node.id)}
            onPointerLeave={() => setHovered((h) => (h === node.id ? null : h))}
          >
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={hovered === node.id ? 2.4 : 1.8}
              fill="var(--color-ink)"
              stroke="var(--color-accent)"
              strokeWidth="0.3"
              filter="url(#glow)"
              transition={{ duration: 0.25 }}
            />
            {hovered === node.id && (
              <motion.text
                x={node.x}
                y={node.y - 4}
                textAnchor="middle"
                fontSize="2.6"
                fill="var(--color-text)"
                fontFamily="var(--font-mono)"
                initial={{ opacity: 0, y: node.y - 2 }}
                animate={{ opacity: 1, y: node.y - 4 }}
              >
                {node.label}
              </motion.text>
            )}
          </g>
        ))}
      </motion.svg>
    </div>
  );
}
