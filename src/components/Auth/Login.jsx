import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import { login } from "../../services/userServices";
import { useState } from "react";
import spinner from "../../assets/loading-spinner.gif";

const schema = z.object({
  email: z.email({ message: "Email is required" }).min(1),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters long." }),
});

export default function Login() {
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
      await login(formData);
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
        className="w-[30%] px-12 py-8 mt-8 bg-white"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h2 className="text-[40px] mb-[30px] text-center">Login Form</h2>
        <div>
          <div className="flex flex-col mb-5">
            <label className="text-lg font-semibold mb-[3px]" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="h-[35px] px-2 text-[17px] font-medium outline-none border-2 border-[#e1e1e1] rounded-[5px]"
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
              type="password"
              id="password"
              className="h-[35px] px-2 text-[17px] font-medium outline-none border-2 border-[#e1e1e1] rounded-[5px]"
              placeholder="Enter your password"
              {...register("password")}
            />
            {errors.password && (
              <span className="text-sm text-red-600 mt-0.5">
                {errors.password.message}
              </span>
            )}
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
        </div>

        <div className="text-center">
          <span>
            Dont have an account ?{" "}
            <a className="text-[#3b38f8]" href="/signup">
              Click here to Register
            </a>
          </span>
        </div>
      </form>
    </section>
  );
}
