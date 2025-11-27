import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { 
  Camera, 
  Maximize2, 
  Mic, 
  MicOff, 
  MoreVertical, 
  Volume2, 
  VolumeX,
  Video,
  VideoOff,
  Activity,
  Settings
} from "lucide-react";

export function LiveFeed() {
  const [isMuted, setIsMuted] = useState(false);
  const [isMicOn, setIsMicOn] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);

  return (
    <Card className="glass-card overflow-hidden border-primary/20 shadow-[0_0_30px_-10px_hsl(var(--primary)/0.2)]">
      <CardHeader className="flex flex-row items-center justify-between p-4 border-b border-white/5 bg-card/30">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
              <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-75" />
            </div>
            <CardTitle className="text-base font-medium">Live Feed</CardTitle>
          </div>
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[10px] h-5">
            Living Room Cam 01
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <Settings className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <Maximize2 className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      
      <div className="relative aspect-video bg-black group">
        {/* Mock Video Feed Background */}
        <div className="absolute inset-0 opacity-60">
          <img 
            src="https://images.unsplash.com/photo-1556020685-ae41abfc9365?q=80&w=1200&auto=format&fit=crop" 
            alt="Live Feed" 
            className={`w-full h-full object-cover transition-opacity duration-500 ${isVideoOn ? 'opacity-100' : 'opacity-0'}`}
          />
        </div>

        {!isVideoOn && (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground flex-col gap-2">
            <VideoOff className="w-12 h-12 opacity-50" />
            <p className="text-sm">Video feed paused</p>
          </div>
        )}

        {/* Overlays */}
        <div className="absolute top-4 left-4 px-2 py-1 bg-black/60 backdrop-blur-md rounded text-xs font-mono text-white/90 flex items-center gap-2">
           <div className="w-2 h-2 bg-green-500 rounded-full" />
           REC 00:14:22
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
           <div className="flex items-center justify-between gap-4">
             <div className="flex items-center gap-2">
               <Button 
                variant="ghost" 
                size="icon" 
                className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 text-white"
                onClick={() => setIsVideoOn(!isVideoOn)}
               >
                 {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
               </Button>
               <Button 
                variant="ghost" 
                size="icon" 
                className={`h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 text-white ${isMicOn ? 'bg-green-500/20 text-green-500 ring-1 ring-green-500/50' : ''}`}
                onClick={() => setIsMicOn(!isMicOn)}
               >
                 {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
               </Button>
               <div className="w-px h-8 bg-white/20 mx-1" />
               <Button 
                variant="ghost" 
                size="icon" 
                className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 text-white"
                onClick={() => setIsMuted(!isMuted)}
               >
                 {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
               </Button>
               <div className="w-24">
                 <Slider defaultValue={[75]} max={100} step={1} className="cursor-pointer" />
               </div>
             </div>
             
             <div className="flex items-center gap-2">
                <Badge variant="secondary" className="bg-white/10 text-white hover:bg-white/20 border-none backdrop-blur-md">
                  <Activity className="w-3 h-3 mr-1 text-green-400" />
                  Motion Detected
                </Badge>
             </div>
           </div>
        </div>
      </div>

      <CardContent className="p-4 bg-card/50">
        <div className="flex items-center justify-between text-sm">
          <div className="flex gap-4">
             <div className="flex flex-col">
               <span className="text-muted-foreground text-xs">Status</span>
               <span className="font-medium text-green-500 flex items-center gap-1">
                 <div className="w-1.5 h-1.5 bg-green-500 rounded-full" /> Online
               </span>
             </div>
             <div className="flex flex-col">
               <span className="text-muted-foreground text-xs">Connection</span>
               <span className="font-medium text-foreground">5G / Stable</span>
             </div>
             <div className="flex flex-col">
               <span className="text-muted-foreground text-xs">Battery</span>
               <span className="font-medium text-foreground">98%</span>
             </div>
          </div>
          <Button variant="outline" size="sm" className="text-xs h-8 border-white/10 hover:bg-white/5">
             View Timeline
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
