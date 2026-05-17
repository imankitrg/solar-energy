'use client';
import React from 'react';

const Testimonials = () => {
    const testimonialData = [
        {
            date: "Jan  |  2026",
            name: "RAMESH K.",
            location: "PUNE",
            text: "My electricity bill dropped from ₹3,800 to under ₹200/month. NG Consortium handled everything seamlessly.",
            subtext: "Agrivoltaics, putting agriculture under solar installations, is a good way to maximize land use. It also makes the solar panels last longer.",
            link: "#"
        },
        {
            date: "Jan  |  2026",
            name: "SNEHA P.",
            location: "MUMBAI",
            text: "SIP + Solar is genius. I'm investing ₹2,500/month and the company pays my EMI—zero stress, maximum savings.",
            subtext: "Agrivoltaic farming is the practice of growing crops underneath solar panels. Scientific studies show some crops thrive when grown in this way.",
            link: "#"
        },
        {
            date: "March  |  2026",
            name: "ARUN M.",
            location: "PUNE",
            text: "The free site visit convinced me. The team was professional, installation was quick. My roof is now a power plant!",
            subtext: "Covering just 1% of the utilised agricultural area (UAA) with agrivoltaic systems could result in 944 GW direct current of installed capacity.",
            link: "#"
        }
    ];

    return (
        <section
            className="relative w-full min-h-[90vh] flex items-center bg-cover bg-center py-24 px-6 md:px-16 lg:px-24 overflow-hidden"
            style={{
                backgroundImage: "url('/main.webp')"
            }}
        >
            {/* Dark glass backdrop overlay to make text pop while keeping the background image beautifully visible */}
            <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />

            {/* Content Container */}
            <div className="relative z-20 max-w-7xl mx-auto w-full flex flex-col space-y-16">

                {/* Optional Header - kept neat */}
                <div className="text-center md:text-left max-w-2xl">
                    <span className="text-[#d8fe00] font-bold text-xs uppercase tracking-[0.25em] block mb-3">TESTIMONIALS</span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                        What Our Customers Say About Us
                    </h2>
                </div>

                {/* Testimonial Cards Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                    {testimonialData.map((item, idx) => (
                        <div
                            key={idx}
                            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 flex flex-col justify-between shadow-2xl transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/15 min-h-[480px] text-white"
                        >
                            {/* Card Top Block */}
                            <div className="flex flex-col space-y-6">
                                {/* Left-aligned Date */}
                                <span className="text-white/60 text-[10px] font-bold tracking-widest uppercase">
                                    {item.date}
                                </span>

                                {/* Centered Name, Location and horizontal bars */}
                                <div className="flex flex-col items-center text-center">
                                    <div className="w-24 h-[1.5px] bg-white/80"></div>
                                    <h3 className="text-xl md:text-2xl font-black tracking-tight text-white mt-3.5">
                                        {item.name}
                                    </h3>
                                    <span className="text-[11px] font-extrabold tracking-[0.2em] text-white/70 uppercase mt-1">
                                        {item.location}
                                    </span>
                                    <div className="w-24 h-[1.5px] bg-white/80 mt-4"></div>
                                </div>
                            </div>

                            {/* Card Body - Left Aligned */}
                            <div className="flex flex-col space-y-4 my-8 text-left">
                                <p className="text-sm md:text-base font-semibold leading-relaxed text-white">
                                    "{item.text}"
                                </p>
                                <p className="text-[11px] md:text-xs text-white/60 leading-relaxed font-light">
                                    {item.subtext}
                                </p>
                            </div>

                            {/* Card Bottom Button - Neon/Yellow Capsule Pill Left Aligned */}
                            <div className="flex justify-start">
                                <a
                                    href={item.link}
                                    className="bg-[#d8fe00] text-gray-950 px-5 py-2.5 rounded-full text-xs font-black tracking-wide flex items-center gap-1.5 hover:bg-[#e6ff40] hover:shadow-lg transition duration-200"
                                >
                                    Go to source
                                    <span className="text-sm font-semibold leading-none"></span>
                                </a>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Testimonials;
