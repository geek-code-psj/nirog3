'use client';
import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { addDoctor } from '@/lib/firebase/doctors';
import { Loader2, PlusCircle, UserPlus } from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Doctor } from '@/lib/types';


const addDoctorSchema = z.object({
  name: z.string().min(2, 'Full name is required.'),
  specialty: z.string().min(1, 'Please select a specialty.'),
  location: z.string().min(2, 'Location is required.'),
  languages: z.string().min(2, 'Enter at least one language.').transform(val => val.split(',').map(s => s.trim())),
  image: z.string().min(1, 'Please select a placeholder image.'),
  isVerified: z.boolean().default(false),
});

type AddDoctorFormValues = z.infer<typeof addDoctorSchema>;

export default function AdminDashboard() {
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);

    const form = useForm<AddDoctorFormValues>({
        resolver: zodResolver(addDoctorSchema),
        defaultValues: {
            name: '',
            specialty: '',
            location: '',
            languages: [],
            image: '',
            isVerified: false,
        }
    });

    const onSubmit: SubmitHandler<AddDoctorFormValues> = async (data) => {
        setLoading(true);
        const result = await addDoctor(data as Omit<Doctor, 'id' | 'rating' | 'reviews'>);
        setLoading(false);

        if (result.success) {
            toast({
                title: 'Doctor Added',
                description: `Dr. ${data.name} has been successfully added to the database.`,
            });
            form.reset();
        } else {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: result.message,
            });
        }
    };
    
    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <div className="mb-12">
                <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">Admin Dashboard</h1>
                <div className="text-lg text-muted-foreground mt-1">Manage Nirog application data.</div>
            </div>
            
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <UserPlus />
                        Add New Doctor
                    </CardTitle>
                    <CardDescription>
                        Fill out the form below to add a new doctor profile to the database.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Full Name</FormLabel>
                                        <FormControl><Input placeholder="e.g. Dr. Jane Doe" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                             <FormField
                                control={form.control}
                                name="specialty"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Specialty</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger><SelectValue placeholder="Select specialty" /></SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="Cardiologist">Cardiologist</SelectItem>
                                                <SelectItem value="Dermatologist">Dermatologist</SelectItem>
                                                <SelectItem value="Pediatrician">Pediatrician</SelectItem>
                                                <SelectItem value="General Physician">General Physician</SelectItem>
                                                <SelectItem value="Gynecologist">Gynecologist</SelectItem>
                                                <SelectItem value="Orthopedic Surgeon">Orthopedic Surgeon</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                             <FormField
                                control={form.control}
                                name="location"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Location</FormLabel>
                                        <FormControl><Input placeholder="e.g. Mumbai, India" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                             <FormField
                                control={form.control}
                                name="languages"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Languages Spoken</FormLabel>
                                        <FormControl><Input placeholder="e.g. English, Hindi, Marathi" {...field} onChange={(e) => field.onChange(e.target.value)} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            
                             <FormField
                                control={form.control}
                                name="image"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Placeholder Image</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger><SelectValue placeholder="Select an image ID" /></SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {placeholderImages.filter(img => img.id.startsWith('doc-')).map(img => (
                                                    <SelectItem key={img.id} value={img.id}>{img.id} ({img.description})</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button type="submit" className="w-full" disabled={loading}>
                                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PlusCircle className="mr-2 h-4 w-4" />}
                                Create Doctor Profile
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}
