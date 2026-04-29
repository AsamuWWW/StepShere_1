import { Helmet } from 'react-helmet-async'
import { Card } from '@/components/ui/card'

export default function AboutPage() {
  return (
    <>
      <Helmet><title>关于 - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">关于我</h1>
        <Card className="p-6 space-y-4">
          <p className="text-lg leading-relaxed">Hi，欢迎来到 StepSphere！</p>
          <p className="text-muted-foreground leading-relaxed">
            我是一名热爱编程的大学生，在这里分享我在编程学习路上的思考、经验和心得。希望通过这个平台，能够帮助同样在编程道路上探索的你少走一些弯路。
          </p>
          <p className="text-muted-foreground leading-relaxed">
            这里的内容涵盖前端开发、后端技术、计算机基础、面试指南等多个方向。无论你是编程新手还是有一定经验的开发者，相信都能在这里找到有价值的内容。
          </p>
        </Card>
      </div>
    </>
  )
}
