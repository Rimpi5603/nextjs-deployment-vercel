import "./globals.css";
import Header from "./components/Header";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />


  {/* ✅ UPDATED: header ke niche space */}
        <main className="pt-24">
          {children}
        </main>

        {/* {children} */}
      </body>
    </html>
  );
}





