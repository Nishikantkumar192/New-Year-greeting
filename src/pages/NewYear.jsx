
import { useState } from "react";
import { Sparkles, Gift, PartyPopper, Heart } from "lucide-react";

function NewYear() {
  const [name, setName] = useState("");
  const [showWish, setShowWish] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim()) {
      setShowWish(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#10002b] via-[#240046] to-[#3c096c] flex items-center justify-center px-4 py-10 overflow-hidden relative">

      {/* Background Decorations */}
      <div className="absolute top-10 left-10 text-yellow-300 opacity-40 animate-pulse">
        <Sparkles size={45} />
      </div>

      <div className="absolute bottom-10 right-10 text-pink-300 opacity-40 animate-bounce">
        <PartyPopper size={50} />
      </div>

      <div className="absolute top-20 right-10 text-yellow-400 opacity-50">
        <Sparkles size={25} />
      </div>

      {/* Main Card */}
      <div className="relative w-full max-w-xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-7 sm:p-12 text-center">

        <div className="flex justify-center mb-5">
          <div className="bg-yellow-400/20 p-5 rounded-full">
            <Gift className="text-yellow-300 w-12 h-12" />
          </div>
        </div>

        {/* Heading */}
        <p className="text-yellow-300 font-semibold tracking-[0.3em] text-sm mb-3">
          A NEW BEGINNING
        </p>

        <h1 className="text-5xl sm:text-7xl font-extrabold bg-gradient-to-r from-yellow-200 via-amber-400 to-pink-300 bg-clip-text text-transparent">
          HAPPY
        </h1>

        <h1 className="text-6xl sm:text-8xl font-black text-white mt-1 drop-shadow-lg">
          2027
        </h1>

        <p className="text-white/80 text-lg mt-5 leading-relaxed">
          नया साल, नई उम्मीदें, नई खुशियाँ और नए सपने!
        </p>

        {/* Name Input */}
        {!showWish ? (
          <form onSubmit={handleSubmit} className="mt-9">

            <label className="block text-white text-lg font-medium mb-3">
              अपना नाम दर्ज करें ❤️
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name..."
              className="w-full bg-white/10 border border-white/30 rounded-xl px-5 py-4 text-white text-center text-lg placeholder:text-white/50 outline-none focus:border-yellow-300 focus:ring-2 focus:ring-yellow-300/30 transition"
              required
            />

            <button
              type="submit"
              className="w-full mt-5 bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-300 hover:to-orange-300 text-purple-950 font-bold text-lg py-4 rounded-xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all duration-300"
            >
              मेरी शुभकामनाएँ देखें ✨
            </button>
          </form>
        ) : (
          /* Personalized Greeting */
          <div className="mt-9 animate-in fade-in zoom-in duration-700">

            <div className="text-4xl mb-5">🎊 🎉 🥳</div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-yellow-300 break-words">
              Dear {name.trim()}!
            </h2>

            <div className="mt-6 bg-white/10 border border-yellow-300/30 rounded-2xl p-6">

              <p className="text-white text-lg sm:text-xl leading-relaxed">
                आपको और आपके परिवार को
                <span className="block text-yellow-300 font-bold text-2xl my-3">
                  नववर्ष 2027 की हार्दिक शुभकामनाएँ!
                </span>

                यह नया साल आपके जीवन में ढेर सारी खुशियाँ,
                सफलता, अच्छा स्वास्थ्य और नई उपलब्धियाँ लेकर आए।
                आपके सभी सपने पूरे हों और हर दिन नई उम्मीदों से भरा रहे।
              </p>

              <div className="flex justify-center mt-6">
                <Heart className="text-pink-400 fill-pink-400 animate-pulse" size={30} />
              </div>
            </div>

            <p className="text-yellow-200 mt-6 font-semibold text-lg">
              मुस्कुराते रहिए, आगे बढ़ते रहिए! ❤️
            </p>

            <button
              onClick={() => {
                setShowWish(false);
                setName("");
              }}
              className="mt-7 px-7 py-3 rounded-xl border border-white/30 text-white hover:bg-white/10 transition"
            >
              फिर से शुभकामनाएँ बनाएँ
            </button>
          </div>
        )}

        {/* Footer */}
        <p className="text-white/40 text-sm mt-10">
          Made with ❤️ to spread happiness
        </p>

      </div>
    </div>
  );
}

export default NewYear;
