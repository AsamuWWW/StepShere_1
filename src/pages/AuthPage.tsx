import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Helmet } from 'react-helmet-async'

export default function AuthPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { signIn, signUp, user } = useAuth()
  const isLogin = location.pathname === '/login'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (user) {
    navigate('/')
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    let result
    if (isLogin) {
      result = await signIn(email, password)
    } else {
      result = await signUp(email, password, username)
    }

    if (result.error) setError(result.error)
    else if (!isLogin) {
      alert('注册成功！请检查邮箱确认注册。')
      navigate('/login')
    }
    setLoading(false)
  }

  return (
    <>
      <Helmet><title>{isLogin ? '登录' : '注册'} - StepSphere</title></Helmet>
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">{isLogin ? '欢迎回来' : '加入 StepSphere'}</CardTitle>
            <CardDescription>{isLogin ? '登录你的账户继续学习' : '注册开始你的编程学习之旅'}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="username">用户名</Label>
                  <Input id="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">邮箱</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">密码</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? '处理中...' : isLogin ? '登录' : '注册'}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="justify-center">
            <Button variant="link" onClick={() => navigate(isLogin ? '/register' : '/login')}>
              {isLogin ? '还没有账户？去注册' : '已有账户？去登录'}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </>
  )
}
