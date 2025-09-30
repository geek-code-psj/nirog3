import type { MedicalRecord } from '@/lib/types';

export const mockRecords: MedicalRecord[] = [
  {
    id: 'rec-1',
    title: 'Annual Blood Test Results',
    type: 'pdf',
    date: '2023-10-15',
    tags: ['lab-report', 'annual-checkup'],
    fileUrl: '/path/to/mock-report-1.pdf',
    sharedWith: ['doc-1', 'doc-4'],
  },
  {
    id: 'rec-2',
    title: 'Chest X-Ray',
    type: 'image',
    date: '2023-09-20',
    tags: ['radiology', 'x-ray'],
    fileUrl: 'https://picsum.photos/seed/xray/800/1000',
    sharedWith: ['doc-1'],
  },
  {
    id: 'rec-3',
    title: 'Dermatology Follow-up',
    type: 'pdf',
    date: '2023-11-05',
    tags: ['consultation-note'],
    fileUrl: '/path/to/mock-report-2.pdf',
    sharedWith: ['doc-2'],
  },
    {
    id: 'rec-4',
    title: 'MRI Scan - Right Knee',
    type: 'image',
    date: '2023-08-01',
    tags: ['radiology', 'mri'],
    fileUrl: 'https://picsum.photos/seed/mri/800/800',
    sharedWith: ['doc-6'],
  },
];

// TODO: Replace with an actual API call to upload a file.
export async function uploadRecord(file: File): Promise<{ success: boolean; newRecord?: MedicalRecord }> {
  console.log('Uploading file (mock):', file.name, file.type);
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const newRecord: MedicalRecord = {
    id: `rec-${Date.now()}`,
    title: file.name,
    type: file.type.startsWith('image/') ? 'image' : 'pdf',
    date: new Date().toISOString().split('T')[0],
    tags: ['new-upload'],
    fileUrl: URL.createObjectURL(file), 
    sharedWith: [],
  };

  return { success: true, newRecord };
}
