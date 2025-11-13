import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/Home.css";
import AOS from "aos";
import "aos/dist/aos.css";
import ScrollWheel from "../components/ScrollWheel";
// Icons
import {
  FaUtensils,
  FaChartBar,
  FaUsers,
  FaMobileAlt,
  FaCogs,
} from "react-icons/fa";
import WelcomePopup from "../components/WelcomePopup";

const Home: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      duration: 1000, // 1.2s is smoother than 4s
      easing: "ease-in-out", // keep smooth transition
      once: true, // animate every time you scroll into view
      mirror: true, // optional: animate out when scrolling back
      offset: 100, // triggers a bit before element enters view
    });
  }, []);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <ScrollWheel />
      <WelcomePopup />
      <header className="hero-section text-center py-5" data-aos="fade-down">
        <h1 className="display-4 fw-bold mb-4">
          Welcome to Restaurant Management System (RMS)
        </h1>
        <p className="lead mb-4">
          A comprehensive full-stack solution for modern restaurant operations,
          featuring QR-based ordering, real-time kitchen management, and
          seamless integrations.
        </p>
        <button
          className="btn btn-primary btn-lg"
          onClick={() => navigate("/login")}
        >
          Login to Get Started
        </button>
      </header>

      {/* Overview */}
      <section className="overview-section py-5 bg-light" data-aos="fade-up">
        <div className="container">
          <h2 className="text-center mb-5">About the Project</h2>
          <p className="text-center mb-4">
            The Restaurant Management System is designed to streamline all
            aspects of restaurant operations, from guest ordering to kitchen
            workflow and financial reporting. Built with efficiency and user
            experience in mind, it supports multiple user roles and integrates
            with popular services to enhance productivity and customer
            satisfaction.
          </p>
          <p className="text-center">
            This system provides a complete reference for developers and
            operators, covering architecture, database design, APIs, and
            workflows as detailed in our technical documentation.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits-section b-section py-5" data-aos="fade-up">
        <div className="container">
          <div className="row">
            <h2 className="text-center text-color mb-5">Why Use RMS?</h2>
            <div className="col-md-4 mb-4">
              <div
                className="card h-100 shadow-sm text-center"
                data-aos="zoom-in"
              >
                <div className="card-body">
                  <FaUtensils size={40} className="icon mb-3" />
                  <h3 className="card-title">Streamlined Operations</h3>
                  <p className="card-text">
                    Handle QR-based dine-in orders, waiter assignments, and
                    takeaway management efficiently.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div
                className="card h-100 shadow-sm text-center"
                data-aos="zoom-in"
                data-aos-delay="100"
              >
                <div className="card-body">
                  <FaCogs size={40} className="icon mb-3" />
                  <h3 className="card-title">Seamless Integrations</h3>
                  <p className="card-text">
                    Connect with food aggregators, payment gateways, and
                    WhatsApp for receipts and notifications.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div
                className="card h-100 shadow-sm text-center"
                data-aos="zoom-in"
                data-aos-delay="200"
              >
                <div className="card-body">
                  <FaChartBar size={40} className="icon mb-3" />
                  <h3 className="card-title">Advanced Analytics</h3>
                  <p className="card-text">
                    Access GST-ready reports, sales analytics, inventory
                    tracking, and staff performance metrics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section py-5 bg-light" data-aos="fade-up">
        <div className="container">
          <h2 className="text-center mb-5">Key Features</h2>
          <div className="row">
            <div className="col-12 col-md-6 mb-4">
              <div className="card h-100 shadow-sm" data-aos="fade-right">
                <div className="card-body">
                  <FaUsers size={40} className="icon mb-3" />
                  <h3 className="card-title">User Roles & Permissions</h3>
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item">Admin: Full access</li>
                    <li className="list-group-item">
                      Manager: Operational oversight
                    </li>
                    <li className="list-group-item">
                      Receptionist: Table management
                    </li>
                    <li className="list-group-item">
                      Chef: Kitchen operations
                    </li>
                    <li className="list-group-item">Waiter: Order delivery</li>
                    <li className="list-group-item">
                      Cashier: Payment processing
                    </li>
                    <li className="list-group-item">
                      Guest: QR-based ordering
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 mb-4">
              <div className="card h-100 shadow-sm" data-aos="fade-left">
                <div className="card-body">
                  <FaMobileAlt size={40} className="icon mb-3" />
                  <h3 className="card-title">Core Modules</h3>
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item">
                      Guest PWA for menu browsing and ordering
                    </li>
                    <li className="list-group-item">
                      Kitchen Display System (KDS) with Kanban workflow
                    </li>
                    <li className="list-group-item">
                      POS for billing and receipts
                    </li>
                    <li className="list-group-item">
                      Admin Dashboard for analytics and reporting
                    </li>
                    <li className="list-group-item">
                      Inventory and stock management
                    </li>
                    <li className="list-group-item">
                      Real-time notifications and updates
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section
        className="cta-section text-center py-5 text-white"
        data-aos="fade-in"
      >
        <h2 className="mb-4">Ready to Transform Your Restaurant Operations?</h2>
        <button
          className="btn btn-secondary btn-lg"
          onClick={() => navigate("/login")}
        >
          Join Now
        </button>
      </section>

      {/* Footer */}
      <footer className="footer py-4 text-center" data-aos="fade-up">
        <p className="mb-2">© 2025 RMS. All rights reserved.</p>
        <div>
          <a href="#" title="Facebook" aria-label="Facebook">
            <i className="bi bi-facebook mx-2"></i>
          </a>
          <a href="#" title="Instagram" aria-label="Instagram">
            <i className="bi bi-instagram mx-2"></i>
          </a>
          <a href="#" title="LinkedIn" aria-label="LinkedIn">
            <i className="bi bi-linkedin mx-2"></i>
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Home;
