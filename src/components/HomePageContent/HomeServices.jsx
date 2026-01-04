import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import { supabase } from "../../supabase";
import { uploadImage } from "../uploadImage";

const SECTION_KEY = "home_services";

export default function HomeServices() {

  const { pathname } = useLocation();
  const isAdmin = pathname === "/admin";

  const [content, setContent] = useState(null);

  // Load content from DB
  async function loadContent() {
    const { data } = await supabase
      .from("page_sections")
      .select("content")
      .eq("page", "home")
      .eq("section_key", SECTION_KEY)
      .single();

    setContent(data?.content);
  }

  useEffect(() => {
    loadContent();
  }, []);

  if (!content) return null;

  // Update whole JSON object
  async function updateField(field, value) {
    const updated = { ...content, [field]: value };

    await supabase
      .from("page_sections")
      .update({ content: updated })
      .eq("page", "home")
      .eq("section_key", SECTION_KEY);

    setContent(updated);
  }

  // Update service card field
  async function updateService(index, key, value) {
    const updatedServices = [...content.services];
    updatedServices[index][key] = value;

    updateField("services", updatedServices);
  }

  // Add Service Card
  async function addService() {
    const updated = [
      ...content.services,
      {
        image: "",
        title: "New Service Title",
        text: "Enter service description..."
      }
    ];

    updateField("services", updated);
  }

  // Remove Service Card
  async function removeService(i) {
    const updated = content.services.filter((_, idx) => idx !== i);
    updateField("services", updated);
  }

  // Upload image -> save URL to DB
  async function handleImageUpload(e, index) {
    const file = e.target.files[0];
    if (!file) return;

    const url = await uploadImage(file);

    updateService(index, "image", url);
  }

  return (
    <section id="services" className="services-wrapper">
      <Container>

        {/* Eyebrow */}
        <p
          className="services-eyebrow"
          contentEditable={isAdmin}
          suppressContentEditableWarning
          onBlur={e => updateField("eyebrow", e.target.innerText)}
        >
          {content.eyebrow}
        </p>

        {/* Title */}
        <h2
          className="services-title"
          contentEditable={isAdmin}
          suppressContentEditableWarning
          onBlur={e => updateField("title", e.target.innerText)}
        >
          {content.title}
        </h2>

        <div className="services-underline" />

        <Row className="mt-5 g-4">

          {content.services?.map((service, i) => (
            <Col lg={6} key={i}>
              <Card className="service-card h-100">

                {/* IMAGE + Upload button */}
                <div className="service-image-wrap">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="service-image"
                  />

                  {isAdmin && (
                    <>
                      <input
                        type="file"
                        hidden
                        accept="image/*"
                        id={`serviceUpload_${i}`}
                        onChange={(e) => handleImageUpload(e, i)}
                      />

                      <label
                        htmlFor={`serviceUpload_${i}`}
                        className="upload-btn-homeservice mt-2"
                      >
                        Replace Image
                      </label>
                    </>
                  )}
                </div>

                <Card.Body className="pt-4">

                  {/* TITLE */}
                  <Card.Title
                    className="service-title"
                    contentEditable={isAdmin}
                    suppressContentEditableWarning
                    onBlur={e =>
                      updateService(i, "title", e.target.innerText)
                    }
                  >
                    {service.title}
                  </Card.Title>

                  {/* TEXT */}
                  <Card.Text
                    className="service-text"
                    contentEditable={isAdmin}
                    suppressContentEditableWarning
                    onBlur={e =>
                      updateService(i, "text", e.target.innerText)
                    }
                  >
                    {service.text}
                  </Card.Text>

                  <Button variant="success" className="service-btn">
                    Read More
                  </Button>

                  {/* Remove Button */}
                  {isAdmin && (
                    <button
                      className="i-btn delete-btn mt-2"
                      onClick={() => removeService(i)}
                    >
                      Remove Card
                    </button>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Add New Card */}
        {isAdmin && (
          <button
            className="i-btn edit-btn mt-4"
            onClick={addService}
          >
            + Add Service Card
          </button>
        )}
      </Container>
    </section>
  );
}
