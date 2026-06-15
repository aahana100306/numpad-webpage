function RadarBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">

      <div
        className="
          absolute
          top-1/2
          left-1/2
          w-[1200px]
          h-[1200px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          radar-sweep
        "
      />

    </div>
  );
}

export default RadarBackground;