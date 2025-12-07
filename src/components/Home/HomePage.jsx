import HeroSection from "./HeroSection";
import iPhone from "../../assets/iphone-14-pro.png";
import mac from "../../assets/mac-system-cut.jfif";
import FeaturedProducts from "./FeaturedProducts";
import useUserContext from "../../hooks/useUser";

export default function HomePage() {
  const { user } = useUserContext();
  return (
    <div>
      <HeroSection
        title="Buy iPhone 14 Pro"
        subtitle="Experience the power of the latest iPhone 14 with our most Pro camera ever."
        link={user ? "/products/687a74cdc42b86f72c84efa9" : "/login"}
        image={iPhone}
        blue
      />
      <FeaturedProducts />
      <HeroSection
        title="Build the ultimate setup"
        subtitle="You can add Studio Display and colour-matched Magic accessories to your bag after configure you Mac mini."
        link={user ? "/products/687a74cdc42b86f72c84efb1" : "/login"}
        image={mac}
      />
    </div>
  );
}
