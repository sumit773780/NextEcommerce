"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Button,
  Card,
  Form,
  InputGroup,
  Spinner,
} from "react-bootstrap";
import {
  FaApple,
  FaArrowRight,
  FaEye,
  FaEyeSlash,
  FaGoogle,
} from "react-icons/fa";
import { mockApi } from "@/app/api/service";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Page = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const loginUser = async () => {
    try {
      const response = await mockApi.get("/users");
      return response.data;
    } catch (err) {
      console.error(err);
      return [];
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    try {
      setLoading(true);
      const users = await loginUser();
      const user = users.find(
        (u) => u.email === email && u.password === password
      );

      if (!user) {
        toast.error("Invalid email or password ❌");
        return;
      }
      toast.success("Login successful 🎉");
      localStorage.setItem("user", JSON.stringify(user));

      setTimeout(() => {
        router.replace("/");
      }, );

    } catch (err) {
      console.error(err);
      toast.error("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      ></div>

      {/* Card */}
      <Card
        className="shadow-lg border-0 position-relative"
        style={{
          width: "100%",
          maxWidth: "400px",
          backdropFilter: "blur(10px)",
          background: "rgba(255,255,255,0.9)",
          borderRadius: "12px",
        }}
      >
        <Card.Body className="p-4">
          <h3 className="text-center fw-bold mb-1">🧳 Shop</h3>
          <p className="text-center text-muted small mb-4">
            Welcome Back ! Enter Your Details
          </p>
          <Form onSubmit={handleSubmit}>
            {/* Email */}
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold small">Email</Form.Label>
              <InputGroup>
                <span className="input-group-text bg-light">📧</span>
                <Form.Control
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </InputGroup>
            </Form.Group>

            {/* Password */}
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold small">Password</Form.Label>
              <InputGroup>
                <span className="input-group-text bg-light">🔒</span>
                <Form.Control
                  type={showPass ? "text" : "password"}
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Button
                  variant="outline-secondary"
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass ? <FaEyeSlash /> : <FaEye />}
                </Button>
              </InputGroup>
            </Form.Group>

            {/* Submit */}
            <Button
              type="submit"
              variant="primary"
              className="w-100 fw-semibold mb-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner size="sm" className="me-2" />
                  Signing In...
                </>
              ) : (
                <>
                  Sign In <FaArrowRight />
                </>
              )}
            </Button>

            <hr className="my-3" />

            <Button variant="danger" className="w-100 mb-2">
              <FaGoogle className="me-2" />
              Continue with Google
            </Button>

            <Button variant="dark" className="w-100 mb-3">
              <FaApple className="me-2" />
              Continue with Apple
            </Button>

            <p className="text-center small mb-0">
              No account?{" "}
              <Link
                href="/auth/sign-up"
                className="text-primary fw-semibold text-decoration-none"
              >
                Sign Up
              </Link>
            </p>
          </Form>
          <ToastContainer position="top-left" autoClose={2000} />
        </Card.Body>
      </Card>
    </div>
  );
};
export default Page;