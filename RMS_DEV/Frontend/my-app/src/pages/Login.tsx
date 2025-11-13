import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../state/store";
import { AppDispatch } from "../state/store";
import { Container, Row, Col } from "react-bootstrap";
import "../styles/global.css";
import RestaurantShowcaseSlideshow from "../components/RestaurantShowcaseSlideshow";
import FoodPanel from "../components/FoodPanel";

const Login: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { userName, password } = useSelector((state: RootState) => state.auth);
  return (
    <Container fluid className="login-container">
      <Row className="min-vh-100">
        <Col
          xs={12}
          md={12}
          className="d-flex justify-content-center align-items-center p-0"
        >
          <RestaurantShowcaseSlideshow />
          <FoodPanel type="flow" />
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
