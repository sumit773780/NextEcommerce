"use client";

import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Nav,
  Table,
  Badge,
} from "react-bootstrap";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast, ToastContainer } from "react-toastify";
import { LuLogOut } from "react-icons/lu";

const API = "https://69d49118d396bd74235d2f35.mockapi.io";

const Page = () => {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("account");
  const [orders, setOrders] = useState([]);

  //  Fetch Orders
  const fetchOrders = async (userId) => {
    try {
      const res = await fetch(`${API}/orders?userId=${userId}`);
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load orders ❌");
    }
  };

  //  Protect Page
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      router.replace("/auth/sign-in");
    } else {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);

      // API call
      fetchOrders(parsedUser.id);
    }
  }, [router]);

  //  React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  useEffect(() => {
    if (user) {
      reset(user);
    }
  }, [user, reset]);

  //  Update Profile (API + local)
  const onSubmit = async (data) => {
    try {
      const res = await fetch(`${API}/users/${user.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const updatedUser = await res.json();

      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);

      toast.success("Profile Updated ✅");
    } catch (err) {
      console.log(err);
      toast.error("Update failed ❌");
    }
  };

  //  Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    router.replace("/");
  };

  // 🎨 Status Badge Color
  const getStatusBadge = (status) => {
    if (status === "Delivered") return "success";
    if (status === "Pending") return "warning";
    if (status === "In Progress") return "primary";
    return "secondary";
  };

  if (!user) return null;

  return (
    <Container className="mt-5">
      <Row>
        {/* Sidebar */}
        <Col md={3} className="mb-4">
          <Card className="shadow-sm">
            <Card.Body>
              <h5 className="mb-3">👤 {user.name}</h5>

              <Nav className="flex-column">
                <Nav.Link
                  active={activeTab === "account"}
                  onClick={() => setActiveTab("account")}
                >
                  Account Info
                </Nav.Link>

                <Nav.Link
                  active={activeTab === "orders"}
                  onClick={() => setActiveTab("orders")}
                >
                  Orders
                </Nav.Link>

                <Nav.Link onClick={handleLogout} className="text-danger">
                  Logout <LuLogOut size={20} className="ms-4" />
                </Nav.Link>
              </Nav>
            </Card.Body>
          </Card>
        </Col>

        {/* Main Content */}
        <Col md={9}>
          {/* 🧾 Profile Form */}
          {activeTab === "account" && (
            <Card className="shadow-sm mb-4">
              <Card.Body>
                <h4 className="mb-4">Update Profile</h4>

                <Form onSubmit={handleSubmit(onSubmit)}>
                  <Row className="mb-3">
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Full Name</Form.Label>
                        <Form.Control
                          {...register("name", {
                            required: "Name is required",
                          })}
                        />
                        <p className="text-danger">{errors.name?.message}</p>
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Phone</Form.Label>
                        <Form.Control
                          {...register("phone", {
                            required: "Phone is required",
                            minLength: {
                              value: 10,
                              message: "Minimum 10 digits",
                            },
                          })}
                        />
                        <p className="text-danger">{errors.phone?.message}</p>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: "Invalid email",
                        },
                      })}
                    />
                    <p className="text-danger">{errors.email?.message}</p>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Address</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      {...register("address", {
                        required: "Address is required",
                      })}
                    />
                    <p className="text-danger">{errors.address?.message}</p>
                  </Form.Group>

                  <Button type="submit" variant="success" className="w-100">
                    Save Changes
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          )}

          {/* 📦 Orders */}
          {activeTab === "orders" && (
            <Card className="shadow-sm">
              <Card.Body>
                <h4 className="mb-3">Your Orders</h4>

                <div className="table-responsive">
                  <Table striped bordered hover responsive>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Price</th>
                      </tr>
                    </thead>

                    <tbody>
                      {orders.length > 0 ? (
                        orders.map((order) => (
                          <tr key={order.id}>
                            <td>{order.id}</td>
                            <td>{order.date}</td>
                            <td>
                              <Badge bg={getStatusBadge(order.status)}>
                                {order.status}
                              </Badge>
                            </td>
                            <td>${order.price}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="text-center">
                            No Orders Found 😢
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </Table>
                </div>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>

      <ToastContainer position="top-right" autoClose={2000} />
    </Container>
  );
};

export default Page;
