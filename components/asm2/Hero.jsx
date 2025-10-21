"use client";

import ThemeToggle from "@/theme/ThemeToggle";
import { useTheme } from "@/theme/useTheme";
import clsx from "clsx";
import { BookText, CodeXml, Copy, Star, StarHalf, Sun } from "lucide-react";
import React from "react";

const TopLeftBackgroundColor = () => {
  const { theme, changeTheme, themes, isDark } = useTheme();

  return (
    <div className="absolute inset-0 -z-10">
      <div
        className={clsx(
          "absolute top-0 -left-1/4",
          "h-1/2 w-1/2",
          "rounded-full opacity-20 blur-3xl",
          isDark ? "bg-amber-500" : "bg-amber-400",
        )}
      ></div>
    </div>
  );
};

const BottomLeftBlock = () => {
  return (
    <div className="absolute bottom-8 left-8 hidden animate-bounce md:block lg:bottom-10 lg:left-10">
      <div className="text-xm flex items-center rounded-lg bg-neutral-900 px-2.5 py-1.5 text-white shadow-lg lg:text-sm">
        <i className="mr-1 text-amber-500"></i> Responsive
      </div>
    </div>
  );
};

const TopRightBlock = () => {
  return (
    <div className="absolute top-16 right-[15%] hidden animate-bounce delay-300 md:block lg:top-20 lg:right-[20%]">
      <div className="text-xm flex items-center rounded-lg bg-neutral-900 px-2.5 py-1.5 text-white shadow-lg lg:text-sm">
        <i className="mr-1 text-amber-500"></i> Accessible
      </div>
    </div>
  );
};

const Hero = () => {
  const { theme, changeTheme, themes, isDark } = useTheme();

  return (
    <div className="relative isolate min-h-screen">
      <ThemeToggle className="absolute right-10" />

      <TopLeftBackgroundColor />

      <BottomLeftBlock />

      <TopRightBlock />

      <div className="container mx-auto px-6 py-20 md:py-24 lg:py-28 xl:py-32">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-12 xl:gap-16">
          <div className="flex flex-1 flex-col gap-6 lg:gap-7">
            <div className="space-y-4 lg:space-y-5">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-indigo-900 px-2 py-0.5 text-xs font-medium text-amber-400">
                  NEW
                </span>

                <h2
                  className={clsx(
                    "rounded-full px-3 py-1.5 text-sm font-medium",
                    "text-amber-400 backdrop-blur-sm lg:px-4 lg:py-2",
                    "inline-flex items-center justify-center gap-2",
                    "border border-neutral-800/50 bg-neutral-900",
                  )}
                >
                  <CodeXml size={18} />
                  <span>Next Generation Design System</span>
                </h2>
              </div>

              <h1 className="text-foreground text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl xl:text-7xl">
                <span className="mb-1 block">Design</span>
                <span className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                  Without Limits
                </span>
              </h1>

              <p className="text-foreground max-w-2xl text-base font-light lg:text-lg">
                Elevate your web projects with our streamlined design system
                powered by the latest Tailwind CSS v4. Create stunning user
                experiences with state-of-the-art theme switching.
              </p>

              <div className="flex items-center gap-3">
                <div className="h-px w-12 bg-neutral-300"></div>
                <p className="text-xs font-medium tracking-widest text-neutral-500 uppercase">
                  Transition seamlessly
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:gap-4">
                <button
                  className={clsx(
                    "group flex items-center rounded-lg lg:px-7 lg:py-3.5",
                    "px-6 py-3 font-medium text-white shadow-lg",

                    isDark
                      ? "bg-amber-500 text-neutral-900 hover:bg-amber-600 hover:shadow-amber-500/20"
                      : "bg-neutral-900 transition hover:bg-black hover:shadow-neutral-900/20",
                  )}
                >
                  <CodeXml className="mr-2 text-lg transition-transform group-hover:rotate-12 lg:mr-3 lg:text-xl" />
                  <span>Start Coding</span>
                </button>

                <button
                  className={clsx(
                    "group flex items-center rounded-lg lg:px-7 lg:py-3.5",
                    "text-foreground px-6 py-3 font-medium shadow-lg",

                    isDark
                      ? "bg-neutral-700 hover:bg-amber-600 hover:shadow-amber-500/20"
                      : "border-neutral-300 bg-neutral-100 transition hover:bg-neutral-200",
                  )}
                >
                  <BookText className="mr-2 text-lg transition-transform group-hover:rotate-12 lg:mr-3 lg:text-xl" />
                  <span>Documentation</span>
                </button>
              </div>

              <div className="flex flex-col gap-5 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center lg:pt-7 dark:border-neutral-800">
                <div className="flex -space-x-3">
                  <img
                    src="https://randomuser.me/api/portraits/women/21.jpg"
                    alt="User"
                    className={clsx(
                      "h-9 w-9 rounded-full border-2 object-cover lg:h-10 lg:w-10",
                      isDark ? "border-neutral-900" : "border-white",
                    )}
                  />

                  <img
                    src="https://randomuser.me/api/portraits/men/12.jpg"
                    alt="User"
                    className={clsx(
                      "h-9 w-9 rounded-full border-2 object-cover lg:h-10 lg:w-10",
                      isDark ? "border-neutral-900" : "border-white",
                    )}
                  />

                  <img
                    src="https://randomuser.me/api/portraits/women/24.jpg"
                    alt="User"
                    className={clsx(
                      "h-9 w-9 rounded-full border-2 object-cover lg:h-10 lg:w-10",
                      isDark ? "border-neutral-900" : "border-white",
                    )}
                  />

                  <span
                    className={clsx(
                      "flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-medium text-white lg:h-10 lg:w-10",
                      isDark
                        ? "border-neutral-900 bg-amber-500 text-neutral-900"
                        : "border-white bg-neutral-900",
                    )}
                  >
                    +5K
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center">
                    <Star size={20} className="fill-amber-500 text-amber-500" />
                    <Star size={20} className="fill-amber-500 text-amber-500" />
                    <Star size={20} className="fill-amber-500 text-amber-500" />
                    <Star size={20} className="fill-amber-500 text-amber-500" />
                    <StarHalf
                      size={20}
                      className="fill-amber-500 text-amber-500"
                    />

                    <span
                      className={clsx(
                        "ml-1 text-sm",
                        isDark ? "text-neutral-400" : "text-neutral-600",
                      )}
                    >
                      4.8/5
                    </span>
                  </div>

                  <p
                    className={clsx(
                      "ml-1 text-sm",
                      isDark ? "text-neutral-400" : "text-neutral-600",
                    )}
                  >
                    {`Trusted by `}
                    <span
                      className={clsx(
                        "font-bold",
                        isDark ? "text-white" : "text-neutral-900",
                      )}
                    >
                      5,000+
                    </span>

                    {`developers worldwide`}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex-1">
            <div
              className={clsx(
                "absolute -inset-0.5",
                "rounded-2xl",
                "animate-pulse",
                "bg-gradient-to-r from-amber-500 via-green-500 to-indigo-500 opacity-50 blur-xl",
              )}
            ></div>

            <div
              className={clsx(
                "bg-base-100 relative",
                "rounded-2xl shadow-2xl",
                "p-4 lg:p-5 xl:p-6",
                "bg-base-100",
              )}
            >
              <div className="mb-3 flex items-center justify-between lg:mb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500 lg:h-3 lg:w-3"></span>
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500 lg:h-3 lg:w-3"></span>
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500 lg:h-3 lg:w-3"></span>
                </div>

                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                  dark-mode.jsx
                </div>
              </div>

              <div className="relative h-56 overflow-hidden rounded-lg md:h-64 lg:h-60 xl:h-72">
                {isDark ? (
                  <img
                    src="/images/code-dark.png"
                    alt="Code snippet for dark mode"
                    className="h-full w-full object-cover object-left-top"
                  />
                ) : (
                  <img
                    src="/images/code-light.png"
                    alt="Code snippet for light mode"
                    className="h-full w-full object-cover object-left-top"
                  />
                )}

                <div className="absolute right-4 bottom-4">
                  <div className="flex h-12 w-12 animate-pulse items-center justify-center rounded-full bg-gradient-to-r from-amber-500 to-indigo-900 text-white shadow-lg lg:h-14 lg:w-14">
                    <Sun />
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between lg:mt-4">
                <div className="flex gap-2">
                  <div className="bg-base-200 flex items-center gap-2 rounded-full px-2.5 py-1 lg:px-3">
                    <img
                      src="icons/icons8-tailwind-css-96.png"
                      className="w-5"
                    />

                    <span
                      className={clsx(
                        "text-xs font-medium",
                        isDark && "text-amber-400",
                      )}
                    >
                      Tailwind v4
                    </span>
                  </div>

                  <div className="bg-base-200 flex items-center gap-2 rounded-full px-2.5 py-1 lg:px-3">
                    <img src="icons/icons8-react-96.png" className="w-5" />

                    <span
                      className={clsx(
                        "text-xs font-medium",
                        isDark && "text-amber-400",
                      )}
                    >
                      React
                    </span>
                  </div>
                </div>
                <button className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-neutral-900 transition hover:bg-amber-600 lg:h-9 lg:w-9 xl:h-10 xl:w-10">
                  <Copy className="w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
