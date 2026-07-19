export default function SkeletonLoader({ type = 'card', count = 1 }) {
  const shimmer = 'animate-pulse bg-dark-card rounded-xl';

  if (type === 'card') {
    return (
      <>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="space-y-4 p-6">
            <div className={`${shimmer} h-48 w-full`} />
            <div className={`${shimmer} h-4 w-3/4`} />
            <div className={`${shimmer} h-4 w-1/2`} />
          </div>
        ))}
      </>
    );
  }

  if (type === 'text') {
    return (
      <div className="space-y-3">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className={`${shimmer} h-4`}
            style={{ width: `${80 - i * 10}%` }}
          />
        ))}
      </div>
    );
  }

  if (type === 'hero') {
    return (
      <div className="space-y-6">
        <div className={`${shimmer} h-16 w-3/4 mx-auto`} />
        <div className={`${shimmer} h-8 w-1/2 mx-auto`} />
        <div className="flex gap-4 justify-center">
          <div className={`${shimmer} h-12 w-40`} />
          <div className={`${shimmer} h-12 w-40`} />
        </div>
      </div>
    );
  }

  return null;
}
