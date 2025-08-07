import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  User,
  Lightbulb,
  FolderSearch,
  FileText,
  GraduationCap,
  Phone,
} from "lucide-react";
import { ModeToggle } from "./mode-toggle";

type NavItem = {
  name: string;
  url: string;
  icon: React.ElementType;
};

export default function TubelightNavbar() {
  const navItems: NavItem[] = [
    { name: "Home", url: "#home", icon: Home },
    { name: "About Us", url: "#about", icon: User },
    { name: "Solutions", url: "#solutions", icon: Lightbulb },
    { name: "Use Cases", url: "#usecases", icon: FolderSearch },
    { name: "Case Studies", url: "#case-studies", icon: FileText },
    { name: "Learn AI", url: "#learn-ai", icon: GraduationCap },
    { name: "Contact Us", url: "#contact", icon: Phone },
  ];

  const [activeTab, setActiveTab] = useState(navItems[0].name);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Top Logo & Mode Toggle */}
      <div className="fixed top-4 left-4 right-4 z-50">
        <div className="absolute top-4 left-4 mb-6">
          <p className="text-[0.7rem] w-[10rem] font-semibold text-white">
            Digital <br /> Alchemist Labs
          </p>
        </div>
        <div className="absolute top-4 right-4">
          <ModeToggle />
        </div>
      </div>

      {/* Tubelight Navbar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="fixed bottom-0 sm:top-0 left-1/2 -translate-x-1/2 z-50 mb-6 sm:pt-6"
      >
        <div className="flex items-center gap-2 bg-white/80 dark:bg-white/5 border border-black/10 dark:border-white/10 backdrop-blur-lg py-1 px-2 rounded-full shadow-lg overflow-x-auto max-w-[95vw]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;

            return (
              <a
                key={item.name}
                href={item.url}
                onClick={() => setActiveTab(item.name)}
                className={`relative cursor-pointer text-sm whitespace-nowrap font-medium px-4 py-2 rounded-full transition-colors ${
                  isActive
                    ? "text-black dark:text-white"
                    : "text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white"
                }`}
              >
                <span className="hidden md:inline">{item.name}</span>
                <span className="md:hidden">
                  <Icon size={18} strokeWidth={2.5} />
                </span>

                {isActive && (
                  <motion.div
                    layoutId="highlight"
                    className="absolute inset-0 rounded-full bg-white dark:bg-white/10 z-[-1]"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                    }}
                  >
                    {/* Glow Effect */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-1 bg-cyan-300 rounded-full">
                      <div className="absolute w-12 h-6 bg-indigo-500 rounded-full blur-md -top-2 -left-2 opacity-70" />
                      <div className="absolute w-8 h-6 bg-indigo-500 rounded-full blur-md -top-1" />
                      <div className="absolute w-4 h-4 bg-indigo-500 rounded-full blur-sm top-0 left-2" />
                    </div>
                  </motion.div>
                )}
              </a>
            );
          })}
        </div>
      </motion.div>
    </>
  );
}
