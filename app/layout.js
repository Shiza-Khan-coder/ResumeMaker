import './globals.css';
import AppProvider from '../components/AppProvider';
import Nav from '../components/ui/Nav';

export const metadata = {
  title: 'Resume Maker — Build a resume that gets noticed',
  description: 'Resume builder with 15 distinct templates, live A4 preview, customization and a resume quality score.',
};
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AppProvider>
          <Nav />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
