import { Container, Accordion } from "react-bootstrap";

export default function FaqTwo () {
    return (
        <section className="faq-section">
            <Container>
                <p className="faq-eyebrow">FIND YOUR ANSWERS</p>
                <h2 className="faq-title">Frequently Asked Questions</h2>
                <div className="faq-underline-two"></div>

                <Accordion defaultActiveKey="0" className="faq-accordion">
                    <Accordion.Item eventKey="0">
                        <Accordion.Header>
                            1. What does JY Support Services specialise in?
                        </Accordion.Header>
                        <Accordion.Body>
                            JY Support Services specialises in NDIS Plan Management, ensuring
                            transparency, simplicity, and financial confidence. We help
                            participants manage their NDIS funding effectively, covering
                            budget tracking, invoice processing, and compliance support.
                        </Accordion.Body>
                    </Accordion.Item>

                    <Accordion.Item eventKey="1">
                        <Accordion.Header>
                            2. How does JY Support Services support NDIS participants?
                        </Accordion.Header>
                        <Accordion.Body>
                            We offer expert financial management to help participants make the most of their NDIS plan. Our services include budget tracking, seamless invoice handling, compliance support, and personalised programs that encourage skill-building, social inclusion, and independence
                        </Accordion.Body>
                    </Accordion.Item>

                    <Accordion.Item eventKey="2">
                        <Accordion.Header>
                            3. What experience does JY Support Services have in financial management?
                        </Accordion.Header>
                        <Accordion.Body>
                            With over 20 years of experience in financial management and client services, we bring extensive expertise in Accounting, Taxation, and NDIS Plan Management to help participants optimise funding and stay compliant.
                        </Accordion.Body>
                    </Accordion.Item>

                    <Accordion.Item eventKey="3">
                        <Accordion.Header>
                            4. How does JY Support Services help with budget tracking?
                        </Accordion.Header>
                        <Accordion.Body>
                            We provide detailed budget tracking to ensure participants are making the most of their funding. Every dollar is accounted for, giving them clarity and confidence in managing their financial resources.
                        </Accordion.Body>
                    </Accordion.Item>

                    <Accordion.Item eventKey="4">
                        <Accordion.Header>
                            5. What makes JY Support Services different from other NDIS plan managers?
                        </Accordion.Header>
                        <Accordion.Body>
                            We focus on personalised support, financial clarity, and compliance. Our approach is centred on transparency and trust, making sure participants feel supported in managing their NDIS plan with ease.
                        </Accordion.Body>
                    </Accordion.Item>

                    <Accordion.Item eventKey="5">
                        <Accordion.Header>
                            6. Does JY Support Services handle invoices and claims?
                        </Accordion.Header>
                        <Accordion.Body>
                            Yes, we take care of invoice processing and claims management, ensuring that all financial transactions comply with NDIS regulations and run smoothly for participants.
                        </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="6">
                        <Accordion.Header>
                            7. What community services does JY Support Services offer??
                        </Accordion.Header>
                        <Accordion.Body>
                            We provide community participation programs designed to build skills, encourage social inclusion, and foster independence. Our accessible travel and transport services also help individuals connect with their communities and essential services.
                        </Accordion.Body>
                    </Accordion.Item>

                    <Accordion.Item eventKey="7">
                        <Accordion.Header>
                            8. How does JY Support Services ensure compliance with NDIS regulations?
                        </Accordion.Header>
                        <Accordion.Body>
                            We adhere to NDIS Practice Standards and ensure all financial transactions are fully compliant. Our team provides accurate reporting, budget oversight, and claims management to keep everything running smoothly.
                        </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="8">
                        <Accordion.Header>
                            9. Can JY Support Services help me get the most out of my NDIS funding?
                        </Accordion.Header>
                        <Accordion.Body>
                            Absolutely! We specialise in NDIS funding management, making sure participants maximise their budget and use their funding effectively. Our team ensures every dollar is spent wisely.
                        </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="9">
                        <Accordion.Header>
                            10. How can I get in touch with JY Support Services?
                        </Accordion.Header>
                        <Accordion.Body>
                            You can contact us for expert guidance, financial clarity, and stress-free NDIS plan management. Our friendly team is ready to assist you with all aspects of your NDIS journey!.
                            </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
            </Container>
        </section>
    );
};

