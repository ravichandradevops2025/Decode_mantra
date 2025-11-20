import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Search,
  Trophy,
  Calendar,
  Users,
  Zap,
  TrendingUp,
  Sparkles,
  DollarSign,
  Clock,
  Target,
  Award
} from 'lucide-react'

interface Challenge {
  id: string
  company_name: string
  title: string
  description: string
  difficulty: string
  prize_amount: number
  points_reward: number
  duration_days: number
  start_date: string
  end_date: string
  status: string
  tags: string[]
  max_participants: number
}

export default function MarketplacePage() {
  const [challenges, setChallenges] = useState<Challenge[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all')

  useEffect(() => {
    fetchChallenges()
  }, [])

  const fetchChallenges = async () => {
    try {
      const { data, error } = await supabase
        .from('marketplace_challenges')
        .select('*')
        .eq('status', 'active')
        .order('prize_amount', { ascending: false })

      if (error) throw error
      setChallenges(data || [])
    } catch (error) {
      console.error('Error fetching challenges:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredChallenges = challenges.filter((challenge) => {
    const matchesSearch = challenge.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      challenge.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      challenge.company_name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDifficulty = difficultyFilter === 'all' || challenge.difficulty === difficultyFilter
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

  const getDaysRemaining = (endDate: string) => {
    const end = new Date(endDate)
    const now = new Date()
    const diff = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    return diff
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <Badge className="px-4 py-2">
          <Trophy className="w-4 h-4 mr-2" />
          Company Challenges
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold">
          <span className="gradient-text">Marketplace</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Compete in challenges from top companies, win prizes, and get interview opportunities
        </p>
      </div>

      {/* Stats Banner */}
      <div className="grid md:grid-cols-4 gap-6">
        {[
          { label: 'Active Challenges', value: challenges.length, icon: Target, color: 'from-blue-500 to-cyan-500' },
          { label: 'Total Prize Pool', value: `$${challenges.reduce((sum, c) => sum + c.prize_amount, 0).toLocaleString()}`, icon: DollarSign, color: 'from-green-500 to-emerald-500' },
          { label: 'Participants', value: '2,500+', icon: Users, color: 'from-purple-500 to-pink-500' },
          { label: 'Winners This Month', value: '48', icon: Award, color: 'from-amber-500 to-orange-500' },
        ].map((stat, index) => (
          <Card key={index} className="border-2 hover:shadow-xl transition-all">
            <CardContent className="pt-6">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold gradient-text">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search and Filters */}
      <Card className="border-2">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Search challenges..."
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

      {/* Challenges Grid */}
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
      ) : filteredChallenges.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredChallenges.map((challenge) => {
            const daysRemaining = getDaysRemaining(challenge.end_date)
            return (
              <Card 
                key={challenge.id} 
                className="border-2 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-bl-full -z-10"></div>
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-primary mb-1">{challenge.company_name}</div>
                      <Badge className={getDifficultyColor(challenge.difficulty)}>
                        {challenge.difficulty}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold gradient-text">${challenge.prize_amount}</div>
                      <div className="text-xs text-muted-foreground">Prize</div>
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                    {challenge.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-2">
                    {challenge.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {challenge.tags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {challenge.tags.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{challenge.tags.length - 3}
                      </Badge>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-500" />
                      <div>
                        <div className="font-semibold">{challenge.points_reward}</div>
                        <div className="text-xs text-muted-foreground">Points</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-blue-500" />
                      <div>
                        <div className="font-semibold">{daysRemaining}d</div>
                        <div className="text-xs text-muted-foreground">Left</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-purple-500" />
                      <div>
                        <div className="font-semibold">{challenge.max_participants}</div>
                        <div className="text-xs text-muted-foreground">Max</div>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full gradient-primary group-hover:shadow-lg transition-shadow">
                    <Trophy className="w-4 h-4 mr-2" />
                    Join Challenge
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card className="border-2">
          <CardContent className="pt-12 pb-12 text-center">
            <Trophy className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No challenges found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your filters or check back later for new challenges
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
          <CardTitle className="text-2xl text-center">How Marketplace Works</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Choose Challenge', desc: 'Browse and select a challenge', icon: Target },
              { step: '2', title: 'Build Solution', desc: 'Create your submission', icon: Sparkles },
              { step: '3', title: 'Submit Work', desc: 'Upload your solution', icon: TrendingUp },
              { step: '4', title: 'Win Prizes', desc: 'Get rewards & interviews', icon: Trophy },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-primary/20 mb-2">{item.step}</div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
