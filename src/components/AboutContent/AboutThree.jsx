import { Container, Row, Col, Card } from "react-bootstrap";

const HomeThree = () => {

    const pillars = [
        {
            title: "Expert Financial Management",
            text: "Backed by 20+ years of experience, we provide NDIS plan management, budget tracking, and compliance support to ensure financial clarity and confidence.",
            icon: "💰",
        },
        {
            title: "Transparent & Participant-Centered Approach",
            text: "We prioritize clear communication, accurate reporting, and personalized financial guidance, empowering participants to make informed decisions about their funding.",
            icon: "👥",
        },
        {
            title: "Innovative Community Participation",
            text: "Our engaging and tailored programs promote skill-building, social inclusion, and personal growth, helping participants connect with their communities in meaningful ways.",
            icon: "🤝",
        },
        {
            title: "Reliable Travel & Transport Services",
            text: "We offer safe, accessible, and flexible transport solutions, ensuring participants can attend appointments, social activities, and daily tasks with ease and independence.",
            icon: "✅",
        },
    ];

    return (
        <div>
            <section className="why-choose-section">
                <Container fluid className="p-0">
                    <Row className="g-0">

                        {/* LEFT IMAGE */}
                        <Col lg={6}>
                            <img
                                src="https://jysupport.com.au/wp-content/uploads/2025/05/support-mi.jpeg"
                                alt="Support Group"
                                className="why-image"
                            />
                        </Col>

                        {/* RIGHT CONTENT */}
                        <Col lg={6} className="why-content">
                            <div className="why-inner">

                                <p className="why-eyebrow">WHY CHOOSE US</p>

                                <h2 className="why-title">
                                    Why Choose JY Support Services?
                                </h2>

                                <div className="why-underline"></div>

                                <p className="why-text">
                                    At <strong>JY Support Services</strong>, we believe in empowering
                                    individuals with <strong>expert NDIS plan management</strong> and
                                    personalised support. Whether it’s <strong>financial clarity</strong>,
                                    <strong> seamless claims processing</strong>, compliance guidance,
                                    or tailored budgeting, we make managing your funds simple and
                                    stress-free—so you can focus on achieving your goals.
                                </p>

                                <ul className="why-list">
                                    <li>
                                        <span>→</span>
                                        Engaging, Enjoyable Activities: Fun, meaningful, accessible
                                        experiences tailored to personal interests and fulfillment.
                                    </li>
                                    <li>
                                        <span>→</span>
                                        Compassionate, Skilled Support Workers: Friendly, experienced
                                        team providing personalised, caring, and understanding support.
                                    </li>
                                    <li>
                                        <span>→</span>
                                        Personal Growth & Community Connection: Independence,
                                        confidence, learning, social bonds, enriching and empowering
                                        programs.
                                    </li>
                                    <li>
                                        <span>→</span>
                                        Flexible, Participant-Centered Approach: Tailored activities
                                        ensuring choice, empowerment, inclusion, and individual
                                        preferences.
                                    </li>
                                </ul>

                            </div>
                        </Col>

                    </Row>
                </Container>
            </section>
            <section className="pillars-section">
                <Container>
                    <h2 className="pillars-title text-center">
                        The Four Pillars Of JY Support Services
                    </h2>
                    <div className="pillars-underline"></div>

                    <Row className="mt-5">
                        {pillars.map((pillar, index) => (
                            <Col lg={3} md={6} className="mb-4" key={index}>
                                <Card className="pillar-card h-100">
                                    <div className="pillar-icon">{pillar.icon}</div>
                                    <Card.Body>
                                        <Card.Title>{pillar.title}</Card.Title>
                                        <Card.Text>{pillar.text}</Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>
        </div>
    );
};

export default HomeThree;
