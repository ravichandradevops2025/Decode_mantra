import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from '@/store/authStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, Star, Users, Award, ArrowLeft } from 'lucide-react'
import { Course } from '@/types/database'
import { toast } from 'sonner'

export default function CourseDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { profile } = useAuthStore()
  const [course, setCourse] = useState<Course | null>(null)
  const [enrolled, setEnrolled] = useState(false)
  const [loading, setLoading] = useState(true)
  const [enrolling, setEnrolling] = useState(false)

  useEffect(() => {
    if (id) {
      fetchCourse()
      checkEnrollment()
    }
  }, [id])

  const fetchCourse = async () => {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('id', id)
        .single()

      if (error) throw error
      setCourse(data)
    } catch (error) {
      console.error('Error fetching course:', error)
      toast.error('Failed to load course')
    } finally {
      setLoading(false)
    }
  }

  const checkEnrollment = async () => {
    try {
      const { data, error } = await supabase
        .from('user_course_enrollments')
        .select('id')
        .eq('user_id', profile?.id)
        .eq('course_id', id)
        .single()

      if (data) setEnrolled(true)
    } catch (error) {
      // Not enrolled
    }
  }

  const handleEnroll = async () => {
    setEnrolling(true)
    try {
      const { error } = await supabase
        .from('user_course_enrollments')
        .insert([
          {
            user_id: profile?.id,
            course_id: id,
            progress_percentage: 0,
            status: 'in_progress',
          },
        ])

      if (error) throw error

      // Update course student count
      await supabase.rpc('increment_course_students', { course_id: id })

      toast.success('Successfully enrolled in course!')
      setEnrolled(true)
    } catch (error: any) {
      toast.error(error.message || 'Failed to enroll')
    } finally {
      setEnrolling(false)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading course...</div>
  }

  if (!course) {
    return <div className="text-center py-12">Course not found</div>
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Button variant="ghost" onClick={() => navigate('/courses')}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Courses
      </Button>

      <Card>
        <CardHeader>
          <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg mb-6 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-primary mb-2">{course.title}</h1>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="outline">{course.difficulty}</Badge>
            {course.points_reward && (
              <Badge variant="secondary" className="gap-1">
                <Award className="w-3 h-3" />
                +{course.points_reward} points
              </Badge>
            )}
          </div>

          <CardDescription className="text-lg">{course.description}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-5 h-5" />
              <div>
                <p className="text-sm">Duration</p>
                <p className="font-semibold text-foreground">{course.duration_weeks} weeks</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="w-5 h-5" />
              <div>
                <p className="text-sm">Students</p>
                <p className="font-semibold text-foreground">{course.total_students}</p>
              </div>
            </div>
            {course.rating && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <div>
                  <p className="text-sm">Rating</p>
                  <p className="font-semibold text-foreground">{course.rating}/5.0</p>
                </div>
              </div>
            )}
          </div>

          <div className="border-t pt-6">
            <h3 className="text-xl font-semibold mb-4">What you'll learn</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Master the fundamentals and advanced concepts</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Build real-world projects to showcase your skills</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Earn points and certificates upon completion</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Get feedback from industry experts</span>
              </li>
            </ul>
          </div>

          {enrolled ? (
            <Button size="lg" className="w-full" onClick={() => navigate(`/courses/${id}/learn`)}>
              Continue Learning
            </Button>
          ) : (
            <Button size="lg" className="w-full" onClick={handleEnroll} disabled={enrolling}>
              {enrolling ? 'Enrolling...' : 'Enroll Now'}
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
