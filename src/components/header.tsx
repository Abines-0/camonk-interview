'use client';

import React, { useState } from 'react';
import { Button } from './ui/button';
import { CreateBlogForm } from './create-blog-form';
import { Dialog, DialogTrigger } from './ui/dialog';
import { PlusCircle } from 'lucide-react';

export default function AppHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="flex items-center justify-between p-4 border-b bg-background/80 backdrop-blur-sm sticky top-0 z-10">
      <h1 className="text-2xl font-bold text-primary font-headline">BlogMaster</h1>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create New Blog
          </Button>
        </DialogTrigger>
        <CreateBlogForm setOpen={setOpen} />
      </Dialog>
    </header>
  );
}
