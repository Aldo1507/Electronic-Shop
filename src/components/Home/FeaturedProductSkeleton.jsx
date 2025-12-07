import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function FeaturedProductsSkeleton() {
  return (
    <div className="flex items-center justify-evenly mb-[60px]">
      <Skeleton width={250} height={330} />
      <Skeleton width={250} height={330} />
      <Skeleton width={250} height={330} />
    </div>
  );
}
