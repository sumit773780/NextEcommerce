"use client";

import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist } from "../features/wishlist/wishlistSlice";

const page = () => {
  const { wishlistItems } = useSelector((state) => state.wishlist);
  const dispatch = useDispatch();

  return (
    <Container className="py-4">
      <h2 className="mb-4">Your Wishlist </h2>

      {wishlistItems.length === 0 ? (
        <h5>No items in wishlist </h5>
      ) : (
        <Row>
          {wishlistItems.map((item) => (
            <Col key={item.id} md={3} sm={6}>
              <Card className="product-card mb-4">

                <Card.Img src={item.thumbnail} />

                <Card.Body>
                  <Card.Title>{item.title}</Card.Title>
                  <Card.Text>₹{item.price}</Card.Text>

                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() =>
                      dispatch(removeFromWishlist(item.id))
                    }
                  >
                    Remove
                  </Button>
                </Card.Body>

              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default page;