
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Loader2, Sparkles } from 'lucide-react';
import { getSummary } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from './ui/scroll-area';

export function SummaryButton({ url }: { url: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const { toast } = useToast();

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setIsOpen(true);
    const result = await getSummary(url);
    setIsLoading(false);

    if (result.error) {
      setIsOpen(false);
      toast({
        variant: 'destructive',
        title: 'Error de Resumen',
        description: result.error,
      });
    } else if (result.summary) {
      setSummary(result.summary);
    }
  };

  return (
    <>
      <Button onClick={handleGenerateSummary} disabled={isLoading} className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground">
        {isLoading ? (
          <Loader2 className="animate-spin" />
        ) : (
          <Sparkles />
        )}
        Resumir
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="text-accent" />
              Resumen del Contenido
            </DialogTitle>
            <DialogDescription>
              Este es un resumen generado por IA del material en el enlace de
              recursos.
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[60vh] pr-4">
            {isLoading ? (
              <div className="flex items-center justify-center h-48">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="prose prose-sm dark:prose-invert max-w-none text-foreground/80">
                {summary}
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}
