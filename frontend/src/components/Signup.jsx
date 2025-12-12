import React from "react";
import { Link } from "react-router-dom";
import Login from "./Login";  // <-- you must import Login
import { useForm } from "react-hook-form"

const Signup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => console.log(data)

  return (
    <>
      <div className="flex h-screen items-center justify-center">
        <div
          id="my_modal_3"
          className="border-[2px] shadow-md p-5 rounded-md relative w-[450px]"
        >

          {/* CLOSE BUTTON FIXED */}
          <form method="dialog">
            <Link to="/">
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                ✕
              </button>
            </Link>
          </form>

          <h3 className="font-bold text-lg">Hello!</h3>

          {/* MAIN FORM */}
          <form onSubmit={handleSubmit(onSubmit)}>

            <div className="mt-4 space-y-2">
              <span>Name</span>
              <br />
              <input
                type="text"
                placeholder="enter your name"
                className="w-full px-3 py-1 border rounded-md outline-none"
                {...register("name", { required: true })}
              />
              {errors.name && (
                <span className="text-red-500 text-sm">
                  enter your name here
                </span>
              )}
            </div>

            {/* Email */}
            <div className="mt-4 space-y-2">
              <span>Email</span>
              <br />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-1 border rounded-md outline-none"
                {...register("email", { required: true })}
              />
              {errors.email && (
                <span className="text-red-500 text-sm">
                  This field is required
                </span>
              )}
            </div>

            {/* Password */}
            <div className="mt-4 space-y-2">
              <span>Password</span>
              <br />
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-3 py-1 border rounded-md outline-none"
                {...register("password", { required: true })}
              />
              {errors.password && (
                <span className="text-red-500 text-sm">
                  This field is required
                </span>
              )}
            </div>

            {/* Buttons */}
            <div className="flex justify-around mt-4">
              <button className="bg-pink-400 text-white rounded-md px-3 py-1 hover:bg-pink-800 duration-200">
                Signup
              </button>

              <p>
                have account?{" "}
                <Link
                  to="/"
                  className="underline text-blue-500"
                >
                  login
                </Link>
              </p>
            </div>

          </form>

        </div>
      </div>
    </>
  );
};

export default Signup;
