'use client';
import React from 'react';

const Hero = () => {
    const tickerItems = [
        "0 UPFRONT COST",
        "₹2 LAKH SOLAR SYSTEM",
        "EMI SUPPORT 40 MONTHS",
        "SIP INVESTMENT ₹2,500/MONTH",
        "FREE SITE INSPECTION",
        "ZERO ELECTRICITY BILL",
        "NG CONSORTIUM PVT. LTD."
    ];

    return (
        <section className="relative w-full flex flex-col justify-between overflow-hidden">
            {/* Background Image Container */}
            <div 
                className="relative w-full min-h-[70vh] md:min-h-[82vh] lg:min-h-[88vh] flex items-center bg-cover bg-center px-6 py-24 md:px-16 lg:px-24"
                style={{ 
                    backgroundImage: "url('/main.webp')"
                }}
            >
                {/* Overlay to ensure strong visual text legibility with absolute premium contrast */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/10 z-10" />

                {/* Content Box (Left Aligned as requested and pictured) */}
                <div className="relative z-20 max-w-4xl text-left text-white flex flex-col items-start space-y-6 md:space-y-8 animate-fade-in">
                    {/* Main Title Heading */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-white">
                        Power Your Future with <br className="hidden sm:inline" />Solar Energy
                    </h1>

                    {/* Subtext Paragraph */}
                    <p className="text-sm md:text-base lg:text-lg text-gray-200 font-normal leading-relaxed max-w-xl opacity-95">
                        Harness the power of the sun — enjoy long-term savings, eco-friendly living, and energy independence. Switch to a smarter, greener lifestyle.
                    </p>

                    {/* CTA Button */}
                    <div className="pt-2">
                        <a 
                            href="#site-inspection"
                            className="inline-flex items-center justify-center bg-white text-gray-900 font-bold px-8 py-3.5 rounded-full shadow-xl hover:shadow-2xl hover:bg-gray-100 transform hover:-translate-y-0.5 transition-all duration-300 text-sm md:text-base"
                        >
                            Get Free Site Inspection
                        </a>
                    </div>
                </div>

                {/* Solarpunk Holographic Sticker in Bottom Right (matching the reference image perfectly) */}
                <div className="absolute bottom-6 right-6 md:right-12 z-20 hidden sm:block animate-bounce-slow">
                    <div className="backdrop-blur-md bg-white/95 border border-gray-200 px-5 py-3 rounded-lg flex flex-col items-center justify-center text-center shadow-2xl select-none max-w-[130px] font-sans">
                        <span className="text-[9px] font-extrabold tracking-[0.25em] text-[#0066cc] uppercase">SOLARPUNK</span>
                        <div className="h-[1px] w-full bg-gray-200 my-1.5"></div>
                        <span className="text-[10px] font-black tracking-tighter text-gray-900 leading-none">SOLAR ERA</span>
                        <span className="text-[8px] font-bold text-gray-550 mt-0.5">IS HERE ☀️</span>
                    </div>
                </div>
            </div>

            {/* Infinitely Scrolling Blue Ticker Bar (Seamless CSS Marquee) */}
            <div className="relative w-full overflow-hidden bg-[#0066cc] py-4 border-t border-[#1c75f2] shadow-md select-none">
                <div className="flex whitespace-nowrap animate-marquee">
                    <div className="flex shrink-0 justify-around min-w-full gap-12 px-6">
                        {tickerItems.map((item, idx) => (
                            <span key={idx} className="font-extrabold tracking-wider text-xs md:text-sm text-white flex items-center shrink-0 uppercase">
                                {item}
                                <span className="ml-12 text-[#99ccff] font-black text-sm select-none">&middot;</span>
                            </span>
                        ))}
                    </div>
                    <div className="flex shrink-0 justify-around min-w-full gap-12 px-6" aria-hidden="true">
                        {tickerItems.map((item, idx) => (
                            <span key={`dup-${idx}`} className="font-extrabold tracking-wider text-xs md:text-sm text-white flex items-center shrink-0 uppercase">
                                {item}
                                <span className="ml-12 text-[#99ccff] font-black text-sm select-none">&middot;</span>
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
