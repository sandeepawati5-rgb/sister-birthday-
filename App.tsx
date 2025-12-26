
import React, { useState, useEffect } from 'react';
import Fireworks from './components/Fireworks';
import FloatingHearts from './components/FloatingHearts';

enum Section {
  Landing,
  EmotionalMessage,
  Bond,
  Wishes,
  Final,
  Cheer
}

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<Section>(Section.Landing);
  const [isVisible, setIsVisible] = useState(true);

  const nextSection = (section: Section) => {
    setIsVisible(false);
    setTimeout(() => {
      setCurrentSection(section);
      setIsVisible(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 500);
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-pink-50 via-white to-pink-100 font-sans text-gray-800">
      <FloatingHearts />
      {(currentSection === Section.Landing || currentSection === Section.Final || currentSection === Section.Cheer) && <Fireworks />}

      <div className="relative z-20 container mx-auto px-6 h-screen flex items-center justify-center">
        <div className={`w-full max-w-2xl transition-all duration-700 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {currentSection === Section.Landing && (
            <div className="text-center space-y-8">
              <h1 className="text-6xl md:text-8xl font-cursive text-pink-500 drop-shadow-md">
                Happy Birthday Tangi 💖
              </h1>
              <p className="text-lg md:text-xl text-pink-400 font-light tracking-widest uppercase">
                For the most pure-hearted person I know
              </p>
              <button
                onClick={() => nextSection(Section.EmotionalMessage)}
                className="group relative px-8 py-4 bg-white text-pink-500 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 active:scale-95 border border-pink-100 overflow-hidden"
              >
                <span className="relative z-10">Enter the Surprise ✨</span>
                <div className="absolute inset-0 bg-pink-50 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
            </div>
          )}

          {currentSection === Section.EmotionalMessage && (
            <div className="glass p-8 md:p-12 rounded-3xl text-center space-y-6">
              <h2 className="text-4xl font-serif text-pink-600 italic">Dear Paapu,</h2>
              <div className="space-y-4 text-xl md:text-2xl font-cursive text-pink-800 leading-relaxed">
                <p>Sometimes, life gives us gifts we never knew we needed. You came into my life like a soft breeze, bringing so much warmth and purity.</p>
                <p>Your heart is a treasure, so emotional and so real. In a world of noise, your silence and your smile mean everything.</p>
                <p>I want you to know how much you are cherished, today and every single day.</p>
              </div>
              <button
                onClick={() => nextSection(Section.Bond)}
                className="mt-8 px-10 py-3 bg-pink-400 text-white rounded-full font-medium shadow-lg hover:bg-pink-500 transition-colors"
              >
                Next 💕
              </button>
            </div>
          )}

          {currentSection === Section.Bond && (
            <div className="glass p-8 md:p-12 rounded-3xl text-center space-y-8">
              <span className="inline-block px-4 py-1 bg-pink-100 text-pink-600 rounded-full text-sm font-bold tracking-widest uppercase">
                Sister from another mother
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-pink-700">A Bond Beyond Time</h2>
              <div className="space-y-4 text-lg md:text-xl font-light text-gray-700 leading-relaxed">
                <p>They say it takes years to build a deep connection, but you proved them wrong. In just a few months, you've become a part of my world that feels like it's been there forever.</p>
                <p>It's not about how long we've known each other; it's about the depth of understanding and the purity of the care we share.</p>
              </div>
              <div className="flex justify-center py-4">
                <div className="w-16 h-1 bg-pink-200 rounded-full"></div>
              </div>
              <button
                onClick={() => nextSection(Section.Wishes)}
                className="px-10 py-3 bg-pink-500 text-white rounded-full font-medium shadow-lg hover:shadow-pink-200 transition-all hover:scale-105"
              >
                More Memories 🌸
              </button>
            </div>
          )}

          {currentSection === Section.Wishes && (
            <div className="text-center space-y-10">
              <div className="relative inline-block">
                <span className="text-9xl font-serif font-bold text-pink-200 opacity-50">19</span>
                <h2 className="absolute inset-0 flex items-center justify-center text-5xl font-cursive text-pink-600 mt-4">
                  Sweet Nineteen
                </h2>
              </div>
              <div className="glass p-8 rounded-2xl space-y-6">
                <p className="text-xl italic text-pink-800">
                  "May your dreams take flight on the wings of your kindness."
                </p>
                <ul className="text-lg text-gray-700 space-y-2">
                  <li>✨ Infinite happiness in every step</li>
                  <li>🌙 Peace that guards your soft heart</li>
                  <li>🌈 Success that matches your potential</li>
                  <li>💖 Love that is as pure as yours</li>
                </ul>
              </div>
              <button
                onClick={() => nextSection(Section.Final)}
                className="px-10 py-3 border-2 border-pink-400 text-pink-500 rounded-full font-bold hover:bg-pink-400 hover:text-white transition-all"
              >
                Final Message 💖
              </button>
            </div>
          )}

          {currentSection === Section.Final && (
            <div className="text-center space-y-12">
              <div className="glass p-10 rounded-full w-64 h-64 md:w-80 md:h-80 mx-auto flex items-center justify-center border-4 border-pink-200 shadow-2xl animate-pulse">
                <div className="space-y-2">
                  <h3 className="text-3xl md:text-4xl font-cursive text-pink-600">Forever</h3>
                  <p className="text-pink-400 font-serif italic">Your Brother</p>
                </div>
              </div>
              <div className="space-y-6">
                <p className="text-2xl md:text-3xl font-cursive text-pink-700 leading-relaxed max-w-lg mx-auto">
                  Keep shining, Paapu. Never let the world change that beautiful soul of yours. I'm always just a call away.
                </p>
                <div className="pt-8">
                  <p className="text-4xl font-cursive text-pink-500">Always your bhai 🤍</p>
                </div>
              </div>
              <button
                onClick={() => nextSection(Section.Cheer)}
                className="group relative px-8 py-4 bg-white text-pink-500 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 active:scale-95 border border-pink-100 overflow-hidden"
              >
                <span className="relative z-10">One Last Thing... 🎀</span>
                <div className="absolute inset-0 bg-pink-50 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
            </div>
          )}

          {currentSection === Section.Cheer && (
            <div className="text-center space-y-8 animate-bounce-subtle">
              <h2 className="text-6xl md:text-7xl font-cursive text-pink-600 drop-shadow-lg">
                Happy Birthday Payal 🎈
              </h2>
              <div className="glass p-8 rounded-3xl inline-block border-2 border-pink-200 shadow-inner">
                <p className="text-2xl md:text-3xl font-serif italic text-pink-800">
                  Always cheering for you Paapu 🥳✨🌟
                </p>
              </div>
              <div className="flex justify-center space-x-4 text-4xl">
                <span>🍦</span><span>🍰</span><span>🎁</span><span>🍭</span>
              </div>
              <div className="pt-10">
                <button
                  onClick={() => nextSection(Section.Landing)}
                  className="text-pink-300 hover:text-pink-500 underline underline-offset-8 transition-colors text-sm uppercase tracking-widest"
                >
                  Restart the Journey
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Background Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-200/30 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-300/20 rounded-full blur-[150px] pointer-events-none"></div>
      
      <style>{`
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-subtle {
          animation: bounce-subtle 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
