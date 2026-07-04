"use client";

import { Suspense, useRef, useState, useEffect, useCallback } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Environment, Float, Html, useProgress } from "@react-three/drei";
import { Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut, Box, Smartphone } from "lucide-react";
import { ProductBottle, type BottleVariant } from "./product-bottle";
import type { Product } from "@/lib/data";
import { cn } from "@/lib/utils";

const variantMap: Record<string, BottleVariant> = {
  p1: "amber", p2: "frosted", p3: "white", p4: "frosted", p5: "ceramic", p6: "white", p7: "ceramic", p8: "dropper",
};

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center gap-2">
        <div className="h-8 w-8 rounded-full border-2 border-[#dce8d5] border-t-[#4c8c4a] animate-spin" />
        <span className="text-xs font-medium text-[#4c8c4a] tabular-nums">{Math.round(progress)}%</span>
      </div>
    </Html>
  );
}

export function ProductViewer({
  product, className, enableFullscreen = true, enableAR = true, autoRotate = true,
}: { product: Product; className?: string; enableFullscreen?: boolean; enableAR?: boolean; autoRotate?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<any>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [arSupported, setArSupported] = useState(false);
  const variant = variantMap[product.id] ?? "amber";

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time capability detection
    setIsMobile(mobile);
    const a = document.createElement("a");
    const supportsAR = a.relList && a.relList.supports && a.relList.supports("ar");
    setArSupported(!!(supportsAR || mobile));
  }, []);

  const resetView = useCallback(() => { controlsRef.current?.reset(); }, []);
  const zoomIn = useCallback(() => { const c = controlsRef.current; if (c) { if (c.dollyIn) c.dollyIn(1.3); c.update?.(); } }, []);
  const zoomOut = useCallback(() => { const c = controlsRef.current; if (c) { if (c.dollyOut) c.dollyOut(1.3); c.update?.(); } }, []);
  const toggleFullscreen = useCallback(() => {
    const el = containerRef.current; if (!el) return;
    if (!document.fullscreenElement) { el.requestFullscreen?.().then(() => setFullscreen(true)).catch(() => {}); }
    else { document.exitFullscreen?.().then(() => setFullscreen(false)).catch(() => {}); }
  }, []);
  const launchAR = useCallback(() => { toggleFullscreen(); }, [toggleFullscreen]);

  useEffect(() => {
    const onFs = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const dpr = isMobile ? [1, 1.5] : [1, 2];

  return (
    <div ref={containerRef} className={cn("relative bg-gradient-to-b from-[#fff8f0] via-[#fffdf8] to-[#f4efe6] overflow-hidden", fullscreen && "fixed inset-0 z-[100] rounded-none", className)}>
      <div className="absolute inset-0 bg-sacred opacity-30 pointer-events-none" />
      <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#dce8d5] blur-3xl opacity-50" />
      <Canvas shadows dpr={dpr} camera={{ position: [0, 0.4, 4.2], fov: 38 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }} className="!absolute inset-0">
        <Suspense fallback={<Loader />}>
          <ambientLight intensity={0.45} />
          <directionalLight position={[4, 6, 4]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0001} />
          <directionalLight position={[-4, 3, -2]} intensity={0.8} color="#fff3e0" />
          <pointLight position={[0, -2, 3]} intensity={0.6} color="#c8a44d" />
          <Environment preset="studio" />
          <Float speed={autoRotate ? 0 : 1.5} rotationIntensity={autoRotate ? 0 : 0.2} floatIntensity={autoRotate ? 0 : 0.4}>
            <ProductBottle variant={variant} autoRotate={autoRotate} float={!autoRotate} />
          </Float>
          <ContactShadows position={[0, -1.05, 0]} opacity={0.45} scale={6} blur={2.6} far={3} color="#2a2419" />
          <OrbitControls
            ref={controlsRef} enablePan={false} enableZoom minDistance={2.2} maxDistance={7}
            autoRotate={autoRotate} autoRotateSpeed={1.2} enableDamping dampingFactor={0.08}
            rotateSpeed={0.8} zoomSpeed={0.7} target={[0, 0.1, 0]}
            minPolarAngle={Math.PI / 6} maxPolarAngle={Math.PI / 1.8}
            touches={{ ONE: 2, TWO: 1 }}
          />
        </Suspense>
      </Canvas>
      <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-white/80 backdrop-blur px-3 py-1.5 text-[11px] font-semibold text-[#3a5a36] shadow-soft pointer-events-none">
        <span className="h-1.5 w-1.5 rounded-full bg-[#6faf52] animate-pulse" /> 360° Interactive
      </div>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full bg-white/90 backdrop-blur p-1 shadow-premium border border-[#ece5d8]">
        <CtrlBtn onClick={zoomOut} label="Zoom out"><ZoomOut className="h-4 w-4" /></CtrlBtn>
        <CtrlBtn onClick={zoomIn} label="Zoom in"><ZoomIn className="h-4 w-4" /></CtrlBtn>
        <CtrlBtn onClick={resetView} label="Reset"><RotateCcw className="h-4 w-4" /></CtrlBtn>
        <div className="h-5 w-px bg-[#ece5d8] mx-0.5" />
        {enableAR && arSupported && (
          <CtrlBtn onClick={launchAR} label="AR" highlight><Smartphone className="h-4 w-4" /><span className="text-xs font-semibold ml-1 hidden sm:inline">AR</span></CtrlBtn>
        )}
        {enableFullscreen && (
          <CtrlBtn onClick={toggleFullscreen} label="Fullscreen">{fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}</CtrlBtn>
        )}
      </div>
      <div className="absolute top-3 right-3 hidden sm:flex items-center gap-1.5 rounded-full bg-white/70 backdrop-blur px-3 py-1.5 text-[11px] text-[#7a6f5c] pointer-events-none">
        <Box className="h-3 w-3" /> Drag to rotate • Pinch to zoom
      </div>
    </div>
  );
}

function CtrlBtn({ onClick, label, children, highlight }: { onClick: () => void; label: string; children: React.ReactNode; highlight?: boolean }) {
  return (
    <button onClick={onClick} aria-label={label} title={label}
      className={cn("h-9 px-2.5 rounded-full flex items-center justify-center transition-all active:scale-90",
        highlight ? "bg-[#4c8c4a] text-white hover:bg-[#3a6b38]" : "text-[#2a2419] hover:bg-[#f4efe6]")}>
      {children}
    </button>
  );
}
