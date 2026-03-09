import './globals.css';

export const metadata = {
  title: 'Amanda Pricillia Hendriyan — UI/UX Designer & Front-End Developer',
  description:
    'Portfolio of Amanda Pricillia Hendriyan — UI/UX Designer and Front-End Developer crafting beautiful, user-centered digital experiences.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&family=DM+Mono:wght@300;400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}