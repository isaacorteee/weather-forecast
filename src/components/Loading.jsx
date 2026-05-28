function Loading() {
  return (
    <div className="h-screen flex items-center justify-center bg-[#020617]">
      <div className="relative">
        
        <div className="w-32 h-32 rounded-full border border-white/10" />

        <div className="absolute inset-0 rounded-full border-t-2 border-cyan-300 animate-spin" />

        <div className="absolute inset-4 rounded-full border border-white/5" />

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white/70 tracking-[0.3em] text-xs uppercase">
            Loading
          </span>
        </div>
      </div>
    </div>
  );
}

export default Loading;