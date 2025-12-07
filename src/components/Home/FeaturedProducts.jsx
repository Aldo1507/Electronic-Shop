import ProductCard from "../Products/ProductsCard";
import FeaturedProductsSkeleton from "./FeaturedProductSkeleton";
import { useData } from "../../hooks/useData";
import useUserContext from "../../hooks/useUser";

export default function FeaturedProducts() {
  const { user } = useUserContext();

  const { data, error, isLoading } = useData("/products/featured");

  return (
    <section className="mt-[60px]">
      <h2 className="text-5xl text-center mb-[60px]">Featured Products</h2>
      {error && (
        <div className="text-center text-sm text-red-600 mt-0.5">
          <span>{error.message}</span>
        </div>
      )}

      {isLoading ? (
        <FeaturedProductsSkeleton />
      ) : (
        <div className="flex items-center justify-evenly mb-[60px]">
          {data &&
            data.map((fp) => <ProductCard p={fp} user={user} key={fp._id} />)}
        </div>
      )}
    </section>
  );
}
