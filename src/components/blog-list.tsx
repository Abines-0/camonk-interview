'use client';

import { useQuery } from '@tanstack/react-query';
import { getBlogs } from '@/lib/api';
import { BlogCard } from '@/components/blog-card';
import { BlogCardSkeleton } from '@/components/skeletons';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

type BlogListProps = {
  onSelectBlog: (id: string) => void;
  selectedBlogId: string | null;
};

export function BlogList({ onSelectBlog, selectedBlogId }: BlogListProps) {
  const { data: blogs, isLoading, isError, error } = useQuery({
    queryKey: ['blogs'],
    queryFn: getBlogs,
  });

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {isLoading && (
          Array.from({ length: 5 }).map((_, i) => <BlogCardSkeleton key={i} />)
        )}
        {isError && (
          <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              Failed to fetch blogs. {(error as Error)?.message}
            </AlertDescription>
          </Alert>
        )}
        {blogs?.map((blog) => (
          <BlogCard
            key={blog.id}
            blog={blog}
            onSelect={onSelectBlog}
            isSelected={selectedBlogId === blog.id}
          />
        ))}
      </div>
    </ScrollArea>
  );
}
