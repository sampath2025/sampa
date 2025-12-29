import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Job } from '@/lib/types';
import { Briefcase, Building2, MapPin, Clock } from 'lucide-react';

interface JobCardProps {
    job: Job;
    onSave?: (id: string) => void;
    onApply?: (id: string) => void;
}

export const JobCard: React.FC<JobCardProps> = ({ job, onSave, onApply }) => {
    // Determine match color
    const matchColor = job.matchScore >= 80 ? 'text-success' : job.matchScore >= 60 ? 'text-warning' : 'text-danger';
    const matchLabel = job.matchScore >= 80 ? 'Excellent Match' : job.matchScore >= 60 ? 'Good Match' : 'Weak Match';

    return (
        <Card hoverEffect className="group flex flex-col md:flex-row gap-4 relative overflow-hidden bg-card border-l-4 border-l-transparent hover:border-l-primary transition-all">
            {/* Match Indicator Pill - Absolute Position */}
            <div className={`absolute top-4 right-4 text-xs font-bold px-2 py-1 rounded-full bg-muted shadow-sm ${matchColor} flex items-center gap-1`}>
                {job.matchScore}% {matchLabel}
            </div>

            {/* Logo Area */}
            <div className="flex-shrink-0">
                {job.logoUrl ? (
                    <img src={job.logoUrl} alt={job.company} className="w-12 h-12 rounded-lg object-cover bg-muted" />
                ) : (
                    <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-muted-foreground">
                        <Building2 size={24} />
                    </div>
                )}
            </div>

            {/* Content Area */}
            <div className="flex-1">
                <div className="mb-1 pr-24"> {/* Padding right for badge */}
                    <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">{job.title}</h3>
                    <p className="text-muted-foreground text-sm font-medium">{job.company}</p>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground mt-2 mb-4">
                    <span className="flex items-center gap-1">
                        <MapPin size={14} /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                        <Briefcase size={14} /> {job.type}
                    </span>
                    <span className="flex items-center gap-1">
                        <Clock size={14} /> {new Date(job.postedAt).toLocaleDateString()}
                    </span>
                    {job.salaryRange && (
                        <span className="text-foreground font-medium flex items-center gap-1 px-2 py-0.5 bg-muted rounded-md text-xs">
                            {job.salaryRange}
                        </span>
                    )}
                </div>

                <div className="flex flex-wrap gap-2 mt-2">
                    {job.skills.slice(0, 3).map(skill => (
                        <span key={skill} className="text-xs bg-muted/50 text-muted-foreground px-2 py-1 rounded-md border border-border">
                            {skill}
                        </span>
                    ))}
                    {job.skills.length > 3 && (
                        <span className="text-xs text-muted-foreground px-1 py-1">+ {job.skills.length - 3} more</span>
                    )}
                </div>
            </div>

            {/* Action Area (Shows on Hover mostly, but for mobile usually visible. We'll make it always visible but distinct) */}
            <div className="flex flex-row md:flex-col justify-center items-end gap-2 mt-4 md:mt-0 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                <Button size="sm" variant="primary" onClick={() => onApply?.(job.id)}>
                    Apply Now
                </Button>
                <Button size="sm" variant="outline" onClick={() => onSave?.(job.id)}>
                    Save Job
                </Button>
            </div>
        </Card>
    );
};
