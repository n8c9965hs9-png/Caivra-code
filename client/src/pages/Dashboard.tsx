import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LiveFeed } from "@/components/dashboard/LiveFeed";
import { 
  Activity, 
  AlertTriangle, 
  Clock, 
  Footprints, 
  Moon, 
  Pill, 
  Users,
  ArrowUpRight,
  Thermometer,
  Heart,
  Battery,
  Wifi,
  ShieldCheck,
  MoreHorizontal
} from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { MOCK_RESIDENTS, MOCK_ALERTS, FALL_RISK_DATA } from "@/lib/data";

export default function Dashboard() {
  const resident = MOCK_RESIDENTS[1]; // Robert Chen - At Risk
  const recentAlerts = MOCK_ALERTS;

  return (
    <AppLayout>
      {/* Hero Section */}
      <div className="glass-panel p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden bg-gradient-to-r from-card/50 to-card/30 border-white/5">
        <div className="absolute right-0 top-0 w-64 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
        
        <div className="flex items-center gap-6 z-10 w-full">
          <div className="relative">
            <Avatar className="w-20 h-20 border-2 border-white/10 ring-4 ring-primary/10 shadow-xl">
              <AvatarImage src={resident.image} className="object-cover" />
              <AvatarFallback>{resident.name[0]}</AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-1 -right-1 bg-background rounded-full p-1">
              <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20 px-2 py-0.5">
                At Risk
              </Badge>
            </div>
          </div>
          
          <div className="space-y-1">
            <h1 className="text-3xl font-display font-bold text-white">{resident.name}</h1>
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3" /> Room {resident.room}
              </span>
              <span>•</span>
              <span>Last active: {resident.lastEvent}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-3 z-10 w-full md:w-auto">
          <Button className="flex-1 md:flex-none bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
            Contact Care Team
          </Button>
          <Button variant="outline" className="flex-1 md:flex-none border-white/10 hover:bg-white/5">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Live Feed Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
           <LiveFeed />
        </div>
        
        {/* Ecosystem Controls */}
        <Card className="glass-card border-white/5">
          <CardHeader>
            <CardTitle>System Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
               <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex flex-col gap-2">
                 <div className="flex items-center justify-between">
                   <Wifi className="w-4 h-4 text-emerald-500" />
                   <span className="text-[10px] text-muted-foreground">Stable</span>
                 </div>
                 <div className="text-sm font-medium">Network</div>
               </div>
               <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex flex-col gap-2">
                 <div className="flex items-center justify-between">
                   <Battery className="w-4 h-4 text-emerald-500" />
                   <span className="text-[10px] text-muted-foreground">98%</span>
                 </div>
                 <div className="text-sm font-medium">Power</div>
               </div>
               <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex flex-col gap-2">
                 <div className="flex items-center justify-between">
                   <ShieldCheck className="w-4 h-4 text-primary" />
                   <span className="text-[10px] text-muted-foreground">Active</span>
                 </div>
                 <div className="text-sm font-medium">AI Guard</div>
               </div>
               <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex flex-col gap-2">
                 <div className="flex items-center justify-between">
                   <Thermometer className="w-4 h-4 text-orange-400" />
                   <span className="text-[10px] text-muted-foreground">72°F</span>
                 </div>
                 <div className="text-sm font-medium">Climate</div>
               </div>
            </div>

            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Quick Controls</h4>
              <Button variant="outline" className="w-full justify-between border-white/10 hover:bg-white/5 h-12">
                <span className="flex items-center gap-2"><Activity className="w-4 h-4 text-primary" /> Run System Diagnostics</span>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
              </Button>
              <Button variant="outline" className="w-full justify-between border-white/10 hover:bg-white/5 h-12">
                <span className="flex items-center gap-2"><Users className="w-4 h-4 text-primary" /> Manage Access</span>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glass-card border-l-4 border-l-yellow-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Safety Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-500 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6" />
              Attention
            </div>
            <p className="text-xs text-muted-foreground mt-1">2 warnings in last 24h</p>
          </CardContent>
        </Card>

        <Card className="glass-card border-l-4 border-l-emerald-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Routine Stability</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500 flex items-center gap-2">
              <Activity className="w-6 h-6" />
              92%
            </div>
            <p className="text-xs text-muted-foreground mt-1">+4% from last week</p>
          </CardContent>
        </Card>

        <Card className="glass-card border-l-4 border-l-blue-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Sleep Quality</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-500 flex items-center gap-2">
              <Moon className="w-6 h-6" />
              7h 20m
            </div>
            <p className="text-xs text-muted-foreground mt-1">Restless at 3:00 AM</p>
          </CardContent>
        </Card>

        <Card className="glass-card border-l-4 border-l-violet-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Mobility Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-violet-500 flex items-center gap-2">
              <Footprints className="w-6 h-6" />
              Good
            </div>
            <p className="text-xs text-muted-foreground mt-1">1,240 steps today</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts & Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Charts */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="glass-card h-[300px]">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Fall Risk Trend</span>
                <Badge variant="outline" className="font-normal border-white/10">Last 7 Days</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={FALL_RISK_DATA}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorScore)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Recent Events & Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentAlerts.map((alert) => (
                  <div key={alert.id} className="flex items-start gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors group">
                    <div className={`
                      p-2 rounded-full mt-1 
                      ${alert.type === 'CRITICAL' ? 'bg-red-500/10 text-red-500' : 
                        alert.type === 'WARNING' ? 'bg-yellow-500/10 text-yellow-500' : 
                        'bg-blue-500/10 text-blue-500'}
                    `}>
                      {alert.type === 'CRITICAL' ? <AlertTriangle className="w-4 h-4" /> :
                       alert.type === 'WARNING' ? <Clock className="w-4 h-4" /> :
                       <Activity className="w-4 h-4" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-foreground">{alert.message}</p>
                        <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">
                         Detected by Bedroom Camera 2
                      </p>
                    </div>
                    <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 h-8 w-8 text-muted-foreground hover:text-primary">
                      <ArrowUpRight className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Snapshot */}
        <div className="space-y-6">
          <Card className="glass-card bg-primary/5 border-primary/10">
            <CardHeader>
              <CardTitle className="text-primary">Today's Snapshot</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Pill className="w-4 h-4" /> Medication
                  </span>
                  <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">On Track</Badge>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-green-500 rounded-full" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Activity className="w-4 h-4" /> Activity
                  </span>
                  <span className="text-foreground font-medium">45m / 60m</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full w-[75%] bg-primary rounded-full" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-4 h-4" /> Social
                  </span>
                  <span className="text-foreground font-medium">2 Visits</span>
                </div>
                <div className="flex -space-x-2">
                   <Avatar className="w-8 h-8 border-2 border-background">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>CN</AvatarFallback>
                   </Avatar>
                   <Avatar className="w-8 h-8 border-2 border-background">
                    <AvatarImage src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces" />
                    <AvatarFallback>ES</AvatarFallback>
                   </Avatar>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="h-auto py-4 flex flex-col gap-2 border-dashed border-white/10 hover:bg-white/5 hover:border-primary/50">
                <Users className="w-5 h-5 text-primary" />
                <span className="text-xs">Add Note</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex flex-col gap-2 border-dashed border-white/10 hover:bg-white/5 hover:border-primary/50">
                <Heart className="w-5 h-5 text-primary" />
                <span className="text-xs">Log Vitals</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
