import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import { liveSites } from "../data/projects";

const host = (url) => new URL(url).hostname;

export default function LiveSites() {
  return (
    <section id="sites" className="section section-alt">
      <Container>
        <div className="section-head">
          <span className="section-eyebrow">Live client websites</span>
          <h2 className="section-title">Sites I built that are live today</h2>
          <p className="section-sub">
            Four local service companies in Florida. Open any of them and look
            around.
          </p>
        </div>

        <Row className="g-4">
          {liveSites.map((s, i) => (
            <Col md={6} key={s.url}>
              <motion.a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="site-card spot"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="site-frame">
                  <div className="site-frame-bar">
                    <span /><span /><span />
                    <em>{host(s.url)}</em>
                  </div>
                  <div className="site-shot">
                    <img src={s.image} alt={`${s.name} home page`} loading="lazy" width="960" height="600" />
                  </div>
                </div>

                <div className="site-info">
                  <img src={s.icon} alt="" className="site-icon" width="44" height="44" loading="lazy" />
                  <div>
                    <h3 className="site-name">{s.name}</h3>
                    <span className="site-trade">{s.trade}</span>
                  </div>
                  <span className="site-visit">
                    Visit <i className="bi bi-box-arrow-up-right" />
                  </span>
                </div>
                <p className="site-desc">{s.desc}</p>
              </motion.a>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
