export const metadata = {
  title: 'Fitness Coaching Platform',
  description: 'Professional fitness coaching platform platform',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}