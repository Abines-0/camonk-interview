'use client';

import { useState } from 'react';
import { BlogList } from '@/components/blog-list';
import { BlogDetail } from '@/components/blog-detail';
import AppHeader from '@/components/header';
import { useIsMobile } from '@/hooks/use-mobile';

export default function Home() {
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);
  const isMobile = useIsMobile();

  const handleSelectBlog = (id: string) => {
    setSelectedBlogId(id);
  };

  const handleBack = () => {
    setSelectedBlogId(null);
  }

  if (isMobile) {
    return (
      <div className="flex flex-col h-screen bg-background">
        <AppHeader />
        <main className="flex-1 overflow-y-auto">
          {selectedBlogId ? (
            <BlogDetail blogId={selectedBlogId} onBack={handleBack} />
          ) : (
            <BlogList onSelectBlog={handleSelectBlog} selectedBlogId={null} />
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <AppHeader />
      <main className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 overflow-hidden">
        <div className="col-span-1 md:border-r border-border overflow-y-auto">
          <BlogList onSelectBlog={handleSelectBlog} selectedBlogId={selectedBlogId} />
        </div>
        <div className="col-span-1 md:col-span-2 lg:col-span-3 overflow-y-auto">
          <BlogDetail blogId={selectedBlogId} />
        </div>
      </main>
    </div>
  );
}
