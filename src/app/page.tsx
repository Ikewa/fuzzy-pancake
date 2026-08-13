"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function Page() {
  const [yesPressed, setYesPressed] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  const handleNoHover = () => {
    // Generate a random position within a reasonable bound
    const randomX = Math.floor(Math.random() * 300) - 150;
    const randomY = Math.floor(Math.random() * 300) - 150;
    setNoPosition({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    setYesPressed(true);

    // Trigger confetti
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ff0000", "#ff69b4", "#ffffff"],
    });

    // Send FormSubmit email
    fetch("https://formsubmit.co/ajax/ikewa28@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        message: "She said YES to being your girlfriend! 🎉❤️",
        _subject: "New Answer from your Website!",
      }),
    })
      .then((response) => response.json())
      .then((data) => console.log(data))
      .catch((error) => console.log(error));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pink-100 overflow-hidden relative selection:bg-pink-300">
      <div className="z-10 bg-white/60 backdrop-blur-md p-10 rounded-3xl shadow-xl border border-white/50 text-center max-w-lg w-full mx-4">
        {yesPressed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-extrabold text-pink-600 mb-6 font-serif">
              Yayyyy!! 🎉❤️
            </h1>
            <p className="text-xl text-gray-700 font-medium">
              I knew you'd say yes! An email has been sent to let me know. 🥰
            </p>
            <img
              src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
              alt="Bears kissing"
              className="mt-8 rounded-2xl mx-auto shadow-md"
            />
          </motion.div>
        ) : (
          <>
            <h1 className="text-4xl md:text-5xl font-extrabold text-pink-600 mb-8 font-serif leading-tight">
              Will you be my girlfriend? 🥺
            </h1>
            
            <img
              src="https://media.tenor.com/Z42k36cO8_QAAAAi/pleading-face.gif"
              alt="Cute pleading cat"
              className="mx-auto w-48 mb-10 rounded-2xl shadow-sm"
            />

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative min-h-[100px] w-full max-w-md mx-auto">
              <button
                onClick={handleYesClick}
                className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full text-xl transition-all shadow-lg hover:shadow-pink-500/50 hover:scale-110 active:scale-95 z-20 relative"
              >
                Yes
              </button>

              <motion.button
                onHoverStart={handleNoHover}
                onClick={handleNoHover}
                animate={{ x: noPosition.x, y: noPosition.y }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 px-8 rounded-full text-xl transition-colors shadow-md absolute z-20"
              >
                No
              </motion.button>
            </div>
          </>
        )}
      </div>

      {/* Decorative background elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-pink-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70"></div>
      <div className="absolute top-10 right-10 w-32 h-32 bg-purple-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70"></div>
      <div className="absolute -bottom-8 left-20 w-32 h-32 bg-red-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70"></div>
    </div>
  );
}
