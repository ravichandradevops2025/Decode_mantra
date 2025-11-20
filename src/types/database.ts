export interface Profile {
  id: string
  full_name: string | null
  email: string | null
  avatar_url: string | null
  bio: string | null
  total_points: number
  level: string
  global_rank: number | null
  created_at: string
  updated_at: string
}

export interface Course {
  id: string
  title: string
  description: string | null
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  duration_weeks: number | null
  points_reward: number | null
  thumbnail_url: string | null
  rating: number | null
  total_students: number
  created_at: string
}

export interface UserCourseEnrollment {
  id: string
  user_id: string
  course_id: string
  progress_percentage: number
  status: string
  enrolled_at: string
  completed_at: string | null
  score: number | null
}

export interface Notification {
  id: string
  user_id: string
  type: string
  title: string
  message: string | null
  read: boolean
  link: string | null
  created_at: string
}
