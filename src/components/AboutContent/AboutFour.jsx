import { Container, Row, Col, Card } from "react-bootstrap";
import { PersonFill, EyeFill } from "react-bootstrap-icons";

const AboutFour = () => {
  return (
    <section className="mission-vision-section">
      <Container>
        <Row className="g-4">

          {/* Mission */}
          <Col lg={6}>
            <Card className="mv-card h-100">
              <div className="mv-icon">
                <PersonFill size={28} />
              </div>
              <Card.Body>
                <Card.Title className="mv-title">Our Mission</Card.Title>
                <Card.Text className="mv-text">
                  We empower people with disabilities to live their best lives
                  by providing reliable, transparent, and participant-centered
                  plan management services. Committed to delivering financial
                  peace of mind, we ensure every participant has the freedom,
                  support, and resources needed to achieve their goals with
                  confidence and independence.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          {/* Vision */}
          <Col lg={6}>
            <Card className="mv-card h-100">
              <div className="mv-icon">
                <EyeFill size={28} />
              </div>
              <Card.Body>
                <Card.Title className="mv-title">Our Vision</Card.Title>
                <Card.Text className="mv-text">
                  To be a trusted and leading partner in the NDIS community,
                  providing exceptional plan management services that empower
                  people with disabilities to live with freedom, confidence, and
                  independence, ensuring they have the support and choices
                  needed to thrive.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default AboutFour;
