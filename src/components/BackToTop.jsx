import { useEffect, useState } from "react";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a href="#home" className={`back-to-top ${show ? "is-visible" : ""}`} aria-label="Back to top" tabIndex={show ? 0 : -1}>
      <i className="bi bi-arrow-up" />
    </a>
  );
}
