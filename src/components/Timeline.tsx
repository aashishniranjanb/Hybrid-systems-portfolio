export default function Timeline() {
    const milestones = [
        {
            year: "2021",
            context: "B.E. Electronics & Communication Engineering",
            focus: "Core electronics, signals, systems fundamentals, circuit analysis"
        },
        {
            year: "2022",
            context: "Microcontroller & Embedded Systems Training",
            focus: "8051, AVR, ARM architectures, firmware development, real-time constraints"
        },
        {
            year: "2023",
            context: "Hyundai Motors — Industrial Internship",
            focus: "PLC logic, industrial automation, manufacturing control workflows"
        },
        {
            year: "2023",
            context: "TNEB — In-Plant Training",
            focus: "Power generation, substations, grid synchronization, protection systems"
        },
        {
            year: "2024",
            context: "SAFE-IoT System Design & Development",
            focus: "Embedded sensing, edge ML deployment, system diagnostics, food safety"
        },
        {
            year: "Present",
            context: "Hybrid Systems Engineering",
            focus: "Architecture-driven embedded and software systems, signal-to-decision flow"
        }
    ];

    return (
        <section id="timeline" className="min-h-screen flex items-center justify-center px-6 py-24 bg-[#020617]">
            <div className="max-w-3xl w-full">

                {/* Section Header */}
                <div className="mb-16">
                    <div className="text-[10px] font-mono tracking-[0.2em] text-slate-600 uppercase mb-2">
                        PROGRESSION
                    </div>
                    <h2 className="text-2xl font-semibold text-slate-300 mb-1 tracking-tight">
                        Evolution Timeline
                    </h2>
                    <p className="text-[11px] text-slate-600 tracking-wide">
                        Capability Development
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative">

                    {/* Vertical Line */}
                    <div className="absolute left-[60px] top-0 bottom-0 w-[1px] bg-slate-800/50"></div>

                    {/* Timeline Entries */}
                    <div className="space-y-10">
                        {milestones.map((milestone, index) => (
                            <div key={index} className="relative pl-[100px]">

                                {/* Year */}
                                <div className="absolute left-0 top-0 w-[60px] text-right">
                                    <span className="text-xs font-mono text-slate-500 tracking-wider">
                                        {milestone.year}
                                    </span>
                                </div>

                                {/* Timeline Dot */}
                                <div className="absolute left-[56px] top-[4px] w-[9px] h-[9px] 
                                bg-slate-900 border-2 border-slate-600/60 rounded-full"></div>

                                {/* Content - No card background */}
                                <div>
                                    <div className="text-sm text-slate-300 font-medium mb-1">
                                        {milestone.context}
                                    </div>
                                    <div className="text-xs text-slate-500 leading-relaxed">
                                        {milestone.focus}
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>

                </div>

                {/* Footer Note */}
                <div className="mt-12 pt-4 border-t border-slate-800/40 text-[10px] font-mono text-slate-700">
                    PROGRESSION_LOG: CHRONOLOGICAL
                </div>

            </div>
        </section>
    );
}
