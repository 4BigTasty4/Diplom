import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../[...nextauth]/route';
import { mongooseConnect } from '../../../../lib/mongoose';
import { User } from '../../../../models/User';
import { cookies } from 'next/headers';
import { COOKIE } from '../../../../lib/constants';

export async function POST() {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json(
        { error: 'No session found' },
        { status: 401 }
      );
    }

    await mongooseConnect();
    const user = await User.findOne({ email: session.user.email });
    
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const cookieStore = await cookies();
    cookieStore.set(COOKIE.USER_ID, user._id.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * COOKIE.MAX_AGE_DAYS,
    });

    return NextResponse.json({
      success: true,
      user: {
        id: user._id.toString(),
        email: user.email,
        emailVerified: user.emailVerified,
        name: user.name,
      }
    });
  } catch (error) {
    console.error('Sync OAuth error:', error);
    return NextResponse.json(
      { error: 'Error syncing OAuth session' },
      { status: 500 }
    );
  }
}

