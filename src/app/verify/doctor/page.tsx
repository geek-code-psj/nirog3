'use client';

import React, { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Upload, File as FileIcon, X, ShieldCheck, ArrowRight, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { submitVerification } from '@/lib/mocks/verification';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];

const verificationSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  registrationNumber: z.string().min(5, 'A valid registration number is required'),
  specialty: z.string().min(1, 'Please select your specialty'),
  documents: z.array(z
    .object({
        file: z.any()
        //.refine((file) => file?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`) // browser only
        //.refine((file) => ACCEPTED_FILE_TYPES.includes(file?.type), "Only .jpg, .png and .pdf files are accepted."),
    })
  ).min(1, 'At least one document is required'),
});

type VerificationFormValues = z.infer<typeof verificationSchema>;

type Step = 'details' | 'upload' | 'review' | 'success';

export default function DoctorVerificationPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [step, setStep] = useState<Step>('details');
  const [loading, setLoading] = useState(false);

  const form = useForm<VerificationFormValues>({
    resolver: zodResolver(verificationSchema),
    defaultValues: {
      fullName: user?.name || '',
      registrationNumber: '',
      specialty: '',
      documents: [],
    },
  });
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'documents',
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      Array.from(event.target.files).forEach(file => {
        if(file.size > MAX_FILE_SIZE) {
            toast({ variant: 'destructive', title: 'File too large', description: `${file.name} exceeds the 5MB limit.`})
            return;
        }
        if(!ACCEPTED_FILE_TYPES.includes(file.type)) {
            toast({ variant: 'destructive', title: 'Invalid file type', description: `${file.name} is not a supported file type.`})
            return;
        }
        append({ file });
      });
    }
  };

  const onSubmit = async (data: VerificationFormValues) => {
    setLoading(true);
    // TODO: Replace with actual API call to upload files and submit data
    const mockData = {
        fullName: data.fullName,
        registrationNumber: data.registrationNumber,
        specialty: data.specialty,
        documents: data.documents.map(d => ({ name: d.file.name, type: d.file.type}))
    }
    const result = await submitVerification(mockData);
    setLoading(false);
    if(result.success){
        setStep('success');
    } else {
        toast({
            variant: 'destructive',
            title: 'Submission Failed',
            description: result.message
        })
    }
  };
  
  const Stepper = () => (
    <div className="flex items-center justify-center mb-12">
      {['details', 'upload', 'review', 'success'].map((s, index) => (
        <React.Fragment key={s}>
          <div className="flex flex-col items-center">
             <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step === s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                {step === 'success' && s !== 'success' ? <CheckCircle className="w-6 h-6"/> : (index + 1)}
            </div>
            <p className={`mt-2 text-sm capitalize ${step === s ? 'font-semibold' : ''}`}>{s}</p>
          </div>
          {index < 3 && <div className="flex-1 h-1 bg-muted mx-4"></div>}
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
        <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">Doctor Verification</h1>
            <p className="text-muted-foreground mt-2">Complete the steps below to get your account verified.</p>
        </div>
      
        <Stepper />

        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
            {step === 'details' && (
                <Card>
                    <CardHeader>
                        <CardTitle>Step 1: Account Details</CardTitle>
                        <CardDescription>Please provide your professional details.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <FormField
                            control={form.control}
                            name="fullName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Full Name</FormLabel>
                                    <FormControl><Input {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="registrationNumber"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Medical Registration Number</FormLabel>
                                    <FormControl><Input placeholder="e.g. MCI-123456" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="specialty"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Primary Specialty</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger><SelectValue placeholder="Select your specialty" /></SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="cardiologist">Cardiologist</SelectItem>
                                            <SelectItem value="dermatologist">Dermatologist</SelectItem>
                                            <SelectItem value="pediatrician">Pediatrician</SelectItem>
                                            <SelectItem value="general physician">General Physician</SelectItem>
                                            <SelectItem value="gynecologist">Gynecologist</SelectItem>
                                            <SelectItem value="orthopedic surgeon">Orthopedic Surgeon</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                    <CardFooter>
                        <Button onClick={() => setStep('upload')} type="button">Next: Upload Documents <ArrowRight /></Button>
                    </CardFooter>
                </Card>
            )}

            {step === 'upload' && (
                 <Card>
                    <CardHeader>
                        <CardTitle>Step 2: Upload Documents</CardTitle>
                        <CardDescription>Upload your medical license, degree, and other relevant documents.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <FormField
                            control={form.control}
                            name="documents"
                            render={() => (
                                <FormItem>
                                    <FormControl>
                                        <div className="border-2 border-dashed border-muted-foreground/50 rounded-lg p-8 text-center relative hover:border-primary transition-colors">
                                            <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                                            <p className="mt-4 text-muted-foreground">Drag & drop files here, or click to select files</p>
                                            <Input type="file" multiple onChange={handleFileChange} className="opacity-0 absolute inset-0 w-full h-full cursor-pointer" accept={ACCEPTED_FILE_TYPES.join(',')} />
                                        </div>
                                    </FormControl>
                                     <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="mt-4 space-y-2">
                            {fields.map((field, index) => (
                                <div key={field.id} className="flex items-center justify-between p-2 border rounded-md bg-secondary/30">
                                    <div className="flex items-center gap-2">
                                        <FileIcon className="h-5 w-5" />
                                        <span className="text-sm">{field.file.name}</span>
                                    </div>
                                    <Button variant="ghost" size="icon" onClick={() => remove(index)}>
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                         <Button variant="outline" onClick={() => setStep('details')}>Back</Button>
                        <Button onClick={() => setStep('review')} type="button">Next: Review <ArrowRight /></Button>
                    </CardFooter>
                </Card>
            )}
            
            {step === 'review' && (
                 <Card>
                    <CardHeader>
                        <CardTitle>Step 3: Review and Submit</CardTitle>
                        <CardDescription>Please review your information before submitting.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <h3 className="font-semibold text-lg mb-2">Account Details</h3>
                            <p><strong>Full Name:</strong> {form.getValues('fullName')}</p>
                            <p><strong>Registration No:</strong> {form.getValues('registrationNumber')}</p>
                            <p><strong>Specialty:</strong> {form.getValues('specialty')}</p>
                        </div>
                         <div>
                            <h3 className="font-semibold text-lg mb-2">Uploaded Documents</h3>
                            <ul className="list-disc list-inside space-y-1">
                                {form.getValues('documents').map(doc => <li key={doc.file.name}>{doc.file.name}</li>)}
                            </ul>
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                         <Button variant="outline" onClick={() => setStep('upload')}>Back</Button>
                        <Button type="submit" disabled={loading}>
                            {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin"/>Submitting...</> : <>Submit for Verification <ShieldCheck /></>}
                        </Button>
                    </CardFooter>
                </Card>
            )}

            </form>
        </Form>
        
        {step === 'success' && (
            <Card className="text-center">
                <CardHeader>
                    <CheckCircle className="mx-auto h-16 w-16 text-green-500"/>
                    <CardTitle className="text-2xl mt-4">Submission Successful!</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Thank you for submitting your verification documents. Our team will review your submission and you will be notified via email within 3-5 business days.</p>
                </CardContent>
                <CardFooter>
                    <Button onClick={() => window.location.href='/dashboard'} className="w-full">Go to Dashboard</Button>
                </CardFooter>
            </Card>
        )}
    </div>
  );
}
