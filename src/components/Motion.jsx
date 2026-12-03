import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export function SectionHead({ eyebrow, title }) {
  return (
    <motion.div {...fadeUp()}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="heading">
        {title}
        <span className="text-accent">.</span>
      </h2>
    </motion.div>
  );
}

// Lightweight 3D tilt on hover
export function Tilt({ children, className = "", max = 10, ...rest }) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rx = useSpring(useTransform(y, [0, 1], [max, -max]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [0, 1], [-max, max]), { stiffness: 200, damping: 20 });

  return (
    <motion.div
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width);
        y.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => { x.set(0.5); y.set(0.5); }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
