import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  BookOpen, 
  Clock, 
  Star, 
  Users, 
  Search,
  Code,
  Brain,
  Cloud,
  Palette,
  Smartphone,
  Shield,
  TrendingUp,
  Zap
} from 'lucide-react'
import { Course } from '@/types/database'

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')

  const categories = [
    { name: 'All Courses', value: 'all', icon: BookOpen, color: 'text-primary' },
    { name: 'Full Stack', value: 'full-stack', icon: Code, color: 'text-blue-600' },
    { name: 'AI & ML', value: 'ai-ml', icon: Brain, color: 'text-purple-600' },
    { name: 'Cloud & DevOps', value: 'cloud', icon: Cloud, color: 'text-cyan-600' },
    { name: 'UI/UX Design', value: 'design', icon: Palette, color: 'text-pink-600' },
    { name: 'Mobile Dev', value: 'mobile', icon: Smartphone, color: 'text-green-600' },
    { name: 'Cybersecurity', value: 'security', icon: Shield, color: 'text-red-600' },
  ]

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .order('rating', { ascending: false })

      if (error) throw error
      setCourses(data || [])
    } catch (error) {
      console.error('Error fetching courses:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDifficulty = difficultyFilter === 'all' || course.difficulty === difficultyFilter
    
    let matchesCategory = true
    if (categoryFilter !== 'all') {
      const title = course.title.toLowerCase()
      const desc = course.description?.toLowerCase() || ''
      
      switch (categoryFilter) {
        case 'full-stack':
          matchesCategory = title.includes('full stack') || title.includes('mern') || title.includes('web development') || title.includes('react') || title.includes('node') || title.includes('angular') || title.includes('vue')
          break
        case 'ai-ml':
          matchesCategory = title.includes('machine learning') || title.includes('deep learning') || title.includes('ai') || title.includes('neural') || title.includes('nlp') || title.includes('data science') || desc.includes('tensorflow') || desc.includes('pytorch')
          break
        case 'cloud':
          matchesCategory = title.includes('aws') || title.includes('azure') || title.includes('cloud') || title.includes('devops') || title.includes('docker') || title.includes('kubernetes') || title.includes('terraform')
          break
        case 'design':
          matchesCategory = title.includes('ui') || title.includes('ux') || title.includes('design') || title.includes('figma') || title.includes('prototype')
          break
        case 'mobile':
          matchesCategory = title.includes('mobile') || title.includes('react native') || title.includes('flutter') || title.includes('ios') || title.includes('android') || title.includes('swift') || title.includes('kotlin')
          break
        case 'security':
          matchesCategory = title.includes('security') || title.includes('ethical hacking') || title.includes('penetration') || title.includes('cybersecurity')
          break
      }
    }
    
    return matchesSearch && matchesDifficulty && matchesCategory
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300'
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300'
      case 'Advanced': return 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return '🌱'
      case 'Intermediate': return '🚀'
      case 'Advanced': return '⚡'
      default: return '📚'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <Badge className="px-4 py-2">
          <TrendingUp className="w-4 h-4 mr-2" />
          500+ Premium Courses
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold">
          Explore <span className="gradient-text">Courses</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Master in-demand skills with hands-on projects and expert instruction
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((category) => (
          <Button
            key={category.value}
            variant={categoryFilter === category.value ? 'default' : 'outline'}
            onClick={() => setCategoryFilter(category.value)}
            className={`flex-shrink-0 ${categoryFilter === category.value ? 'gradient-primary' : ''}`}
          >
            <category.icon className={`w-4 h-4 mr-2 ${categoryFilter !== category.value ? category.color : ''}`} />
            {category.name}
          </Button>
        ))}
      </div>

      {/* Search and Filters */}
      <Card className="border-2">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Search courses by name or description..."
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
                All Levels
              </Button>
              <Button
                variant={difficultyFilter === 'Beginner' ? 'default' : 'outline'}
                onClick={() => setDifficultyFilter('Beginner')}
                className={difficultyFilter === 'Beginner' ? 'bg-green-600 hover:bg-green-700' : ''}
              >
                🌱 Beginner
              </Button>
              <Button
                variant={difficultyFilter === 'Intermediate' ? 'default' : 'outline'}
                onClick={() => setDifficultyFilter('Intermediate')}
                className={difficultyFilter === 'Intermediate' ? 'bg-yellow-600 hover:bg-yellow-700' : ''}
              >
                🚀 Intermediate
              </Button>
              <Button
                variant={difficultyFilter === 'Advanced' ? 'default' : 'outline'}
                onClick={() => setDifficultyFilter('Advanced')}
                className={difficultyFilter === 'Advanced' ? 'bg-red-600 hover:bg-red-700' : ''}
              >
                ⚡ Advanced
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{filteredCourses.length}</span> courses
        </p>
        {(searchQuery || difficultyFilter !== 'all' || categoryFilter !== 'all') && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearchQuery('')
              setDifficultyFilter('all')
              setCategoryFilter('all')
            }}
          >
            Clear Filters
          </Button>
        )}
      </div>

      {/* Courses Grid */}
      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="aspect-video bg-muted rounded-lg mb-4"></div>
                <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-muted rounded w-full"></div>
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : filteredCourses.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <Card 
              key={course.id} 
              className="border-2 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group overflow-hidden"
            >
              <CardHeader>
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <BookOpen className="w-16 h-16 text-primary relative z-10" />
                </div>
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <Badge className={getDifficultyColor(course.difficulty)}>
                    {getDifficultyIcon(course.difficulty)} {course.difficulty}
                  </Badge>
                  {course.points_reward && (
                    <Badge variant="secondary" className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0">
                      <Zap className="w-3 h-3 mr-1" />
                      +{course.points_reward} pts
                    </Badge>
                  )}
                  {course.rating && course.rating >= 4.7 && (
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700 dark:text-yellow-400">
                      ⭐ Bestseller
                    </Badge>
                  )}
                </div>
                <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
                  {course.title}
                </CardTitle>
                <CardDescription className="line-clamp-2">
                  {course.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration_weeks} weeks</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{course.total_students.toLocaleString()}</span>
                  </div>
                  {course.rating && (
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-foreground">{course.rating}</span>
                    </div>
                  )}
                </div>
                <Link to={`/courses/${course.id}`}>
                  <Button className="w-full gradient-primary group-hover:shadow-lg transition-shadow">
                    View Course
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-2">
          <CardContent className="pt-12 pb-12 text-center">
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No courses found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your filters or search query
            </p>
            <Button
              onClick={() => {
                setSearchQuery('')
                setDifficultyFilter('all')
                setCategoryFilter('all')
              }}
            >
              Clear All Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
