import { Theme, useTheme } from "../context/ThemeContext";

const themeOptions: Array<{
  value: Theme;
  label: string;
}> = [
  { value: "midnight", label: "Midnight" },
  { value: "emerald", label: "Emerald" },
  { value: "solar", label: "Solar" },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-switcher" aria-label="Theme switcher">
      {themeOptions.map((option) => (
        <button
          key={option.value}
          type="button"
          className={
            option.value === theme
              ? "theme-pill theme-pill-active"
              : "theme-pill"
          }
          onClick={() => setTheme(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
