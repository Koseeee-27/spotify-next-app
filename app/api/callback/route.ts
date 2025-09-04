import { NextRequest, NextResponse } from "next/server";
import { getSpotifyApi } from "@/lib/spotify";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");

  if (!code) {
    return NextResponse.json({ error: "No code in callback URL" }, { status: 400 });
  }

  const spotifyApi = getSpotifyApi();

  try {
    const data = await spotifyApi.authorizationCodeGrant(code);
    const { access_token, refresh_token, expires_in } = data.body;

    const response = NextResponse.redirect("http://127.0.0.1:3000/profile");
    response.cookies.set("spotify_access_token", access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: expires_in,
      path: "/",
      sameSite: "lax",
    });
    response.cookies.set("spotify_refresh_token", refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 30,
      path: "/",
      sameSite: "lax",
    });

    return response;
  } catch (error: any) {
    // エラー内容をJSONで返す
    return NextResponse.json(
      { error: error.message, details: error.body || error },
      { status: 500 }
    );
  }
}