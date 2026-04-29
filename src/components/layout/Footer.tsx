import { Link } from 'react-router-dom'
import { ExternalLink, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <Link to="/" className="text-lg font-bold">
              <span className="text-primary">Step</span>Sphere
            </Link>
            <p className="text-sm text-muted-foreground mt-1">
              面向大学生的编程技术分享平台
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors">
              <ExternalLink className="h-5 w-5" />
            </a>
            <a href="mailto:hello@stepsphere.dev"
              className="text-muted-foreground hover:text-foreground transition-colors">
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
        <div className="text-center text-xs text-muted-foreground mt-6 border-t pt-4">
          &copy; {new Date().getFullYear()} StepSphere. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
