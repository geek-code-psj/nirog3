'use client';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileText, ImageIcon, MoreVertical, Share2, Trash2, Eye } from 'lucide-react';
import type { MedicalRecord } from '@/lib/types';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface RecordCardProps {
  record: MedicalRecord;
  onShare: (record: MedicalRecord) => void;
  onDelete: (recordId: string) => void;
  onView: (record: MedicalRecord) => void;
}

export default function RecordCard({ record, onShare, onDelete, onView }: RecordCardProps) {
  const fileIcon = record.type === 'pdf' 
    ? <FileText className="h-6 w-6 text-destructive" /> 
    : <ImageIcon className="h-6 w-6 text-blue-500" />;

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-4">
            {fileIcon}
            <div>
              <CardTitle className="text-lg leading-tight">{record.title}</CardTitle>
              <CardDescription>Uploaded on {new Date(record.date).toLocaleDateString()}</CardDescription>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onShare(record)}>
                <Share2 className="mr-2 h-4 w-4" />
                <span>Share</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDelete(record.id)} className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                <span>Delete</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-2">
          {record.tags.map(tag => (
            <Badge key={tag} variant="secondary">{tag}</Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full" onClick={() => onView(record)}><Eye className="mr-2 h-4 w-4"/>View Details</Button>
      </CardFooter>
    </Card>
  );
}
