'use client';
import React from 'react';

const CTA = () => {
    return (
        <section className="w-full bg-white py-20 px-6 md:px-16 lg:px-24">
            <div className="max-w-7xl mx-auto flex flex-col">

                {/* Two side-by-side call-to-action cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

                    {/* LEFT CARD - Illustration/main.webp with Get Started */}
                    <div
                        className="relative rounded-2xl overflow-hidden shadow-xl aspect-[1.3/1] md:aspect-auto md:min-h-[380px] p-8 flex flex-col justify-end group transition-all duration-300 hover:shadow-2xl border border-gray-100"
                        style={{
                            backgroundImage: "url('/main.webp')",
                            backgroundSize: "cover",
                            backgroundPosition: "center"
                        }}
                    >
                        {/* Shadow mask for excellent contrast on the bottom-placed text */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/5 z-10" />

                        {/* Card Content Overlay */}
                        <div className="relative z-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 w-full">
                            <p className="text-white text-xs md:text-sm leading-relaxed max-w-sm font-normal opacity-90">
                                From free inspection to full installation and handover — we complete your solar setup quickly and professionally, with zero upfront payment.
                            </p>
                            <a
                                href="#get-started"
                                className="bg-[#d8fe00] text-gray-950 px-5 py-2.5 rounded-full text-xs font-black tracking-wide flex items-center gap-1.5 w-fit shrink-0 hover:bg-[#e6ff40] hover:shadow-lg transition duration-200"
                            >
                                Get started
                                <span className="text-sm font-bold leading-none"></span>
                            </a>
                        </div>
                    </div>

                    {/* RIGHT CARD - Already on Solar? Contact Us */}
                    <div className="relative rounded-2xl overflow-hidden shadow-xl p-8 flex flex-col justify-between aspect-[1.3/1] md:aspect-auto md:min-h-[380px] border border-gray-100 bg-gradient-to-br from-[#e4e8ee] via-[#edf0f4] to-[#d8dde5] group transition-all duration-300 hover:shadow-2xl">

                        {/* Subtle metallic linear mesh lines */}
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/30 via-transparent to-transparent z-10 pointer-events-none" />

                        {/* Top Headers */}
                        <div className="relative z-20">
                            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-none">
                                Already on Solar?<br />
                                <span className="block mt-2">Need Support?</span>
                            </h3>
                        </div>

                        {/* Bottom Row */}
                        <div className="relative z-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 w-full mt-12">
                            <p className="text-gray-500 text-xs md:text-sm leading-relaxed max-w-xs font-normal">
                                We provide maintenance, upgrades, and optimization services for existing solar installations.
                            </p>
                            <a
                                href="#contact"
                                className="bg-white text-gray-950 border border-gray-200 shadow-sm px-5 py-2.5 rounded-full text-xs font-extrabold tracking-wide flex items-center gap-1.5 w-fit shrink-0 hover:bg-gray-50 hover:shadow-md transition duration-200"
                            >
                                Contact us
                                <span className="text-sm font-bold leading-none"></span>
                            </a>
                        </div>
                    </div>

                </div>

                {/* Quote Section below cards */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-16 items-start border-t border-gray-100 mt-16">
                    {/* Author */}
                    <div className="md:col-span-3">
                        <span className="text-gray-400 text-sm font-bold uppercase tracking-wider block">
                            — Thomas Edison
                        </span>
                    </div>

                    {/* Detailed quote text with highlighting */}
                    <div className="md:col-span-9">
                        <p className="text-gray-800 text-base md:text-lg lg:text-xl font-normal leading-relaxed max-w-4xl text-left">
                            We are like tenant farmers <span className="bg-[#ffff00] text-gray-950 font-bold px-1.5 py-0.5 rounded-sm select-none">chopping down</span> the fence around our house for fuel when we should be using nature's inexhaustible sources of energy – <span className="bg-[#e2ff00] text-gray-950 font-bold px-1.5 py-0.5 rounded-sm select-none">sun, wind and tide</span>. I'd put my money on the sun and solar energy. What a source of power! I hope we don't have to wait until oil and coal run out before we tackle that.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default CTA;
