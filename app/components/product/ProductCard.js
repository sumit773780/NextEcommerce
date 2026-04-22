"use client";

import React from "react";
import { Card, Button, CardImg, CardBody, CardTitle, CardText } from "react-bootstrap";
import Link from "next/link";

const ProductCard = ({ product }) => {
  return (
    <Card className="h-100 shadow-sm product-card">
      
      {/* Product Image */}
      <Link href={`/product/${product.id}`}>
        <div className="product-img-wrapper">
          <CardImg
            variant="top"
            src={product.thumbnail}
            alt={product.title}
            className="product-img"
          />
        </div>
      </Link>
      <CardBody className="d-flex flex-column">
        {/* Title */}
        <CardTitle className="product-title">
          {product.title.length > 40
            ? product.title.slice(0, 40) + "..."
            : product.title}
        </CardTitle>
        {/* Category */}
        <CardText className="text-muted small text-capitalize">
          {product.category}
        </CardText>
        {/* Price + Rating */}
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <span className="fw-bold text-success">
            ₹ {product.price}
          </span>
          <span className="text-warning small">
            ⭐ {product.rating}
          </span>
        </div>
        {/* Button */}
        <Button
          as={Link}
          href={`/product/${product.id}`}
          variant="dark"
          className="mt-3 w-100"
        >
          View Details
        </Button>
      </CardBody>
    </Card>
  );
};

export default ProductCard;