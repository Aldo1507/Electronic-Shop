import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function ProductDetailsSkeleton() {
  return (
    <>
      <div className="flex items-center">
        <div className="flex flex-col flex-wrap gap-3.5 p-2 m-4">
          <Skeleton width={80} height={80} count={4} />
        </div>

        <Skeleton width={550} height={550} />
      </div>

      <div className="w-[35%] py-4 px-6">
        <h1 className="text-[32px] mb-4">
          <Skeleton height={40} />
        </h1>
        <p className="leading-[1.4] mb-4">
          <Skeleton count={5} />
        </p>
        <p className="text-2xl font-semibold mb-4">
          <Skeleton width={120} height={40} />
        </p>

        <Skeleton width={120} height={40} />
        <div className="flex items-center text-xl font-bold mt-[5px] mb-4 gap-[30px]">
          <Skeleton circle width={30} height={30} />
          <Skeleton className="mx-10 text-center" width={30} height={30} />
          <Skeleton circle width={30} height={30} />
        </div>

        <Skeleton width={150} height={40} />
      </div>
    </>
  );
}
