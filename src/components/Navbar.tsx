import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { 
  Home, 
  BookOpen, 
  Users, 
  Award, 
  ShoppingBag, 
  User, 
  LogOut,
  Trophy
} from 'lucide-react'
import { toast } from 'sonner'

export default function Navbar() {
  const { profile } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut()
      navigate('/login')
      toast.success('Logged out successfully')
    } catch (error) {
      toast.error('Error logging out')
    }
  }

  return (
    <nav className="border-b bg-card shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/dashboard" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">D</span>
              </div>
              <span className="font-bold text-xl">Decode</span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-1">
              <Link to="/dashboard">
                <Button variant="ghost" size="sm" className="gap-2">
                  <Home className="w-4 h-4" />
                  Dashboard
                </Button>
              </Link>
              <Link to="/courses">
                <Button variant="ghost" size="sm" className="gap-2">
                  <BookOpen className="w-4 h-4" />
                  Courses
                </Button>
              </Link>
              <Link to="/decode-room">
                <Button variant="ghost" size="sm" className="gap-2">
                  <Users className="w-4 h-4" />
                  Decode Room
                </Button>
              </Link>
              <Link to="/rewards">
                <Button variant="ghost" size="sm" className="gap-2">
                  <Award className="w-4 h-4" />
                  Rewards
                </Button>
              </Link>
              <Link to="/marketplace">
                <Button variant="ghost" size="sm" className="gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  Marketplace
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full">
              <Trophy className="w-4 h-4 text-primary" />
              <span className="font-semibold text-sm">{profile?.total_points || 0} pts</span>
            </div>
            
            <Link to="/profile">
              <Button variant="ghost" size="sm" className="gap-2">
                <User className="w-4 h-4" />
                <span className="hidden md:inline">{profile?.full_name || 'Profile'}</span>
              </Button>
            </Link>
            
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
