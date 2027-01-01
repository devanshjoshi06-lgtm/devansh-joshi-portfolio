import React from 'react';

interface SoftwareLogoProps {
  code: string;
  size?: 'sm' | 'md';
  title?: string;
}

/**
 * Crisp Adobe Creative Cloud & CorelDRAW style app icon tiles.
 */
export const SoftwareLogo: React.FC<SoftwareLogoProps> = ({ code, size = 'sm', title }) => {
  const dims = size === 'sm' ? 'size-9 rounded-xl text-[13px]' : 'size-12 rounded-xl text-base';

  switch (code) {
    case 'Ps':
      return (
        <div
          title={title || 'Adobe Photoshop'}
          className={`${dims} relative flex items-center justify-center font-bold tracking-tight shadow-md transition-transform duration-200 hover:scale-110 select-none`}
          style={{
            fontFamily: "'Satoshi', ui-sans-serif, system-ui, sans-serif",
            backgroundColor: '#001E36',
            color: '#31A8FF',
            border: '1.5px solid rgba(49, 168, 255, 0.55)',
          }}
        >
          Ps
        </div>
      );

    case 'Ai':
      return (
        <div
          title={title || 'Adobe Illustrator'}
          className={`${dims} relative flex items-center justify-center font-bold tracking-tight shadow-md transition-transform duration-200 hover:scale-110 select-none`}
          style={{
            fontFamily: "'Satoshi', ui-sans-serif, system-ui, sans-serif",
            backgroundColor: '#330000',
            color: '#FF9A00',
            border: '1.5px solid rgba(255, 154, 0, 0.55)',
          }}
        >
          Ai
        </div>
      );

    case 'Id':
      return (
        <div
          title={title || 'Adobe InDesign'}
          className={`${dims} relative flex items-center justify-center font-bold tracking-tight shadow-md transition-transform duration-200 hover:scale-110 select-none`}
          style={{
            fontFamily: "'Satoshi', ui-sans-serif, system-ui, sans-serif",
            backgroundColor: '#49021F',
            color: '#FF3366',
            border: '1.5px solid rgba(255, 51, 102, 0.55)',
          }}
        >
          Id
        </div>
      );

    case 'Lr':
      return (
        <div
          title={title || 'Adobe Lightroom'}
          className={`${dims} relative flex items-center justify-center font-bold tracking-tight shadow-md transition-transform duration-200 hover:scale-110 select-none`}
          style={{
            fontFamily: "'Satoshi', ui-sans-serif, system-ui, sans-serif",
            backgroundColor: '#001E36',
            color: '#31A8FF',
            border: '1.5px solid rgba(49, 168, 255, 0.55)',
          }}
        >
          Lr
        </div>
      );

    case 'Cdr':
      return (
        <div
          title={title || 'CorelDRAW'}
          className={`${dims} relative flex items-center justify-center shadow-md transition-transform duration-200 hover:scale-110 select-none`}
          style={{
            backgroundColor: '#0B3517',
            color: '#4ADE80',
            border: '1.5px solid rgba(74, 222, 128, 0.55)',
          }}
        >
          {/* CorelDRAW Pen Nib + Balloon Tip Vector Mark */}
          <svg
            viewBox="0 0 24 24"
            className={size === 'sm' ? 'size-5' : 'size-6'}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2L17 9.5C18.5 11.8 16.5 15 14 16.5L12 21L10 16.5C7.5 15 5.5 11.8 7 9.5L12 2Z" fill="#4ADE80" fillOpacity="0.22" />
            <line x1="12" y1="2" x2="12" y2="11" />
            <circle cx="12" cy="11.5" r="1.4" fill="currentColor" />
            <path d="M8.5 19.5H15.5" />
          </svg>
        </div>
      );

    case 'PPT':
      return (
        <div
          title={title || 'Microsoft PowerPoint'}
          className={`${dims} relative flex items-center justify-center font-bold tracking-tight shadow-md transition-transform duration-200 hover:scale-110 select-none`}
          style={{
            fontFamily: "'Satoshi', ui-sans-serif, system-ui, sans-serif",
            backgroundColor: '#3B110B',
            color: '#F97316',
            border: '1.5px solid rgba(249, 115, 22, 0.55)',
          }}
        >
          <span className={size === 'sm' ? 'text-[11px]' : 'text-sm'}>PPT</span>
        </div>
      );

    default:
      return (
        <div
          className={`${dims} relative flex items-center justify-center font-bold bg-disc/15 text-disc border border-disc/40`}
          style={{ fontFamily: "'Satoshi', ui-sans-serif, system-ui, sans-serif" }}
        >
          {code}
        </div>
      );
  }
};
