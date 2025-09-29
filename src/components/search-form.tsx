'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Stethoscope, MapPin, Search } from 'lucide-react';
import type { SearchFilters } from '@/app/search/page';
import { useTranslation } from '@/hooks/use-translation';
import { getSymptomSuggestions } from '@/actions/ai';
import { useDebounce } from '@/hooks/use-debounce';

interface SearchFormProps {
  onFiltersChange: (filters: SearchFilters) => void;
}

export default function SearchForm({ onFiltersChange }: SearchFormProps) {
  const { t } = useTranslation();
  const [symptom, setSymptom] = useState('');
  const [specialty, setSpecialty] = useState('all');
  const [location, setLocation] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);

  const debouncedSymptom = useDebounce(symptom, 300);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (debouncedSymptom) {
        const result = await getSymptomSuggestions(debouncedSymptom);
        if (result.suggestions) {
          setSuggestions(result.suggestions);
          setIsSuggestionsOpen(true);
        }
      } else {
        setSuggestions([]);
        setIsSuggestionsOpen(false);
      }
    };
    fetchSuggestions();
  }, [debouncedSymptom]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFiltersChange({ symptom, specialty, location });
    setIsSuggestionsOpen(false);
  };
  
  const handleSuggestionClick = (suggestion: string) => {
    setSymptom(suggestion);
    setSuggestions([]);
    setIsSuggestionsOpen(false);
    onFiltersChange({ symptom: suggestion, specialty, location });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('search')}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2 relative">
            <Label htmlFor="symptom">{t('searchBySymptom')}</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="symptom"
                placeholder="e.g. Headache, Fever"
                value={symptom}
                onChange={(e) => setSymptom(e.target.value)}
                onFocus={() => setIsSuggestionsOpen(true)}
                onBlur={() => setTimeout(() => setIsSuggestionsOpen(false), 150)}
                className="pl-10"
                autoComplete="off"
              />
            </div>
            {isSuggestionsOpen && suggestions.length > 0 && (
              <ul className="absolute z-10 w-full bg-card border rounded-md shadow-lg mt-1 max-h-60 overflow-auto">
                {suggestions.map((suggestion, index) => (
                  <li
                    key={index}
                    className="px-4 py-2 hover:bg-accent cursor-pointer"
                    onMouseDown={() => handleSuggestionClick(suggestion)}
                  >
                    {suggestion}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="specialty">{t('specialty')}</Label>
            <div className="relative">
              <Stethoscope className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Select value={specialty} onValueChange={setSpecialty}>
                <SelectTrigger className="pl-10">
                  <SelectValue placeholder={t('allSpecialties')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('allSpecialties')}</SelectItem>
                  <SelectItem value="cardiologist">{t('cardiologist')}</SelectItem>
                  <SelectItem value="dermatologist">{t('dermatologist')}</SelectItem>
                  <SelectItem value="pediatrician">{t('pediatrician')}</SelectItem>
                  <SelectItem value="general physician">{t('generalPhysician')}</SelectItem>
                  <SelectItem value="gynecologist">{t('gynecologist')}</SelectItem>
                  <SelectItem value="orthopedic surgeon">{t('orthopedicSurgeon')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">{t('location')}</Label>
             <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="location"
                placeholder="e.g. Delhi, Mumbai"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Button type="submit" className="w-full">
            <Search className="mr-2 h-4 w-4" />
            {t('search')}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
