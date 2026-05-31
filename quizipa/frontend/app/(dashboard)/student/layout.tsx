import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Student Dashboard - QUIZIPA',
};

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children;
}
