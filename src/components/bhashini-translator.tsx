'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getTranslation } from '@/actions/ai';
import { Loader2, ArrowRightLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function BhashiniTranslator() {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('hi');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setTranslatedText('');

    const result = await getTranslation(inputText, sourceLang, targetLang);
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Translation Error',
        description: result.error,
      });
    } else if (result.translatedText) {
      setTranslatedText(result.translatedText);
    }
    setLoading(false);
  };

  const handleSwap = () => {
      const temp = sourceLang;
      setSourceLang(targetLang);
      setTargetLang(temp);
      setInputText(translatedText);
      setTranslatedText(inputText);
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
        <Select value={sourceLang} onValueChange={setSourceLang}>
          <SelectTrigger>
            <SelectValue placeholder="Source Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="hi">Hindi</SelectItem>
            <SelectItem value="ta">Tamil</SelectItem>
          </SelectContent>
        </Select>
        
        <Button variant="ghost" size="icon" onClick={handleSwap} aria-label="Swap languages">
            <ArrowRightLeft className="h-5 w-5 text-muted-foreground" />
        </Button>

        <Select value={targetLang} onValueChange={setTargetLang}>
          <SelectTrigger>
            <SelectValue placeholder="Target Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="hi">Hindi</SelectItem>
            <SelectItem value="ta">Tamil</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea
          placeholder="Enter text to translate..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="min-h-[150px]"
        />
        <div className="relative">
          <Textarea
            placeholder="Translation will appear here..."
            value={translatedText}
            readOnly
            className="min-h-[150px] bg-secondary/50"
          />
           {loading && (
             <div className="absolute inset-0 flex items-center justify-center bg-background/50 rounded-md">
                 <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
           )}
        </div>
      </div>
      <div className="text-center">
        <Button onClick={handleTranslate} disabled={loading || !inputText.trim()}>
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Translating...
            </>
          ) : (
            'Translate'
          )}
        </Button>
      </div>
    </div>
  );
}
