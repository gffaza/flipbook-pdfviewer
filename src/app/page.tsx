'use client';

import Link from "next/link";

export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] font-sans relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-purple-600/20 to-transparent rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-blue-600/20 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
                {/* Hero Section */}
                <div className="max-w-4xl space-y-8 animate-fade-in">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-6 py-2 text-sm font-medium text-white/90 border border-white/20">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                        </span>
                        3D Flipbook Experience
                    </div>

                    {/* Heading */}
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
                        <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                            Immersive PDF Viewer
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto leading-relaxed">
                        Experience your documents like never before with our stunning 3D flipbook viewer.
                        Turn pages naturally, zoom smoothly, and enjoy a premium reading experience.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
                        <Link
                            href="/pdf-viewer"
                            className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white text-lg shadow-2xl shadow-purple-500/50 transition-all duration-300 hover:scale-105 hover:shadow-purple-500/70 overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                Open Recipe Book
                                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Link>

                        <a
                            href="https://js.dearflip.com/docs/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-4 bg-white/10 backdrop-blur-sm rounded-full font-semibold text-white text-lg border border-white/20 transition-all duration-300 hover:bg-white/20 hover:border-white/30"
                        >
                            Learn More
                        </a>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16">
                        <FeatureCard
                            icon="📖"
                            title="Realistic Page Turns"
                            description="Experience natural page flipping with smooth 3D animations"
                        />
                        <FeatureCard
                            icon="🎨"
                            title="Beautiful Design"
                            description="Modern, premium interface with stunning visual effects"
                        />
                        <FeatureCard
                            icon="⚡"
                            title="Fast & Smooth"
                            description="Optimized performance for seamless reading experience"
                        />
                    </div>
                </div>
            </main>

            <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
        </div>
    );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
    return (
        <div className="group p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:scale-105">
            <div className="text-4xl mb-4">{icon}</div>
            <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
            <p className="text-white/60 text-sm leading-relaxed">{description}</p>
        </div>
    );
}
