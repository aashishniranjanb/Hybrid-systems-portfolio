export default function SystemArchitecture() {
    const layers = [
        {
            title: "PHYSICAL",
            components: "Sensors · Signal Conditioning · Power Management · Interfaces"
        },
        {
            title: "CONTROL",
            components: "MCU Core · RTOS Scheduler · Data Buffering · State Machines"
        },
        {
            title: "INTELLIGENCE",
            components: "Feature Extraction · Edge ML Inference · Decision Logic"
        },
        {
            title: "INTERFACE",
            components: "Telemetry Streaming · Logging & Storage · Operator Dashboard"
        }
    ];

    return (
        <section id="architecture" className="min-h-screen flex items-center justify-center px-6 py-24 bg-[#020617]">
            <div className="max-w-4xl w-full">

                {/* Section Header */}
                <div className="mb-16">
                    <h2 className="text-4xl font-bold text-slate-200 mb-4">
                        System Architecture
                    </h2>
                    <p className="text-base text-slate-400 max-w-2xl leading-relaxed">
                        A layered approach to embedded intelligence—from physical sensors
                        through processing and decision logic to operator-facing interfaces.
                    </p>
                </div>

                {/* Architecture Layers - Datasheet Style */}
                <div className="space-y-0 relative">
                    {/* Background Circuit Lines */}
                    <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-blue-400/20 to-transparent"></div>

                    {layers.map((layer, index) => (
                        <div key={index} className="relative">
                            <div className="py-6 border-b border-white/[0.06] 
                              hover:bg-white/[0.02] hover:border-blue-400/20 transition-all duration-300 cursor-default
                              group">

                                {/* Circuit Node Indicator */}
                                <div className="absolute left-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 
                                bg-blue-400/40 rounded-full
                                group-hover:bg-blue-400 group-hover:animate-electricGlow transition-all"></div>

                                {/* Data Stream Effect on Hover */}
                                <div className="absolute right-0 top-0 bottom-0 w-[2px] overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="w-full h-8 bg-gradient-to-b from-transparent via-blue-400 to-transparent animate-dataStream"></div>
                                </div>

                                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 
                                group-hover:text-blue-400 transition-colors">
                                    {layer.title}
                                </div>
                                <div className="text-sm text-slate-400 leading-relaxed">
                                    {layer.components}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer Note */}
                <div className="mt-12 text-sm text-slate-600">
                    This architecture pattern is instantiated in systems like SAFE-IoT, with domain-specific adaptations.
                </div>

            </div>
        </section>
    );
}
