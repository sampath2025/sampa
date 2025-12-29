import React from 'react';
import { Job } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { Building2 } from 'lucide-react';

interface DraggableJobCardProps {
    job: Job;
}

export const DraggableJobCard: React.FC<DraggableJobCardProps> = ({ job }) => {
    const handleDragStart = (e: React.DragEvent) => {
        e.dataTransfer.setData('jobId', job.id);
        e.dataTransfer.effectAllowed = 'move';
    };

    return (
        <div
            draggable
            onDragStart={handleDragStart}
            className="cursor-move touch-none"
        >
            <Card className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-3">
                    <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center flex-shrink-0">
                        {job.logoUrl ? (
                            <img src={job.logoUrl} alt={job.company} className="w-10 h-10 rounded-md object-cover" />
                        ) : (
                            <Building2 size={18} className="text-muted-foreground" />
                        )}
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm truncate">{job.title}</h4>
                        <p className="text-xs text-muted-foreground truncate">{job.company}</p>
                    </div>
                </div>
                <div className="mt-3 flex justify-between items-center">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${job.matchScore >= 80 ? 'bg-green-100 text-green-700' :
                            job.matchScore >= 60 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                        }`}>
                        {job.matchScore}% Match
                    </span>
                    <span className="text-[10px] text-muted-foreground">{new Date(job.postedAt).toLocaleDateString()}</span>
                </div>
            </Card>
        </div>
    );
};
