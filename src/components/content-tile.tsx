import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Clock, FileText, HelpCircle, PlayCircle } from 'lucide-react';
import type { LearningContent } from '@/lib/types';

interface ContentTileProps {
  content: LearningContent;
}

export default function ContentTile({ content }: ContentTileProps) {
  const getIcon = () => {
    switch (content.type) {
      case 'video': return <PlayCircle className="h-5 w-5 text-primary" />;
      case 'pdf': return <FileText className="h-5 w-5 text-primary" />;
      case 'quiz': return <HelpCircle className="h-5 w-5 text-primary" />;
      default: return null;
    }
  };

  const getMeta = () => {
    switch (content.type) {
      case 'video': return <><Clock className="h-4 w-4" /> {content.duration}</>;
      case 'pdf': return <><FileText className="h-4 w-4" /> {content.pages} pages</>;
      case 'quiz': return <><HelpCircle className="h-4 w-4" /> {content.questions} questions</>;
      default: return null;
    }
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
      <CardHeader className="p-0">
        <div className="relative aspect-video">
          <Image src={content.thumbnail} alt={content.title} fill className="object-cover" />
           <div className="absolute top-2 right-2">
            <Badge>{content.type}</Badge>
           </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-2">
        <CardTitle className="text-base font-semibold leading-tight line-clamp-2 h-10">{content.title}</CardTitle>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {getMeta()}
        </div>
      </CardContent>
      {content.progress !== undefined && <CardFooter className="p-4 pt-0">
        <div className="w-full space-y-1">
          <Progress value={content.progress} />
          <p className="text-xs text-muted-foreground">{content.progress}% complete</p>
        </div>
      </CardFooter>}
    </Card>
  );
}
