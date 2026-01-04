import { Container } from "react-bootstrap";

const AboutOne = () => {
  return (
    <section
      className="about-hero"
      style={{ backgroundImage:  `url("https://jysupport.com.au/wp-content/uploads/2025/05/about-mi.jpeg")`}}
    >
      <div className="about-overlay">
        <Container className="text-center">
          <h1 className="about-title">About Us</h1>
          <div className="about-underline-about"></div>
        </Container>
      </div>
    </section>
  );
};

export default AboutOne;
