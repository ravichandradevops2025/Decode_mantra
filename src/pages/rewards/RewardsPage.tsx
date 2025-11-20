import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAuthStore } from '@/store/authStore'
import { Gift, Trophy, ShoppingBag } from 'lucide-react'
import { formatPoints } from '@/lib/utils'

export default function RewardsPage() {
  const { profile } = useAuthStore()

  const rewards = [
    { id: 1, name: 'Decode T-Shirt', points: 500, image: '👕', stock: 50 },
    { id: 2, name: 'Water Bottle', points: 300, image: '🍶', stock: 100 },
    { id: 3, name: 'Sticker Pack', points: 100, image: '🎨', stock: 200 },
    { id: 4, name: '$10 Gift Card', points: 1000, image: '💳', stock: 25 },
    { id: 5, name: 'Laptop Sticker', points: 150, image: '💻', stock: 150 },
    { id: 6, name: 'Coffee Mug', points: 400, image: '☕', stock: 75 },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Rewards Store</h1>
          <p className="text-muted-foreground">
            Redeem your points for exciting rewards
          </p>
        </div>
        <Card className="bg-gradient-to-r from-primary to-secondary text-white">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Trophy className="w-6 h-6" />
              <div>
                <p className="text-sm opacity-90">Your Points</p>
                <p className="text-2xl font-bold">{formatPoints(profile?.total_points || 0)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {rewards.map((reward) => {
          const canAfford = (profile?.total_points || 0) >= reward.points
          return (
            <Card key={reward.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-6xl text-center mb-4">{reward.image}</div>
                <CardTitle className="text-center">{reward.name}</CardTitle>
                <CardDescription className="text-center">
                  <Badge variant={canAfford ? 'default' : 'outline'} className="mt-2">
                    {reward.points} points
                  </Badge>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>In Stock:</span>
                    <span className="font-semibold">{reward.stock}</span>
                  </div>
                  <Button
                    className="w-full"
                    disabled={!canAfford}
                    variant={canAfford ? 'default' : 'outline'}
                  >
                    {canAfford ? (
                      <>
                        <ShoppingBag className="w-4 h-4 mr-2" />
                        Redeem
                      </>
                    ) : (
                      'Not Enough Points'
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gift className="w-5 h-5" />
            How to Earn More Points
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Complete courses and earn up to 500 points per course</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Participate in Decode Room projects for 1000+ points</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Win marketplace challenges for bonus points</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Successful referrals earn you 200 points each</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
