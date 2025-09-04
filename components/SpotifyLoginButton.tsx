"use client";

export default function SpotifyLoginButton() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <button
      onClick={handleLogin}
      className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
    >
      Spotifyでログイン
    </button>
  );
}