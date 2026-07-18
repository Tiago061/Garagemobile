import React from 'react';

export const ProductSkeleton: React.FC = () => {
  return (
    <div className="bg-[#172A35] border border-[#58788B]/20 p-2 animate-pulse flex flex-col gap-2">
      <div className="w-full aspect-[3/4] bg-[#58788B]/30 relative overflow-hidden" />
      <div className="h-3 bg-[#58788B]/40 w-3/4 rounded-none mt-1" />
      <div className="h-2 bg-[#58788B]/20 w-1/2 rounded-none" />
      <div className="flex justify-between items-center mt-2">
        <div className="h-4 bg-[#58788B]/40 w-1/3 rounded-none" />
        <div className="w-8 h-8 bg-[#58788B]/30" />
      </div>
    </div>
  );
};

export const SkeletonGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-3 px-4 py-6">
      <ProductSkeleton />
      <ProductSkeleton />
      <ProductSkeleton />
      <ProductSkeleton />
    </div>
  );
};
