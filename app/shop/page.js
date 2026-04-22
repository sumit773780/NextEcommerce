"use client";

import React, { useEffect, useState } from "react";
import { Container, Row, Col, Spinner, Form } from "react-bootstrap";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import ProductCard from "../components/product/ProductCard";

const ShopPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("");

  const searchParams = useSearchParams();
  const query = searchParams.get("search");
  const category = searchParams.get("category"); 

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = "https://dummyjson.com/products";

        if (query) {
          url = `https://dummyjson.com/products/search?q=${query}`;
        } else if (category) {
          url = `https://dummyjson.com/products/category/${category}`;
        }

        const res = await axios.get(url);
        setProducts(res.data.products);
      } catch (error) {
        console.error("Error fetching products", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [query, category]);

  // Sorting
  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    return 0;
  });

  return (
    <Container className="py-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="text-capitalize">
          {category ? category : query ? `Search: ${query}` : "All Products"}
        </h3>

        {/* Sorting */}
        <Form.Select
          style={{ width: "200px" }}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </Form.Select>
      </div>

      {/* Content */}
      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" />
        </div>
      ) : sortedProducts.length === 0 ? (
        <p className="text-center">No products found</p>
      ) : (
        <Row>
          {sortedProducts.map((product) => (
            <Col key={product.id} md={6} lg={4} xl={3} className="mb-4">
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default ShopPage;