import React from 'react';
import { Job } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

export const MatchAnalysis: React.FC<{ job: Job }> = ({ job }) => {
    // Mock analysis data based on skills
    const missingSkills = ['GraphQL', 'Docker']; // Mock
    const matchingSkills = job.skills.filter(s => !missingSkills.includes(s));

    return (
        <div className="space-y-6">
            <Card className="p-6 bg-gradient-to-br from-indigo-50 to-white border-indigo-100">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-primary">Match Score Analysis</h3>
                        <p className="text-sm text-muted-foreground">AI-driven breakdown of your fit for this role.</p>
                    </div>
                    <div className="text-4xl font-black text-primary">{job.matchScore}%</div>
                </div>

                <div className="h-4 w-full bg-indigo-100 rounded-full overflow-hidden">
                    <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${job.matchScore}%` }}></div>
                </div>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6">
                    <h4 className="font-semibold mb-4 flex items-center gap-2 text-success">
                        <CheckCircle2 size={20} /> Your Strengths
                    </h4>
                    <ul className="space-y-2">
                        {matchingSkills.map(skill => (
                            <li key={skill} className="flex items-center gap-2 text-sm">
                                <span className="w-1.5 h-1.5 rounded-full bg-success"></span>
                                {skill} (Expert)
                            </li>
                        ))}
                        <li className="flex items-center gap-2 text-sm text-muted-foreground italic">+ 3 years exp in similar roles</li>
                    </ul>
                </Card>

                <Card className="p-6">
                    <h4 className="font-semibold mb-4 flex items-center gap-2 text-danger">
                        <XCircle size={20} /> Gaps to Address
                    </h4>
                    <ul className="space-y-2">
                        {missingSkills.map(skill => (
                            <li key={skill} className="flex items-center gap-2 text-sm">
                                <span className="w-1.5 h-1.5 rounded-full bg-danger"></span>
                                Missing: {skill}
                            </li>
                        ))}
                    </ul>
                    <div className="mt-4 p-3 bg-yellow-50 text-yellow-800 text-xs rounded-md flex gap-2">
                        <AlertCircle size={16} className="shrink-0" />
                        Consider highlighting your transferable skills for containerization.
                    </div>
                </Card>
            </div>
        </div>
    );
};
