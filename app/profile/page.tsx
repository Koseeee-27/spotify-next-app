import { cookies } from "next/headers";
import { getSpotifyApi } from "@/lib/spotify";

export default async function PodcastInfoPage() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("spotify_access_token")?.value;

  if (!accessToken) {
    return <div>ログインしてください。</div>;
  }

  const spotifyApi = getSpotifyApi();
  spotifyApi.setAccessToken(accessToken);

  // 例: ポッドキャスト番組ID
  const showId = "6BSPw7yLnXxb2jFuuCyXpb"; // ここを好きな番組IDに変えてOK

  let show: any = null;
  let episodes: any[] = [];
  try {
    const showRes = await spotifyApi.getShow(showId, { market: "JP" });
    show = showRes.body;

    const epRes = await spotifyApi.getShowEpisodes(showId, { market: "JP", limit: 5 });
    episodes = epRes.body.items;
  } catch (e) {
    return <div>ポッドキャスト情報の取得に失敗しました。</div>;
  }

  return (
    <main className="p-6">
      <h2 className="text-2xl font-bold mb-2">{show.name}</h2>
      <img src={show.images[0]?.url} alt={show.name} width={200} className="mb-2" />
      <div className="mb-2 text-gray-700">{show.description}</div>
      <div className="mb-2">パブリッシャー: {show.publisher}</div>
      <div className="mb-2">言語: {show.languages?.join(", ")}</div>
      <div className="mb-4">エピソード数: {show.total_episodes}</div>
      <h3 className="text-xl font-semibold mb-2">最新エピソード</h3>
      <ul>
        {episodes.map((ep) => (
          <li key={ep.id} className="mb-4">
            <div className="font-bold">{ep.name}</div>
            <div className="text-gray-600">{ep.release_date}</div>
            <div>{ep.description?.slice(0, 100)}...</div>
            {ep.audio_preview_url && (
              <audio controls src={ep.audio_preview_url} className="mt-1" />
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}