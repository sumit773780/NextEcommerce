import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import BootstrapClient from "./bootstrap";
import { Provider } from "react-redux";


export const metadata = {
  title: "Next-Ecommerce",
  description: "Sumit Baghel",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" >
      <body>
        <BootstrapClient />
          {children}
      </body>
    </html>
  );
}
