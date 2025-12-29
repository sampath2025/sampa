"use client";

import React, { useState } from 'react';
import { useParams } from 'next/navigation'; // In real app
import { MOCK_JOBS } from '@/lib/mockData';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { MatchAnalysis } from '@/components/jobs/MatchAnalysis';
import { ResumeTailoring } from '@/components/jobs/ResumeTailoring';
import { ArrowLeft, Share2, Bookmark, Send } from 'lucide-react';
import Link from 'next/link';

export default function JobDetailPage({ params }: { params: { id: string } }) {
    // Mock id fetch, in real app access params.id
    // Since we are Static/Mock, we'll just pick index 0 or find by ID if we could.
    // We'll just hardcode MOCK_JOBS[0] for demo or find.
    const job = MOCK_JOBS.find(j => j.id === params.id) || MOCK_JOBS[0];
    const [activeTab, setActiveTab] = useState<'details' | 'resume' | 'notes'>('details');

    return (
        <div className="min-h-screen bg-background">
            <div className="container max-w-4xl py-8 mx-auto">
                <Link href="/jobs">
                    <Button variant="ghost" className="mb-4 pl-0 text-muted-foreground hover:text-foreground">
                        <ArrowLeft size={16} className="mr-2" /> Back to Jobs
                    </Button>
                </Link>

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div className="flex gap-4 items-center">
                        <div className="w-16 h-16 rounded-xl bg-white shadow-sm border flex items-center justify-center p-2">
                            <img src={job.logoUrl} alt={job.company} className="w-full h-full object-contain" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold">{job.title}</h1>
                            <div className="flex gap-2 text-muted-foreground text-sm">
                                <span>{job.company}</span>
                                <span>•</span>
                                <span>{job.location}</span>
                                <span>•</span>
                                <span>{job.postedAt ? '2 days ago' : ''}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <Button variant="outline" size="sm"><Share2 size={16} /></Button>
                        <Button variant="outline" size="sm"><Bookmark size={16} /></Button>
                        <Button variant="primary" size="lg" className="gap-2 shadow-lg shadow-primary/20">
                            <Send size={16} /> Apply Now
                        </Button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="border-b border-border mb-8">
                    <nav className="flex gap-8">
                        <button
                            onClick={() => setActiveTab('details')}
                            className={`pb-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'details' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
                        >
                            Job Details
                        </button>
                        <button
                            onClick={() => setActiveTab('resume')}
                            className={`pb-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'resume' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
                        >
                            AI Resume Match & Tailor
                        </button>
                        <button
                            onClick={() => setActiveTab('notes')}
                            className={`pb-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'notes' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
                        >
                            Notes & Timeline
                        </button>
                    </nav>
                </div>

                {/* Content */}
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {activeTab === 'details' && (
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="md:col-span-2 space-y-6">
                                <section>
                                    <h3 className="text-lg font-semibold mb-3">About the Role</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {job.description}
                                        <br /><br />
                                        We are looking for someone who is passionate about building great user experiences. You will work closely with our product and design teams to ship features that our users love.
                                    </p>
                                </section>
                                <section>
                                    <h3 className="text-lg font-semibold mb-3">Requirements</h3>
                                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                        <li>5+ years of experience with React and TypeScript</li>
                                        <li>Experience with Next.js App Router</li>
                                        <li>Strong understanding of web performance</li>
                                        <li>Excellent communication skills</li>
                                    </ul>
                                </section>
                            </div>
                            <div>
                                <Card className="p-6 sticky top-8 space-y-4">
                                    <div>
                                        <h4 className="text-sm font-medium text-muted-foreground">Salary Range</h4>
                                        <p className="font-semibold">{job.salaryRange || 'Competitive'}</p>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-medium text-muted-foreground">Job Type</h4>
                                        <p className="font-semibold">{job.type}</p>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-medium text-muted-foreground">Experience Level</h4>
                                        <p className="font-semibold">Senior Level</p>
                                    </div>
                                    <hr className="border-border" />
                                    <div className="text-xs text-muted-foreground">
                                        Posted on LinkedIn<br />
                                        Job ID: 8392019
                                    </div>
                                </Card>
                            </div>
                        </div>
                    )}

                    {activeTab === 'resume' && (
                        <div className="space-y-8">
                            <MatchAnalysis job={job} />
                            <ResumeTailoring />
                        </div>
                    )}

                    {activeTab === 'notes' && (
                        <div className="text-center py-12 text-muted-foreground">
                            <p>Notes and Timeline features coming soon.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
