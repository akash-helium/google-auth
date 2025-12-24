// components/GoogleLoginButton.js
"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function GoogleLoginButton() {
  const { data: session } = useSession();

  if (session) {
    return (
      <div className="flex flex-col items-center gap-4">
        <p>Signed in as {session.user.email}</p>

        {/* Display Tokens for debugging - remove in production */}
        <div className="p-4 bg-gray-100 rounded text-xs break-all w-80">
          <p>
            <strong>Access Token:</strong> {session.accessToken?.slice(0, 20)}
            ...
          </p>
          <p>
            <strong>Refresh Token:</strong> {session.refreshToken?.slice(0, 20)}
            ...
          </p>
        </div>

        <button
          onClick={() => signOut()}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => signIn("google")}
      className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded shadow-sm hover:bg-gray-50 transition text-gray-700 font-medium"
    >
      <img
        src="https://www.svgrepo.com/show/475656/google-color.svg"
        alt="Google Logo"
        className="w-5 h-5"
      />
      Continue with Google
    </button>
  );
}
