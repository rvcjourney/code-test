import { Container } from "react-bootstrap";

const ContactOne = () => {
  return (
    <section
      className="contact-hero"
      style={{ backgroundImage:  `url("https://jysupport.com.au/wp-content/uploads/2025/05/contact-mi.jpeg")`}}
    >
      <div className="contact-overlay">
        <Container className="text-center">
          <h1 className="contact-title">We’d Love to Hear from You Contact Us for Personalised Support
</h1>
          <div className="contact-underline"></div>
        </Container>
      </div>
    </section>
  );
};

export default ContactOne;
