import { motion } from "framer-motion";
import TubelightNavbar from "./NavBar";

function HeroSection() {
  return (
    <section className="bg-black relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/beam.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/60 z-10" />

      {/* Navbar */}
      <div className="absolute top-0 left-0 w-full z-20">
        <TubelightNavbar />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 flex flex-col justify-center items-center h-full px-4 text-white text-center max-w-3xl mx-auto">
        {/* Heading */}
        <motion.h1
          className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-pink-400 via-purple-500 to-pink-300 text-transparent bg-clip-text"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Empowering Businesses with Autonomous AI
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          className="text-base text-gray-300 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          We design <span className="text-cyan-400">intelligent systems</span> that think, learn, and act — crafted to{" "}
          <span className="text-purple-400">streamline your workflows</span>,{" "}
          <span className="text-yellow-400">boost efficiency</span>, and{" "}
          <span className="text-purple-400">unlock exponential growth</span>. Whether it's{" "}
          <span className="text-yellow-400">smart agents</span> or{" "}
          <span className="text-purple-400">custom automation</span>, we turn AI into real business results — fast,
          scalable, and reliable.
        </motion.p>

        {/* Buttons with animation */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black font-semibold px-4 py-2 border-2 rounded-md shadow-md hover:bg-gray-100 transition duration-300"
          >
            Book a Demo
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-white hover:underline transition duration-300 hover:text-purple-500 dark:hover:text-purple-300"
          >
            About More →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;


