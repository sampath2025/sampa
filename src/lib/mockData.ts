import { Job } from './types';

export const MOCK_JOBS: Job[] = [
    {
        id: '1',
        title: 'Senior Frontend Engineer',
        company: 'TechFlow',
        location: 'San Francisco, CA (Remote)',
        type: 'Remote',
        salaryRange: '$140k - $180k',
        postedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
        source: 'LinkedIn',
        description: 'We are looking for a Senior Frontend Engineer to join our core product team...',
        skills: ['React', 'TypeScript', 'Next.js', 'Tailwind'],
        matchScore: 94,
        status: 'new',
        logoUrl: 'https://ui-avatars.com/api/?name=TechFlow&background=6366f1&color=fff'
    },
    {
        id: '2',
        title: 'Product Designer',
        company: 'Creative Studio',
        location: 'New York, NY',
        type: 'Hybrid',
        salaryRange: '$120k - $160k',
        postedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
        source: 'Glassdoor',
        description: 'Join our design team to create world-class digital experiences...',
        skills: ['Figma', 'UI/UX', 'Prototyping'],
        matchScore: 88,
        status: 'new',
        logoUrl: 'https://ui-avatars.com/api/?name=Creative+Studio&background=10b981&color=fff'
    },
    {
        id: '3',
        title: 'Software Engineer, Backend',
        company: 'DataCorp',
        location: 'Austin, TX',
        type: 'Full-time',
        salaryRange: '$130k - $170k',
        postedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
        source: 'Indeed',
        description: 'Scale our data ingestion pipeline using Go and Kubernetes...',
        skills: ['Go', 'Kubernetes', 'PostgreSQL'],
        matchScore: 72,
        status: 'viewed',
        logoUrl: 'https://ui-avatars.com/api/?name=DataCorp&background=f59e0b&color=fff'
    },
    {
        id: '4',
        title: 'Full Stack Developer',
        company: 'StartupX',
        location: 'Remote',
        type: 'Remote',
        salaryRange: '$100k - $150k',
        postedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
        source: 'RemoteOK',
        description: 'Early stage startup looking for a generalist engineer...',
        skills: ['React', 'Node.js', 'AWS'],
        matchScore: 85,
        status: 'new',
        logoUrl: 'https://ui-avatars.com/api/?name=Startup+X&background=ef4444&color=fff'
    }
];
