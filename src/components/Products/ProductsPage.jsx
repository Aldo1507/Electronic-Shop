import ProductsList from "./ProductList";
import SideBarCategory from "./SideBarCategory";

export default function ProductsPage() {
  return (
    <div className="grid grid-cols-[1fr_4fr] p-5 gap-5">
      <SideBarCategory />
      <ProductsList />
    </div>
  );
}
