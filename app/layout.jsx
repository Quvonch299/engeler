import Footer from "@/components/footer";
import "./globals.css";
export const metadata = {
  title: "Engler",
  description: "Your dream house",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        {children}
        <Footer/>
      </body>
    </html>
  );
}
