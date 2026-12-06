import './globals.css'
export const metadata = { title: 'ZENIT BARBER CLUB', description: 'Agendador ZENIT BARBER CLUB' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body style={{ margin: 0, background: '#050505' }}>{children}</body>
    </html>
  )
}
