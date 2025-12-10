export default function SkeletonCard() {
  return (
    <div className="rounded-2xl p-6 bg-white/6 animate-pulse">
      <div className="w-20 h-20 bg-white/10 rounded-full mx-auto" />
      <div className="h-4 bg-white/10 rounded mt-4 mx-auto w-28" />
      <div className="h-3 bg-white/10 rounded mt-2 mx-auto w-36" />
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="h-12 bg-white/10 rounded" />
        <div className="h-12 bg-white/10 rounded" />
      </div>
      <div className="mt-6 h-3 bg-white/10 rounded" />
    </div>
  );
}
