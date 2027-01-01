import { Sparkles, PartyPopper, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {Link} from "react-router-dom";
function Home() {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen w-full overflow-hidden relative flex items-center justify-center px-4 py-10 bg-gradient-to-br from-[#10002b] via-[#240046] to-[#3c096c]">

            {/* Background Decorations */}
            <div className="absolute top-10 left-10 text-yellow-300/50 animate-pulse">
                <Sparkles size={45} />
            </div>

            <div className="absolute bottom-10 right-10 text-pink-300/50 animate-bounce">
                <PartyPopper size={50} />
            </div>

            <div className="absolute top-20 right-10 text-yellow-400/50 animate-pulse">
                <Sparkles size={25} />
            </div>

            <div className="absolute bottom-20 left-10 text-pink-300/50 animate-pulse">
                <Sparkles size={30} />
            </div>

            {/* Main Card */}
            <div className="relative z-10 w-full max-w-3xl text-center p-8 sm:p-14 rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl">

                {/* Celebration Icon */}
                <div className="inline-flex p-5 rounded-full bg-yellow-400/10 border border-yellow-300/30 mb-8 animate-bounce">
                    <PartyPopper size={45} className="text-yellow-300" />
                </div>

                {/* Small Heading */}
                <p className="text-yellow-300 font-bold tracking-[0.3em] text-xs sm:text-sm mb-5">
                    ✨ A NEW BEGINNING AWAITS ✨
                </p>

                {/* Main Heading */}
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white">
                    Happy New Year
                </h1>

                <h2 className="text-7xl sm:text-8xl md:text-9xl font-black mt-3 bg-gradient-to-r from-yellow-200 via-amber-400 to-pink-300 bg-clip-text text-transparent drop-shadow-lg">
                    2027
                </h2>

                {/* Description */}
                <p className="text-white/80 text-base sm:text-xl leading-relaxed max-w-xl mx-auto mt-8">
                    नई उम्मीदों के साथ एक नई शुरुआत करें।
                    खुशियों, सपनों और सफलता से भरे नए साल का स्वागत करें!
                </p>

                {/* Button */}
                <Link
                    to="/new-year"
                    className="group mt-10 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 text-purple-950 font-bold text-base sm:text-lg shadow-xl shadow-yellow-500/20 hover:shadow-yellow-400/40 hover:scale-105 active:scale-95 transition-all duration-300"
                >
                    <Sparkles size={20} />
                    Celebrate With Us
                    <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </Link>

                {/* Footer */}
                <p className="text-white/50 text-sm mt-12">
                    Let's make this year unforgettable ❤️
                </p>

            </div>
        </div>
    )
}
export default Home;