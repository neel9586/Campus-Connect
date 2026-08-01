import React from 'react';

const SkeletonLoader = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 w-full flex flex-col gap-12 animate-pulse text-left">
      {/* Header Skeleton */}
      <div className="flex flex-col gap-4 border-b border-slate-200 dark:border-slate-850 pb-8">
        <div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded-full" />
        <div className="h-10 w-2/3 md:w-1/3 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
        <div className="h-4 w-3/4 md:w-1/2 bg-slate-200 dark:bg-slate-800 rounded-full mt-2" />
      </div>

      {/* Grid Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="rounded-3xl border border-slate-200 dark:border-slate-850 p-6 flex flex-col gap-5 min-h-[300px]"
          >
            <div className="w-full h-48 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
            <div className="h-6 w-3/4 bg-slate-200 dark:bg-slate-850 rounded-xl" />
            <div className="h-4 w-full bg-slate-200 dark:bg-slate-850 rounded-lg" />
            <div className="h-4 w-5/6 bg-slate-200 dark:bg-slate-855 rounded-lg" />
            <div className="h-8 w-24 bg-slate-200 dark:bg-slate-800 rounded-full mt-auto" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkeletonLoader;
