import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import { process } from "../data/services";

export default function Process() {
  return (
    <section id="process" className="section section-alt">
      <Container>
        <div className="section-head">
          <span className="section-eyebrow">Process</span>
          <h2 className="section-title">How a project runs</h2>
          <p className="section-sub">
            You always know what's being built, what it costs and when it's due.
          </p>
        </div>

        <div className="process-track">
          <motion.span
            className="process-line"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />
          <Row className="g-4">
            {process.map((p, i) => (
              <Col md={6} lg={3} key={p.step}>
                <motion.div
                  className="process-step"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: 0.25 + i * 0.15 }}
                >
                  <span className="process-number">{p.step}</span>
                  <h3 className="process-title">{p.title}</h3>
                  <p className="process-body">{p.body}</p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </Container>
    </section>
  );
}
