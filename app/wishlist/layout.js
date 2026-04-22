import { Col, Row } from "react-bootstrap";
import Footer from "../components/Footer";
import Header from "../components/Header";

const WishlistLayout = ({ children }) => {
    return (
        <div>
            <Header />
            <Row>
                <Col className="mt-4">
                    {children}
                </Col>
            </Row>
            <Footer />
        </div>
    );
};

export default WishlistLayout;
