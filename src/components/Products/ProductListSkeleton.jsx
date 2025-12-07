import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function ProductListSkeleton() {
  return (
    <div className="grid grid-cols-4 gap-y-5">
      <Skeleton width={250} height={330} />
      <Skeleton width={250} height={330} />
      <Skeleton width={250} height={330} />
      <Skeleton width={250} height={330} />
      <Skeleton width={250} height={330} />
      <Skeleton width={250} height={330} />
      <Skeleton width={250} height={330} />
      <Skeleton width={250} height={330} />
    </div>
  );
}
