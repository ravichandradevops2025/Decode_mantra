import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from '@/store/authStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Code,
  Github,
  MessageSquare,
  Mic,
  Users,
  CheckSquare,
  FileCode,
  Terminal,
  Sparkles,
  Send,
  Paperclip,
  Play,
  GitBranch,
  GitCommit,
  GitPullRequest,
  Folder,
  File,
  ChevronRight,
  Bot,
  Volume2,
  Pause
} from 'lucide-react'
import { toast } from 'sonner'

export default function ProjectWorkspacePage() {
  const { id } = useParams()
  const { profile } = useAuthStore()
  const [project, setProject] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [chatMessage, setChatMessage] = useState('')
  const [aiMessage, setAiMessage] = useState('')
  const [isVoiceActive, setIsVoiceActive] = useState(false)
  const [teamMembers, setTeamMembers] = useState<any[]>([])
  const [tasks, setTasks] = useState<any[]>([])

  useEffect(() => {
    if (id) {
      fetchProjectData()
    }
  }, [id])

  const fetchProjectData = async () => {
    try {
      const { data: projectData, error: projectError } = await supabase
        .from('decode_projects')
        .select('*')
        .eq('id', id)
        .single()

      if (projectError) throw projectError
      setProject(projectData)

      // Mock team members and tasks for demo
      setTeamMembers([
        { id: 1, name: 'You', role: 'Frontend Developer', avatar: '👤', status: 'online' },
        { id: 2, name: 'Sarah Chen', role: 'Backend Developer', avatar: '👩‍💻', status: 'online' },
        { id: 3, name: 'Mike Johnson', role: 'UI/UX Designer', avatar: '👨‍🎨', status: 'away' },
        { id: 4, name: 'Alex Kumar', role: 'DevOps Engineer', avatar: '👨‍💼', status: 'offline' },
      ])

      setTasks([
        { id: 1, title: 'Set up project repository', status: 'completed', assignee: 'You' },
        { id: 2, title: 'Design database schema', status: 'in_progress', assignee: 'Sarah Chen' },
        { id: 3, title: 'Create UI mockups', status: 'in_progress', assignee: 'Mike Johnson' },
        { id: 4, title: 'Configure CI/CD pipeline', status: 'todo', assignee: 'Alex Kumar' },
        { id: 5, title: 'Implement authentication', status: 'todo', assignee: 'You' },
      ])
    } catch (error) {
      console.error('Error fetching project:', error)
      toast.error('Failed to load project')
    } finally {
      setLoading(false)
    }
  }

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      toast.success('Message sent!')
      setChatMessage('')
    }
  }

  const handleAiQuery = () => {
    if (aiMessage.trim()) {
      toast.success('AI is processing your query...')
      setAiMessage('')
    }
  }

  const toggleVoiceAssistant = () => {
    setIsVoiceActive(!isVoiceActive)
    toast.success(isVoiceActive ? 'Voice assistant stopped' : 'Voice assistant activated')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-2">Project not found</h2>
        <p className="text-muted-foreground">The project you're looking for doesn't exist.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Project Header */}
      <Card className="border-2 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl mb-2">{project.title}</CardTitle>
              <CardDescription className="text-base">{project.description}</CardDescription>
              <div className="flex gap-2 mt-3">
                <Badge>{project.difficulty}</Badge>
                <Badge variant="outline">{project.duration_weeks} weeks</Badge>
                <Badge variant="secondary">
                  <Users className="w-3 h-3 mr-1" />
                  {teamMembers.length} members
                </Badge>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Main Workspace */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Code Editor & Terminal */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="code" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="code">
                <Code className="w-4 h-4 mr-2" />
                VS Code
              </TabsTrigger>
              <TabsTrigger value="github">
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </TabsTrigger>
              <TabsTrigger value="terminal">
                <Terminal className="w-4 h-4 mr-2" />
                Terminal
              </TabsTrigger>
            </TabsList>

            <TabsContent value="code" className="mt-4">
              <Card className="border-2">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Code Editor</CardTitle>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Folder className="w-4 h-4 mr-2" />
                        Open Folder
                      </Button>
                      <Button size="sm" className="gradient-primary">
                        <Play className="w-4 h-4 mr-2" />
                        Run
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* File Explorer */}
                  <div className="grid grid-cols-4 gap-4 mb-4">
                    <div className="col-span-1 border-r pr-4">
                      <div className="text-sm font-semibold mb-2">Explorer</div>
                      <div className="space-y-1">
                        {[
                          { name: 'src', type: 'folder', icon: Folder },
                          { name: 'components', type: 'folder', icon: Folder, indent: 1 },
                          { name: 'App.tsx', type: 'file', icon: FileCode, indent: 1 },
                          { name: 'index.tsx', type: 'file', icon: FileCode, indent: 1 },
                          { name: 'package.json', type: 'file', icon: File },
                          { name: 'README.md', type: 'file', icon: File },
                        ].map((item, index) => (
                          <div 
                            key={index} 
                            className="flex items-center gap-2 text-sm hover:bg-muted p-1 rounded cursor-pointer"
                            style={{ paddingLeft: `${(item.indent || 0) * 12}px` }}
                          >
                            {item.type === 'folder' && <ChevronRight className="w-3 h-3" />}
                            <item.icon className="w-4 h-4 text-muted-foreground" />
                            <span>{item.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Code Area */}
                    <div className="col-span-3">
                      <div className="bg-muted/30 rounded-lg p-4 font-mono text-sm">
                        <div className="text-muted-foreground mb-2">// App.tsx</div>
                        <div className="space-y-1">
                          <div><span className="text-purple-600">import</span> React <span className="text-purple-600">from</span> <span className="text-green-600">'react'</span></div>
                          <div><span className="text-purple-600">import</span> {'{ useState }'} <span className="text-purple-600">from</span> <span className="text-green-600">'react'</span></div>
                          <div className="mt-2"></div>
                          <div><span className="text-purple-600">function</span> <span className="text-blue-600">App</span>() {'{'}</div>
                          <div className="pl-4"><span className="text-purple-600">const</span> [count, setCount] = <span className="text-blue-600">useState</span>(<span className="text-orange-600">0</span>)</div>
                          <div className="mt-2 pl-4"><span className="text-purple-600">return</span> (</div>
                          <div className="pl-8">{'<div className="App">'}</div>
                          <div className="pl-12">{'<h1>Hello Decode Room!</h1>'}</div>
                          <div className="pl-12">{'<p>Count: {count}</p>'}</div>
                          <div className="pl-8">{'</div>'}</div>
                          <div className="pl-4">)</div>
                          <div>{'}'}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span>Connected</span>
                    </div>
                    <span>•</span>
                    <span>2 collaborators online</span>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="github" className="mt-4">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Github className="w-5 h-5" />
                    GitHub Integration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <GitBranch className="w-5 h-5 text-primary" />
                      <div>
                        <div className="font-semibold">main</div>
                        <div className="text-sm text-muted-foreground">Current branch</div>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">Switch Branch</Button>
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm font-semibold">Recent Commits</div>
                    {[
                      { message: 'Add authentication flow', author: 'You', time: '2 hours ago' },
                      { message: 'Update database schema', author: 'Sarah Chen', time: '5 hours ago' },
                      { message: 'Fix responsive layout', author: 'Mike Johnson', time: '1 day ago' },
                    ].map((commit, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                        <GitCommit className="w-4 h-4 text-muted-foreground mt-1" />
                        <div className="flex-1">
                          <div className="font-medium text-sm">{commit.message}</div>
                          <div className="text-xs text-muted-foreground">{commit.author} • {commit.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1" variant="outline">
                      <GitPullRequest className="w-4 h-4 mr-2" />
                      Create PR
                    </Button>
                    <Button className="flex-1 gradient-primary">
                      <GitCommit className="w-4 h-4 mr-2" />
                      Commit Changes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="terminal" className="mt-4">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Terminal className="w-5 h-5" />
                    Terminal
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-black text-green-400 rounded-lg p-4 font-mono text-sm h-[400px] overflow-y-auto">
                    <div>$ npm install</div>
                    <div className="text-gray-400">Installing dependencies...</div>
                    <div className="text-gray-400">✓ Dependencies installed successfully</div>
                    <div className="mt-2">$ npm run dev</div>
                    <div className="text-gray-400">Starting development server...</div>
                    <div className="text-green-400">✓ Server running on http://localhost:3000</div>
                    <div className="mt-2">$ _</div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* AI Assistant */}
          <Card className="border-2 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                AI Code Assistant
              </CardTitle>
              <CardDescription>Ask questions or get code suggestions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-start gap-3 p-3 bg-white dark:bg-gray-900 rounded-lg">
                  <Bot className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <div className="font-medium text-sm mb-1">AI Assistant</div>
                    <div className="text-sm text-muted-foreground">
                      Hello! I'm here to help you with coding questions, debugging, and best practices. What would you like to know?
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Input
                  placeholder="Ask AI anything about your code..."
                  value={aiMessage}
                  onChange={(e) => setAiMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAiQuery()}
                  className="flex-1"
                />
                <Button onClick={handleAiQuery} className="gradient-primary">
                  <Send className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="text-xs">
                  Explain this code
                </Button>
                <Button size="sm" variant="outline" className="text-xs">
                  Find bugs
                </Button>
                <Button size="sm" variant="outline" className="text-xs">
                  Optimize performance
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Team & Tasks */}
        <div className="space-y-6">
          {/* Voice AI Assistant */}
          <Card className="border-2 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Volume2 className="w-5 h-5 text-primary" />
                Voice AI Assistant
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <Button
                  size="lg"
                  onClick={toggleVoiceAssistant}
                  className={`w-24 h-24 rounded-full ${isVoiceActive ? 'gradient-primary animate-pulse' : 'bg-muted'}`}
                >
                  {isVoiceActive ? (
                    <Pause className="w-8 h-8" />
                  ) : (
                    <Mic className="w-8 h-8" />
                  )}
                </Button>
                <p className="text-sm text-muted-foreground mt-3">
                  {isVoiceActive ? 'Listening...' : 'Click to activate voice assistant'}
                </p>
              </div>
              {isVoiceActive && (
                <div className="p-3 bg-white dark:bg-gray-900 rounded-lg text-sm">
                  <div className="text-muted-foreground mb-1">You said:</div>
                  <div>"How do I implement authentication?"</div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Team Members */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="w-5 h-5" />
                Team Members
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors">
                  <div className="text-2xl">{member.avatar}</div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{member.name}</div>
                    <div className="text-xs text-muted-foreground">{member.role}</div>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${
                    member.status === 'online' ? 'bg-green-500' :
                    member.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                  }`}></div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Tasks */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CheckSquare className="w-5 h-5" />
                Tasks
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {tasks.map((task) => (
                <div key={task.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted transition-colors">
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    task.status === 'completed' ? 'bg-green-500 border-green-500' : 'border-muted-foreground'
                  }`}>
                    {task.status === 'completed' && <span className="text-white text-xs">✓</span>}
                  </div>
                  <div className="flex-1">
                    <div className={`text-sm ${task.status === 'completed' ? 'line-through text-muted-foreground' : ''}`}>
                      {task.title}
                    </div>
                    <div className="text-xs text-muted-foreground">{task.assignee}</div>
                  </div>
                  <Badge variant={
                    task.status === 'completed' ? 'default' :
                    task.status === 'in_progress' ? 'secondary' : 'outline'
                  } className="text-xs">
                    {task.status.replace('_', ' ')}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Team Chat */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Team Chat
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 max-h-[200px] overflow-y-auto">
                <div className="flex items-start gap-2">
                  <div className="text-lg">👩‍💻</div>
                  <div className="flex-1">
                    <div className="text-xs text-muted-foreground">Sarah Chen • 10m ago</div>
                    <div className="text-sm">Database schema is ready for review!</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="text-lg">👨‍🎨</div>
                  <div className="flex-1">
                    <div className="text-xs text-muted-foreground">Mike Johnson • 25m ago</div>
                    <div className="text-sm">Updated the UI mockups in Figma</div>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Type a message..."
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1"
                />
                <Button size="icon" variant="outline">
                  <Paperclip className="w-4 h-4" />
                </Button>
                <Button size="icon" onClick={handleSendMessage} className="gradient-primary">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
