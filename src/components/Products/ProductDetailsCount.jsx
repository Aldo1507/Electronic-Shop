import useCartContext from "../../hooks/useCart";

export default function ProductDetailsCount({
  stock,
  count,
  setCount,
  productId,
}) {
  const { updateAmount } = useCartContext();

  return (
    <div className="flex items-center my-4">
      <button
        disabled={count === 1}
        onClick={() =>
          productId ? updateAmount("decrease", productId) : setCount(count - 1)
        }
        className="w-[35px] h-[35px] text-[25px] bg-[#ff8848] text-white border-none outline-none rounded-full cursor-pointer disabled:bg-[#ff884882]"
      >
        -
      </button>
      <p className="flex items-center w-2.5 justify-center my-0 mx-10 text-center">
        {count}
      </p>
      <button
        disabled={count === stock}
        onClick={() =>
          productId ? updateAmount("increase", productId) : setCount(count + 1)
        }
        className="w-[35px] h-[35px] text-[25px] bg-[#ff8848] text-white border-none outline-none rounded-full cursor-pointer disabled:bg-[#ff884882]"
      >
        +
      </button>
    </div>
  );
}
