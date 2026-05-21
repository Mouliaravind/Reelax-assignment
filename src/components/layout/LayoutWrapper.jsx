export default function LayoutWrapper({ children }) {
  return (
    <div className="min-h-screen bg-background px-6 py-6">
      {children}
    </div>
  )
}