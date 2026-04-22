"use client";

import { mockApi } from "@/app/api/service";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Button,
  Card,
  Col,
  Form,
  InputGroup,
  Row,
  Spinner,
} from "react-bootstrap";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Page = () => {
  const router = useRouter();
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
  });

  const registerUser = async (newUserData) => {
    try {
      const response = await mockApi.post("/users", newUserData);
      return response.data;
    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);
      throw error;
    }
  };

  const handleOnSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    const newUserInfo = {
      name: data.username,
      email: data.email,
      password: data.password,
      phone: data.phone,
    };

    try {
      setLoading(true);

      await registerUser(newUserInfo);

      toast.success("Account Created successfully 🎉");

      setTimeout(() => {
        router.replace("/auth/sign-in");
      }, );
    } catch (err) {
      console.error("Error:", err);
      toast.error("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid vh-100">
      <Row className="h-100">
        <Col
          md={6}
          className="d-none d-md-block p-0"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <Col
          xs={12}
          md={6}
          className="d-flex justify-content-center align-items-center"
        >
          <Card className="border-0 w-100" style={{ maxWidth: "620px" }}>
            <Card.Body className="p-4">
              <h3 className="text-center fw-bold mb-1">🧳 Shop</h3>
              <p className="text-center text-muted small mb-3">
                Create your account today!
              </p>
              <Form onSubmit={handleSubmit(handleOnSubmit)}>
                {/* Username */}
                <Form.Group className="mb-2">
                  <Form.Label>User Name</Form.Label>
                  <Form.Control
                    placeholder="User Name"
                    {...register("username", {
                      required: "Username is required",
                    })}
                  />
                  {errors.username && (
                    <small className="text-danger">
                      {errors.username.message}
                    </small>
                  )}
                </Form.Group>
                {/* Email */}
                <Form.Group className="mb-2">
                  <Form.Label>Email</Form.Label>
                  <InputGroup>
                    <span className="input-group-text">📧</span>
                    <Form.Control
                      type="email"
                      placeholder="Enter email"
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: "Invalid email",
                        },
                      })}
                    />
                  </InputGroup>
                  {errors.email && (
                    <small className="text-danger">
                      {errors.email.message}
                    </small>
                  )}
                </Form.Group>
                {/* Phone */}
                <Form.Group className="mb-2">
                  <Form.Label>Phone</Form.Label>
                  <InputGroup>
                    <span className="input-group-text">📱</span>
                    <Form.Control
                      type="tel"
                      placeholder="10 digit number"
                      {...register("phone", {
                        required: "Phone is required",
                        pattern: {
                          value: /^[0-9]{10}$/,
                          message: "Enter valid 10 digit number",
                        },
                      })}
                    />
                  </InputGroup>
                  {errors.phone && (
                    <small className="text-danger">
                      {errors.phone.message}
                    </small>
                  )}
                </Form.Group>

                {/* Password */}
                <Form.Group className="mb-2">
                  <Form.Label>Password</Form.Label>
                  <InputGroup>
                    <span className="input-group-text">🔒</span>
                    <Form.Control
                      type={showPass ? "text" : "password"}
                      placeholder="Enter password"
                      {...register("password", {
                        required: "Password is required",
                        minLength: {
                          value: 6,
                          message: "Min 6 characters required",
                        },
                      })}
                    />
                    <Button
                      variant="outline-secondary"
                      onClick={() => setShowPass(!showPass)}
                    >
                      {showPass ? <FaEyeSlash /> : <FaEye />}
                    </Button>
                  </InputGroup>
                  {errors.password && (
                    <small className="text-danger">
                      {errors.password.message}
                    </small>
                  )}
                </Form.Group>
                {/* Confirm Password */}
                <Form.Group className="mb-3">
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Confirm password"
                    {...register("confirmPassword", {
                      required: "Confirm Password is required",
                    })}
                  />
                  {errors.confirmPassword && (
                    <small className="text-danger">
                      {errors.confirmPassword.message}
                    </small>
                  )}
                </Form.Group>

                {/* Terms */}
                <Form.Check
                  type="checkbox"
                  className="mb-3"
                  required
                  label={
                    <small>
                      I agree to <Link href="#">Terms</Link> and{" "}
                      <Link href="#">Privacy Policy</Link>
                    </small>
                  }
                />

                {/* Submit */}
                <Button
                  type="submit"
                  variant="primary"
                  className="w-100 mb-2"
                  disabled={loading}
                >{loading ? (<><Spinner size="sm" className="me-2" />Creating...</>) : ("Create Account →")}
                </Button>
                {/* Login */}
                <p className="text-center small mb-0">
                  Already have an account?{" "}
                  <Link
                    href="/auth/sign-in"
                    className="text-primary fw-semibold"
                  >
                    Sign In
                  </Link>
                </p>
              </Form>
              <ToastContainer position="top-right" autoClose={2000} />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Page;