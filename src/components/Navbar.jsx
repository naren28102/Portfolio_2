import React, { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";


import {
  Navbar as MTNavbar,
  Button,
  IconButton,
  Typography,
} from "@material-tailwind/react";

import {
  HomeIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  WrenchScrewdriverIcon,
  Bars3Icon,
  XMarkIcon,
  PhoneIcon,
} from "@heroicons/react/24/solid";

import { motion, AnimatePresence } from "framer-motion";

// Nav Menu Items
const NAV_MENU = [
  { name: "Home", icon: HomeIcon, href: "#home" },
  { name: "Skills", icon: WrenchScrewdriverIcon, href: "#skills" },
  { name: "Experience", icon: AcademicCapIcon, href: "#experience" },
  { name: "Project", icon: BriefcaseIcon, href: "#project" },
  { name: "Contact", icon: PhoneIcon, href: "#contact" },
];

// Motion Variants
const menuItemVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 20 } },
};

const mobileMenuVariants = {
  hidden: { opacity: 0, scaleY: 0, originY: 0 },
  visible: { opacity: 1, scaleY: 1, originY: 0, transition: { staggerChildren: 0.05, type: "spring", stiffness: 300, damping: 25 } },
};

const mobileItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 25 } },
};

// NavItem Component
function NavItem({ children, href = "#", onClick }) {
  return (
    <motion.li whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      <a
        href={href}
        onClick={onClick}
        className="flex items-center gap-2 font-medium text-gray-800 dark:text-gray-100"
      >
        {children}
      </a>
    </motion.li>
  );
}

// Navbar Component
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll & Resize Effects
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onResize = () => window.innerWidth >= 960 && setOpen(false);

    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="fixed top-4 left-0 right-0 z-50 mx-auto max-w-7xl px-4">
      <MTNavbar className="bg-transparent border-0 px-6 py-3 shadow-none relative">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Typography className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            {"<Narendran k />"}
          </Typography>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex gap-8">
            {NAV_MENU.map(({ name, icon: Icon, href }) => (
              <motion.div key={name} variants={menuItemVariants}>
                <NavItem href={href}>
                  <Icon className="h-4 w-4 text-gray-600 dark:text-gray-200" />
                  {name}
                </NavItem>
              </motion.div>
            ))}
          </ul>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <ThemeToggle />
            <Button className="bg-gray-900 text-white rounded-xl dark:bg-white dark:text-black">
              Connect
            </Button>
          </div>

          {/* Mobile Toggle */}
          <IconButton
            variant="text"
            className="lg:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <XMarkIcon className="h-6" /> : <Bars3Icon className="h-6" />}
          </IconButton>
        </div>
      </MTNavbar>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="absolute top-20 left-1/2 -translate-x-1/2 w-[90%] bg-white dark:bg-gray-900 shadow-lg rounded-2xl overflow-hidden z-50 p-4"
          >
            <ul className="flex flex-col gap-4">
              {NAV_MENU.map(({ name, icon: Icon, href }) => (
                <motion.li key={name} variants={mobileItemVariants}>
                  <NavItem href={href} onClick={() => setOpen(false)}>
                    <Icon className="h-5 w-5" />
                    {name}
                  </NavItem>
                </motion.li>
              ))}
            </ul>

            {/* Connect Button */}
            <div className="mt-4">
              <Button
                className="bg-gray-900 text-white w-full rounded-xl dark:bg-white dark:text-black"
                onClick={() => setOpen(false)}
              >
                Connect
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
