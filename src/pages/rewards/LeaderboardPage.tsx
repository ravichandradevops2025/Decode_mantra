import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from '@/store/authStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trophy, Medal, Award, TrendingUp } from 'lucide-react'
import { formatPoints } from '@/lib/utils'
import { Profile } from '@/types/database'

export default function LeaderboardPage() {
  const { profile } = useAuthStore()
  const [topUsers, setTopUsers] = useState<Profile[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLeaderboard()
  }, [])

  const fetchLeaderboard = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('total_points', { ascending: false })
        .limit(50)

      if (error) throw error
      setTopUsers(data || [])
    } catch (error) {
      console.error('Error fetching leaderboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />
      case 3:
        return <Medal className="w-6 h-6 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Leaderboard</h1>
        <p className="text-muted-foreground">
          See how you rank against other learners
        </p>
      </div>

      {/* Your Rank Card */}
      <Card className="bg-gradient-to-r from-primary to-secondary text-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Your Ranking
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold">#{profile?.global_rank || 'N/A'}</p>
              <p className="text-white/80">Global Rank</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold">{formatPoints(profile?.total_points || 0)}</p>
              <p className="text-white/80">Total Points</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Leaderboard */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5" />
            Top Performers
          </CardTitle>
          <CardDescription>The highest-scoring learners on Decode</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">Loading leaderboard...</div>
          ) : (
            <div className="space-y-2">
              {topUsers.map((user, index) => {
                const rank = index + 1
                const isCurrentUser = user.id === profile?.id
                return (
                  <div
                    key={user.id}
                    className={`flex items-center justify-between p-4 rounded-lg transition-colors ${
                      isCurrentUser
                        ? 'bg-primary/10 border-2 border-primary'
                        : 'hover:bg-muted'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 flex justify-center">
                        {getRankIcon(rank)}
                      </div>
                      <div>
                        <p className="font-semibold">
                          {user.full_name}
                          {isCurrentUser && (
                            <Badge variant="secondary" className="ml-2">You</Badge>
                          )}
                        </p>
                        <p className="text-sm text-muted-foreground">{user.level}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">{formatPoints(user.total_points)}</p>
                      <p className="text-sm text-muted-foreground">points</p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
