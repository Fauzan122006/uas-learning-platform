import "./globals.css";

export const metadata = {
  title: "Platform E-Learning - Persiapan UAS",
  description: "Platform pembelajaran berbasis Markdown untuk persiapan Ujian Akhir Semester",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="antialiased bg-gray-50">
        {children}
      </body>
    </html>
  );
}
