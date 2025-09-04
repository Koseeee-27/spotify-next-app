import { NextResponse } from "next/server";
import { getSpotifyApi } from "@/lib/spotify";

const scopes = [
  "user-read-email",
  "user-read-private",
];

export async function GET() {
  const spotifyApi = getSpotifyApi();
  const authorizeURL = spotifyApi.createAuthorizeURL(scopes, "state");
  return NextResponse.redirect(authorizeURL);
}