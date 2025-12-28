export default function Credentials() {
    const credentials = [
        {
            org: "Hyundai Motors India",
            takeaway: "PLC logic · Industrial automation · Real-time manufacturing control"
        },
        {
            org: "Tamil Nadu Electricity Board (TNEB)",
            takeaway: "Substation operations · Protection systems · Grid synchronization ·  Electrical safety"
        },
        {
            org: "IoT Systems Laboratory",
            takeaway: "Firmware integration · Hardware-software interaction · Sensor protocols"
        },
        {
            org: "Smart Grid Research Program",
            takeaway: "SCADA architectures · Real-time data acquisition · Distributed control"
        }
    ];

    return (
        <section id="credentials" className="min-h-screen flex items-center justify-center px-6 py-24 bg-[#020617]">
            <div className="max-w-4xl w-full">

                {/* Section Header */}
                <div className="mb-12">
                    <div className="text-[10px] font-mono tracking-[0.2em] text-slate-600 uppercase mb-2">
                        VERIFICATION
                    </div>
                    <h2 className="text-2xl font-semibold text-slate-300 mb-1 tracking-tight">
                        Credentials & Validation
                    </h2>
                    <p className="text-[11px] text-slate-600 tracking-wide">
                        Industrial & Systems Exposure
                    </p>
                </div>

                {/* Credentials List */}
                <div className="space-y-6">
                    {credentials.map((credential, index) => (
                        <div
                            key={index}
                            className="pb-6 border-b border-white/[0.06] last:border-b-0"
                        >
                            <div className="text-base text-slate-300 font-medium mb-2">
                                {credential.org}
                            </div>
                            <div className="text-sm text-slate-500 leading-relaxed">
                                {credential.takeaway}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer Note */}
                <div className="mt-12 pt-6 border-t border-slate-800/40 text-[10px] font-mono text-slate-700">
                    VALIDATION_STATUS: DOCUMENTED
                </div>

            </div>
        </section>
    );
}
