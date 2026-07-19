// src/app/api/autocorrect/route.ts
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const word = searchParams.get('word') || '';

  // Simple auto-correct logic for demonstration. 
  // You can use the 'autocorrect' npm package here.
  const correctedWord = word.length > 1 ? word.charAt(0).toUpperCase() + word.slice(1) : word;

  return NextResponse.json({ correctedWord: correctedWord.toUpperCase() });
}