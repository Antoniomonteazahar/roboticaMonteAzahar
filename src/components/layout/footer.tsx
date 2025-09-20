import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar, FileText, Search } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar unidades, recursos..." className="pl-10" />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Mis Notas Rápidas">
            <FileText className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Próximos Eventos">
            <Calendar className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
