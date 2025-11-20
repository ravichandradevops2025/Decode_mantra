import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Users, 
  Search,
  Calendar,
  Clock,
  Target,
  Sparkles,
  TrendingUp,
  Code,
  Rocket,
  ArrowRight,
  CheckCircle2
} from 'lucide-react'

interface DecodeProject {
  id: string
  title: string
  description: string
  difficulty: string
  team_size: number
  duration_weeks: number
  required_roles: string[]
  start_date: string
  status: string
  created_at: string
}

export default function DecodeRoomPage() {
  const [projects, setProjects] = useState<DecodeProject[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all')

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('decode_projects')
        .select('*')
        .eq('status', 'open')
        .order('created_at', { ascending: false })

      if (error) throw error
      setProjects(data || [])
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDifficulty = difficultyFilter === 'all' || project.difficulty === difficultyFilter
    return matchesSearch && matchesDifficulty
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300'
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300'
      case 'Advanced': return 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <Badge className="px-4 py-2">
          <Sparkles className="w-4 h-4 mr-2" />
          Real-World Projects
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold">
          <span className="gradient-text">Decode Room</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Collaborate with teams on real projects in simulated work environments
        </p>
      </div>

      {/* Features Banner */}
      <Card className="border-2 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
        <CardContent className="pt-6">
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Code, title: 'VS Code Integration', desc: 'Code together in real-time' },
              { icon: Users, title: 'Team Collaboration', desc: 'Work with skilled teammates' },
              { icon: Sparkles, title: 'AI Assistant', desc: 'Get help from AI when stuck' },
              { icon: Target, title: 'Real Projects', desc: 'Build production-ready apps' },
            ].map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <Card className="border-2">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={difficultyFilter === 'all' ? 'default' : 'outline'}
                onClick={() => setDifficultyFilter('all')}
                className={difficultyFilter === 'all' ? 'gradient-primary' : ''}
              >
                All
              </Button>
              <Button
                variant={difficultyFilter === 'Beginner' ? 'default' : 'outline'}
                onClick={() => setDifficultyFilter('Beginner')}
                className={difficultyFilter === 'Beginner' ? 'bg-green-600 hover:bg-green-700' : ''}
              >
                Beginner
              </Button>
              <Button
                variant={difficultyFilter === 'Intermediate' ? 'default' : 'outline'}
                onClick={() => setDifficultyFilter('Intermediate')}
                className={difficultyFilter === 'Intermediate' ? 'bg-yellow-600 hover:bg-yellow-700' : ''}
              >
                Intermediate
              </Button>
              <Button
                variant={difficultyFilter === 'Advanced' ? 'default' : 'outline'}
                onClick={() => setDifficultyFilter('Advanced')}
                className={difficultyFilter === 'Advanced' ? 'bg-red-600 hover:bg-red-700' : ''}
              >
                Advanced
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Projects Grid */}
      {loading ? (
        <div className="grid md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-muted rounded w-full"></div>
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : filteredProjects.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <Card 
              key={project.id} 
              className="border-2 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-3">
                  <Badge className={getDifficultyColor(project.difficulty)}>
                    {project.difficulty}
                  </Badge>
                  <Badge variant="outline" className="border-primary text-primary">
                    <Users className="w-3 h-3 mr-1" />
                    {project.team_size} members
                  </Badge>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription className="line-clamp-2">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.required_roles.slice(0, 3).map((role, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {role}
                    </Badge>
                  ))}
                  {project.required_roles.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{project.required_roles.length - 3} more
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{project.duration_weeks} weeks</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>Starts {formatDate(project.start_date)}</span>
                  </div>
                </div>

                <Link to={`/decode-room/${project.id}`}>
                  <Button className="w-full gradient-primary group-hover:shadow-lg transition-shadow">
                    <Rocket className="w-4 h-4 mr-2" />
                    Join Project
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-2">
          <CardContent className="pt-12 pb-12 text-center">
            <Target className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No projects found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your filters or check back later for new projects
            </p>
            <Button
              onClick={() => {
                setSearchQuery('')
                setDifficultyFilter('all')
              }}
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}

      {/* How It Works */}
      <Card className="border-2 bg-gradient-to-br from-primary/5 to-secondary/5">
        <CardHeader>
          <CardTitle className="text-2xl text-center">How Decode Room Works</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: '1',
                title: 'Choose a Project',
                description: 'Browse and select a project that matches your skills and interests',
                icon: Target
              },
              {
                step: '2',
                title: 'Join a Team',
                description: 'Get matched with teammates and start collaborating in real-time',
                icon: Users
              },
              {
                step: '3',
                title: 'Build & Learn',
                description: 'Work together using VS Code, GitHub, and AI assistance to complete the project',
                icon: Rocket
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-primary/20 mb-2">{item.step}</div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Benefits */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="text-2xl text-center">What You'll Gain</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              'Real-world project experience',
              'Team collaboration skills',
              'Portfolio-worthy projects',
              'Mentorship from SMEs',
              'Industry best practices',
              'Networking opportunities',
              'Earn bonus points',
              'Get job referrals',
            ].map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
