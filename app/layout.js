import './globals.css';

export const metadata = {
  title: 'Northline Goods Comparison',
  description: 'A small storefront comparison showing how similar websites can feel different during real use.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
