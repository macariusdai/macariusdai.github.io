// Waits until the HTML document is fully parsed before running scripts
document.addEventListener("DOMContentLoaded", () => {
  // Selects the root <html> element where the data-theme attribute lives
  const htmlEl = document.documentElement;
  // Selects the dark/light mode toggle button by its ID
  const themeToggle = document.getElementById("themeToggle");
  // Selects the top scroll progress indicator bar by its ID
  const scrollProgress = document.getElementById("scrollProgress");

  // =========================================
  // 1. INITIALIZE THEME (SAVED OR SYSTEM)
  // =========================================
  // Checks browser localStorage for a previously saved theme choice
  const savedTheme = localStorage.getItem("auctor-theme");
  // Checks the user's operating system dark mode preference
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  // Applies the saved theme if one exists in localStorage
  if (savedTheme) {
    htmlEl.setAttribute("data-theme", savedTheme);
  // Otherwise defaults to the user's OS color scheme preference
  } else {
    htmlEl.setAttribute("data-theme", prefersDark ? "dark" : "light");
  }

  // =========================================
  // 2. TOGGLE DARK / LIGHT MODE
  // =========================================
  // Listens for clicks on the theme toggle button
  themeToggle.addEventListener("click", () => {
    // Reads the currently active theme ("dark" or "light")
    const currentTheme = htmlEl.getAttribute("data-theme");
    // Determines the opposite theme to switch to
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    // Updates the data-theme attribute on <html> to trigger CSS variable changes
    htmlEl.setAttribute("data-theme", nextTheme);
    // Saves the new theme choice to localStorage so it persists across page reloads
    localStorage.setItem("auctor-theme", nextTheme);
  });

  // =========================================
  // 3. SCROLL REVEAL ANIMATIONS
  // =========================================
  // Selects all elements marked with the .reveal animation class
  const revealElements = document.querySelectorAll(".reveal");

  // Creates an IntersectionObserver to trigger animations when elements enter the viewport
  const revealObserver = new IntersectionObserver(
    // Callback executed whenever observed elements cross the visibility threshold
    (entries, observer) => {
      // Loops through each observed element entry
      entries.forEach((entry) => {
        // Checks if the element is currently intersecting (visible in viewport)
        if (entry.isIntersecting) {
          // Adds .is-visible to trigger the CSS opacity and transform transition
          entry.target.classList.add("is-visible");
          // Stops observing this element so the entrance animation runs once
          observer.unobserve(entry.target);
        }
      });
    },
    // Observer configuration options
    {
      threshold: 0.15,              // Triggers when 15% of the element is visible
      rootMargin: "0px 0px -40px 0px", // Triggers 40px before the bottom edge of the viewport
    }
  );

  // Attaches the IntersectionObserver to every .reveal element on the page
  revealElements.forEach((el) => revealObserver.observe(el));

  // =========================================
  // 4. TOP SCROLL PROGRESS BAR
  // =========================================
  // Listens for window scroll events to update the progress bar width
  window.addEventListener("scroll", () => {
    // Gets the current vertical scroll position in pixels
    const scrollTop = window.scrollY;
    // Calculates total scrollable height of the document
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    // Converts current scroll position into a percentage (0 to 100)
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    // Updates the width CSS property of the top progress bar
    scrollProgress.style.width = `${scrollPercent}%`;
  });
});