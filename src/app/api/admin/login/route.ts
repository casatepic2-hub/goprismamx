import { NextRequest, NextResponse } from 'next/server';
import { adminSessionToken, isAdminRequest } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const headers = { 'Cache-Control': 'no-store' };
  if (isAdminRequest(request)) {
    return NextResponse.json({ authenticated: true }, { headers });
  }
  return NextResponse.json({ authenticated: false }, { status: 401, headers });
}

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json();

    if (password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: 'Invalid password' },
        { status: 401 }
      );
    }

    const token = adminSessionToken();
    if (!token) {
      return NextResponse.json(
        { error: 'Admin not configured' },
        { status: 500 }
      );
    }

    const response = NextResponse.json({ success: true });

    // Set cookie
    response.cookies.set('admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 // 24 hours
    });

    return response;
  } catch (error) {
    console.error('POST /api/admin/login error:', error);
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete('admin_token');
  return response;
}
