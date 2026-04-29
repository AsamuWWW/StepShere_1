import { AuthProvider } from '@/contexts/AuthContext'

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-background">
        <h1 className="text-3xl font-bold p-8">StepSphere</h1>
        <p className="px-8 text-muted-foreground">Blog platform coming soon...</p>
      </div>
    </AuthProvider>
  )
}

export default App
