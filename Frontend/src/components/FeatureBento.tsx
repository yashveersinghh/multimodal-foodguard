import { motion, useReducedMotion } from "framer-motion";
import { Layers, ScanEye, ScanLine } from "lucide-react";

const capabilities = [
  {
    icon: ScanLine,
    title: "Image analysis",
    text: "EfficientNet examines local textures while a vision transformer compares patches across the photo.",
    detail: "EfficientNet-V2 · ViT-B/16",
    accent: "bg-orange-50 text-orange-700",
  },
  {
    icon: Layers,
    title: "Multimodal fusion",
    text: "The model can combine a photo with spectral and sensor data, or work from the photo alone.",
    detail: "CMAFN · Gated fusion",
    accent: "bg-teal-50 text-teal-700",
  },
  {
    icon: ScanEye,
    title: "Visual explanation",
    text: "Compare the heatmap with the photo overlay to see which regions influenced the prediction.",
    detail: "Grad-CAM · Image overlay",
    accent: "bg-indigo-50 text-indigo-700",
  },
];

function Illustration({ index }: { index: number }) {
  return (
    <svg aria-hidden viewBox="0 0 100 40" className="h-10 w-24" fill="none" stroke="currentColor">
      {index === 0 && (
        <g className="text-orange-600">
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x={6 + i * 11} y={20 - (i % 3 + 1) * 4} width="5" height={(i % 3 + 1) * 8}
              rx="2.5" fill="currentColor" stroke="none" opacity=".35" />
          ))}
          <path d="M5 3V37" strokeWidth="2" className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:translate-x-[86px]" />
        </g>
      )}
      {index === 1 && (
        <g className="text-teal-600">
          {[5, 20, 35].map(y => (
            <g key={y}>
              <path d={`M9 ${y} C48 ${y} 44 20 86 20`} opacity=".45" />
              <circle cx="8" cy={y} r="3" fill="currentColor" />
            </g>
          ))}
          <circle cx="86" cy="20" r="5" fill="currentColor" />
          <circle cx="86" cy="20" r="10" className="origin-center [transform-box:fill-box] opacity-40 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-125" />
        </g>
      )}
      {index === 2 && (
        <g fill="currentColor" stroke="none" className="text-indigo-600">
          {Array.from({ length: 27 }, (_, i) => (
            <rect key={i} x={6 + i % 9 * 10} y={6 + Math.floor(i / 9) * 10} width="8" height="8" rx="2"
              className={[4, 12, 13, 14, 22].includes(i) ? "opacity-45 motion-safe:transition-opacity motion-safe:duration-300 group-hover:opacity-100" : "opacity-15"} />
          ))}
        </g>
      )}
    </svg>
  );
}

export function FeatureBento() {
  const reduced = useReducedMotion();
  return (
    <ol className="mb-12 grid divide-y divide-stone-200 rounded-3xl border border-stone-200 bg-white shadow-sm md:grid-cols-3 md:divide-x md:divide-y-0">
      {capabilities.map(({ icon: Icon, title, text, detail, accent }, index) => (
        <motion.li
          key={title}
          initial={reduced ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, delay: reduced ? 0 : index * 0.07 }}
          className="group flex flex-col p-6 lg:p-8"
        >
          <div className="mb-5 flex items-center justify-between">
            <span className={`rounded-xl p-3 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 ${accent}`}>
              <Icon aria-hidden size={22} strokeWidth={1.7} />
            </span>
            <Illustration index={index} />
          </div>
          <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
          <p className="mt-2 mb-6 text-sm leading-relaxed text-stone-600">{text}</p>
          <p className="mt-auto text-xs font-medium text-stone-500">{detail}</p>
        </motion.li>
      ))}
    </ol>
  );
}
