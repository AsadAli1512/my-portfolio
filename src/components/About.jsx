import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import { site, overlapHours } from "../data/site";

const track = [
  {
    period: "2025 – now",
    role: "Freelance web developer",
    detail:
      "Websites for US service businesses: a junk removal and demolition company, a boat removal company, a cash home buyer and a hoarding cleanup company. Each one has a page for every Google Business location.",
  },
  {
    period: "2025 – 2026",
    role: "Frontend developer, JobShob",
    detail:
      "Final-year project in a team of three. I built the React front end of an AI recruitment platform that's now live at jobshob.me.",
  },
  {
    period: "2025",
    role: "Automation intern, Figover",
    detail:
      "Built n8n workflows for real business processes and connected them to third-party tools. Finished with an Automation & Integration certificate.",
  },
];

const credentials = [
  { icon: "bi-mortarboard", label: "BS Computer Science", sub: "CUST Islamabad, 2026" },
  { icon: "bi-award", label: "Dean's Honor Awards", sub: "CGPA 3.87 / 4.0" },
  { icon: "bi-robot", label: "Automation & Integration", sub: "Figover, 2025" },
  { icon: "bi-trophy", label: "Excite Cup Programming", sub: "On-spot contest, 2024" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <Container>
        <Row className="g-4 gy-5 align-items-start">
          <Col lg={5}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <span className="section-eyebrow">About</span>
              <h2 className="section-title text-start">Hi, I'm Asad</h2>
              <p className="about-text">
                I'm a Computer Science graduate from {site.location}. Most of my
                client work right now is for small US service companies that need
                their phones to ring, so I build sites that load fast and give
                every location its own page.
              </p>
              <p className="about-text">
                I also fix apps people have built with AI tools and then got
                stuck on, and I set up n8n automations. I'd rather turn down a
                job than take one I can't finish properly.
              </p>

              <div className="about-meta">
                <div className="about-meta-item">
                  <i className="bi bi-geo-alt" />
                  <div>
                    <strong>Based in</strong>
                    <span>{site.location}</span>
                  </div>
                </div>
                <div className="about-meta-item">
                  <i className="bi bi-clock" />
                  <div>
                    <strong>Hours</strong>
                    <span>{overlapHours}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </Col>

          <Col lg={7}>
            <div className="track-list">
              {track.map((t, i) => (
                <motion.div
                  className="track-item"
                  key={t.role}
                  initial={{ opacity: 0, x: 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                >
                  <span className="track-period">{t.period}</span>
                  <h3 className="track-role">{t.role}</h3>
                  <p className="track-detail">{t.detail}</p>
                </motion.div>
              ))}
            </div>

            <div className="credentials-row">
              {credentials.map((c, i) => (
                <motion.div
                  className="credential-chip"
                  key={c.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                >
                  <i className={`bi ${c.icon}`} />
                  <div>
                    <strong>{c.label}</strong>
                    <span>{c.sub}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <a className="resume-link" href={site.resume} download>
              <i className="bi bi-file-earmark-arrow-down" />
              Download my CV (PDF)
            </a>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
