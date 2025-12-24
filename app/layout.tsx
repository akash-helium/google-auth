// app/layout.js
import "./globals.css"; // (Keep your css import if you have one)
import SessionWrapper from "./components/SessionWrapper";
export const metadata = {
  title: "Google Login",
  description: "NextAuth with Refresh Token",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SessionWrapper>{children}</SessionWrapper>
      </body>
    </html>
  );
}
