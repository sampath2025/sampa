"use client";

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Briefcase, LayoutDashboard, Settings } from 'lucide-react';
import { NotificationBell } from '@/components/notifications/NotificationBell';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border p-6 flex flex-col gap-6 sticky top-0 h-screen">
        <div className="flex items-center gap-2 mb-6 text-primary">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-primary/30">JH</div>
          <span className="font-bold text-xl tracking-tight">Job Hunter</span>
        </div>

        <nav className="flex flex-col gap-2">
          <Button variant="ghost" className="justify-start gap-3 w-full text-foreground bg-muted/50 font-medium">
            <LayoutDashboard size={20} />
            Dashboard
          </Button>
          <Link href="/jobs" className="w-full">
            <Button variant="ghost" className="justify-start gap-3 w-full text-muted-foreground hover:text-foreground">
              <Briefcase size={20} />
              Job Feed
            </Button>
          </Link>
          <Link href="/tracker" className="w-full">
            <Button variant="ghost" className="justify-start gap-3 w-full text-muted-foreground hover:text-foreground">
              <Briefcase size={20} className="rotate-90" />
              Tracker
            </Button>
          </Link>
          <Button variant="ghost" className="justify-start gap-3 w-full text-muted-foreground hover:text-foreground mt-auto">
            <Settings size={20} />
            Settings
          </Button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-background p-8 overflow-y-auto h-screen">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome back, User</h1>
            <p className="text-muted-foreground">Here is what's happening today.</p>
          </div>
          <div className="flex items-center gap-4">
            <NotificationBell />
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm border border-primary/20">
              US
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="p-6 border-l-4 border-l-primary">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Saved Jobs</h3>
            <p className="text-4xl font-bold mt-2 text-primary">12</p>
          </Card>
          <Card className="p-6 border-l-4 border-l-info">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Applications</h3>
            <p className="text-4xl font-bold mt-2 text-info">5</p>
          </Card>
          <Card className="p-6 border-l-4 border-l-warning">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Interviews</h3>
            <p className="text-4xl font-bold mt-2 text-warning">2</p>
          </Card>
          <Card className="p-6 border-l-4 border-l-success">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Offers</h3>
            <p className="text-4xl font-bold mt-2 text-success">1</p>
          </Card>
        </div>

        {/* Recent Activity */}
        <section className="animate-in fade-in slide-in-from-bottom-5 duration-700 delay-100">
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-xl font-semibold text-foreground">Recent Activity</h2>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary-dark">View All</Button>
          </div>
          <Card className="p-0 overflow-hidden">
            <div className="p-4 border-b border-border bg-muted/30 flex justify-between">
              <span className="text-sm font-medium text-muted-foreground">Activity Log</span>
              <span className="text-xs text-muted-foreground">Last updated: Just now</span>
            </div>
            <div className="divide-y divide-border">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="p-4 flex gap-4 hover:bg-muted/20 transition-colors">
                  <div className="h-2 w-2 mt-2 rounded-full bg-primary shrink-0"></div>
                  <div>
                    <p className="text-sm font-medium">Applied to <span className="text-primary">Software Engineer</span> at <span className="font-bold">TechFlow</span></p>
                    <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </main>
    </div>
  );
}
