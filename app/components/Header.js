"use client";
import Link from "next/link";
import React from "react";
import { Badge, Col, Container, Nav, Navbar, Row } from "react-bootstrap";
import { Cart, Heart } from "react-bootstrap-icons";
import "./header.modal.css";
import {  FaUserAlt } from "react-icons/fa";
import { useRouter } from "next/navigation"; // ✅ IMPORTANT

const Header = () => {
  const router = useRouter(); // ✅ ADD THIS

  const handleProfileClick = (e) => {
    e.preventDefault(); // ✅ stop Link default behavior

    const user = localStorage.getItem("user");

    if (!user) {
      router.push("/auth/sign-in"); // ✅ correct path
    } else {
      router.push("/profile");
    }
  };

  return (
    <Container fluid>
      <Row className="bg-dark rounded-5 ms-3 me-3 p-1 top">
        <Col className="ms-4">
          <Navbar expand="lg" className="d-flex align-items-center justify-content-between">
            <Link href="/" className="fw-bold fs-4 text-decoration-none">
              Shop
            </Link>

            <Navbar.Toggle />
            <Navbar.Collapse>
              <Nav className="ms-auto align-items-center gap-3">
                {/* 👤 USER ICON */}
                <a href="#" onClick={handleProfileClick} className="text-white">
                  <FaUserAlt  size={20}/>
                </a>
                <Link className="text-white text-decoration-none ms-3 me-3" href="/shop">
                  Shop
                </Link>
                <Link href="/cart">
                  <Cart />
                  <Badge bg="danger" className="p-1">2</Badge>
                </Link>
                <Link href="/wishlist">
                  <Heart />
                  <Badge bg="danger" className="p-1">2</Badge>
                </Link>
              </Nav>
            </Navbar.Collapse>
          </Navbar>
        </Col>
      </Row>
    </Container>
  );
};

export default Header;