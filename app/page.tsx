import SpotifyLoginButton from "@/components/SpotifyLoginButton";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Spotify Podcast 感想記録アプリ</h1>
      <SpotifyLoginButton />
    </main>
  );
}