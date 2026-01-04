import { Container, Row, Col, Form, Button } from "react-bootstrap";

export default function ContactTwo() {
    return (
        <section className="contact-section">
            <Container>
                <Row className="contact-card">

                    {/* LEFT FORM */}
                    <Col md={6} className="contact-form">
                        <Form>
                            <Form.Group className="mb-3">
                                <Form.Label>
                                    Name <span className="required">*</span>
                                </Form.Label>
                                <Form.Control type="text" placeholder="Name" />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>
                                    Phone Number <span className="required">*</span>
                                </Form.Label>
                                <Form.Control type="text" placeholder="Phone number" />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>
                                    Email <span className="required">*</span>
                                </Form.Label>
                                <Form.Control type="email" placeholder="Email" />
                            </Form.Group>

                            <Form.Group className="mb-4">
                                <Form.Label>Message</Form.Label>
                                <Form.Control as="textarea" rows={4} placeholder="Message" />
                            </Form.Group>

                            <Button className="submit-btn">Submit</Button>
                        </Form>
                    </Col>

                    {/* RIGHT INFO */}
                    <Col md={6} className="contact-info">
                        <img src={"https://jysupport.com.au/wp-content/uploads/2025/05/contact1-mi.jpeg"} alt="Support Agent" className="contact-img" />

                        <div className="info-box">
                            <div className="info-item">
                                <div className="icon-box">📞</div>
                                <div>
                                    <h5>Phone Number</h5>
                                    <p>0422 897 400</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="icon-box">✉️</div>
                                <div>
                                    <h5>Email Us</h5>
                                    <p>support@jysupport.com.au</p>
                                </div>
                            </div>
                        </div>
                    </Col>

                </Row>

            </Container>
            <div className="map-section">
                <iframe
                    className="map-iframe"
                    loading="lazy"
                    src="https://maps.google.com/maps?q=Melville%2C%20Western%20Australia&t=m&z=15&output=embed&iwloc=near"
                    title="Melville, Western Australia"
                ></iframe>
            </div>

        </section>
    );
}
