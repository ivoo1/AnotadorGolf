import React from 'react';

export default function TopAppBar({ title = "The Clubhouse", subtitle, avatarSrc }) {
  const defaultAvatar = "https://lh3.googleusercontent.com/aida-public/AB6AXuAx-RViEGf7LSMjyA33dDoGHi72mv-MS4RD4QLIyIFm8DWXlr5m1tQraLdQd1fBPyEihtj8-I2jvPH4zNITm6Ftx70zT15l8_0JawfO1dR0I6l7Z0oRp3aNW7lzCrAbGVeiBsQ1GRfNCwqfA6cjz9l7lVpzJBVDrmn-zFcY70AqUYx5ymG6A9w_O18febFiBTJvsuwzx5dq39rSCODhpI-vooeQTdfRRxT1j3AEodZN0_R-VnVl_a4Uy83Kel3GxEQ1K0wwcgddWlw";

  return (
    <header className="fixed top-0 w-full z-50 bg-emerald-50/80 dark:bg-zinc-950/80 backdrop-blur-md">
      <div className="flex justify-between items-center px-6 py-4 w-full">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden border border-emerald-900/10 active:scale-95 duration-200 transition-opacity hover:opacity-80">
            <img 
              className="w-full h-full object-cover" 
              alt="User Profile" 
              src={avatarSrc || defaultAvatar}
            />
          </div>
          <div>
            {subtitle && <span className="block text-[10px] text-emerald-700 font-bold uppercase tracking-wider leading-tight">{subtitle}</span>}
            <h1 className="font-['Space_Grotesk'] font-bold tracking-tight text-emerald-900 dark:text-emerald-50 text-xl italic leading-tight">
              {title}
            </h1>
          </div>
        </div>
        <button className="text-emerald-900 active:scale-95 duration-200 transition-opacity hover:opacity-80">
          <span className="material-symbols-outlined">settings</span>
        </button>
      </div>
      <div className="bg-gradient-to-b from-emerald-50 to-transparent h-2"></div>
    </header>
  );
}
