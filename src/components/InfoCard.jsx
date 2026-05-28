import { motion } from "framer-motion";

function InfoCard({ title, value, icon }) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{ duration: 0.25 }}
      className="
        relative
        overflow-hidden
        rounded-[32px]
        border border-white/10
        bg-gradient-to-br from-white/[0.08] to-white/[0.02]
        backdrop-blur-3xl
        p-6
        shadow-[0_10px_50px_rgba(0,0,0,0.35)]
        min-h-[170px]
        flex
        flex-col
        justify-between
      "
    >
      {/* brilho */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.10] via-transparent to-transparent pointer-events-none" />

      {/* glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 blur-3xl rounded-full" />

      <div className="flex flex-col items-center justify-center gap-3 z-10">
        <p className="text-white/40 uppercase tracking-[0.2em] text-[11px] font-medium">
          {title}
        </p>

        <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center backdrop-blur-xl shadow-lg">
          {icon}
        </div>
      </div>

      <div className="z-10 mt-6 flex items-center justify-center flex-1">
  <h2 className="text-3xl md:text-4xl font-extralight tracking-tight text-white text-center break-words leading-none">
    {value}
  </h2>
</div>
    </motion.div>
  );
}

export default InfoCard;