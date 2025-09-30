'use server';

// TODO: Replace with actual API call to submit doctor verification data.
export async function submitVerification(data: {
  fullName: string;
  registrationNumber: string;
  specialty: string;
  documents: { name: string; type: string }[];
}): Promise<{ success: boolean; message: string }> {
  console.log('Submitting verification data (mock):', data);
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1500));
  
  if (data.documents.length === 0) {
      return { success: false, message: 'Please upload at least one document.' };
  }

  return { success: true, message: 'Verification submitted successfully.' };
}
