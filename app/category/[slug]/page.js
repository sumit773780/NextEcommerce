"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Container, Row, Col } from "react-bootstrap";
import ProductCard from "@/components/product/ProductCard";

const page = () => {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      const res = await fetch(`https://dummyjson.com/products/category/${slug}`);
      const data = await res.json();
      setProducts(data.products);
    };

    fetchCategoryProducts();
  }, [slug]);

  return (
    <Container className="py-4">
      <h2>{slug.toUpperCase()}</h2>

      <Row>
        {products.map((product) => (
          <Col key={product.id} md={3} sm={6}>
            <ProductCard product={product} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default page;