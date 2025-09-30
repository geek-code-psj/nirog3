'use client';
import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Doctor, MedicalRecord } from '@/lib/types';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { fetchDoctors } from '@/lib/firebase/doctors'; // Fetch real doctors

interface ShareWithDoctorModalProps {
  record: MedicalRecord | null;
  isOpen: boolean;
  onClose: () => void;
  onShare: (recordId: string, doctorIds: string[]) => Promise<void>;
}

export default function ShareWithDoctorModal({ record, isOpen, onClose, onShare }: ShareWithDoctorModalProps) {
  const [allDoctors, setAllDoctors] = useState<Doctor[]>([]);
  const [selectedDoctors, setSelectedDoctors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Fetch all doctors when the component mounts
    fetchDoctors().then(setAllDoctors);
  }, []);

  useEffect(() => {
    if (record) {
      setSelectedDoctors(record.sharedWith);
    }
  }, [record]);

  const handleShare = async () => {
    if (!record) return;
    setLoading(true);
    await onShare(record.id, selectedDoctors);
    setLoading(false);
    toast({ title: 'Sharing updated', description: 'Your record sharing preferences have been saved.' });
    onClose();
  };

  const handleCheckedChange = (doctorId: string, checked: boolean | 'indeterminate') => {
    setSelectedDoctors(prev => {
        if (checked) {
            return [...prev, doctorId];
        } else {
            return prev.filter(id => id !== doctorId);
        }
    });
  }

  if (!record) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Share "{record.title}"</DialogTitle>
          <DialogDescription>Select the doctors you want to share this record with.</DialogDescription>
        </DialogHeader>
        
        <ScrollArea className="h-72">
          <div className="space-y-4 pr-6">
            {allDoctors.map(doctor => (
              <div key={doctor.id} className="flex items-center space-x-4 p-2 rounded-md hover:bg-accent">
                <Checkbox
                  id={`doc-${doctor.id}`}
                  checked={selectedDoctors.includes(doctor.id)}
                  onCheckedChange={(checked) => handleCheckedChange(doctor.id, checked)}
                />
                <Label htmlFor={`doc-${doctor.id}`} className="flex-grow flex items-center gap-3 cursor-pointer">
                  <Avatar>
                    <AvatarImage src={`https://api.dicebear.com/8.x/initials/svg?seed=${doctor.name}`} alt={doctor.name} />
                    <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{doctor.name}</p>
                    <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                  </div>
                </Label>
              </div>
            ))}
          </div>
        </ScrollArea>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button onClick={handleShare} disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Sharing
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
