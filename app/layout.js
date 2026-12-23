import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/dm-sans';
import '@fontsource/ibm-plex-mono/latin-500.css';
import { themeScript } from '../components/ThemeToggle';
import './globals.css';

export const metadata = {
  title: 'Adhithyan LS | AI and software developer',
  description: 'Developer in Chennai and co-founder of Buildify. I build custom software and AI solutions for businesses.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
