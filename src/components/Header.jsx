import { useEffect, useState } from "react";

const roles = [
  "Frontend Developer",
  "React Developer",
  "Junior Full-Stack Developer"
];

function Header() {
  const [theme, setTheme] = useState("light");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) {
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  return (
    <section className="header">
      <div className="header-top">
        <h1>Latchaya V</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "Dark" : "Light"}
        </button>
      </div>

      <h2 className="role-animate">{roles[index]}</h2>

      <p className="intro">
        I build clean and responsive web applications using React and JavaScript,
        focusing on authentication, real-world data handling, and maintainable UI.
      </p>

      <div className="links">
        <a href="https://github.com/latchay" target="_blank">GitHub</a>
        <a href="https://linkedin.com/in/latchaya-v" target="_blank">LinkedIn</a>
      </div>
    </section>
  );
}

export default Header;
