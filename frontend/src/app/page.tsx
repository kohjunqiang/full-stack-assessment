'use client';

import { useState, useEffect } from 'react';
import UserProfileCard from '@/components/UserProfileCard';
import AddPostForm from '@/components/AddPostForm';
import NotificationBanner from '@/components/NotificationBanner';
import { api } from '@/lib/api';

interface User {
  id: number;
  name: string;
  email: string;
  avatarUrl: string;
  bio: string;
  phone: string;
  location: string;
  role: string;
  joinedAt: string;
}

interface Post {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  author?: User;
}

interface ProductStats {
  total: number;
  active: number;
  inactive: number;
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [stats, setStats] = useState<ProductStats | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [userData, postsData, statsData] = await Promise.all([
        api.getUser(1),
        api.getPosts(),
        api.getProductStats(),
      ]);
      setUser(userData);
      setPosts(postsData);
      setStats(statsData);
    } catch (error) {
      console.error('Failed to load data:', error);
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      // This will trigger the broken export endpoint
      const blob = await api.exportProducts();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'products-export.json';
      a.click();
      window.URL.revokeObjectURL(url);
      setNotification('Export completed successfully!');
    } catch (error) {
      console.error('Export failed:', error);
      setNotification('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handlePostCreated = (newPost: Post) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {notification && (
        <NotificationBanner
          message={notification}
          onClose={() => setNotification(null)}
        />
      )}

      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - User Profile */}
        <div className="lg:col-span-1">
          {user && <UserProfileCard user={user} />}
        </div>

        {/* Right Column - Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Stats Section */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Product Statistics</h2>
            {stats ? (
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-600">
                    {stats.total.toLocaleString()}
                  </p>
                  <p className="text-gray-500">Total Products</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-green-600">
                    {stats.active.toLocaleString()}
                  </p>
                  <p className="text-gray-500">Active</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-red-600">
                    {stats.inactive.toLocaleString()}
                  </p>
                  <p className="text-gray-500">Inactive</p>
                </div>
              </div>
            ) : (
              <p className="text-gray-400">Loading stats...</p>
            )}

            <div className="mt-6">
              <button
                onClick={handleExport}
                disabled={isExporting}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed"
              >
                {isExporting ? 'Exporting...' : 'Export All Products (JSON)'}
              </button>
              <p className="text-xs text-gray-400 mt-2">
                Warning: This may take a while for large datasets
              </p>
            </div>
          </div>

          {/* Add Post Form */}
          <AddPostForm onPostCreated={handlePostCreated} />

          {/* Recent Posts */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Recent Posts</h2>
            {posts.length > 0 ? (
              <div className="space-y-4">
                {posts.map((post) => (
                  <div
                    key={post.id}
                    className="border-b border-gray-100 pb-4 last:border-0"
                  >
                    <h3 className="font-medium text-lg">{post.title}</h3>
                    <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                      {post.content}
                    </p>
                    <p className="text-gray-400 text-xs mt-2">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400">No posts yet. Create one above!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
