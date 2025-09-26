import React, { useState , useEffect } from "react";
import logo from "../../../assets/logo/Ora s.png";
import {AnimatePresence , motion} from 'framer-motion'

const Slider = () => {
  const [carouselItems] = useState([
    {
      heading: "your social media universe Awaits",
      text: "Connect with friends, share your life , and explore new communities. all in one place.",
    },
    {
      heading: "share your story , your way",
      text: "Express yourself with photos, videos, and updates. let the world see the real you.",
    },
    {
      heading: "the world is happening , Don't miss a thing",
      text: "get real time updates from the people and topics you care about. discover what's trending now.",
    },
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex + 1 === carouselItems.length ? 0 : prevIndex + 1
    );
  };

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex - 1 < 0 ? carouselItems.length - 1 : prevIndex - 1
    );
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  // Auto-scroll every 4s
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const variants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.4 } },
  };

  return (
    <div className="flex items-center flex-col justify-center">
      <div className="mb-40">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex} 
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="text-center"
          >
            <motion.h1 className="text-4xl font-bold font-oswald capitalize">
              {carouselItems[currentIndex].heading}
            </motion.h1>
            <motion.p className="mt-3 text-gray-200 w-[80%] mx-auto text-lg font-DM leading-6">
              {carouselItems[currentIndex].text}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-0.5">
        {carouselItems.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className="p-1"
            aria-label={`Go to slide ${index + 1}`}
          >
            <i
              className={`h-2 w-4 rounded-full flex transition-all duration-300 ${
                currentIndex === index
                  ? "opacity-100 w-6 bg-[#ffa600]"
                  : "bg-white"
              }`}
            ></i>
          </button>
        ))}
      </div>

    </div>
  )}

const Sidecontent = () => {
  return (
    <div className="relative w-[40%] h-[95vh] overflow-hidden rounded-3xl font lg:flex hidden">
      <div className="absolute -top-10 -right-10 h-100 w-100 rounded-full bg-[#feb21a6c] blur-3xl opacity-70 z-0"></div>
      <div className="relative z-10 w-full h-full bg-[#1f1f1f42] backdrop-blur-[200px] rounded-3xl overflow-hidden flex justify-center items-end">
        <div className="w-full flex flex-col justify-center items-center text-center text-white mb-10">
          <div className="logo rounded-lg">
            <img src={logo} alt="logo" className="w-32 h-32 m-5 rounded-lg" />
          </div>
          <Slider />
        </div>
      </div>
    </div>
  );
};

export default Sidecontent;
