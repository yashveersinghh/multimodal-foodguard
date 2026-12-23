import React from "react";
import { 
  Sparkles, 
  Cpu, 
  Layers, 
  Database, 
  ShieldCheck, 
  GitBranch, 
  Activity, 
  Binary 
} from "lucide-react";

const SYSTEM_METRICS = [
  { label: "Products", value: "5" },
  { label: "Image size", value: "224 × 224" },
  { label: "Image encoders", value: "2" },
  { label: "Output classes", value: "2" },
];

const AI_STACK = [
  { category: "Image features", name: "EfficientNet-V2 B0 + ViT-B/16", description: "One encoder extracts local patterns while the other compares patches across the photo." },
  { category: "Spectral features", name: "1D CNN + Transformer", description: "Processes a sequence of 256 values when a matching spectrum is available." },
  { category: "Tabular features", name: "Tabular Transformer", description: "Encodes a product-specific set of 13 to 17 numeric measurements." },
  { category: "Fusion", name: "CMAFN", description: "Cross-modal attention connects the four branches. A learned gate weights the available features." },
  { category: "Classification", name: "Pure or Adulterated", description: "The higher class score determines the prediction. Confidence does not measure the percentage of an adulterant." },
  { category: "Explanation", name: "Grad-CAM", description: "Traces the predicted class score back to the final spatial features in EfficientNet." },
];

const DATASETS = [
  { name: "Saffron", modality: "Spice", size: "17 features", description: "Lighting can change the apparent colour of the threads. Use even light and avoid filters." },
  { name: "Vanilla", modality: "Spice", size: "15 features", description: "A photo captures the surface of a pod but cannot verify its chemical composition." },
  { name: "Cashews", modality: "Nut", size: "16 features", description: "Keep the kernels in focus and minimize the visible background." },
  { name: "Pistachios", modality: "Nut", size: "13 features", description: "Shells and shadows can obscure the kernel. Compare samples under consistent conditions." },
  { name: "A2 milk", modality: "Dairy", size: "17 features", description: "A photograph alone cannot establish which beta-casein variant the milk contains." },
];

export function About() {
  return (
    <div className="w-full min-h-[calc(100vh-6rem)] bg-[#FAF8F5] text-[#1A1A1A] pb-24 pt-8">
      <div className="max-w-4xl mx-auto px-6 animate-in fade-in duration-500 space-y-12">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto">        
          <h1 className="font-serif-heading text-4xl sm:text-5xl font-normal text-[#111111] tracking-tight mb-3" data-testid="text-about-title">
            About FoodGuard-AI
          </h1>
          
          <p className="text-sm sm:text-base text-black/60 leading-relaxed font-sans">
            FoodGuard-AI is a research prototype for food adulteration screening. Training included synthetic data, so predictions on real samples need independent validation.
          </p>
        </div>

        {/* Highlight Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {SYSTEM_METRICS.map((m) => (
            <div key={m.label} className="bg-white/80 border border-black/5 rounded-2xl p-4 text-center shadow-xs">
              <div className="font-mono font-bold text-lg sm:text-xl text-[#111111] mb-1">
                {m.value}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-black/50 font-semibold">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* System Architecture */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-[#111111]">
            <Layers className="w-5 h-5 text-[#E06D53]" />
            <h2 className="font-serif-heading text-2xl font-normal">
              Tri-Modal Architecture
            </h2>
          </div>

          <div className="bg-white/90 border border-black/5 rounded-2xl p-6 sm:p-8 shadow-xs leading-relaxed space-y-5 text-sm text-black/70">
            <p>
              The demo uses a photo and a product-specific model. CMAFN can also use matching spectral and tabular records. When either is missing, the model uses a learned fallback.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-black/5 space-y-1.5">
                <div className="flex items-center gap-2 text-[#111111] font-semibold text-xs uppercase tracking-wider">
                  <Binary className="w-4 h-4 text-[#E06D53]" />
                  <span>1. Visual Branch</span>
                </div>
                <p className="text-xs text-black/60 leading-normal">
                  Two encoders examine the same RGB photo at different scales.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-black/5 space-y-1.5">
                <div className="flex items-center gap-2 text-[#111111] font-semibold text-xs uppercase tracking-wider">
                  <Activity className="w-4 h-4 text-[#E06D53]" />
                  <span>2. Spectral Branch</span>
                </div>
                <p className="text-xs text-black/60 leading-normal">
                  Looks for patterns across a sequence of spectral measurements.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-black/5 space-y-1.5">
                <div className="flex items-center gap-2 text-[#111111] font-semibold text-xs uppercase tracking-wider">
                  <GitBranch className="w-4 h-4 text-[#E06D53]" />
                  <span>3. Sensor Branch</span>
                </div>
                <p className="text-xs text-black/60 leading-normal">
                  Summarizes numeric measurements associated with the sample.
                </p>
              </div>
            </div>

            <div className="p-4 bg-orange-50/50 border border-orange-200/60 rounded-xl text-xs text-[#B55A30] flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#E06D53] shrink-0" />
              <span>
                <strong>Reading the highlights.</strong> Grad-CAM shows broad regions that influenced the prediction. A highlighted area may include the background.
              </span>
            </div>
          </div>
        </section>

        {/* Model Stack */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-[#111111]">
            <Cpu className="w-5 h-5 text-[#E06D53]" />
            <h2 className="font-serif-heading text-2xl font-normal">
              Neural Network Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {AI_STACK.map((item, idx) => (
              <div
                key={`${item.category}-${item.name}-${idx}`}
                className="bg-white/90 border border-black/5 rounded-2xl p-4 shadow-xs hover:border-[#E06D53]/30 transition-colors"
                data-testid={`card-ai-stack-${idx}`}
              >
                <div className="text-[10px] font-semibold uppercase tracking-widest text-[#B55A30] mb-0.5">
                  {item.category}
                </div>
                <div className="font-mono text-sm font-semibold text-[#111111] mb-1">
                  {item.name}
                </div>
                <div className="text-xs text-black/60 font-sans">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Datasets */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-[#111111]">
            <Database className="w-5 h-5 text-[#E06D53]" />
            <h2 className="font-serif-heading text-2xl font-normal">
              Product Models and Tabular Inputs
            </h2>
          </div>

          <div className="space-y-3">
            {DATASETS.map((ds, idx) => (
              <div
                key={ds.name}
                className="bg-white/90 border border-black/5 rounded-2xl p-5 shadow-xs hover:border-[#E06D53]/30 transition-colors"
                data-testid={`card-dataset-${idx}`}
              >
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <div className="font-semibold text-sm text-[#111111] flex items-center gap-2">
                    <span>{ds.name}</span>
                    <span className="text-[10px] font-mono text-black/40">({ds.size})</span>
                  </div>
                  <span className="shrink-0 text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-black/5 text-[#B55A30]">
                    {ds.modality}
                  </span>
                </div>
                <p className="text-xs text-black/60 leading-relaxed font-sans">{ds.description}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

export default About;