'use client';

import LazyVideo from './ui/LazyVideo';

interface PhoneMockupProps {
  videoUrl: string;
  title?: string;
  loop?: boolean;
  onEnded?: () => void;
}

export default function PhoneMockup({
  videoUrl,
  title = 'Mobile App Preview',
  loop = true,
  onEnded,
}: PhoneMockupProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Warm Coral Ambient Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-52 h-80 sm:w-64 sm:h-96 rounded-full bg-coral/30 blur-3xl -z-10"
      />

      {/* Responsive Matte Charcoal Phone Frame */}
      <div className="relative w-[208px] h-[424px] sm:w-[238px] sm:h-[486px] lg:w-[264px] lg:h-[538px] 2xl:w-[296px] 2xl:h-[602px] bg-gradient-to-br from-[#1C1C1F] to-[#0B0B0C] rounded-[36px] sm:rounded-[42px] lg:rounded-[46px] shadow-[0_24px_60px_rgba(11,11,12,0.28)] p-2.5 sm:p-3 border-[3px] border-[#2A2A2E]">
        {/* Dynamic Camera Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 sm:w-28 lg:w-32 h-5 sm:h-6 lg:h-7 bg-[#0B0B0C] rounded-b-2xl lg:rounded-b-3xl z-20 flex items-center justify-center gap-1.5 sm:gap-2">
          <div className="w-1.5 h-1.5 bg-[#2A2A2E] rounded-full" />
          <div className="w-9 sm:w-12 h-1 sm:h-1.5 bg-[#1F1F23] rounded-full" />
          <div className="w-1.5 h-1.5 bg-[#2A2A2E] rounded-full" />
        </div>

        {/* Screen */}
        <div className="relative w-full h-full bg-black rounded-[30px] sm:rounded-[36px] lg:rounded-[42px] overflow-hidden">
          <LazyVideo
            src={videoUrl}
            alt={title}
            sizes="(max-width: 640px) 440px, 600px"
            className="w-full h-full object-contain bg-black"
            loop={loop}
            onEnded={onEnded}
          />

          {/* Subtle Screen Glare */}
          <div className="absolute inset-0 z-20 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Hardware Side Buttons */}
        <div className="absolute -right-[3px] top-20 sm:top-24 w-[3px] h-10 sm:h-12 bg-[#2A2A2E] rounded-l" />
        <div className="absolute -left-[3px] top-24 sm:top-28 w-[3px] h-7 sm:h-8 bg-[#2A2A2E] rounded-r" />
        <div className="absolute -left-[3px] top-36 sm:top-40 w-[3px] h-7 sm:h-8 bg-[#2A2A2E] rounded-r" />

        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 sm:w-28 lg:w-32 h-1 bg-white/30 rounded-full z-20" />
      </div>
    </div>
  );
}
