// import { Container, Row, Col } from "react-bootstrap";
// import { TelephoneFill, EnvelopeFill, GeoAltFill } from "react-bootstrap-icons";

// export default function Footer() {
//   return (
//     <footer className="footer">
//       <Container>
//         {/* TOP SECTION */}
//         <Row className="footer-top">
//           <Col md={5} className="footer-brand">
//             <img
//               src="https://aunlvvoqcjfksiacytqa.supabase.co/storage/v1/object/public/storeimg/finallogo.png"
//               alt="JY Support Services"
//               className="footer-logo"
//             />
//             <h5 className="footer-title">
//               Trusted NDIS Plan Management & Support
//             </h5>
//             <p className="footer-desc">
//               Providing expert NDIS plan management, financial guidance, and
//               personalised support to help participants navigate their funding
//               with clarity, confidence, and ease.
//             </p>
//           </Col>

//           <Col md={3}>
//             <h5 className="footer-heading">Company</h5>
//             <ul className="footer-links">
//               <li>Home</li>
//               <li>About Us</li>
//               <li>FAQ</li>
//               <li>Contact Us</li>
//             </ul>
//           </Col>

//           <Col md={2}>
//             <h5 className="footer-heading">Our Services</h5>
//             <ul className="footer-links">
//               <li>Plan Management Services</li>
//               <li>Travel & Transport Services</li>
//               <li>Innovative Community Services</li>
//             </ul>
//           </Col>

//           <Col md={2}>
//             <h5 className="footer-heading">Contact</h5>
//             <ul className="footer-contact">
//               <li>
//                 <TelephoneFill /> 0422 897 400
//               </li>
//               <li>
//                 <EnvelopeFill /> support@jysupport.com.au
//               </li>
//               <li>
//                 <GeoAltFill /> Australia
//               </li>
//             </ul>
//           </Col>
//         </Row>

//         {/* BOTTOM SECTION */}
//         <div className="footer-bottom">
//           <p>
//             Copyright © 2025 All Right Reserved Jy Support Services
//           </p>
//           <p>
//             Website Designed & Developed With ❤️ By{" "}
//             <strong>MONIKWAVE® CREATIVES</strong> 2025
//           </p>
//         </div>
//       </Container>
//     </footer>
//   );
// }

// src/components/Footer.jsx
import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { TelephoneFill, EnvelopeFill, GeoAltFill } from "react-bootstrap-icons";
import { useLocation } from "react-router-dom";
import { supabase } from "../supabase";
import { uploadImage } from "./uploadImage";

const PAGE = "global";
const SECTION_KEY = "footer";

export default function Footer() {

  const { pathname } = useLocation();
  const isAdmin = pathname === "/admin";

  const [content, setContent] = useState(null);

  // Load footer content
  async function loadContent() {
    const { data } = await supabase
      .from("page_sections")
      .select("content")
      .eq("page", PAGE)
      .eq("section_key", SECTION_KEY)
      .single();

    setContent(data?.content);
  }

  useEffect(() => {
    loadContent();
  }, []);

  if (!content) return null;

  // Update JSON field
  async function updateField(field, value) {
    const updated = { ...content, [field]: value };

    await supabase
      .from("page_sections")
      .update({ content: updated })
      .eq("page", PAGE)
      .eq("section_key", SECTION_KEY);

    setContent(updated);
  }

  // Update array item
  async function updateArrayItem(field, i, value) {
    const list = [...content[field]];
    list[i] = value;
    updateField(field, list);
  }

  // Add new list item
  async function addArrayItem(field) {
    const list = [...(content[field] || []), "New Item"];
    updateField(field, list);
  }

  // Remove list item
  async function removeArrayItem(field, i) {
    const list = content[field].filter((_, idx) => idx !== i);
    updateField(field, list);
  }

  // Upload logo image
  async function handleLogoUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const url = await uploadImage(file);
    updateField("logo_url", url);
  }

  return (
    <footer className="footer">
      <Container>

        {/* TOP */}
        <Row className="footer-top">

          {/* BRAND */}
          <Col md={5} className="footer-brand">

            <div className="position-relative">

              <img
                src={content.logo_url}
                alt="Footer Logo"
                className="footer-logo"
              />

              {isAdmin && (
                <>
                  <input
                    type="file"
                    id="footerLogoUpload"
                    hidden
                    accept="image/*"
                    onChange={handleLogoUpload}
                  />

                  <label htmlFor="footerLogoUpload" className="upload-btn-logo">
                    Replace Logo
                  </label>
                </>
              )}
            </div>

            <h5
              className="footer-title"
              contentEditable={isAdmin}
              suppressContentEditableWarning
              onBlur={e => updateField("title", e.target.innerText)}
            >
              {content.title}
            </h5>

            <p
              className="footer-desc"
              contentEditable={isAdmin}
              suppressContentEditableWarning
              onBlur={e => updateField("description", e.target.innerText)}
            >
              {content.description}
            </p>
          </Col>

          {/* COMPANY LINKS */}
          <Col md={3}>
            <h5 className="footer-heading">Company</h5>

            <ul className="footer-links">
              {content.company_links?.map((item, i) => (
                <li key={i}>
                  <span
                    contentEditable={isAdmin}
                    suppressContentEditableWarning
                    onBlur={e =>
                      updateArrayItem("company_links", i, e.target.innerText)
                    }
                  >
                    {item}
                  </span>
                    
                  {isAdmin && (
                    <button
                      className="i-btn delete-btn ms-2"
                      onClick={() => removeArrayItem("company_links", i)}
                    >
                      ✕
                    </button>
                  )}
                </li>
              ))}
            </ul>

            {isAdmin && (
              <button
                className="i-btn edit-btn mt-2"
                onClick={() => addArrayItem("company_links")}
              >
                + Add Link
              </button>
            )}
          </Col>

          {/* SERVICES LINKS */}
          <Col md={2}>
            <h5 className="footer-heading">Our Services</h5>

            <ul className="footer-links">
              {content.services_links?.map((item, i) => (
                <li key={i}>
                  <span
                    contentEditable={isAdmin}
                    suppressContentEditableWarning
                    onBlur={e =>
                      updateArrayItem("services_links", i, e.target.innerText)
                    }
                  >
                    {item}
                  </span>

                  {isAdmin && (
                    <button
                      className="i-btn delete-btn ms-2"
                      onClick={() => removeArrayItem("services_links", i)}
                    >
                      ✕
                    </button>
                  )}
                </li>
              ))}
            </ul>

            {isAdmin && (
              <button
                className="i-btn edit-btn mt-2"
                onClick={() => addArrayItem("services_links")}
              >
                + Add Service
              </button>
            )}
          </Col>

          {/* CONTACT */}
          <Col md={2}>
            <h5 className="footer-heading">Contact</h5>

            <ul className="footer-contact">

              <li>
                <TelephoneFill />{" "}
                <span
                  contentEditable={isAdmin}
                  suppressContentEditableWarning
                  onBlur={e => updateField("phone", e.target.innerText)}
                >
                  {content.phone}
                </span>
              </li>

              <li>
                <EnvelopeFill />{" "}
                <span
                  contentEditable={isAdmin}
                  suppressContentEditableWarning
                  onBlur={e => updateField("email", e.target.innerText)}
                >
                  {content.email}
                </span>
              </li>

              <li>
                <GeoAltFill />{" "}
                <span
                  contentEditable={isAdmin}
                  suppressContentEditableWarning
                  onBlur={e => updateField("address", e.target.innerText)}
                >
                  {content.address}
                </span>
              </li>
            </ul>
          </Col>
        </Row>

        {/* BOTTOM */}
        <div className="footer-bottom">

          <p
            contentEditable={isAdmin}
            suppressContentEditableWarning
            onBlur={e => updateField("copyright", e.target.innerText)}
          >
            {content.copyright}
          </p>

          <p
            contentEditable={isAdmin}
            suppressContentEditableWarning
            onBlur={e => updateField("developer", e.target.innerText)}
          >
            {content.developer}
          </p>
        </div>
      </Container>
    </footer>
  );
}
