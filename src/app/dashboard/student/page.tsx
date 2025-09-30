'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useAuth } from '@/context/auth-context';
import { useTranslation } from '@/hooks/use-translation';
import { BookOpen, CheckCircle, Video, FileText } from 'lucide-react';
import ContentTile from '@/components/content-tile';
import { mockLearningContent } from '@/lib/mocks/learning';

export default function StudentDashboard() {
    const { user } = useAuth();
    const { t } = useTranslation();

    const recentlyViewed = mockLearningContent.slice(0, 2);
    const recommended = mockLearningContent.slice(2, 4);

    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <div className="mb-12">
                <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">Welcome, {user?.name}!</h1>
                <div className="text-lg text-muted-foreground mt-1">Continue your learning journey.</div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Courses Completed</CardTitle>
                        <CheckCircle className="w-4 h-4 text-muted-foreground"/>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">5</div>
                        <p className="text-xs text-muted-foreground">out of 20 total courses</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Total Videos Watched</CardTitle>
                        <Video className="w-4 h-4 text-muted-foreground"/>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12</div>
                        <p className="text-xs text-muted-foreground">3 hours of content</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Quizzes Passed</CardTitle>
                        <FileText className="w-4 h-4 text-muted-foreground"/>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">8</div>
                        <p className="text-xs text-muted-foreground">avg. score 85%</p>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-12">
                <div>
                    <h2 className="text-2xl font-bold mb-4">Resume Learning</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {recentlyViewed.map(item => (
                             <Link key={item.id} href="/learn">
                                <ContentTile content={item} />
                            </Link>
                        ))}
                    </div>
                </div>

                <div>
                    <h2 className="text-2xl font-bold mb-4">Recommended For You</h2>
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {recommended.map(item => (
                            <Link key={item.id} href="/learn">
                                <ContentTile content={item} />
                            </Link>
                        ))}
                    </div>
                </div>
                
                 <div className="text-center">
                    <Button asChild size="lg">
                        <Link href="/learn"><BookOpen className="mr-2"/>Browse Full Library</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
