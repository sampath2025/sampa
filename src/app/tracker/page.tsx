"use client";

import React, { useState } from 'react';
import { Column } from '@/components/tracker/Column';
import { MOCK_JOBS } from '@/lib/mockData';
import { Job } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';

/* Extended status for our Kanban */
const COLUMNS = [
    { id: 'viewed', title: 'Start' }, /* Mapped from 'viewed' or newly saved */
    { id: 'saved', title: 'Saved' },
    { id: 'ready', title: 'Ready to Apply' },
    { id: 'applied', title: 'Applied' },
    { id: 'interview', title: 'Interview' },
    { id: 'offer', title: 'Offer' },
];

export default function TrackerPage() {
    // Initialize some random state for demo
    const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS.map(j => ({ ...j, status: j.status === 'new' ? 'viewed' : 'saved' })));

    const handleDropJob = (jobId: string, newStatus: string) => {
        setJobs(prevJobs => prevJobs.map(job =>
            job.id === jobId ? { ...job, status: newStatus as any } : job
        ));
    };

    return (
        <div className="h-screen flex flex-col bg-background">
            <header className="px-8 py-4 border-b border-border flex justify-between items-center bg-card">
                <div>
                    <h1 className="text-2xl font-bold">Application Tracker</h1>
                    <p className="text-sm text-muted-foreground">Drag and drop to manage your pipeline.</p>
                </div>
                <Button>
                    <Plus size={16} className="mr-2" /> Add Application Manual
                </Button>
            </header>

            <div className="flex-1 overflow-x-auto overflow-y-hidden p-6">
                <div className="h-full flex gap-6 min-w-max">
                    {COLUMNS.map(col => (
                        <Column
                            key={col.id}
                            title={col.title}
                            status={col.id}
                            jobs={jobs.filter(j => j.status === col.id || (col.id === 'saved' && j.status === 'new'))} // Fallback for demo
                            onDropJob={handleDropJob}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
