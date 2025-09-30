'use client';
import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LearningContent } from '@/lib/types';
import { fetchLearningContent } from '@/lib/mocks/learning';
import ContentTile from '@/components/content-tile';
import MCQViewer from '@/components/mcq-viewer';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from '@/hooks/use-translation';

export default function LearningLibraryPage() {
  const [content, setContent] = useState<LearningContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedContent, setSelectedContent] = useState<LearningContent | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    fetchLearningContent().then(data => {
      setContent(data);
      setLoading(false);
    });
  }, []);

  const renderContent = (type: LearningContent['type']) => {
    if (loading) {
        return <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({length: 3}).map((_, i) => <Skeleton key={i} className="h-64"/>)}
        </div>
    }

    const filteredContent = content.filter(c => c.type === type);
    
    if(filteredContent.length === 0) return <div className="text-center text-muted-foreground py-16">No {type} content available yet.</div>;

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContent.map(item => (
          <div key={item.id} onClick={() => setSelectedContent(item)}>
            <ContentTile content={item} />
          </div>
        ))}
      </div>
    );
  };
  
  const renderModalContent = () => {
    if(!selectedContent) return null;
    
    switch(selectedContent.type) {
        case 'video':
            return (
                <div className="aspect-video bg-black rounded-md flex items-center justify-center">
                    <p className="text-white">Video player placeholder for "{selectedContent.title}"</p>
                </div>
            )
        case 'pdf':
            return (
                 <div className="h-[75vh] bg-muted rounded-md flex items-center justify-center">
                    <p>PDF viewer placeholder for "{selectedContent.title}"</p>
                </div>
            )
        case 'quiz':
            return <MCQViewer quizId={selectedContent.id} />
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">Learning Library</h1>
        <p className="text-muted-foreground mt-2">Expand your health knowledge with our curated content.</p>
      </div>

      <Tabs defaultValue="videos" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          <TabsTrigger value="videos">{t('videos')}</TabsTrigger>
          <TabsTrigger value="documents">{t('documents')}</TabsTrigger>
          <TabsTrigger value="quizzes">{t('quizzes')}</TabsTrigger>
        </TabsList>
        <TabsContent value="videos">
          {renderContent('video')}
        </TabsContent>
        <TabsContent value="documents">
          {renderContent('pdf')}
        </TabsContent>
        <TabsContent value="quizzes">
          {renderContent('quiz')}
        </TabsContent>
      </Tabs>
      
      <Dialog open={!!selectedContent} onOpenChange={(isOpen) => !isOpen && setSelectedContent(null)}>
        <DialogContent className="max-w-3xl">
            <DialogHeader>
                <DialogTitle>{selectedContent?.title}</DialogTitle>
            </DialogHeader>
            {renderModalContent()}
        </DialogContent>
      </Dialog>
    </div>
  );
}
