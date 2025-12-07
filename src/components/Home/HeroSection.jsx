export default function HeroSection({ title, subtitle, link, image, blue }) {
  return (
    <div>
      <section
        className={
          blue
            ? "grid grid-cols-2 h-[500px] bg-[#00006c] text-white px-[60px]"
            : "grid grid-cols-2 h-[500px] text-white px-[60px] bg-[#000]"
        }
      >
        <div className="flex items-center flex-col justify-center">
          <h2 className="text-[45px] font-bold mb-3.5">{title}</h2>
          <p className="text-xl mb-8 w-4/5 text-center">{subtitle}</p>
          <a
            className="border-2 border-white rounded-[10px] py-2.5 px-[15px] transition-all duration-300 hover:bg-white hover:text-black hover:-translate-y-[5px] active:translate-y-[5px]"
            href={link}
          >
            Buy Now
          </a>
        </div>
        <div className="flex items-center flex-col justify-center">
          <img
            className="h-[480px] transition-all duration-300 hover:scale-[1.04]"
            src={image}
            alt={title}
          />
        </div>
      </section>
    </div>
  );
}
