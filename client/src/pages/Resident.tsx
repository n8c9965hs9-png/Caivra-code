import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Activity, 
  AlertTriangle, 
  Calendar, 
  Clock, 
  FileText, 
  Heart, 
  MapPin, 
  Phone, 
  Shield, 
  Stethoscope, 
  Users 
} from "lucide-react";
import { MOCK_RESIDENTS, MOCK_ALERTS } from "@/lib/data";

export default function Resident() {
  const resident = MOCK_RESIDENTS[0]; // Maria Serrano

  return (
    <AppLayout>
      {/* Header Profile */}
      <div className="glass-panel p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
        <div className="flex items-center gap-6">
          <Avatar className="w-24 h-24 border-2 border-white/10 shadow-xl">
            <AvatarImage src={resident.image} className="object-cover" />
            <AvatarFallback>{resident.name[0]}</AvatarFallback>
          </Avatar>
          
          <div className="space-y-2">
            <h1 className="text-3xl font-display font-bold">{resident.name}</h1>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                Age {resident.age}
              </Badge>
              <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                Status: {resident.status}
              </Badge>
              <Badge variant="outline" className="bg-violet-500/10 text-violet-500 border-violet-500/20">
                Room {resident.room}
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
           <div className="text-sm text-muted-foreground">Overall Risk Level</div>
           <div className="text-2xl font-bold text-emerald-500 flex items-center gap-2">
             <Shield className="w-6 h-6" />
             Low Risk
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="w-full justify-start bg-card/50 border border-white/5 p-1 mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="care-notes">Care Notes</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <Card className="glass-card">
                   <CardHeader className="pb-2">
                     <CardTitle className="text-sm text-muted-foreground">Heart Rate Avg</CardTitle>
                   </CardHeader>
                   <CardContent>
                     <div className="text-2xl font-bold flex items-baseline gap-2">
                       72 <span className="text-sm font-normal text-muted-foreground">bpm</span>
                     </div>
                     <div className="h-16 mt-4 flex items-end gap-1">
                       {[40, 60, 55, 70, 65, 80, 72, 68, 74, 60].map((h, i) => (
                         <div key={i} className="bg-primary/20 hover:bg-primary/50 transition-colors w-full rounded-t-sm" style={{ height: `${h}%` }} />
                       ))}
                     </div>
                   </CardContent>
                 </Card>

                 <Card className="glass-card">
                   <CardHeader className="pb-2">
                     <CardTitle className="text-sm text-muted-foreground">Sleep Quality</CardTitle>
                   </CardHeader>
                   <CardContent>
                     <div className="text-2xl font-bold flex items-baseline gap-2">
                       8.5 <span className="text-sm font-normal text-muted-foreground">hrs</span>
                     </div>
                     <div className="h-16 mt-4 flex items-end gap-1">
                       {[80, 85, 90, 70, 85, 95, 80, 88, 92, 85].map((h, i) => (
                         <div key={i} className="bg-violet-500/20 hover:bg-violet-500/50 transition-colors w-full rounded-t-sm" style={{ height: `${h}%` }} />
                       ))}
                     </div>
                   </CardContent>
                 </Card>
               </div>

               <Card className="glass-card">
                 <CardHeader>
                   <CardTitle>Active Conditions</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <div className="flex flex-wrap gap-2">
                     {resident.conditions.map((condition, i) => (
                       <Badge key={i} variant="secondary" className="px-3 py-1 text-sm font-normal">
                         {condition}
                       </Badge>
                     ))}
                   </div>
                 </CardContent>
               </Card>
            </TabsContent>

            <TabsContent value="timeline" className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                    {MOCK_ALERTS.filter(a => a.residentId === resident.id || a.residentId === '2').map((alert, i) => (
                      <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-primary text-primary-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                           {alert.type === 'CRITICAL' ? <AlertTriangle className="w-5 h-5" /> : <Activity className="w-5 h-5" />}
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded border border-border bg-card shadow-sm">
                          <div className="flex items-center justify-between space-x-2 mb-1">
                            <div className="font-bold text-foreground">{alert.type}</div>
                            <time className="font-caveat font-medium text-indigo-500">{alert.timestamp}</time>
                          </div>
                          <div className="text-muted-foreground">{alert.message}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="care-notes" className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Caregiver Notes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg bg-muted/30 border border-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-primary">Nurse Sarah</span>
                      <span className="text-xs text-muted-foreground">Today, 9:00 AM</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Patient was in good spirits this morning. Administered blood pressure medication. BP is stable at 120/80.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/30 border border-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-primary">Dr. Reynolds</span>
                      <span className="text-xs text-muted-foreground">Yesterday, 2:30 PM</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Routine checkup. Recommended increasing daily hydration.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <Card className="glass-card">
            <CardHeader>
               <CardTitle className="text-base">Emergency Contacts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">Elena Serrano</p>
                  <p className="text-xs text-muted-foreground">Daughter • Primary</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">Carlos Serrano</p>
                  <p className="text-xs text-muted-foreground">Son • Secondary</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
               <CardTitle className="text-base">Medical Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Stethoscope className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">Dr. Emily Reynolds</p>
                  <p className="text-xs text-muted-foreground">General Practitioner</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">St. Mary's Hospital</p>
                  <p className="text-xs text-muted-foreground">Preferred Facility</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}

function Building2({ className }: { className?: string }) {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={className}
        >
            <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
            <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
            <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
            <path d="M10 6h4" />
            <path d="M10 10h4" />
            <path d="M10 14h4" />
            <path d="M10 18h4" />
        </svg>
    )
}
