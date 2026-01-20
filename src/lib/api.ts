import axios from 'axios';
import type { Blog } from './types';

const apiClient = axios.create({
  baseURL: 'http://localhost:3001',
});

export const getBlogs = async (): Promise<Blog[]> => {
  const response = await apiClient.get('/blogs');
  return response.data.sort((a: Blog, b: Blog) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const getBlogById = async (id: string): Promise<Blog> => {
  const response = await apiClient.get(`/blogs/${id}`);
  return response.data;
};

export const createBlog = async (blogData: Omit<Blog, 'id' | 'date'>): Promise<Blog> => {
  const response = await apiClient.post('/blogs', {
    ...blogData,
    date: new Date().toISOString(),
  });
  return response.data;
};
