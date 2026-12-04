'use client';

import { RESUME_URL } from '../../../lib/constants';

export default function AboutCollageSection() {
  return (
    <div className="relative w-full aspect-[762/720] rounded-2xl overflow-hidden shadow-sm dark:shadow-lg border border-zinc-200/80 dark:border-white/10 bg-[#f7f7f8] dark:bg-[#0D0F15] select-none group/canvas transition-colors">
      <img
        src="/assets/collage-elements/grid_bg.webp"
        alt="Grid Background"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0 invert opacity-40 mix-blend-multiply dark:invert-0 dark:opacity-100 dark:mix-blend-normal transition-all"
      />

      <a
        href={RESUME_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="resume-btn absolute top-3.5 right-3.5 px-3 py-1 sm:px-5 sm:py-1.5 rounded-full border border-zinc-300 dark:border-white/40 bg-white dark:bg-[#0D0F15] text-zinc-900 dark:text-white font-urbanist text-[11px] sm:text-sm font-medium tracking-tight italic active:scale-95 cursor-pointer shadow-sm dark:shadow-lg z-50 transition-transform inline-flex items-center justify-center"
      >
        My Resume
      </a>

      <div className="group/card absolute top-[21.94%] left-[32.28%] w-[35.43%] h-[52.78%] bg-white dark:bg-[#1D1D1D] border border-zinc-200 dark:border-[#404040] rounded-lg flex flex-col items-center overflow-hidden z-10 shadow-xl dark:shadow-2xl cursor-pointer transition-all duration-500 ease-out hover:scale-[1.03] hover:border-zinc-400 dark:hover:border-white/40 hover:shadow-[0_25px_55px_rgba(0,0,0,0.18)] dark:hover:shadow-[0_30px_70px_rgba(0,0,0,0.9)]">
        <div className="w-full px-[4%] pt-[4%] pb-[2%] flex items-center justify-center">
          <img
            src="/assets/collage-elements/hello_world_text.webp"
            alt="hello world!"
            className="w-full h-auto block select-none invert opacity-90 dark:invert-0 dark:opacity-100"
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
              <img
                src="/assets/collage-elements/speech_bubble_card.webp"
                alt="Speech Bubble"
                className="hidden dark:block w-full h-auto drop-shadow-2xl"
              />
              <div className="dark:hidden w-full aspect-[460/212] rounded-[7%] bg-white border border-zinc-200/90 shadow-[0_12px_28px_rgba(0,0,0,0.12)] px-[7%] py-[6%] flex flex-col justify-between">
                <p
                  className="text-zinc-900 text-[clamp(8px,1.9vw,15px)] leading-[1.15] font-semibold tracking-tight"
                  style={{ fontFamily: "var(--font-caveat), cursive" }}
                >
                  Love great tech or cats ? let&apos;s chat about it i would love to know more
                </p>
                <div className="flex flex-col items-center gap-[2px] pb-[1%]">
                  <div className="flex items-center gap-[5%]">
                    <span className="w-[1em] h-[1em] rounded-full bg-[#22c55e] text-white inline-flex items-center justify-center shrink-0 text-[clamp(7px,1.5vw,12px)]">
                      <svg viewBox="0 0 24 24" className="w-[65%] h-[65%] fill-current" aria-hidden="true">
                        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.22-1.63a11.9 11.9 0 0 0 5.84 1.5h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.19-1.24-6.19-3.51-8.43zm-8.46 18.37h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.69.97.99-3.6-.24-.37a9.89 9.89 0 0 1-1.52-5.3c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.91 7.02c0 5.47-4.46 9.92-9.97 9.92zm5.44-7.43c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
                      </svg>
                    </span>
                    <span className="text-[#16a34a] font-sans font-semibold text-[clamp(7px,1.5vw,12px)] tracking-tight whitespace-nowrap">
                      Send &ldquo;hi&rdquo; on WhatsApp
                    </span>
                  </div>
                  <span className="text-zinc-500 font-sans text-[clamp(5px,0.95vw,8px)] whitespace-nowrap">
                    promise i&apos;ll reply faster than Claude
                  </span>
                </div>
              </div>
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
