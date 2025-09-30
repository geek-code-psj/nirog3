'use client';
import { useState, useMemo } from 'react';
import { MedicalRecord } from '@/lib/types';
import { mockRecords, uploadRecord } from '@/lib/mocks/records';
import RecordCard from '@/components/record-card';
import RecordFilters, { RecordFilters as IRecordFilters } from '@/components/record-filters';
import ShareWithDoctorModal from '@/components/share-with-doctor-modal';
import { Button } from '@/components/ui/button';
import { Upload, FileText, Info } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

export default function RecordsPage() {
  const [records, setRecords] = useState<MedicalRecord[]>(mockRecords);
  const [filters, setFilters] = useState<IRecordFilters>({ query: '', type: 'all', sortBy: 'date-desc' });
  const [isShareModalOpen, setShareModalOpen] = useState(false);
  const [isViewModalOpen, setViewModalOpen] = useState(false);
  const [isUploadModalOpen, setUploadModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);
  const { toast } = useToast();

  const handleShareClick = (record: MedicalRecord) => {
    setSelectedRecord(record);
    setShareModalOpen(true);
  };
  
  const handleViewClick = (record: MedicalRecord) => {
    setSelectedRecord(record);
    setViewModalOpen(true);
  };

  const handleShareSubmit = async (recordId: string, doctorIds: string[]) => {
    // TODO: Replace with real API call to update sharing permissions
    console.log(`Sharing record ${recordId} with doctors: ${doctorIds.join(', ')}`);
    await new Promise(resolve => setTimeout(resolve, 500));
    setRecords(prevRecords => prevRecords.map(r => r.id === recordId ? { ...r, sharedWith: doctorIds } : r));
  };
  
  const handleDelete = (recordId: string) => {
    // TODO: Replace with real API call
    if(window.confirm("Are you sure you want to delete this record? This action cannot be undone.")){
        setRecords(prev => prev.filter(r => r.id !== recordId));
        toast({ title: 'Record Deleted', description: 'The medical record has been permanently deleted.' });
    }
  }
  
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadModalOpen(false);
      toast({ title: "Uploading record...", description: file.name });
      const result = await uploadRecord(file);
      if (result.success && result.newRecord) {
        setRecords(prev => [result.newRecord!, ...prev]);
        toast({ title: "Upload complete!", description: `${file.name} has been added to your records.` });
      } else {
        toast({ variant: 'destructive', title: "Upload Failed", description: "Could not upload the record." });
      }
    }
  }

  const filteredRecords = useMemo(() => {
    let filtered = records
      .filter(r => filters.type === 'all' || r.type === filters.type)
      .filter(r => r.title.toLowerCase().includes(filters.query.toLowerCase()) || r.tags.some(t => t.toLowerCase().includes(filters.query.toLowerCase())));

    switch (filters.sortBy) {
      case 'date-asc':
        return filtered.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      case 'title-asc':
        return filtered.sort((a, b) => a.title.localeCompare(b.title));
      case 'date-desc':
      default:
        return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }
  }, [records, filters]);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
            <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">My Medical Records</h1>
            <p className="text-muted-foreground mt-1">Manage, view, and share your health documents securely.</p>
        </div>
        <Button onClick={() => setUploadModalOpen(true)}><Upload className="mr-2 h-4 w-4" /> Upload New Record</Button>
      </div>
      
      <div className="mb-8">
        <RecordFilters onFilterChange={setFilters} />
      </div>

      {filteredRecords.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecords.map(record => (
            <RecordCard key={record.id} record={record} onShare={handleShareClick} onDelete={handleDelete} onView={handleViewClick} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border-2 border-dashed rounded-lg">
            <FileText className="mx-auto h-12 w-12 text-muted-foreground"/>
            <h3 className="mt-4 text-xl font-semibold">No Records Found</h3>
            <p className="text-muted-foreground mt-2">Try adjusting your filters or upload a new record.</p>
        </div>
      )}

      <ShareWithDoctorModal
        record={selectedRecord}
        isOpen={isShareModalOpen}
        onClose={() => setShareModalOpen(false)}
        onShare={handleShareSubmit}
      />
      
      <Dialog open={isViewModalOpen} onOpenChange={setViewModalOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selectedRecord?.title}</DialogTitle>
            <DialogDescription>
              {selectedRecord?.type.toUpperCase()} - Uploaded on {selectedRecord ? new Date(selectedRecord.date).toLocaleDateString() : ''}
            </DialogDescription>
          </DialogHeader>
          <div className="h-[70vh] bg-muted rounded-md flex items-center justify-center">
            {selectedRecord?.type === 'image' ? (
                <div className="relative w-full h-full">
                    <Image src={selectedRecord.fileUrl} alt={selectedRecord.title} fill className="object-contain"/>
                </div>
            ) : (
                <div className="text-center p-8">
                    <Info className="mx-auto h-10 w-10 text-muted-foreground"/>
                    <p className="mt-4 font-semibold">PDF Preview Not Available</p>
                    <p className="text-sm text-muted-foreground">In a real app, a PDF viewer would be rendered here.</p>
                    <Button variant="link" asChild><a href={selectedRecord?.fileUrl} target="_blank" rel="noopener noreferrer">Open PDF in new tab</a></Button>
                </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
      
      <Dialog open={isUploadModalOpen} onOpenChange={setUploadModalOpen}>
         <DialogContent>
            <DialogHeader>
                <DialogTitle>Upload a New Record</DialogTitle>
                <DialogDescription>Select a PDF or image file from your device. Max 5MB.</DialogDescription>
            </DialogHeader>
            <div className="py-8">
                 <div className="border-2 border-dashed border-muted-foreground/50 rounded-lg p-12 text-center relative hover:border-primary transition-colors">
                    <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                    <p className="mt-4 text-muted-foreground">Click to select a file</p>
                    <Input type="file" onChange={handleFileUpload} className="opacity-0 absolute inset-0 w-full h-full cursor-pointer" accept="application/pdf,image/jpeg,image/png"/>
                </div>
            </div>
         </DialogContent>
      </Dialog>
      
    </div>
  );
}
