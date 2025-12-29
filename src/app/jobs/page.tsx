"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { JobCard } from '@/components/jobs/JobCard';
import { MOCK_JOBS } from '@/lib/mockData';
import { Search, Filter, Briefcase } from 'lucide-react';

export default function JobsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [jobs, setJobs] = useState(MOCK_JOBS);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
        const query = e.target.value.toLowerCase();
        const filtered = MOCK_JOBS.filter(job =>
            job.title.toLowerCase().includes(query) ||
            job.company.toLowerCase().includes(query) ||
            job.skills.some(s => s.toLowerCase().includes(query))
        );
        setJobs(filtered);
    };

    return (
        <div className="flex min-h-screen bg-background">
            {/* Sidebar Navigation - Reuse from layout or componentize later. For now just hardcode to show context or reuse layout from root. 
           Actually, root layout wraps this. So we just build the main content.
       */}

            <main className="container py-8 max-w-5xl mx-auto">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Discover Jobs</h1>
                        <p className="text-muted-foreground">Unified feed from LinkedIn, Indeed, and more.</p>
                    </div>

                    <div className="flex gap-2 w-full md:w-auto">
                        <Button variant="outline" className="gap-2">
                            <Filter size={16} /> Filters
                        </Button>
                    </div>
                </header>

                {/* Search Bar */}
                <section className="mb-8 relative">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                        <Input
                            placeholder="Search by role, company, or keywords..."
                            className="pl-10 h-12 text-lg shadow-sm"
                            value={searchQuery}
                            onChange={handleSearch}
                        />
                    </div>
                </section>

                {/* Job List */}
                <section className="flex flex-col gap-4">
                    {jobs.length > 0 ? (
                        jobs.map((job) => (
                            <JobCard
                                key={job.id}
                                job={job}
                                onSave={(id) => console.log('Save', id)}
                                onApply={(id) => console.log('Apply', id)}
                            />
                        ))
                    ) : (
                        <div className="text-center py-20 bg-muted/20 rounded-lg">
                            <Briefcase className="mx-auto h-12 w-12 text-muted-foreground/50 mb-4" />
                            <h3 className="text-lg font-medium">No jobs found</h3>
                            <p className="text-muted-foreground">Try adjusting your search terms.</p>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}
