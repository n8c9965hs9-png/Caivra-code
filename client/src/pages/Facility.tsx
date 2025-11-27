import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Filter, ArrowUpRight } from "lucide-react";
import { MOCK_RESIDENTS } from "@/lib/data";

export default function Facility() {
  return (
    <AppLayout role="Admin">
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold">Facility Overview</h1>
            <p className="text-muted-foreground">Sunrise Senior Living - West Wing</p>
          </div>
          <div className="flex items-center gap-2">
             <div className="text-right mr-4">
               <div className="text-2xl font-bold">24</div>
               <div className="text-xs text-muted-foreground">Total Residents</div>
             </div>
             <div className="h-10 w-px bg-border mx-2 hidden md:block" />
             <div className="text-right">
               <div className="text-2xl font-bold text-yellow-500">3</div>
               <div className="text-xs text-muted-foreground">Needs Attention</div>
             </div>
          </div>
        </div>

        <Card className="glass-card">
          <CardHeader className="pb-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
               <div className="relative w-full md:w-72">
                 <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                 <Input placeholder="Search residents..." className="pl-8 bg-muted/50 border-white/5" />
               </div>
               <div className="flex gap-2">
                 <Button variant="outline" className="gap-2 border-dashed">
                   <Filter className="w-4 h-4" /> Filter Status
                 </Button>
                 <Button className="bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                   + Add Resident
                 </Button>
               </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-white/5">
                  <TableHead>Resident</TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Risk Level</TableHead>
                  <TableHead>Last Event</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_RESIDENTS.map((resident) => (
                  <TableRow key={resident.id} className="hover:bg-white/5 border-white/5 transition-colors">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={resident.image} />
                          <AvatarFallback>{resident.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{resident.name}</div>
                          <div className="text-xs text-muted-foreground">{resident.age} yrs</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{resident.room}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`
                        ${resident.status === 'Stable' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 
                          resident.status === 'At Risk' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                          'bg-red-500/10 text-red-500 border-red-500/20'}
                      `}>
                        {resident.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          resident.riskLevel === 'Low' ? 'bg-emerald-500' : 
                          resident.riskLevel === 'Medium' ? 'bg-yellow-500' : 'bg-red-500'
                        }`} />
                        {resident.riskLevel}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">{resident.lastEvent}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
