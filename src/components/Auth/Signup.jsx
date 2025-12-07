import { useForm } from "react-hook-form";
import user from "../../assets/user.jpg";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { useState } from "react";
import { signup } from "../../services/userServices";
import spinner from "../../assets/loading-spinner.gif";

const schema = z
  .object({
    name: z
      .string()
      .min(3, { message: "Name must be at least 3 characters long." }),
    email: z.email({ message: "Email is required." }).min(1),
    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters long." }),
    confirmPassword: z.string(),
    deliveryAddress: z
      .string()
      .min(15, { message: "Address must be at least 15 characters long." }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Confirm password must be the same as password",
    path: ["confirmPassword"],
  });

export default function Signup() {
  const [profilePic, setProfilePic] = useState("");
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (formData) => {
    try {
      setIsLoading(true);
      await signup(formData, profilePic);
      setIsLoading(false);
      window.location = "/";
    } catch (error) {
      console.log(error.response);

      if (error.response && error.response.status === 400) {
        setFormError(error.response.data.message);
        setIsLoading(false);
      }
    }
  };

  return (
    <section className="flex items-center justify-center">
      <form
        className="w-2/5 py-8 px-12 mt-8 bg-white"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h2 className="text-[40px] mb-[30px] text-center">SignUp Form</h2>

        <div className="flex flex-col items-center">
          <div className="w-[120px] h-[120px] rounded-full overflow-hidden mb-[15px]">
            <img
              src={profilePic ? URL.createObjectURL(profilePic) : user}
              id="file-ip-1-preview"
            />
          </div>
          <label
            htmlFor="file-ip-1"
            className="inline-block py-2.5 px-5 mb-5 text-center bg-[#3b38f8] text-white text-[15px] uppercase font-medium rounded-[5px] cursor-pointer w-fit"
          >
            Upload Image
          </label>
          <input
            type="file"
            id="file-ip-1"
            className="hidden"
            onChange={(e) => setProfilePic(e.target.files[0])}
          />
        </div>

        <div className="w-full grid grid-cols-2 gap-5">
          <div className="flex flex-col mb-5">
            <label className="text-lg font-semibold mb-[3px]" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              className="h-[35px] px-2 text-[17px] font-medium outline-none border-2 border-[#e1e1e1] rounded-[5px]"
              type="text"
              placeholder="Enter your name"
              {...register("name")}
            />
            {errors.name && (
              <span className="text-sm text-red-600 mt-0.5">
                {errors.name.message}
              </span>
            )}
          </div>

          <div className="flex flex-col mb-5">
            <label className="text-lg font-semibold mb-[3px]" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              className="h-[35px] px-2 text-[17px] font-medium outline-none border-2 border-[#e1e1e1] rounded-[5px]"
              type="email"
              placeholder="Enter your email address"
              {...register("email")}
            />
            {errors.email && (
              <span className="text-sm text-red-600 mt-0.5">
                {errors.email.message}
              </span>
            )}
          </div>

          <div className="flex flex-col mb-5">
            <label
              className="text-lg font-semibold mb-[3px]"
              htmlFor="password"
            >
              Password
            </label>
            <input
              id="password"
              className="h-[35px] px-2 text-[17px] font-medium outline-none border-2 border-[#e1e1e1] rounded-[5px]"
              type="password"
              placeholder="Enter your password"
              {...register("password")}
            />
            {errors.password && (
              <span className="text-sm text-red-600 mt-0.5">
                {errors.password.message}
              </span>
            )}
          </div>

          <div className="flex flex-col mb-5">
            <label
              className="text-lg font-semibold mb-[3px]"
              htmlFor="confirmPassword"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              className="h-[35px] px-2 text-[17px] font-medium outline-none border-2 border-[#e1e1e1] rounded-[5px]"
              type="password"
              placeholder="Enter confirm password"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <span className="text-sm text-red-600 mt-0.5">
                {errors.confirmPassword.message}
              </span>
            )}
          </div>

          <div className="flex flex-col mb-5 col-span-2">
            <label className="text-lg font-semibold mb-[3px]" htmlFor="address">
              Delivery Address
            </label>
            <textarea
              id="address"
              className="text-[17px] font-medium h-[120px] resize-none py-1 px-2 outline-none border-2 border-[#e1e1e1] rounded-[5px]"
              placeholder="Enter delivery address"
              {...register("deliveryAddress")}
            />
            {errors.deliveryAddress && (
              <span className="text-sm text-red-600 mt-0.5">
                {errors.deliveryAddress.message}
              </span>
            )}
          </div>
        </div>

        {formError && (
          <span className="text-sm text-red-600 mt-0.5">{formError}</span>
        )}

        {isLoading ? (
          <div className="my-[30px] mx-auto w-[30px]">
            <img src={spinner} alt="Loading spinner" />
          </div>
        ) : (
          <button
            type="submit"
            className="h-10 w-full mt-[25px] mb-2.5 bg-[#3b38f8] text-white rounded-[5px] cursor-pointer"
          >
            Submit
          </button>
        )}
        <div className="text-center">
          <span>
            Already have an account ?{" "}
            <a className="text-[#3b38f8]" href="/login">
              Click here to Login
            </a>
          </span>
        </div>
      </form>
    </section>
  );
}
