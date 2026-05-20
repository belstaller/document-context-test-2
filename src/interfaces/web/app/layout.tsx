import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'workflow test',
  description: 'Clean architecture workflow platform boilerplate',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
