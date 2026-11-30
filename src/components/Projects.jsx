import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <Container>
        <div className="section-head">
          <span className="section-eyebrow">More work</span>
          <h2 className="section-title">Client sites and side projects</h2>
          <p className="section-sub">
            Client projects stay private unless the client says otherwise. My own
            projects link to their source on GitHub.
          </p>
        </div>

        <Row className="g-4">
          {projects.map((p, i) => (
            <Col md={6} lg={4} key={p.title}>
              <motion.article
                className={`project-card spot ${p.note ? "is-client" : ""}`}
                initial={{ opacity: 0, y: 28, rotateX: 8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              >
                {p.note && <span className="project-badge">Client work</span>}
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>

                <div className="project-tech">
                  {p.tech.map((t) => (
                    <span className="tech-chip tech-chip-sm" key={t}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer" className="project-link">
                      <i className="bi bi-github" /> Source
                    </a>
                  )}
                  {p.note && (
                    <span className="project-link">
                      <i className="bi bi-lock" /> {p.note}
                    </span>
                  )}
                </div>
              </motion.article>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
