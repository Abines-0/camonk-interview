'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Blog } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

type BlogCardProps = {
  blog: Blog;
  onSelect: (id: string) => void;
  isSelected: boolean;
};

export function BlogCard({ blog, onSelect, isSelected }: BlogCardProps) {
  return (
    <Card
      className={cn(
        'cursor-pointer hover:shadow-md transition-shadow duration-300 border-l-4',
        isSelected ? 'border-primary bg-primary/5' : 'border-transparent'
      )}
      onClick={() => onSelect(blog.id)}
    >
      <CardHeader>
        <div className="flex flex-wrap gap-2 mb-2">
          {blog.category.map((cat) => (
            <Badge key={cat} variant="secondary">
              {cat}
            </Badge>
          ))}
        </div>
        <CardTitle className="font-headline text-lg">{blog.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{blog.description}</CardDescription>
        <p className="text-xs text-muted-foreground mt-4">
          {format(new Date(blog.date), 'MMMM d, yyyy')}
        </p>
      </CardContent>
    </Card>
  );
}
