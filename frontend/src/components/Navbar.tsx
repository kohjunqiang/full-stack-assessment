'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-blue-600">
            LegacyApp
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Dashboard
            </Link>
            <Link
              href="/products"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Products
            </Link>
            <Link
              href="/posts"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Posts
            </Link>
            <Link
              href="/users"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Users
            </Link>
            <Link
              href="/analytics"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Analytics
            </Link>
            <Link
              href="/settings"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Settings
            </Link>
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Welcome, John</span>
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
              JD
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
