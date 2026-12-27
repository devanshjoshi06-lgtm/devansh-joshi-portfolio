import React from 'react';
import { person } from '../content';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'size-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5.016L2 22l5.156-1.344c1.484.813 3.156 1.25 4.875 1.25 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2.016 1.438-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.328-5.109-4.453-5.266-4.656-.156-.203-1.266-1.672-1.266-3.188s.797-2.266 1.078-2.578c.281-.313.609-.391.813-.391.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.156.328-.313.5-.156.172-.328.391-.469.531-.156.156-.328.328-.141.656.188.328.828 1.375 1.781 2.219 1.219 1.094 2.25 1.438 2.578 1.594.328.156.516.141.703-.078.188-.219.813-.953 1.031-1.281.219-.328.438-.266.734-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.797-.172 1.5z" />
  </svg>
);

export const WhatsAppFloatingButton: React.FC = () => {
  return (
    <a
      href={person.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Devansh Joshi on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-5 right-4 sm:right-5 z-[95] flex size-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#22c35e] active:scale-95"
    >
      {/* Hover label pill on desktop */}
      <span className="pointer-events-none absolute right-13 hidden md:inline-flex whitespace-nowrap rounded-full border border-line/80 bg-field/95 px-3 py-1 font-mono text-[11px] font-bold text-ink opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:opacity-100 group-hover:-translate-x-0.5">
        Chat on WhatsApp
      </span>

      {/* Live online dot */}
      <span className="absolute -top-0.5 -right-0.5 flex size-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
        <span className="relative inline-flex size-3 rounded-full bg-[#25D366] border border-page" />
      </span>

      <WhatsAppIcon className="size-5.5" />
    </a>
  );
};
