import { Container, Row, Col } from "react-bootstrap";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { faqs } from "../data/faq";

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section section-alt">
      <Container>
        <div className="section-head">
          <span className="section-eyebrow">Questions</span>
          <h2 className="section-title">Common questions</h2>
          <p className="section-sub">If yours isn't here, just ask.</p>
        </div>

        <Row className="justify-content-center">
          <Col lg={9}>
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div className={`faq-item ${isOpen ? "is-open" : ""}`} key={f.q}>
                  <button
                    className="faq-question"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                  >
                    <span>{f.q}</span>
                    <i className="bi bi-plus-lg faq-icon" />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-${i}`}
                        className="faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p>{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </Col>
        </Row>
      </Container>
    </section>
  );
}
