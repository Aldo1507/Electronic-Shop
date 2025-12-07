import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function MyOrderSkeleton() {
  return (
    <section className="flex items-center flex-col">
      <Skeleton width={700} height={200} />
    </section>
  );
}
