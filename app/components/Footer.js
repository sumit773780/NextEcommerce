'use client';

import Link from 'next/link';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { FaFacebook, FaInstagram, FaTwitter, FaCcVisa, FaCcMastercard, FaCcPaypal } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-dark text-light pt-5 pb-3 mt-5">
            <Container>
                <Row>
                    <Col md={3} sm={6} className="mb-4">
                        <h2>Shop</h2>
                        <p>Subscribe for updates & offers</p>
                    </Col>
                    <Col md={3} sm={6} className="mb-4">
                        <h3>Quick Links</h3>
                        <ul className="list-unstyled pb-1">
                            <li><Link href="/shop" className="text-light text-decoration-none">Shop</Link></li>
                            <li><Link href="/about" className="text-light text-decoration-none">About</Link></li>
                            <li><Link href="/contact" className="text-light text-decoration-none">Contact</Link></li>
                            <li><Link href="/faq" className="text-light text-decoration-none">FAQ</Link></li>
                        </ul>
                    </Col>
                    <Col md={3} sm={6} className="mb-4">
                        <h3>Customer Service</h3>
                        <ul className="list-unstyled pb-1">
                            <li><Link href="/returns" className="text-light text-decoration-none">Returns</Link></li>
                            <li><Link href="/shipping" className="text-light text-decoration-none">Shipping</Link></li>
                            <li><Link href="/privacy-policy" className="text-light text-decoration-none">Privacy Policy</Link></li>
                        </ul>
                    </Col>
                    <Col md={3} sm={6} className="mb-4">
                        <h3>Follow Us</h3>
                        <div className="d-flex gap-3 mb-3">
                            <Link href="#" className="text-light"><FaFacebook size={20}  fill='blue'/></Link>
                            <Link href="#" className="text-light"><FaInstagram size={20} fill='orange' /></Link>
                            <Link href="#" className="text-light"><FaTwitter size={20}  fill='blue'/></Link>
                        </div>
                        <h4>We Accept</h4>
                        <div className="d-flex gap-3">
                            <FaCcVisa size={30}/>
                            <FaCcMastercard size={30} />
                            <FaCcPaypal size={30} />
                        </div>
                    </Col>
                </Row>

                <hr className="border-light" />
                <Row>
                    <Col className="text-center">
                        <p className="mb-0">
                            © {new Date().getFullYear()} Shop. All rights reserved.
                        </p>
                    </Col>
                </Row>

            </Container>
        </footer>
    );
}