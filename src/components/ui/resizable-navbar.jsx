"use client";
import { cn } from "../../lib/utils";
import { IconMenu2, IconX } from "@tabler/icons-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";

import React, { useRef, useState } from "react";

export const Navbar = ({ children, className }) => {
  const ref = useRef(null);
  const { scrollY } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 100) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  });

  return (
    <motion.div
      ref={ref}
      className={cn("sticky inset-x-0 top-3 z-40 w-full px-4 sm:px-6 lg:px-8", className)}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child, { visible })
          : child,
      )}
    </motion.div>
  );
};

export const NavBody = ({ children, className, visible }) => {
  return (
    <motion.div
      animate={{
        maxWidth: visible ? "56rem" : "72rem",
        y: visible ? 8 : 0,
        boxShadow: visible
          ? "0 18px 50px rgba(0, 0, 0, 0.7), 0 0 36px rgba(255, 30, 138, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.16)"
          : "0 10px 34px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 32,
      }}
      className={cn(
        "relative z-[60] mx-auto hidden w-full rounded-full px-3 py-2 backdrop-blur-2xl lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const NavItems = ({ items, className, onItemClick, activeLink }) => {
  const [hovered, setHovered] = useState(null);

  return (
    <motion.div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 text-xs font-semibold sm:text-[13px] lg:flex",
        className,
      )}
    >
      {items.map((item, idx) => {
        const isActive = activeLink === item.link;
        return (
          <a
            onMouseEnter={() => setHovered(idx)}
            onClick={(e) => {
              if (onItemClick) {
                e.preventDefault();
                onItemClick(item, e);
              }
            }}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "relative flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 transition-colors duration-200",
              isActive ? "text-white" : "text-white/65 hover:text-white",
            )}
            key={`link-${idx}`}
            href={item.link}
          >
            {isActive && (
              <motion.div
                layoutId="active-nav"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 h-full w-full rounded-full border border-[#ff1e8a]/65 bg-gradient-to-r from-[#ff1e8a]/28 via-[#d946ef]/20 to-[#7c3aed]/28 shadow-[0_0_18px_rgba(255,30,138,0.28)]"
              />
            )}
            {hovered === idx && !isActive && (
              <motion.div
                layoutId="hovered"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="absolute inset-0 h-full w-full rounded-full border border-white/10 bg-white/[0.08]"
              />
            )}
            {isActive && (
              <span
                aria-hidden="true"
                className="relative z-20 h-1.5 w-1.5 rounded-full bg-[#ff1e8a] shadow-[0_0_8px_#ff1e8a]"
              />
            )}
            <span className="relative z-20">{item.name}</span>
          </a>
        );
      })}
    </motion.div>
  );
};

export const MobileNav = ({ children, className, visible }) => {
  return (
    <motion.div
      animate={{
        y: visible ? 8 : 0,
        boxShadow: visible
          ? "0 14px 40px rgba(0, 0, 0, 0.65), 0 0 28px rgba(168, 85, 247, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.14)"
          : "0 8px 28px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 32,
      }}
      className={cn(
        "relative z-50 mx-auto flex w-full flex-col items-center justify-between rounded-full px-3.5 py-2 backdrop-blur-2xl lg:hidden",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const MobileNavHeader = ({ children, className }) => {
  return (
    <div
      className={cn(
        "flex w-full flex-row items-center justify-between",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const MobileNavMenu = ({ children, className, isOpen }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={cn(
            "absolute inset-x-0 top-16 z-50 flex w-full flex-col items-start justify-start gap-4 rounded-lg bg-white px-4 py-8 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] dark:bg-neutral-950",
            className,
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MobileNavToggle = ({ isOpen, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={isOpen}
      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-white"
    >
      {isOpen ? <IconX size={18} /> : <IconMenu2 size={18} />}
    </button>
  );
};

export const NavbarLogo = () => {
  return (
    <a
      href="#"
      className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-sm font-normal text-black"
    >
      <img
        src="https://assets.aceternity.com/logo-dark.png"
        alt="logo"
        width={30}
        height={30}
      />
      <span className="font-medium text-black dark:text-white">Startup</span>
    </a>
  );
};

export const NavbarButton = ({
  href,
  as: Tag = "a",
  children,
  className,
  variant = "primary",
  ...props
}) => {
  const baseStyles =
    "px-4 py-2 rounded-md bg-white button bg-white text-black text-sm font-bold relative cursor-pointer hover:-translate-y-0.5 transition duration-200 inline-block text-center";

  const variantStyles = {
    primary:
      "shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]",
    secondary: "bg-transparent shadow-none dark:text-white",
    dark: "bg-black text-white shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]",
    gradient:
      "bg-gradient-to-b from-blue-500 to-blue-700 text-white shadow-[0px_2px_0px_0px_rgba(255,255,255,0.3)_inset]",
  };

  return (
    <Tag
      href={href || undefined}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Tag>
  );
};
