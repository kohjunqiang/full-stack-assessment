const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const api = {
  // Users
  async getUser(id: number) {
    const res = await fetch(`${API_BASE}/users/profile/${id}`);
    if (!res.ok) throw new Error('Failed to fetch user');
    return res.json();
  },

  async getUsers() {
    const res = await fetch(`${API_BASE}/users`);
    if (!res.ok) throw new Error('Failed to fetch users');
    return res.json();
  },

  // Posts
  async getPosts() {
    const res = await fetch(`${API_BASE}/posts`);
    if (!res.ok) throw new Error('Failed to fetch posts');
    return res.json();
  },

  async createPost(data: { title: string; content: string; authorId?: number }) {
    const res = await fetch(`${API_BASE}/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create post');
    return res.json();
  },

  // Products
  async getProducts() {
    const res = await fetch(`${API_BASE}/products`);
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
  },

  async getProductStats() {
    const res = await fetch(`${API_BASE}/products/stats`);
    if (!res.ok) throw new Error('Failed to fetch stats');
    return res.json();
  },

  async exportProducts(): Promise<Blob> {
    const res = await fetch(`${API_BASE}/products/export`);
    if (!res.ok) throw new Error('Export failed');
    return res.blob();
  },
};
