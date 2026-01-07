'use client';

import Image from 'next/image';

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

interface UserProfileCardProps {
  user: User;
}

export default function UserProfileCard({ user }: UserProfileCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-2">
      {/* Avatar Section */}
      <div className="pt-6 pb-2">
        <div className="ml-3">
          <Image
            src={user.avatarUrl || 'https://i.pravatar.cc/150?u=default'}
            alt={user.name}
            width={80}
            height={80}
            className="rounded-full"
          />
        </div>
      </div>

      {/* Name */}
      <h2 className="text-xl font-semibold p-4 pl-6">{user.name}</h2>

      {/* Role Badge */}
      <div className="pl-2 pr-8 mb-1">
        <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
          {user.role}
        </span>
      </div>

      {/* Email */}
      <p className="text-gray-600 pl-6 pr-2 text-sm">{user.email}</p>

      {/* Bio */}
      <p className="text-gray-500 text-sm p-4 pt-6 pb-2">{user.bio}</p>

      {/* Contact Info */}
      <div className="mt-8 mb-2 pl-3">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          <span>{user.phone || 'Not provided'}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600 pl-4">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span>{user.location || 'Not provided'}</span>
        </div>
      </div>

      {/* Joined Date */}
      <p className="text-xs text-gray-400 mt-6 pr-4 text-right">
        Joined {new Date(user.joinedAt).toLocaleDateString()}
      </p>

      {/* Edit Button */}
      <div className="mt-8 mb-2 ml-2 mr-6">
        <button className="bg-blue-600 text-white p-1 px-3 rounded text-sm hover:bg-blue-700">
          Edit Profile
        </button>
      </div>
    </div>
  );
}
