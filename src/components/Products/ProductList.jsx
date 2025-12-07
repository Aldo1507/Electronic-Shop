import ProductCard from "./ProductsCard";
import ProductListSkeleton from "./ProductListSkeleton";
import { useData } from "../../hooks/useData";
import { useSearchParams } from "react-router";
import Pagination from "../../Share/Pagination";
import { useEffect, useState } from "react";

export default function ProductsList() {
  const [sortBy, setSortBy] = useState("");
  const [sortedProducts, setSortedProducts] = useState([]);

  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category");
  const page = searchParams.get("page");
  const search = searchParams.get("search");

  const { data, error, isLoading } = useData(
    `/products`,
    {
      params: {
        search,
        category,
        page,
      },
    },
    [category, page, search]
  );

  const handlePageChange = (page) => {
    const params = Object.fromEntries([...searchParams]);
    setSearchParams({ ...params, page: page });
  };

  useEffect(() => {
    if (data && data.products) {
      const products = [...data.products];
      if (sortBy === "price-asc") {
        setSortedProducts(products.sort((a, b) => a.price - b.price));
      } else if (sortBy === "price-desc") {
        setSortedProducts(products.sort((a, b) => b.price - a.price));
      } else if (sortBy === "best") {
        setSortedProducts(
          products.sort((a, b) => b.reviews.rate - a.reviews.rate)
        );
      } else {
        setSortedProducts(products);
      }
    }
  }, [sortBy, data]);

  return (
    <section className="p-2.5 pl-[30px]">
      <header className="flex items-center justify-between mb-5">
        <h2 className="text-[26px] font-bold">Products</h2>
        <span>{category && `Filtered by "${category}"`}</span>
        <span>{search && `Results for "${search}"`}</span>
        <select
          name="sort"
          className="text-lg font-medium px-[5px] h-[35px] border-none outline-none rounded-[5px]"
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="new">Newest</option>
          <option value="price-asc">Price ASC</option>
          <option value="price-desc">Price DESC</option>
          <option value="best">Highest Rate</option>
        </select>
      </header>

      {error && (
        <div className="text-center text-sm text-red-600 mt-0.5">
          <span>{error.message}</span>
        </div>
      )}

      {isLoading ? (
        <ProductListSkeleton />
      ) : (
        <div className="grid grid-cols-4 gap-y-5">
          {sortedProducts &&
            sortedProducts.map((p) => <ProductCard p={p} key={p._id} />)}
        </div>
      )}

      {data && (
        <Pagination
          handleClick={handlePageChange}
          totalProducts={data.totalProducts}
          postPerPage={data.postPerPage}
          currentPage={data.currentPage}
          totalPages={data.totalPages}
        />
      )}
    </section>
  );
}
