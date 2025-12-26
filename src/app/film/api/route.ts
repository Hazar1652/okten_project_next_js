'use server'
// src/app/film/api/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const token = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwMzEzMjJkMWQ1MjIyMDQ2YjE3M2ZiYTY2ZWM2MjExYSIsIm5iZiI6MTc2NDU4OTgwNi45NjEsInN1YiI6IjY5MmQ4MGVlZDY0YzBkMzEwNjM5OGMxMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.3pOzvrT8yKlE7hpoMyiAW_RgEKUFFj-21N1bSC3RPqE";

    const searchParams = request.nextUrl.searchParams;
    const page = searchParams.get('page') || '1';

    const url = `https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=${page}&sort_by=popularity.desc`;

    const response = await fetch(url, {
        headers: {
            'Authorization': `Bearer ${token}`,
            'accept': 'application/json'
        }
    });

    const data = await response.json();
    return NextResponse.json(data);
}