import Link from "../NavBar/Link";
import { useData } from "../../hooks/useData";
import config from "../../config.json";
import SideBarCategorySkeleton from "./SideBarCategorySkeleton";

export default function SideBarCategory() {
  const { data, error, isLoading } = useData("/category");

  return (
    <aside className="bg-white py-2.5 px-5 rounded-xl h-[83vh] shadow-[0_3px_8px_rgba(0,0,0,0.24)]">
      <h2 className="text-[26px] mb-[15px] font-bold">Category</h2>

      <div>
        {error && (
          <div className="text-center text-sm text-red-600 mt-0.5">
            <span>{error.message}</span>
          </div>
        )}

        {isLoading ? (
          <SideBarCategorySkeleton />
        ) : (
          <>
            <Link title="All Products" link={`/products`} sidebar />
            {data &&
              data.map((c) => (
                <Link
                  key={c._id}
                  title={c.name}
                  link={`/products?category=${c.name}`}
                  icon={`${config.backendUrl}/category/${c.image}`}
                  sidebar
                />
              ))}
          </>
        )}
      </div>
    </aside>
  );
}
