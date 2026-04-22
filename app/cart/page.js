"use client";

import Link from "next/link";
import { Fragment } from "react";
import { Button, Card, Col, Container, Form, Image, InputGroup, Row } from "react-bootstrap";
import { ArrowLeft, CurrencyDollar, Trash } from "react-bootstrap-icons";


const page = () => {

  return (
    <div>
      <Container className="my-5">
        <h3 className="mb-5">Your Shopping Cart</h3>
        <Row className="mx-auto">
          <Col lg={8} className="mx-auto">
            <Row className="fw-bold border-bottom pb-2 mb-text-center">
              <Col lg={5} className="text-start">Product Item</Col>
              <Col lg={2}>Price</Col>
              <Col lg={2}>Quantity</Col>
              <Col lg={2}>Total Price</Col>
              <Col lg={1}>Remove</Col>
            </Row>
            <Card className="mb-4 border-0">
              <Card.Body>
                <Fragment>
                  <Row className="align-items-center mb-3">
                    <Col md={2} className=" ">
                      <Image
                        rounded
                        fluid
                        className=" Image"
                      />
                    </Col>
                    <Col md={3}>
                      <h6>Shoes</h6>
                    </Col>
                    <Col md={2}>
                      <p><CurrencyDollar />5500</p>
                    </Col>

                    <Col md={2}>
                      <InputGroup size="sm">
                        <Button
                          variant="outline-secondary"
                        >
                          -
                        </Button>
                        <Form.Control
                          readOnly
                          className="text-center"
                        />
                        <Button
                          variant="outline-secondary"
                        >
                          +
                        </Button>
                      </InputGroup>
                    </Col>
                    <Col md={2} className="text-end">
                      <p className="fw-bold">
                        <CurrencyDollar />1200
                      </p>
                    </Col>
                    <Col md={1}>
                      <Button
                      className="ms-3"
                        size="sm"
                        variant="outline-danger">
                          <Trash />
                      </Button>
                    </Col>
                  </Row>
                  <hr />
                </Fragment>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={3}>
            <Card className="mb-4">
              <Card.Body>
                <h5 className="mb-4">Order Summary</h5>
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal</span>
                  <span><CurrencyDollar />35</span>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping</span>
                  <span><CurrencyDollar />85</span>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <span>Discount :20%</span>
                  <span> <CurrencyDollar />20%</span>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <span>Tax (18%)</span>
                  <span>
                    <CurrencyDollar />58
                  </span>
                </div>

                <hr />

                <div className="d-flex justify-content-between mb-3">
                  <strong>Total</strong>
                  <strong>
                    <CurrencyDollar />85
                  </strong>
                </div>

                <Button variant="primary" className="w-100">
                  Proceed to Checkout
                </Button>
              </Card.Body>
            </Card>
            <Card>
              <Card.Body>
                <h5 className="mb-3">Apply Promo Code</h5>
                <InputGroup>
                  <Form.Control
                    placeholder="Enter promo code"
                    value="30"
                  />
                  <Button
                    variant="outline-secondary"
                  >
                    Apply
                  </Button>
                </InputGroup>
                <h6>85</h6>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <Button as={Link} href="/product" variant="outline-primary">
          <ArrowLeft /> Continue Shopping
        </Button>
      </Container>

    </div>
  )
}

export default page;