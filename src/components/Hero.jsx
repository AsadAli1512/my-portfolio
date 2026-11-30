import { Container, Row, Col } from "react-bootstrap";
import { motion, useReducedMotion } from "framer-motion";
import mypic from "../assets/asad.webp";
import { site } from "../data/site";
import CountUp from "./CountUp";

const ease = [0.22, 1, 0.36, 1];

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 * i, duration: 0.6, ease },
  }),
};

const proofPoints = [
  { value: 4, label: "Live client websites" },
  { value: 45, label: "Pages on one client site" },
  { value: 8, label: "Google listings, each with its own page" },
];

const stack = [
  "React", "Next.js", "Node.js", "Python", "Supabase", "PostgreSQL",
  "MongoDB", "Tailwind CSS", "n8n", "LangGraph", "Cloudflare", "GitHub Actions",
];

const headline = ["Websites", "that", "bring", "calls."];

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="home" className="hero">
      <div className="hero-aurora" aria-hidden="true">
        <span className="aurora aurora-a" />
        <span className="aurora aurora-b" />
        <span className="aurora aurora-c" />
      </div>
      <div className="hero-grid-overlay" aria-hidden="true" />

      <Container className="position-relative">
        <Row className="align-items-center gy-5">
          <Col lg={7}>
            <motion.div variants={rise} initial="hidden" animate="show" custom={0}>
              <span className="availability-pill">
                <span className="pill-dot" />
                Taking new projects
              </span>
            </motion.div>

            <h1 className="hero-title">
              {headline.map((word, i) => (
                <motion.span
                  key={word}
                  className={`hero-word ${i >= 2 ? "hero-title-accent" : ""}`}
                  initial={reduce ? false : { opacity: 0, y: "0.6em", rotate: 3 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ delay: 0.15 + i * 0.09, duration: 0.7, ease }}
                >
                  {word}
                </motion.span>
              ))}
              <motion.span
                className="hero-title-sub"
                variants={rise}
                initial="hidden"
                animate="show"
                custom={5}
              >
                And apps that finally work.
              </motion.span>
            </h1>

            <motion.p className="hero-lede" variants={rise} initial="hidden" animate="show" custom={6}>
              I'm Asad, a full-stack developer. {site.tagline}
            </motion.p>

            <motion.div className="hero-actions" variants={rise} initial="hidden" animate="show" custom={7}>
              <a href="#contact" className="btn-primary-cta btn-lg-cta">
                Tell me about your project <i className="bi bi-arrow-right btn-arrow" />
              </a>
              <a href="#work" className="btn-ghost-cta btn-lg-cta">
                See real work
              </a>
            </motion.div>

            <motion.div className="hero-proof" variants={rise} initial="hidden" animate="show" custom={8}>
              {proofPoints.map((p) => (
                <div className="proof-item" key={p.label}>
                  <span className="proof-value">
                    <CountUp to={p.value} />+
                  </span>
                  <span className="proof-label">{p.label}</span>
                </div>
              ))}
            </motion.div>
          </Col>

          <Col lg={5}>
            <motion.div
              className="hero-portrait-wrap"
              initial={reduce ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease }}
            >
              <div className="hero-portrait-ring" />
              <img src={mypic} alt={site.name} className="hero-portrait" width="516" height="519" />

              <motion.div
                className="floating-card card-top"
                initial={reduce ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
              >
                <i className="bi bi-geo-alt-fill" />
                <div>
                  <strong>A page per location</strong>
                  <span>For every Google listing</span>
                </div>
              </motion.div>

              <motion.div
                className="floating-card card-bottom"
                initial={reduce ? false : { opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.85, duration: 0.5 }}
              >
                <i className="bi bi-check2-circle" />
                <div>
                  <strong>Broken app, fixed</strong>
                  <span>Lovable, Bolt, Replit, Cursor</span>
                </div>
              </motion.div>
            </motion.div>
          </Col>
        </Row>
      </Container>

      <div className="tech-marquee" aria-label="Tools I work with">
        <div className="tech-marquee-track">
          {[...stack, ...stack].map((t, i) => (
            <span className="tech-chip" key={`${t}-${i}`} aria-hidden={i >= stack.length}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
