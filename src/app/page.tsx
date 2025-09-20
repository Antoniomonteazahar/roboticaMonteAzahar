import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { curriculumData } from '@/lib/curriculum-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import { CodeyRockyIcon, LegoSpikeIcon, MTinyIcon } from '@/components/icons';
import { ReactElement } from 'react';

const robotIcons: Record<string, ReactElement> = {
  mTiny: <MTinyIcon className="h-8 w-8 text-primary" />,
  'Codey Rocky': <CodeyRockyIcon className="h-8 w-8 text-primary" />,
  'Lego Spike Prime': <LegoSpikeIcon className="h-8 w-8 text-primary" />,
};

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-foreground">
          Bienvenido a Robótica MonteAzahar
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Explora unidades didácticas y recursos para enseñar robótica en
          primaria, adaptados a cada ciclo.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {curriculumData.map((cycle) => {
          const placeholder = PlaceHolderImages.find(
            (p) => p.id === cycle.imageId
          );
          return (
            <Link
              href={`/ciclo/${cycle.slug}`}
              key={cycle.id}
              className="group block"
            >
              <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
                <div className="relative h-48 w-full">
                  {placeholder && (
                    <Image
                      src={placeholder.imageUrl}
                      alt={placeholder.description}
                      data-ai-hint={placeholder.imageHint}
                      fill
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/20"></div>
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <CardTitle className="text-2xl font-headline group-hover:text-primary transition-colors">
                        {cycle.title}
                      </CardTitle>
                      <CardDescription className="mt-1">
                        {cycle.grades}
                      </CardDescription>
                    </div>
                    {robotIcons[cycle.robot]}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-primary">
                    <span>Ver unidades</span>
                    <ArrowRight className="h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
