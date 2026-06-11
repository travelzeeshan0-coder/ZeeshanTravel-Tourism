"use client";

import { useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function WhatsAppButton() {
  const [showOptions, setShowOptions] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-50 items-end">
      {/* Call Numbers Choice */}
      <AnimatePresence>
        {showOptions && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex flex-col gap-3 mb-2 items-end"
          >
          <a
            href="tel:+8801908702364"
            className="bg-blue-600 text-white px-5 py-3 rounded-full shadow-xl flex items-center gap-2 hover:bg-blue-700 transition-all text-sm font-bold whitespace-nowrap"
          >
            <Phone size={18} /> +880 1908 702364
          </a>
          <a
            href="tel:+8801908019964"
            className="bg-blue-600 text-white px-5 py-3 rounded-full shadow-xl flex items-center gap-2 hover:bg-blue-700 transition-all text-sm font-bold whitespace-nowrap"
          >
            <Phone size={18} /> +880 1908 019964
          </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Call Button */}
      <button
        onClick={() => setShowOptions(!showOptions)}
        className="bg-blue-700 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 flex items-center justify-center"
        title="Call Options"
      >
        {showOptions ? <X size={32} /> : <Phone size={32} />}
      </button>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/8801908019964"
        className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl group hover:scale-110 transition-transform active:scale-95 flex items-center justify-center relative"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 group-hover:hidden" />
        <MessageCircle size={32} />
      </a>
    </div>
  );
}