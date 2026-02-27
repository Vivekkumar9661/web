"use client";
import React from "react";

const Footer = () => {
  return (
    <div className="relative z-10 text-center py-6 text-sm text-zinc-500 bg-black border-b border-white/10">
      &copy; {new Date().getFullYear()} Web Clon | Anonymous Video/Voice chat
    </div>
  );
};

export default Footer;
