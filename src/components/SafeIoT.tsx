"use client";

import { useEffect, useState, useRef } from "react";

export default function SafeIoT() {
    const [latency, setLatency] = useState(47);
    const [systemState, setSystemState] = useState<"NORMAL" | "RISK" | "SPOILED">("NORMAL");
    const [telemetryData, setTelemetryData] = useState<number[]>([]);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Generate continuous telemetry data
    useEffect(() => {
        // Initialize with baseline data
        const initialData = Array.from({ length: 80 }, (_, i) => {
            return 180 + Math.sin(i * 0.1) * 15 + Math.random() * 10;
        });
        setTelemetryData(initialData);

        const interval = setInterval(() => {
            setTelemetryData((prev) => {
                // Add new data point with temporal drift
                const lastValue = prev[prev.length - 1] || 180;
                const drift = (Math.random() - 0.48) * 3; // Slight upward bias (degradation)
                const noise = (Math.random() - 0.5) * 8;
                const newValue = Math.max(150, Math.min(250, lastValue + drift + noise));

                // Update system state based on value
                if (newValue > 220) setSystemState("SPOILED");
                else if (newValue > 200) setSystemState("RISK");
                else setSystemState("NORMAL");

                // Keep rolling window of data
                const newData = [...prev.slice(1), newValue];
                return newData;
            });

            setLatency(45 + Math.round(Math.random() * 5));
        }, 150); // Update every 150ms for smooth oscilloscope feel

        return () => clearInterval(interval);
    }, []);

    // Draw telemetry graph on canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const width = canvas.width;
        const height = canvas.height;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Draw threshold bands
        const drawThresholdBand = (yStart: number, yEnd: number, color: string, alpha: number) => {
            ctx.fillStyle = color;
            ctx.globalAlpha = alpha;
            ctx.fillRect(0, yStart, width, yEnd - yStart);
            ctx.globalAlpha = 1;
        };

        // Threshold zones (resistance values: 150-250 kΩ range)
        const valueToY = (value: number) => {
            return height - ((value - 150) / 100) * height;
        };

        // Fresh zone: 150-200 kΩ
        drawThresholdBand(valueToY(200), valueToY(150), "rgb(52, 211, 153)", 0.12);
        // Risk zone: 200-220 kΩ
        drawThresholdBand(valueToY(220), valueToY(200), "rgb(251, 191, 36)", 0.12);
        // Spoiled zone: 220-250 kΩ
        drawThresholdBand(valueToY(250), valueToY(220), "rgb(239, 68, 68)", 0.12);

        // Draw grid lines (subtle)
        ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
        ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i++) {
            const y = (height / 4) * i;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }

        // Draw telemetry signal line
        if (telemetryData.length > 1) {
            ctx.strokeStyle = "rgb(96, 165, 250)"; // Electric blue
            ctx.lineWidth = 2;
            ctx.beginPath();

            telemetryData.forEach((value, index) => {
                const x = (index / (telemetryData.length - 1)) * width;
                const y = valueToY(value);

                if (index === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            });

            ctx.stroke();

            // Add glow effect on the current point
            const lastX = width;
            const lastY = valueToY(telemetryData[telemetryData.length - 1]);

            ctx.shadowBlur = 8;
            ctx.shadowColor = "rgb(59, 130, 246)";
            ctx.fillStyle = "rgb(96, 165, 250)";
            ctx.beginPath();
            ctx.arc(lastX, lastY, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }, [telemetryData]);

    return (
        <section id="safe-iot" className="min-h-screen flex items-center justify-center px-6 py-24 bg-[#020617]">
            <div className="max-w-7xl w-full">

                {/* Section Header */}
                <div className="mb-8 border-l-2 border-blue-500/30 pl-6">
                    <div className="text-[10px] font-mono tracking-[0.2em] text-slate-600 uppercase mb-1">
                        SYSTEM INSTANCE
                    </div>
                    <h2 className="text-3xl font-bold text-slate-200 mb-1 tracking-tight">
                        SAFE-IoT
                    </h2>
                    <p className="text-xs text-slate-500">
                        Early Food Spoilage Detection System
                    </p>
                </div>

                {/* TOP STATUS BAR */}
                <div className="bg-white/[0.02] border-y border-white/[0.06] px-6 py-3 mb-6
                        flex items-center justify-between text-[10px] font-mono">
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                            <span className="text-emerald-400 tracking-wider">SYSTEM ONLINE</span>
                        </div>
                        <div className="text-slate-500">
                            MODEL: <span className="text-slate-400">Random Forest</span>
                        </div>
                        <div className="text-slate-500">
                            LATENCY: <span className="text-slate-400">{latency}ms</span>
                        </div>
                    </div>
                    <div className="text-slate-600 tracking-wider">
                        INSTANCE_ID: SAFE_IOT_01
                    </div>
                </div>

                {/* MAIN BODY - ASYMMETRIC TWO-ZONE LAYOUT */}
                <div className="grid grid-cols-1 lg:grid-cols-[65fr_35fr] gap-6">

                    {/* ==================== LEFT ZONE: LIVE TELEMETRY (DOMINANT) ==================== */}
                    <div className="bg-white/[0.02] border border-white/[0.06] p-6">

                        <div className="flex items-center justify-between mb-4">
                            <div className="text-[9px] font-mono tracking-[0.18em] text-slate-600 uppercase">
                                LIVE TELEMETRY · VOC RESISTANCE
                            </div>
                            <div className="text-[10px] font-mono text-slate-500">
                                {telemetryData[telemetryData.length - 1]?.toFixed(1) || "---"}kΩ
                            </div>
                        </div>

                        {/* Oscilloscope-style Telemetry Graph */}
                        <div className="relative bg-slate-950/60 border border-blue-400/20 animate-electricBorder" style={{ height: "400px" }}>
                            {/* Scan Line Effect */}
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-blue-400/30 to-transparent animate-scanLine"></div>
                            </div>

                            <canvas
                                ref={canvasRef}
                                width={800}
                                height={400}
                                className="w-full h-full relative z-10"
                            />

                            {/* Y-axis threshold labels */}
                            <div className="absolute left-2 top-0 bottom-0 flex flex-col justify-between py-3 text-[9px] font-mono text-slate-600 pointer-events-none">
                                <span>250</span>
                                <span>225</span>
                                <span>200</span>
                                <span>175</span>
                                <span>150</span>
                            </div>

                            {/* Threshold zone labels (right side) */}
                            <div className="absolute right-2 top-3 text-[9px] font-mono text-red-500/50">SPOILED</div>
                            <div className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-mono text-amber-500/50">RISK</div>
                            <div className="absolute right-2 bottom-3 text-[9px] font-mono text-emerald-500/50">FRESH</div>
                        </div>

                        {/* Threshold Reference Legend */}
                        <div className="mt-4 flex items-center gap-6 text-[10px] font-mono text-slate-600">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-emerald-500/30 border border-emerald-500/50"></div>
                                <span>&lt;200kΩ Fresh</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-amber-500/30 border border-amber-500/50"></div>
                                <span>200-220kΩ Risk</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-red-500/30 border border-red-500/50"></div>
                                <span>&gt;220kΩ Spoiled</span>
                            </div>
                        </div>
                    </div>

                    {/* ==================== RIGHT ZONE: FLOW + DECISION (SECONDARY) ==================== */}
                    <div className="space-y-6">

                        {/* Minimal System Flow */}
                        <div className="bg-white/[0.02] border border-white/[0.06] p-6">
                            <div className="text-[9px] font-mono tracking-[0.18em] text-slate-600 uppercase mb-6">
                                SIGNAL FLOW
                            </div>

                            <div className="space-y-4">
                                {[
                                    { label: "BME680", sublabel: "Gas Sensor" },
                                    { label: "ESP32", sublabel: "MCU" },
                                    { label: "RF Model", sublabel: "Inference" },
                                    { label: "Decision", sublabel: "State Output" }
                                ].map((node, idx) => (
                                    <div key={idx} className="relative">
                                        <div className="border border-white/[0.06] bg-slate-900/20 px-4 py-3">
                                            <div className="text-xs text-slate-300 font-medium">{node.label}</div>
                                            <div className="text-[10px] text-slate-600">{node.sublabel}</div>
                                        </div>

                                        {/* Connecting line with data packet */}
                                        {idx < 3 && (
                                            <div className="h-4 flex items-center justify-center relative">
                                                <div className="w-[2px] h-full bg-slate-700/30 relative overflow-hidden">
                                                    <div className="absolute w-full h-2 bg-blue-400/60 animate-packetFlow"></div>
                                                </div>
                                                <div className="absolute text-blue-400/40 text-xs">↓</div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Decision State Indicator */}
                        <div className="bg-white/[0.02] border border-white/[0.06] p-6">
                            <div className="text-[9px] font-mono tracking-[0.18em] text-slate-600 uppercase mb-4">
                                DECISION STATE
                            </div>

                            <div className={`
                w-full px-6 py-4 border-2 text-center font-mono text-sm tracking-[0.2em]
                transition-all duration-500
                ${systemState === "NORMAL" ? "border-emerald-500/50 text-emerald-400 bg-emerald-500/[0.08]" : ""}
                ${systemState === "RISK" ? "border-amber-500/50 text-amber-400 bg-amber-500/[0.08]" : ""}
                ${systemState === "SPOILED" ? "border-red-500/50 text-red-400 bg-red-500/[0.08]" : ""}
              `}>
                                {systemState}
                            </div>

                            {/* State details */}
                            <div className="mt-4 space-y-2 text-[10px] text-slate-600 font-mono">
                                <div className="flex justify-between">
                                    <span>Current Value</span>
                                    <span className="text-slate-400">{telemetryData[telemetryData.length - 1]?.toFixed(1) || "---"}kΩ</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Trend</span>
                                    <span className="text-slate-400">
                                        {telemetryData.length > 10 &&
                                            telemetryData[telemetryData.length - 1] > telemetryData[telemetryData.length - 10]
                                            ? "↑ Degrading"
                                            : "→ Stable"}
                                    </span>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>

                {/* System Footer */}
                <div className="mt-6 pt-4 border-t border-slate-800/50 text-[10px] font-mono text-slate-700">
                    DEPLOYMENT: FIELD_VALIDATION · HARDWARE: ESP32 + BME680
                </div>

            </div>
        </section>
    );
}
