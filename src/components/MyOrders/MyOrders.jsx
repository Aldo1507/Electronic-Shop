import { useData } from "../../hooks/useData";
import Table from "../../Share/Table";
import MyOrderSkeleton from "./MyOrderSkeleton";

export default function MyOrders() {
  const { data, error, isLoading } = useData("/order");

  const getOrderProducts = (order) =>
    order.products.map((p) => `${p.product.title}(${p.quantity}), `);

  return (
    <section className="flex items-center justify-center w-1/2 mx-auto my-0 py-8 px-12">
      {error && (
        <p className="text-sm text-red-500 text-center">{error.message}</p>
      )}
      {isLoading ? (
        <MyOrderSkeleton />
      ) : (
        <Table headings={["Order", "Products", "Total", "Status"]}>
          <tbody className="h-[50px] text-center">
            {data.map((o, index) => (
              <tr
                className="h-[50px] text-center even:bg-[#f5f5f5] "
                key={index}
              >
                <td>{index + 1}</td>
                <td>{getOrderProducts(o)}</td>
                <td>${o.total.toFixed(2)}</td>
                <td>{o.status}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </section>
  );
}
