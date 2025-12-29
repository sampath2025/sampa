import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Wand2, RefreshCw, FileText } from 'lucide-react';

export const ResumeTailoring: React.FC = () => {
    const [isTailoring, setIsTailoring] = useState(false);
    const [hasTailored, setHasTailored] = useState(false);

    const handleTailor = () => {
        setIsTailoring(true);
        setTimeout(() => {
            setIsTailoring(false);
            setHasTailored(true);
        }, 2000); // Simulate AI loading
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">Resume Tailoring</h3>
                {!hasTailored ? (
                    <Button onClick={handleTailor} isLoading={isTailoring} className="gap-2">
                        <Wand2 size={16} /> Auto-Tailor Resume
                    </Button>
                ) : (
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={() => setHasTailored(false)} className="gap-2">
                            <RefreshCw size={16} /> Regenerate
                        </Button>
                        <Button className="gap-2 bg-success text-white hover:bg-success/90">
                            <FileText size={16} /> Download PDF
                        </Button>
                    </div>
                )}
            </div>

            {isTailoring && (
                <Card className="p-12 flex flex-col items-center justify-center text-center animate-pulse">
                    <Wand2 size={48} className="text-primary mb-4 animate-bounce" />
                    <h4 className="text-lg font-semibold">AI is analyzing the job description...</h4>
                    <p className="text-muted-foreground">Optimizing keywords and reordering experience sections.</p>
                </Card>
            )}

            {!isTailoring && !hasTailored && (
                <Card className="p-6 border-dashed border-2">
                    <div className="text-center space-y-2">
                        <p className="text-muted-foreground">Click "Auto-Tailor" to generate a version of your resume specifically for this job.</p>
                        <div className="text-xs text-muted-foreground bg-muted inline-block px-3 py-1 rounded-full">Base Resume: FullStack_v3.pdf</div>
                    </div>
                </Card>
            )}

            {!isTailoring && hasTailored && (
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="border rounded-lg p-4 bg-white opacity-50 relative pointer-events-none select-none">
                        <h4 className="text-xs font-bold uppercase text-muted-foreground mb-4">Original Summary</h4>
                        <p className="text-sm text-gray-400">Experienced developer with 5 years in React and Node...</p>
                        <div className="absolute inset-0 flex items-center justify-center font-bold text-gray-200 text-4xl -rotate-12">BEFORE</div>
                    </div>
                    <div className="border rounded-lg p-4 bg-white ring-2 ring-primary relative">
                        <h4 className="text-xs font-bold uppercase text-primary mb-4">Tailored Summary</h4>
                        <p className="text-sm">Senior Frontend Specialist with proven track record in <span className="bg-green-100 text-green-800 px-1">Next.js performance optimization</span> and <span className="bg-green-100 text-green-800 px-1">scalable UI systems</span>. Expert in delivering pixel-perfect designs...</p>
                        <div className="absolute top-2 right-2 text-xs bg-primary text-white px-2 py-0.5 rounded">AI Enhanced</div>
                    </div>
                </div>
            )}
        </div>
    );
};
