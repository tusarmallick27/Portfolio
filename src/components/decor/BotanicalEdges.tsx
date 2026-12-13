import { motion } from 'motion/react';

export function BotanicalEdges() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle breathing burgundy studio glow behind the hero */}
      <motion.div
        animate={{ opacity: [0.82, 1, 0.82], scale: [1, 1.03, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="editorial-wine-glow absolute -top-20 left-1/2 h-[680px] w-[1120px] -translate-x-1/2"
      />

      {/* Left-edge deep crimson floral cluster */}
      <motion.svg
        viewBox="0 0 260 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{ y: [0, -10, 0], rotate: [0, 1.2, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[16%] -left-24 h-[340px] w-[170px] opacity-15 dark:opacity-30 sm:-left-20 sm:h-[400px] sm:w-[200px] md:opacity-20 dark:md:opacity-45 xl:left-0 xl:h-[440px] xl:w-[220px] xl:opacity-25 dark:xl:opacity-60"
      >
        <defs>
          <radialGradient id="petal-left-1" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#8C1D35" stopOpacity="0.88" />
            <stop offset="65%" stopColor="#3E0C17" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#080505" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="petal-left-2" cx="40%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#A52D45" stopOpacity="0.72" />
            <stop offset="70%" stopColor="#2B0911" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#080505" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M-10 175C45 145 108 168 122 214C135 256 96 305 32 308C-24 310 -35 202 -10 175Z"
          fill="url(#petal-left-1)"
        />
        <path
          d="M14 128C68 112 118 148 112 192C106 236 46 250 4 218C-26 196 -26 140 14 128Z"
          fill="url(#petal-left-2)"
        />
        <path
          d="M-4 248C56 236 116 270 112 318C108 366 38 394 -12 356C-44 332 -36 256 -4 248Z"
          fill="url(#petal-left-1)"
        />
        <path
          d="M28 210C74 198 110 226 104 264C98 302 44 316 14 288C-10 266 -4 220 28 210Z"
          fill="url(#petal-left-2)"
        />
        <path
          d="M12 330C54 328 84 360 72 396C60 432 8 442 -16 408C-36 380 -18 332 12 330Z"
          fill="url(#petal-left-2)"
        />
      </motion.svg>

      {/* Right-edge deep crimson floral cluster */}
      <motion.svg
        viewBox="0 0 260 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{ y: [0, 10, 0], rotate: [0, -1.2, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute top-[18%] -right-24 h-[340px] w-[170px] opacity-15 dark:opacity-30 sm:-right-20 sm:h-[400px] sm:w-[200px] md:opacity-20 dark:md:opacity-45 xl:right-0 xl:h-[440px] xl:w-[220px] xl:opacity-25 dark:xl:opacity-60"
      >
        <defs>
          <radialGradient id="petal-right-1" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#8C1D35" stopOpacity="0.88" />
            <stop offset="65%" stopColor="#3E0C17" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#080505" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="petal-right-2" cx="60%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#A52D45" stopOpacity="0.72" />
            <stop offset="70%" stopColor="#2B0911" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#080505" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M270 175C215 145 152 168 138 214C125 256 164 305 228 308C284 310 295 202 270 175Z"
          fill="url(#petal-right-1)"
        />
        <path
          d="M246 128C192 112 142 148 148 192C154 236 214 250 256 218C286 196 286 140 246 128Z"
          fill="url(#petal-right-2)"
        />
        <path
          d="M264 248C204 236 144 270 148 318C152 366 222 394 272 356C304 332 296 256 264 248Z"
          fill="url(#petal-right-1)"
        />
        <path
          d="M232 210C186 198 150 226 156 264C162 302 216 316 246 288C270 266 264 220 232 210Z"
          fill="url(#petal-right-2)"
        />
      </motion.svg>

      {/* Bottom-left subtle burgundy petal */}
      <motion.svg
        viewBox="0 0 220 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="absolute bottom-0 -left-14 h-[190px] w-[160px] opacity-15 dark:opacity-25 md:opacity-20 dark:md:opacity-35 xl:left-0 xl:h-[240px] xl:w-[200px] xl:opacity-25 dark:xl:opacity-50"
      >
        <defs>
          <radialGradient id="petal-bottom-left" cx="45%" cy="60%" r="60%">
            <stop offset="0%" stopColor="#942038" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#2A0810" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#080505" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M-15 110C48 92 112 132 106 188C100 244 28 272 -24 236C-58 212 -52 122 -15 110Z"
          fill="url(#petal-bottom-left)"
        />
      </motion.svg>

      {/* Bottom-right subtle burgundy petal */}
      <motion.svg
        viewBox="0 0 220 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute right-0 bottom-0 h-[190px] w-[160px] opacity-15 dark:opacity-25 md:opacity-20 dark:md:opacity-35 xl:h-[240px] xl:w-[200px] xl:opacity-25 dark:xl:opacity-50"
      >
        <defs>
          <radialGradient id="petal-bottom-right" cx="55%" cy="60%" r="60%">
            <stop offset="0%" stopColor="#942038" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#2A0810" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#080505" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M235 110C172 92 108 132 114 188C120 244 192 272 244 236C278 212 272 122 235 110Z"
          fill="url(#petal-bottom-right)"
        />
      </motion.svg>
    </div>
  );
}
