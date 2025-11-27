import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Paperclip, Smile, MoreVertical } from "lucide-react";
import { MOCK_MESSAGES, Message } from "@/lib/data";

export default function Circle() {
  const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES);
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg: Message = {
      id: Date.now().toString(),
      sender: "Caregiver",
      role: "Caregiver",
      text: newMessage,
      timestamp: "Just now",
      avatar: "https://github.com/shadcn.png"
    };

    setMessages([...messages, msg]);
    setNewMessage("");
  };

  return (
    <AppLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)]">
        {/* Left: Updates Feed */}
        <div className="space-y-4 lg:h-full flex flex-col">
          <Card className="glass-card flex-1 flex flex-col">
            <CardHeader>
              <CardTitle>Shared Updates</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto pr-2 space-y-4">
               <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
                 <div className="flex items-center gap-2 mb-1">
                   <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20 text-[10px] px-1.5 py-0">Health</Badge>
                   <span className="text-xs text-muted-foreground">2 hours ago</span>
                 </div>
                 <p className="text-sm">Dr. Reynolds updated the medication schedule. Added Vitamin D supplement.</p>
               </div>
               
               <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
                 <div className="flex items-center gap-2 mb-1">
                   <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20 text-[10px] px-1.5 py-0">Logistics</Badge>
                   <span className="text-xs text-muted-foreground">Yesterday</span>
                 </div>
                 <p className="text-sm">Groceries delivered. Stocked up on fresh fruit and yogurt.</p>
               </div>

               <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
                 <div className="flex items-center gap-2 mb-1">
                   <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-[10px] px-1.5 py-0">General</Badge>
                   <span className="text-xs text-muted-foreground">2 days ago</span>
                 </div>
                 <p className="text-sm">New fall prevention mat installed in the bathroom.</p>
               </div>
            </CardContent>
            <div className="p-4 border-t border-border/40">
               <Button variant="outline" className="w-full border-dashed">
                 + Add Update
               </Button>
            </div>
          </Card>
        </div>

        {/* Right: Chat Interface */}
        <div className="lg:col-span-2 h-full">
          <Card className="glass-card h-full flex flex-col overflow-hidden">
            <div className="p-4 border-b border-border/40 bg-muted/20 flex items-center justify-between">
               <div className="flex items-center gap-3">
                 <Avatar>
                   <AvatarImage src="https://images.unsplash.com/photo-1551185887-15a14d970bdc?w=150&h=150&fit=crop&crop=faces" />
                   <AvatarFallback>MS</AvatarFallback>
                 </Avatar>
                 <div>
                   <h3 className="font-medium">Maria Serrano Care Circle</h3>
                   <p className="text-xs text-muted-foreground">3 members online</p>
                 </div>
               </div>
               <Button variant="ghost" size="icon">
                 <MoreVertical className="w-5 h-5 text-muted-foreground" />
               </Button>
            </div>

            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((msg) => {
                  const isMe = msg.role === 'Caregiver'; // Mock current user role
                  return (
                    <div key={msg.id} className={`flex gap-3 ${isMe ? 'flex-row-reverse' : ''}`}>
                      <Avatar className="w-8 h-8 mt-1">
                        <AvatarImage src={msg.avatar} />
                        <AvatarFallback>{msg.sender[0]}</AvatarFallback>
                      </Avatar>
                      <div className={`flex flex-col max-w-[70%] ${isMe ? 'items-end' : 'items-start'}`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-muted-foreground">{msg.sender}</span>
                          <span className="text-[10px] text-muted-foreground/60">{msg.timestamp}</span>
                        </div>
                        <div className={`
                          p-3 rounded-2xl text-sm
                          ${isMe 
                            ? 'bg-primary text-primary-foreground rounded-tr-sm shadow-md shadow-primary/20' 
                            : 'bg-muted text-foreground rounded-tl-sm border border-white/5'}
                        `}>
                          {msg.text}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            <div className="p-4 bg-background/50 border-t border-border/40 backdrop-blur-sm">
               <div className="flex gap-2 mb-3 overflow-x-auto pb-2 scrollbar-hide">
                 {["On my way", "Please check in", "Call me", "All good here"].map((chip) => (
                   <Badge 
                    key={chip} 
                    variant="secondary" 
                    className="cursor-pointer hover:bg-primary/10 hover:text-primary transition-colors whitespace-nowrap"
                    onClick={() => setNewMessage(chip)}
                   >
                     {chip}
                   </Badge>
                 ))}
               </div>
               <form onSubmit={handleSendMessage} className="flex gap-2">
                 <Button type="button" variant="ghost" size="icon" className="text-muted-foreground">
                   <Paperclip className="w-5 h-5" />
                 </Button>
                 <Input 
                   value={newMessage}
                   onChange={(e) => setNewMessage(e.target.value)}
                   placeholder="Type a message..." 
                   className="bg-muted/50 border-white/10 focus-visible:ring-primary"
                 />
                 <Button type="submit" size="icon" className="bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                   <Send className="w-4 h-4" />
                 </Button>
               </form>
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
