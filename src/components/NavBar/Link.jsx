import classNames from "classnames";

export default function Link({ link, title, icon, sidebar }) {
  return (
    <a
      href={link}
      className={classNames(
        "flex items-center",
        sidebar
          ? "flex-row-reverse gap-[5px] text-xl justify-end py-2.5 px-[15px] rounded-[5px] transition-all duration-300 hover:bg-[#f1f1f1]"
          : "transition-all duration-300 hover:text-orange-400"
      )}
    >
      {icon && <img src={icon} alt={title} className="mr-[5px] w-5" />}
      {title}
    </a>
  );
}
