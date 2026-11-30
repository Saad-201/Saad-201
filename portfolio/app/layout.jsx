import "./globals.css";

export const metadata = {
  title: "Saad Shallan | Software Developer",
  description: "Portfolio of Saad Shallan, an Electronics and Communication Engineering graduate and software developer working across web and mobile applications.",
  openGraph: {
    title: "Saad Shallan | Software Developer",
    description: "Selected web and mobile development projects, experience, and technical skills."
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}