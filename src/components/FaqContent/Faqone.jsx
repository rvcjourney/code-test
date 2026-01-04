import { Container } from "react-bootstrap";

export default function Faqone() {
  return (
    <section
      className="faq-hero"
      style={{ backgroundImage:  `url("https://jysupport.com.au/wp-content/uploads/2025/05/faq-mi.jpeg")`}}
    >
      <div className="faq-overlay">
        <Container className="text-center">
          <h1 className="faq-title">FAQs</h1>
          <div className="faq-underline"></div>
        </Container>
      </div>
    </section>
  );
};


