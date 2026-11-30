import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import { caseStudies } from "../data/projects";

export default function CaseStudy() {
  return (
    <section id="work" className="section">
      <Container>
        <div className="section-head">
          <span className="section-eyebrow">Case studies</span>
          <h2 className="section-title">Two builds, start to finish</h2>
          <p className="section-sub">
            My final-year AI platform and a client website: what the problem
            was, what got built, and how it turned out.
          </p>
        </div>

        {caseStudies.map((study, idx) => (
          <motion.div
            className="case-card spot"
            key={study.title}
            initial={{ opacity: 0, x: idx % 2 ? 48 : -48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="case-head">
              <div>
                <span className="case-live">
                  <span className="pill-dot" /> {study.tag}
                </span>
                <h3 className="case-title">{study.title}</h3>
                <p className="case-subtitle">{study.subtitle}</p>
                <p className="case-intro">{study.intro}</p>
              </div>
              <a href={study.url} target="_blank" rel="noreferrer" className="btn-primary-cta">
                Visit the live site <i className="bi bi-box-arrow-up-right ms-2" />
              </a>
            </div>

            <Row className="g-4 case-body">
              <Col lg={4}>
                <h4 className="case-label">The problem</h4>
                <p className="case-text">{study.problem}</p>
              </Col>

              <Col lg={4}>
                <h4 className="case-label">What was built</h4>
                <ul className="case-list">
                  {study.approach.map((a) => (
                    <li key={a}>
                      <i className="bi bi-dot" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </Col>

              <Col lg={4}>
                <h4 className="case-label">How it turned out</h4>
                <p className="case-text">{study.outcome}</p>
                <div className="case-tech">
                  {study.tech.map((t) => (
                    <span className="tech-chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </Col>
            </Row>
          </motion.div>
        ))}
      </Container>
    </section>
  );
}
