import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { supabase } from '@/lib/supabase'
import { Helmet } from 'react-helmet-async'
import { Rocket, TrendingUp, Code, Briefcase } from 'lucide-react'

const iconMap: Record<string, React.ReactNode> = {
  rocket: <Rocket className="h-8 w-8" />,
  "trending-up": <TrendingUp className="h-8 w-8" />,
  code: <Code className="h-8 w-8" />,
  briefcase: <Briefcase className="h-8 w-8" />,
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([])

  useEffect(() => {
    supabase
      .from('categories')
      .select('*, article_categories(count)')
      .order('sort_order')
      .then(({ data }) => {
        if (data) {
          setCategories(data.map((c: any) => ({
            ...c,
            article_count: c.article_categories?.[0]?.count || 0,
          })))
        }
      })
  }, [])

  return (
    <>
      <Helmet><title>知识库 - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <h1 className="text-3xl font-bold mb-2">知识库</h1>
        <p className="text-muted-foreground mb-8">按学习阶段体系化浏览编程知识</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <Link key={cat.id} to={`/category/${cat.slug}`}>
              <Card className="h-full hover:shadow-lg transition-all duration-300 hover:border-primary/50 group">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="text-primary group-hover:scale-110 transition-transform">
                      {iconMap[cat.icon] || <Code className="h-8 w-8" />}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{cat.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{cat.article_count} 篇文章</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{cat.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
