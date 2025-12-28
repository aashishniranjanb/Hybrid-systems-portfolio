export default function Contact() {
    return (
        <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-24 bg-[#020617]">
            <div className="max-w-4xl w-full">

                {/* About Section */}
                <div className="mb-16">
                    <div className="text-[10px] font-mono tracking-[0.2em] text-slate-600 uppercase mb-6">
                        OPERATOR
                    </div>

                    <div className="max-w-2xl text-sm text-slate-400 leading-relaxed space-y-4">
                        <p>
                            I'm Aashish, an electronics engineer who builds systems that span hardware and software.
                            My work starts at the sensor level—understanding signal characteristics, power constraints,
                            and physical limitations—then extends through firmware, intelligence layers, and
                            operator-facing interfaces.
                        </p>
                        <p>
                            I approach problems from an architecture-first perspective: decomposing systems into
                            layers, understanding data flow, and ensuring each component serves a clear technical purpose.
                            My background includes industrial automation, power systems, and embedded ML deployment.
                        </p>
                    </div>
                </div>

                {/* Divider */}
                <div className="h-[1px] bg-slate-800/40 mb-16"></div>

                {/* Contact Section */}
                <div>
                    <div className="text-[10px] font-mono tracking-[0.2em] text-slate-600 uppercase mb-6">
                        CONTACT
                    </div>

                    {/* Contact Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">

                        {/* Email */}
                        <div className="flex items-baseline gap-3 text-sm">
                            <span className="text-[10px] font-mono text-slate-600 uppercase tracking-wider w-20">
                                Email
                            </span>
                            <a
                                href="mailto:aashish.ece@example.com"
                                className="text-slate-400 hover:text-slate-300 transition-colors font-mono text-xs"
                            >
                                aashish.ece@example.com
                            </a>
                        </div>

                        {/* GitHub */}
                        <div className="flex items-baseline gap-3 text-sm">
                            <span className="text-[10px] font-mono text-slate-600 uppercase tracking-wider w-20">
                                GitHub
                            </span>
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-slate-400 hover:text-slate-300 transition-colors font-mono text-xs"
                            >
                                github.com/aashish
                            </a>
                        </div>

                        {/* LinkedIn */}
                        <div className="flex items-baseline gap-3 text-sm">
                            <span className="text-[10px] font-mono text-slate-600 uppercase tracking-wider w-20">
                                LinkedIn
                            </span>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-slate-400 hover:text-slate-300 transition-colors font-mono text-xs"
                            >
                                linkedin.com/in/aashish
                            </a>
                        </div>

                        {/* Resume */}
                        <div className="flex items-baseline gap-3 text-sm">
                            <span className="text-[10px] font-mono text-slate-600 uppercase tracking-wider w-20">
                                Resume
                            </span>
                            <a
                                href="/resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-slate-400 hover:text-slate-300 transition-colors font-mono text-xs"
                            >
                                Download PDF
                            </a>
                        </div>

                    </div>
                </div>

                {/* Footer Signature */}
                <div className="mt-20 pt-8 border-t border-slate-800/30 text-center">
                    <div className="text-[10px] font-mono text-slate-700 tracking-[0.2em]">
                        PORTFOLIO_v2.0 · SYSTEMS_ENGINEERING
                    </div>
                </div>

            </div>
        </section>
    );
}
