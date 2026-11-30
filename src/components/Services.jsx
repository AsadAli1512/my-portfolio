import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import { services } from "../data/services";

export default function Services() {
  return (
    <section id="services" className="section section-alt">
      <Container>
        <div className="section-head">
          <span className="section-eyebrow">Services</span>
          <h2 className="section-title">What I can do for you</h2>
          <p className="section-sub">
            Four kinds of work. Each one gets a fixed scope and price before I start.
          </p>
        </div>

        <Row className="g-4 align-items-stretch">
          {services.map((s, i) => (
            <Col md={6} xl={3} key={s.title}>
              <motion.article
                className="service-card spot"
                initial={{ opacity: 0, y: 36, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="service-icon">
                  <i className={`bi ${s.icon}`} />
                </div>

                <h3 className="service-title">{s.title}</h3>
                <p className="service-summary">{s.summary}</p>

                <ul className="service-list">
                  {s.deliverables.map((d) => (
                    <li key={d}>
                      <i className="bi bi-check2" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <div className="service-foot">
                  <span className="service-price-label">Usual timeline</span>
                  <span className="service-timeline-value">{s.timeline}</span>
                </div>

                <a href="#contact" className="service-cta">
                  Ask about this <i className="bi bi-arrow-right" />
                </a>
              </motion.article>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
