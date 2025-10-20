"use client";

import React, { useState } from "react";
import PropTypes from "prop-types";
import clsx from "clsx";

const SignInSignUp = (props) => {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div
      className={clsx(
        "min-h-screen flex items-center  justify-center",
        "bg-linear-120 from-blue-900 via-blue-700 to-blue-500",
        "relative p-8"
      )}
    >
      <div className={clsx("absolute top-0 left-0 w-full h-full")}>
        <div
          className={clsx(
            "absolute top-[10%] left-[15%]",
            "w-80 aspect-square rounded-ful",
            "bg-radial from-yellow-400/40 to-transparent ",
            "blur-3xl animate-pulse-slow"
          )}
        ></div>

        <div
          className={clsx(
            "absolute bottom-[20%] right-[10%]",
            "w-80 aspect-square rounded-ful",
            "bg-radial from-yellow-400/40 to-transparent ",
            "blur-3xl ",
            "animation-delay-2000  animate-pulse-slow"
          )}
        ></div>

        <div
          className={clsx(
            "absolute  top-[45%] left-[50%] -translate-x-1/2 ",
            "w-80 aspect-square rounded-ful",
            "bg-radial from-yellow-400/40 to-transparent ",
            "blur-3xl ",
            "animation-delay-3000  animate-pulse-slow"
          )}
        ></div>
      </div>

      <div
        className={clsx(
          "@container relative max-w-md w-full p-8 ",
          " shadow-[0_20px_50px_rgba(0,_29,_61,_0.7)] ",
          "rounded-2xl backdrop-blur-xl",
          " border border-blue-800/50",
          "bg-blue-950/30 ",
          "animate-fade-in"
        )}
      >
        <div className="absolute inset-0 bg-gradient-t-br from-blue-800/20 to-transparent rounded-2xl"></div>

        <div className="relative">
          <h2 className="text-3xl font-extrabold text-yellow-300 text-center mb-2 tracking-tight">
            {isSignUp ? "Create Account" : "Welcome Back"}
          </h2>

          <p className="text-blue-200 text-center mb-8">
            {isSignUp
              ? "Join our community today"
              : "Sign in to continue your journey"}
          </p>

          <form>
            {isSignUp && (
              <div className="group">
                <input
                  type="text"
                  placeholder="Full Name"
                  className={clsx(
                    "w-full p-4",
                    "bg-blue-900/30",
                    "border border-blue-700/50",
                    " text-white placeholder-blue-300/50 ",
                    "transition-all  rounded-xl",
                    "outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-transparent "
                  )}
                />
              </div>
            )}

            <div className="group">
              <input
                type="email"
                placeholder="Email Address"
                className={clsx(
                  "w-full p-4",
                  "bg-blue-900/30",
                  "border border-blue-700/50",
                  " text-white placeholder-blue-300/50 ",
                  "transition-all  rounded-xl",
                  "outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-transparent "
                )}
              />
            </div>

            <div className="group">
              <input
                type="password"
                placeholder="Password"
                className={clsx(
                  "w-full p-4",
                  "bg-blue-900/30",
                  "border border-blue-700/50",
                  " text-white placeholder-blue-300/50 ",
                  "transition-all  rounded-xl",
                  "outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-transparent "
                )}
              />
            </div>
            <button
              className={clsx(
                "group w-full p-4 mt-6 relative cursor-pointer",
                "bg-gradient-to-r from-yellow-500 to-yellow-400",
                "text-blue-950  font-bold ",
                "rounded-xl shadow-lg overflow-hidden",
                "transform transform-style-3d ",
                "hover:-translate-y-.5 hover:shadow-yellow-400/40",
                "hover:scale-105 hover:translate-z-20 transition-all duration-300"
              )}
            >
              <span className="relative z-10 pointer-events-none">
                {isSignUp ? "Create Account" : "Sign In"}
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></span>
            </button>
          </form>

          <p className="mt-8 text-blue-200/80 text-center">
            {isSignUp ? "Already have an account?" : "Don’t have an account?"}
            <span
              className="text-yellow-300 font-bold cursor-pointer hover:text-yellow-400 ml-1 transition-colors"
              onClick={() => setIsSignUp(!isSignUp)}
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </span>
          </p>

          <div className="mt-8 pt-6 border-t border-blue-800/30">
            <p className="text-blue-200/70 text-center text-sm mb-4">
              Or continue with
            </p>
            <div className="flex justify-center space-x-2">
              <button className="p-2 cursor-pointer bg-blue-900/40 rounded-lg hover:bg-blue-800/50 transition-colors text-yellow-400 hover:text-yellow-300">
                <img className="w-8" src="/icons/icons8-google-96.png" />
              </button>

              <button className="p-2 cursor-pointer bg-blue-900/40 rounded-lg hover:bg-blue-800/50 transition-colors text-yellow-400 hover:text-yellow-300">
                <img className="w-8" src="/icons/icons8-facebook-96.png" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignInSignUp;
