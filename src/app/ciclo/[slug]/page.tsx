import Link from 'next/link';
import { notFound } from 'next/navigation';
import { curriculumData } from '@/lib/curriculum-data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Book, Link as LinkIcon } from 'lucide-react';
import { CodeyRockyIcon, LegoSpikeIcon, MTinyIcon } from '@/components/icons';
import { ReactElement } from 'react';
import { SummaryButton } from '@/components/summary-button';

const robotIcons: Record<string, ReactElement> = {
  mTiny: <MTinyIcon className="h-12 w-12 text-muted-foreground" />,
  'Codey Rocky': <CodeyRockyIcon className="h-12 w-12 text-muted-foreground" />,
  'Lego Spike Prime': <LegoSpikeIcon className="h-12 w-12 text-muted-foreground" />,
};

export async function generateStaticParams() {
  return curriculumData.map((cycle) => ({
    slug: cycle.slug,
  }));
}

export default function CyclePage({ params }: { params: { slug: string } }) {
  const cycle = curriculumData.find((c) => c.slug === params.slug);

  if (!cycle) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al dashboard
        </Link>
      </div>

      <header className="mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-foreground">
            {cycle.title}: {cycle.robot}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Unidades didácticas para {cycle.grades}.
          </p>
        </div>
        {robotIcons[cycle.robot]}
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cycle.units.map((unit) => (
          <Card key={unit.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-start gap-3">
                <span className="flex-shrink-0 bg-primary/10 text-primary p-2 rounded-full">
                  <Book className="h-5 w-5" />
                </span>
                <span className="flex-grow">{unit.title}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{unit.description}</CardDescription>
            </CardContent>
            <CardFooter className="flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <Button asChild variant="outline" className="flex-1">
                <a href={unit.resourceLink} target="_blank" rel="noopener noreferrer">
                  <LinkIcon />
                  Recursos
                </a>
              </Button>
              <SummaryButton url={unit.resourceLink} />
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
