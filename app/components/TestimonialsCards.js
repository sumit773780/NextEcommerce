import { Container, Row, Col, Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Marketing Director",
    company: "TechFlow Inc.",
    quote: "Working with this team was an absolute game-changer...",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
  },
  {
    id: 2,
    name: "Marcus Rivera",
    role: "CEO",
    company: "GreenLeaf Ventures",
    quote: "I've worked with many agencies over the years...",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
  },
  {
    id: 3,
    name: "Emily Chen",
    role: "Product Manager",
    company: "Orbit Solutions",
    quote: "From start to finish, the experience was seamless...",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
  },
];

function StarRating({ rating }) {
  return (
    <div style={{ display: "flex", gap: "4px", marginBottom: "1rem" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} style={{ fontSize: "1.2rem", color: i < rating ? "#fbbf24" : "#ddd" }}>★</span>
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial }) {
  return (
    <Card className="h-100 shadow-sm border-0 rounded-4 p-3">
      <Card.Body>
        <div style={{ fontSize: "3rem", color: "#6c63ff" }}>&ldquo;</div>
        <StarRating rating={testimonial.rating} />
        <Card.Text style={{ fontStyle: "italic" }}>{testimonial.quote}</Card.Text>
        <div className="d-flex align-items-center gap-2 mt-3 pt-3 border-top">
          <img src={testimonial.avatar} alt={testimonial.name}
            style={{ width: 48, height: 48, borderRadius: "50%" }} />
          <div>
            <div className="fw-bold">{testimonial.name}</div>
            <small className="text-muted">{testimonial.role} — {testimonial.company}</small>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

export default function TestimonialsCards() {
  return (
    <section className="py-5">
      <Container>
        <h2 className="text-center mb-5">What Our Clients Say</h2>
        <Row className="g-4">
          {testimonials.map((t) => (
            <Col key={t.id} md={4}>
              <TestimonialCard testimonial={t} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}