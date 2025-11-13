import Slider from "react-slick";
import { motion } from "framer-motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const RestaurantShowcaseSlideshow = () => {
  const navigate = useNavigate();
  const images = [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
    "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae",
  ];

  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    fade: true,
    pauseOnHover: false,
    speed: 1000,
    cssEase: "linear",
  };

  return (
    <div className="slideshow-container position-relative w-100 vw-100 vh-100 d-flex">
      {/* Full-screen slideshow */}
      <Slider {...settings} className="w-100 h-100">
        {images.map((src, i) => (
          <div
            key={i}
            className="d-flex justify-content-center align-items-center h-100"
          >
            <motion.img
              src={src}
              alt={`bg-${i}`}
              className="img-fluid"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 4, ease: "easeInOut" }}
            />
          </div>
        ))}
      </Slider>
      {/* Gradient overlay */}
      <div className="position-absolute w-100 h-100 gradinet-bg" />
      {/* Main content: Left (promotional text) and Right (login card) */}
      <div className="container position-absolute w-100 h-100 d-flex flex-column flex-lg-row align-items-center justify-content-between p-4">
        {/* Left-side content */}
        <motion.div
          className="left-content text-center text-lg-start login-left"
          initial={{ opacity: 0.9, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="display-4 fw-bold">
            Manage Your Restaurant with Ease
          </h1>
          <p className="lead">
            Streamline operations, track orders, and boost efficiency with our
            all-in-one restaurant management software.
          </p>
          <Button
            variant="outline-light button"
            className="mt-3"
            onClick={() => navigate("/home")}
          >
            Learn More
          </Button>
        </motion.div>
        {/* Right-side login card */}
        <motion.div
          className="login-card p-4 shadow-lg rounded"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{
            background: "var(--surface)",
            width: "100%",
            maxWidth: "400px",
          }}
        >
          <h3 className="text-center" style={{ color: "var(--text-primary)" }}>
            Welcome Back
          </h3>
          <p className="text-center" style={{ color: "var(--text-secondary)" }}>
            Sign in to continue
          </p>
          <Form>
            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label style={{ color: "var(--text-primary)" }}>
                Email address
              </Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                style={{ borderColor: "var(--border)" }}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formPassword">
              <Form.Label style={{ color: "var(--text-primary)" }}>
                Password
              </Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter your password"
                style={{ borderColor: "var(--border)" }}
              />
            </Form.Group>

            <div className="d-flex justify-content-between mb-3">
              <Form.Check
                type="checkbox"
                label="Remember me"
                style={{ color: "var(--text-secondary)" }}
              />
              <a
                href="#"
                className="forgot-link"
                style={{ color: "var(--primary)" }}
              >
                Forgot Password?
              </a>
            </div>

            <div className="d-grid">
              <Button
                style={{
                  backgroundColor: "var(--primary)",
                  borderColor: "var(--primary)",
                  color: "var(--text-teritary)",
                }}
                type="submit"
              >
                Login
              </Button>
            </div>
          </Form>

          <p
            className="text-center mt-3 form-text"
            style={{ color: "var(--text-secondary)" }}
          >
            Don’t have an account?{" "}
            <a href="#" style={{ color: "var(--primary)" }}>
              Register
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default RestaurantShowcaseSlideshow;
