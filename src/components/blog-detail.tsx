'use client';

import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import { getBlogById } from '@/lib/api';
import { BlogDetailSkeleton } from '@/components/skeletons';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { Button } from './ui/button';
import { ArrowLeft } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { format } from 'date-fns';
import { Badge } from './ui/badge';


type BlogDetailProps = {
  blogId: string | null;
  onBack?: () => void;
};

export function BlogDetail({ blogId, onBack }: BlogDetailProps) {
  const isMobile = useIsMobile();
  const {
    data: blog,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['blog', blogId],
    queryFn: () => getBlogById(blogId!),
    enabled: !!blogId,
  });

  if (!blogId) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground p-8 text-center">
        <div>
          <h2 className="text-2xl font-headline">Welcome to BlogMaster</h2>
          <p>Select a blog from the list to start reading.</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return <BlogDetailSkeleton />;
  }

  if (isError) {
    return (
      <div className="p-8">
        <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            Failed to fetch blog post. {(error as Error)?.message}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <article className="p-4 sm:p-8">
      {isMobile && onBack && (
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to list
        </Button>
      )}
      <h1 className="font-headline text-3xl md:text-5xl font-bold mb-4">{blog.title}</h1>
      <div className="flex flex-wrap items-center gap-2 mb-4 text-sm text-muted-foreground">
        <span>{format(new Date(blog.date), 'MMMM d, yyyy')}</span>
        <span className="mx-1">&middot;</span>
        <div className="flex flex-wrap gap-2">
            {blog.category.map((cat) => (
                <Badge key={cat} variant="secondary">{cat}</Badge>
            ))}
        </div>
      </div>
      <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-8 shadow-lg">
        <Image
          src={blog.coverImage}
          alt={blog.title}
          fill
          className="object-cover"
          data-ai-hint="blog cover"
          priority
        />
      </div>
      <div className="prose prose-lg max-w-none text-foreground/90">
        <p className="whitespace-pre-wrap">{blog.content}</p>
      </div>
    </article>
  );
}
