'use client';

import { RESUME_URL } from '../../../lib/constants';

export default function AboutCollageSection() {
  return (
    <div className="keep-dark relative w-full aspect-[762/720] rounded-2xl overflow-hidden shadow-lg bg-[#0D0F15] select-none group/canvas">
      <img
        src="/assets/collage-elements/grid_bg.webp"
        alt="Grid Background"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
      />

      <a
        href={RESUME_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="resume-btn absolute top-3.5 right-3.5 px-3 py-1 sm:px-5 sm:py-1.5 rounded-full border border-white/40 bg-[#0D0F15] text-white font-urbanist text-[11px] sm:text-sm font-medium tracking-tight italic active:scale-95 cursor-pointer shadow-lg z-50 transition-transform inline-flex items-center justify-center"
      >
        My Resume
      </a>

      <div className="group/card absolute top-[21.94%] left-[32.28%] w-[35.43%] h-[52.78%] bg-[#1D1D1D] border border-[#404040] rounded-lg flex flex-col items-center overflow-hidden z-10 shadow-2xl cursor-pointer transition-all duration-500 ease-out hover:scale-[1.03] hover:border-white/40 hover:shadow-[0_30px_70px_rgba(0,0,0,0.9)]">
        <div className="w-full px-[4%] pt-[4%] pb-[2%] flex items-center justify-center">
          <img
            src="/assets/collage-elements/hello_world_text.webp"
            alt="hello world!"
            className="w-full h-auto block select-none"
          />
        </div>

        <div className="w-full flex-1 overflow-hidden">
          <img
            src="/assets/collage-elements/sayan_portrait.webp"
            alt="Sayan Ghosh"
            className="w-full h-full object-cover object-top block transition-transform duration-700 ease-out group-hover/card:scale-105"
          />
        </div>
      </div>

      <div className="absolute inset-0 z-20 pointer-events-none">
        <div
          className="absolute top-[10.14%] left-[17.45%] w-[4.99%] pointer-events-auto cursor-pointer transition-all duration-300 hover:scale-[1.3] hover:-rotate-12"
          title="Cat Sticker"
        >
          <img src="/assets/collage-elements/cat.webp" alt="Cat" className="w-full h-auto drop-shadow-xl" />
        </div>

        <div
          className="absolute top-[17.64%] left-[17.98%] w-[3.94%] pointer-events-auto cursor-pointer transition-all duration-300 hover:scale-[1.3] hover:rotate-45"
          title="Soccer Ball"
        >
          <img src="/assets/collage-elements/soccerball.webp" alt="Soccer Ball" className="w-full h-auto drop-shadow-xl" />
        </div>

        <div className="group/left-cluster absolute top-[51.67%] left-[10.63%] w-[28.35%] h-[30.5%] z-20 pointer-events-auto cursor-pointer">
          <div className="group/whatsapp-card absolute top-0 left-0 w-full h-[62%] z-20 pointer-events-auto cursor-pointer">
            <div className="w-full mt-[6.4%] transition-all duration-300 ease-out group-hover/left-cluster:scale-[1.02] group-hover/whatsapp-card:!scale-[1.06] group-hover/whatsapp-card:!-translate-y-2.5 group-hover/whatsapp-card:!rotate-2 group-hover/whatsapp-card:!drop-shadow-[0_20px_35px_rgba(46,213,115,0.4)]">
              <img src="/assets/collage-elements/speech_bubble_card.webp" alt="Speech Bubble" className="w-full h-auto drop-shadow-2xl" />
            </div>

            <div
              className="absolute top-0 left-[3.7%] w-[13.9%] z-30 -rotate-[8deg] transition-all duration-300 origin-bottom-right group-hover/left-cluster:scale-[1.2] group-hover/left-cluster:-rotate-12 group-hover/whatsapp-card:!scale-[1.65] group-hover/whatsapp-card:!-rotate-[35deg] group-hover/whatsapp-card:!-translate-y-3.5 group-hover/whatsapp-card:!-translate-x-1"
              title="Pushpin"
            >
              <img src="/assets/collage-elements/pushpin.webp" alt="Pushpin" className="w-full h-auto drop-shadow-md" />
            </div>
          </div>

          <div
            className="absolute top-[51.0%] left-[23.1%] w-[39.3%] z-20 -rotate-[12deg] transition-all duration-300 group-hover/left-cluster:rotate-[6deg] group-hover/left-cluster:scale-110 hover:!rotate-[12deg] hover:!scale-125 hover:!z-50"
            title="Guitar Polaroid"
          >
            <img src="/assets/collage-elements/guitar_polaroid.webp" alt="Playing Guitar" className="w-full h-auto drop-shadow-2xl" />
          </div>
        </div>

        <div className="group/photo-stack">
          <div className="group/cat-photo absolute top-[22.22%] left-[62.40%] w-[15.95%] h-[20.8%] z-[25] pointer-events-auto cursor-pointer">
            <div
              className="w-[61.7%] mt-[41.8%] -rotate-[12deg] transition-all duration-300 group-hover/photo-stack:-rotate-3 group-hover/cat-photo:!rotate-[6deg] group-hover/cat-photo:!scale-125 group-hover/cat-photo:!z-50"
              title="Cat on Laptop"
            >
              <img src="/assets/collage-elements/cat_laptop_polaroid.webp" alt="Cat Laptop" className="w-full h-auto drop-shadow-2xl" />
            </div>

            <div
              className="absolute top-0 right-0 w-[24.7%] z-30 -rotate-[8deg] transition-all duration-300 origin-bottom-left group-hover/photo-stack:translate-x-1 group-hover/photo-stack:rotate-[15deg] group-hover/cat-photo:!scale-[1.4] group-hover/cat-photo:!rotate-[45deg]"
              title="Paperclip"
            >
              <img src="/assets/collage-elements/paperclip.webp" alt="Paperclip" className="w-full h-auto drop-shadow" />
            </div>
          </div>

          <div
            className="absolute top-[23.19%] left-[69.80%] w-[11.15%] z-[25] rotate-[12deg] transition-all duration-300 pointer-events-auto cursor-pointer group-hover/photo-stack:rotate-[6deg] hover:!-rotate-[6deg] hover:!scale-125 hover:!z-50"
            title="Mountain View"
          >
            <img src="/assets/collage-elements/mountain_polaroid.webp" alt="Mountain View" className="w-full h-auto drop-shadow-2xl" />
          </div>

          <div
            className="absolute top-[35.11%] left-[74.67%] w-[11.81%] z-30 -rotate-[2deg] transition-all duration-300 pointer-events-auto cursor-pointer group-hover/photo-stack:rotate-[8deg] hover:!rotate-[12deg] hover:!scale-125 hover:!z-50"
            title="Food Dish"
          >
            <img src="/assets/collage-elements/food_polaroid.webp" alt="Food Dish" className="w-full h-auto drop-shadow-2xl" />
          </div>
        </div>

        <div
          className="absolute top-[74.31%] left-[74.93%] w-[4.07%] z-30 rotate-[15deg] pointer-events-auto cursor-pointer transition-all duration-300 ease-out hover:scale-[1.6] hover:-rotate-[15deg] hover:-translate-y-2 hover:drop-shadow-2xl"
          title="Cookie"
        >
          <img src="/assets/collage-elements/cookie.webp" alt="Cookie" className="w-full h-auto drop-shadow-lg" />
        </div>

        <div
          className="absolute top-[75.83%] left-[67.06%] w-[9.84%] z-20 rotate-[15deg] pointer-events-auto cursor-pointer transition-all duration-300 ease-out hover:scale-[1.3] hover:rotate-0 hover:-translate-y-2.5 hover:drop-shadow-2xl"
          title="Coffee Cup"
        >
          <img src="/assets/collage-elements/coffee_cup.webp" alt="Coffee Cup" className="w-full h-auto drop-shadow-2xl" />
        </div>
      </div>

      <a
        href="https://wa.me/919339740537"
        target="_blank"
        rel="noopener noreferrer"
        title="Send 'hi' on WhatsApp"
        className="absolute top-[54.86%] left-[10.63%] w-[28.35%] h-[14.3%] cursor-pointer z-40 rounded-xl"
      >
        <span className="sr-only">Send &quot;hi&quot; on WhatsApp</span>
      </a>
    </div>
  );
}
