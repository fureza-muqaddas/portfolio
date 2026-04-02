import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Fureza Muqaddas — AI Developer & Data Scientist',
  description: 'Portfolio of Fureza Muqaddas — AI Developer and Data Scientist based in Edmonton, AB.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
