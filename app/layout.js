import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "William Wesley | Portfolio",
  description: "Professional Portfolio of William Wesley",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
