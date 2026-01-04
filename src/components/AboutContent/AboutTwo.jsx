import { Container, Row, Col } from "react-bootstrap";

const AboutTwo = () => {
  return (
    <section className="about-section py-5">
      <Container>
        <Row className="align-items-center">
          
          {/* LEFT IMAGE */}
          <Col lg={6} className="mb-4 mb-lg-0">
            <img
              src="https://jysupport.com.au/wp-content/uploads/2025/05/plan-mi.jpeg"
              alt="NDIS Plan Management"
              className="about-image"
            />
          </Col>

          {/* RIGHT CONTENT */}
          <Col lg={6}>
            <p className="about-eyebrow">
              ABOUT JY SUPPORT SERVICE
            </p>

            <h2 className="about-heading">
              Expert NDIS Plan Management With Financial Excellence
            </h2>

            <div className="about-underline"></div>

            <p className="about-text">  At JY Support Services, we specialise in trusted NDIS plan management, ensuring transparency, simplicity, and financial confidence. With over 20 years of expertise in financial management and client services, backed by qualifications in Accounting, Taxation, and NDIS Plan Management, we are dedicated specialists in budget tracking, seamless invoice processing, and compliance support.       </p>

            <p className="about-text">
              Our goal is to help participants manage their NDIS funding with clarity and reliability, ensuring smooth financial operations every step of the way.</p>
            <p className="about-text">
              Our commitment to inclusive community engagement allows us to provide personalised programs that encourage skill-building, social connection, and independence. Through accessible travel and transport services, we empower individuals to connect with their communities, access essential services, and enjoy meaningful experiences. </p>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default AboutTwo;
