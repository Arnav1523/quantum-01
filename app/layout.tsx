import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Arnav Dhande — QUANTUM / 01',
  description: 'An immersive portfolio by Arnav Dhande, Computer Science & Engineering student at Ramdeobaba University, exploring Semester 01 foundations and the quantum frontier.',
  themeColor: '#07070d',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
