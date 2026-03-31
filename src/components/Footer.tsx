import { useTheme } from "../context/ThemeContext";

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer className="footer">
      <p>Designed with React, TypeScript, and reusable components.</p>
      <p>{`Finals Assignment A2 • Active theme: ${theme}`}</p>
    </footer>
  );
}
