"use client";

import { Moon, Sun } from "@/components/ui/Icons";
import { Tooltip } from "@/components/ui/Tooltip";
import { useTheme } from "@/hooks/useTheme";
import styles from "../SquareIconButton.module.css";

export function ThemeToggle({ className = "" }: { className?: any }) {
  const { isDark, toggleTheme } = useTheme();
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <Tooltip text={label} placement="bottom">
      <button
        type="button"
        className={`${styles.button} ${styles.themeButton} ${className}`.trim()}
        onClick={toggleTheme}
        aria-label={label}
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </Tooltip>
  );
}
