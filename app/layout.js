export const metadata = {
  title: '5 Beautiful Cats',
  description: 'A collection of 5 beautiful cat images',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
