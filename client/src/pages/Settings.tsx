import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Shield, Smartphone, Eye, Lock, Activity } from "lucide-react";

export default function Settings() {
  return (
    <AppLayout>
      <h1 className="text-3xl font-display font-bold mb-6">Settings & Preferences</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Alert Preferences */}
        <Card className="glass-card">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-primary/10 text-primary">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <CardTitle>Alert Preferences</CardTitle>
                <CardDescription>Customize how you receive notifications</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <Label htmlFor="push-notifications" className="flex flex-col gap-1">
                <span>Push Notifications</span>
                <span className="font-normal text-xs text-muted-foreground">Receive instant alerts on your device</span>
              </Label>
              <Switch id="push-notifications" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="email-alerts" className="flex flex-col gap-1">
                <span>Email Summaries</span>
                <span className="font-normal text-xs text-muted-foreground">Daily activity reports via email</span>
              </Label>
              <Switch id="email-alerts" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="sms-alerts" className="flex flex-col gap-1">
                <span>SMS Emergency Alerts</span>
                <span className="font-normal text-xs text-muted-foreground">Only for critical incidents</span>
              </Label>
              <Switch id="sms-alerts" />
            </div>
            
            <div className="space-y-3 pt-4 border-t border-border/40">
              <Label>Fall Detection Sensitivity</Label>
              <Slider defaultValue={[75]} max={100} step={1} />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Standard</span>
                <span>High Sensitivity</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Privacy & Data */}
        <Card className="glass-card">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-primary/10 text-primary">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <CardTitle>Privacy Controls</CardTitle>
                <CardDescription>Manage data sharing permissions</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <Label htmlFor="share-video" className="flex flex-col gap-1">
                <span>Share Video Feeds</span>
                <span className="font-normal text-xs text-muted-foreground">Allow family members to view live camera</span>
              </Label>
              <Switch id="share-video" />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="share-activity" className="flex flex-col gap-1">
                <span>Share Activity Logs</span>
                <span className="font-normal text-xs text-muted-foreground">Allow caregivers to view historical data</span>
              </Label>
              <Switch id="share-activity" defaultChecked />
            </div>
            
            <div className="p-4 rounded-lg bg-muted/30 border border-white/5 mt-4">
              <div className="flex items-center gap-2 mb-2 text-amber-500">
                <Shield className="w-4 h-4" />
                <span className="font-medium text-sm">Data Encryption Active</span>
              </div>
              <p className="text-xs text-muted-foreground">
                All personal health information is encrypted end-to-end. Your data never leaves our secure servers without your explicit permission.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Connected Devices */}
        <Card className="glass-card lg:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-primary/10 text-primary">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <CardTitle>Connected Devices</CardTitle>
                <CardDescription>Manage monitoring hardware</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl border border-border bg-card flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <Eye className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium">Living Room Cam</p>
                    <p className="text-xs text-muted-foreground">Caivra Vision Pro</p>
                  </div>
                </div>
                <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">Online</Badge>
              </div>

              <div className="p-4 rounded-xl border border-border bg-card flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <Eye className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium">Bedroom Cam</p>
                    <p className="text-xs text-muted-foreground">Caivra Vision Mini</p>
                  </div>
                </div>
                <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">Online</Badge>
              </div>

              <div className="p-4 rounded-xl border border-border bg-card flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <Activity className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium">Vitals Monitor</p>
                    <p className="text-xs text-muted-foreground">Wearable Band</p>
                  </div>
                </div>
                <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Low Battery</Badge>
              </div>
            </div>
            
            <div className="mt-6 flex justify-end">
               <Button variant="outline">Add New Device</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
