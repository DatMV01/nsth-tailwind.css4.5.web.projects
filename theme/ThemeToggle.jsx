"use client";

import { Moon, Sun } from "lucide-react";
 import clsx from "clsx";
import { useTheme } from "./useTheme";

export default function ThemeToggle({ className = "" }) {
  const { theme, changeTheme, themes} = useTheme();
 
  return (
    <button
      onClick={() => changeTheme(theme === "light" ? "dark" : "light")}
      className={clsx(
        "p-2 rounded-md ",
        "text-foreground bg-background",
        theme === "light" && "hover:bg-gray-700 hover:text-white",
        theme === "dark" && "hover:bg-white hover:text-gray-700",
        className
      )}
    >
      {theme === "light" ? (
        <Moon className="w-full h-full" />
      ) : (
        <Sun className="w-full h-full" />
      )}
    </button>
  );
}
