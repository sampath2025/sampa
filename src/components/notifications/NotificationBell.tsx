"use client";

import React, { useState } from 'react';
import { Bell, Briefcase, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const NOTIFICATIONS = [
    { id: 1, type: 'job', message: '5 new jobs match your profile', time: '2 hours ago', unread: true },
    { id: 2, type: 'interview', message: 'Interview with TechFlow tomorrow at 2 PM', time: '5 hours ago', unread: true },
    { id: 3, type: 'job', message: 'Application for Product Designer viewed', time: '1 day ago', unread: false },
];

export const NotificationBell: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const unreadCount = NOTIFICATIONS.filter(n => n.unread).length;

    return (
        <div className="relative">
            <Button variant="ghost" className="relative" onClick={() => setIsOpen(!isOpen)}>
                <Bell size={20} />
                {unreadCount > 0 && (
                    <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full ring-2 ring-white"></span>
                )}
            </Button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-popover text-popover-foreground rounded-lg border border-border shadow-lg z-50 animate-in fade-in zoom-in-95 duration-200">
                    <div className="p-4 border-b border-border flex justify-between items-center">
                        <h4 className="font-semibold text-sm">Notifications</h4>
                        <span className="text-xs text-muted-foreground cursor-pointer hover:text-primary">Mark all read</span>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                        {NOTIFICATIONS.map(notification => (
                            <div key={notification.id} className={`p-4 border-b border-border hover:bg-muted/50 transition-colors flex gap-3 ${notification.unread ? 'bg-indigo-50/50' : ''}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${notification.type === 'job' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                                    {notification.type === 'job' ? <Briefcase size={14} /> : <Calendar size={14} />}
                                </div>
                                <div>
                                    <p className="text-sm font-medium leading-snug">{notification.message}</p>
                                    <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Button variant="ghost" className="w-full text-xs text-primary h-10 rounded-t-none">View All Activity</Button>
                </div>
            )}
        </div>
    );
};
