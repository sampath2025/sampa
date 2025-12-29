export type JobSource = 'LinkedIn' | 'Indeed' | 'Glassdoor' | 'RemoteOK' | 'Company';

export interface Job {
    id: string;
    title: string;
    company: string;
    location: string;
    type: 'Full-time' | 'Contract' | 'Part-time' | 'Remote' | 'Hybrid';
    salaryRange?: string;
    postedAt: string; // ISO date
    source: JobSource;
    description: string;
    logoUrl?: string;
    skills: string[];
    matchScore: number; // 0-100
    status: 'new' | 'viewed' | 'saved';
}

export interface Application {
    id: string;
    jobId: string;
    status: 'Saved' | 'Ready' | 'Applied' | 'Interview' | 'Offer' | 'Rejected';
    appliedDate?: string;
    notes?: string;
}
