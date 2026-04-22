"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Container, Row, Col, Spinner, Button, Badge } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { FaHeart } from "react-icons/fa";

// API
import { addToWishlist } from "@/app/features/wishlist/wishlistSlice";
import { addToCart } from "@/app/features/cart/cartSlice";
import { getProductById } from "@/app/services/productapi";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);

        const data = await getProductById(id);
        setProduct(data);
        setMainImage(data?.thumbnail);

      } catch (error) {
        console.error("Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Loading
  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
      </div>
    );
  }

  // Not Found
  if (!product) {
    return (
      <Container className="py-5 text-center">
        <h4>Product not found</h4>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row>

        {/* LEFT: IMAGE SECTION */}
        <Col md={6}>
          <div className="text-center mb-3">
            <img
              src={mainImage}
              alt={product.title}
              className="img-fluid rounded border"
              style={{ maxHeight: "400px" }}
            />
          </div>

          <div className="d-flex gap-2 overflow-auto">
            {product.images?.map((img, index) => (
              <img
                key={index}
                src={img}
                alt="thumb"
                onClick={() => setMainImage(img)}
                className={`img-thumbnail ${
                  mainImage === img ? "border-primary" : ""
                }`}
                style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "cover",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </Col>

        {/* RIGHT: PRODUCT DETAILS */}
        <Col md={6}>
          <Badge bg="info" className="mb-2 text-capitalize">
            {product.category}
          </Badge>

          <h2 className="fw-bold">{product.title}</h2>

          <h3 className="text-success my-3">₹ {product.price}</h3>

          <p className="text-muted">{product.description}</p>

          {/* ACTION BUTTONS */}
          <div className="d-flex gap-3 mt-4">
            <Button
              variant="dark"
              onClick={() => {
                dispatch(addToCart(product));
                toast.success("Added to Cart");
              }}
            >
              Add to Cart
            </Button>

            <Button
              variant="outline-danger"
              onClick={() => {
                dispatch(addToWishlist(product));
                toast.info("Added to Wishlist");
              }}
            >
              <FaHeart />
            </Button>
          </div>
        </Col>

      </Row>
    </Container>
  );
};

export default ProductDetail;