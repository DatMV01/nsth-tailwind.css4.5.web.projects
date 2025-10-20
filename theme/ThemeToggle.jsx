"use client";

import { Moon, Sun } from "lucide-react";
 import clsx from "clsx";
import { useTheme } from "./useTheme";

export default function ThemeToggle({ className = "" }) {
  const { theme, changeTheme, themes, isDark } = useTheme();
 
  return (
    <button
      onClick={() => changeTheme(isDark ? "light" : "dark")}
      className={clsx(
        "p-2 rounded-md ",
        "text-foreground bg-background",
        !isDark && "hover:bg-gray-700 hover:text-white",
        isDark && "hover:bg-white hover:text-gray-700",
        className
      )}
    >
      {isDark? (
        <Sun className="w-full h-full" />
      ) : (
        <Moon className="w-full h-full" />
      )}
    </button>
  );
}
