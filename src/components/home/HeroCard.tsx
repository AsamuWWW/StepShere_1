import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ExternalLink, Mail, MapPin, GraduationCap, Briefcase, Globe } from 'lucide-react'

interface HeroCardProps {
  profile: {
    display_name: string
    bio: string | null
    avatar_url: string | null
    github: string | null
    website: string | null
  }
}

export default function HeroCard({ profile }: HeroCardProps) {
  return (
    <Card className="overflow-hidden border-0 shadow-lg bg-gradient-to-br from-primary/5 via-primary/10 to-background">
      <CardContent className="p-8 md:p-12">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <Avatar className="h-28 w-28 ring-4 ring-background shadow-xl">
            <AvatarImage src={profile.avatar_url || ''} />
            <AvatarFallback className="text-3xl bg-primary/20 text-primary">
              {profile.display_name?.charAt(0) || 'S'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold tracking-tight">{profile.display_name}</h1>
            <p className="text-muted-foreground mt-2 text-lg leading-relaxed max-w-2xl">
              {profile.bio || '分享编程学习路上的思考与实践'}
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />Beijing, China
              </span>
              <span className="flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4" />CS Student
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase className="h-4 w-4" />Full-Stack Developer
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-5">
              {profile.github && (
                <Button variant="outline" size="sm" asChild>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />GitHub
                  </a>
                </Button>
              )}
              {profile.website && (
                <Button variant="outline" size="sm" asChild>
                  <a href={profile.website} target="_blank" rel="noopener noreferrer">
                    <Globe className="mr-2 h-4 w-4" />Website
                  </a>
                </Button>
              )}
              <Button variant="outline" size="sm" asChild>
                <a href="mailto:hello@stepsphere.dev">
                  <Mail className="mr-2 h-4 w-4" />Contact
                </a>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
