import React from 'react';
import { Card } from '@/components/ui/Card';
import { Job } from '@/lib/types'; // We'll reuse Job type for now as 'Application' wraps it
import { DraggableJobCard } from './DraggableJobCard';

interface ColumnProps {
    title: string;
    status: string;
    jobs: Job[];
    onDropJob: (jobId: string, status: string) => void;
}

export const Column: React.FC<ColumnProps> = ({ title, status, jobs, onDropJob }) => {
    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const jobId = e.dataTransfer.getData('jobId');
        if (jobId) {
            onDropJob(jobId, status);
        }
    };

    return (
        <div
            className="flex-shrink-0 w-80 flex flex-col h-full rounded-xl bg-muted/30 border border-border/50"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
        >
            {/* Header */}
            <div className="p-4 border-b border-border/50 flex justify-between items-center">
                <h3 className="font-semibold text-sm uppercase tracking-wider">{title}</h3>
                <span className="text-xs font-medium bg-background px-2 py-1 rounded-full border border-border">{jobs.length}</span>
            </div>

            {/* Cards Container */}
            <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-3">
                {jobs.map(job => (
                    <DraggableJobCard key={job.id} job={job} />
                ))}
                {jobs.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground text-xs border-2 border-dashed border-border rounded-lg">
                        Drag jobs here
                    </div>
                )}
            </div>
        </div>
    );
};
