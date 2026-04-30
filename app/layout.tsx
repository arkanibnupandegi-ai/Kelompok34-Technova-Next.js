import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function RootLayout({ children }: any) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        <Header />

        <main className="p-6 min-h-screen">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}