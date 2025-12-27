import { NextResponse } from 'next/server';
import { mongooseConnect } from '../../../../lib/mongoose';
import { User } from '../../../../models/User';
import { cookies } from 'next/headers';
import { getServerSession } from 'next-auth';
import { authOptions } from '../[...nextauth]/route';

export async function GET() {
  try {
    const cookieStore = await cookies();
    let userId = cookieStore.get('userId')?.value;

    if (!userId) {
      const session = await getServerSession(authOptions);
      if (session?.user?.email) {
        await mongooseConnect();
        const user = await User.findOne({ email: session.user.email });
        if (user) {
          userId = user._id.toString();
          cookieStore.set('userId', userId, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 30,
          });
        }
      }
    }

    if (!userId) {
      return NextResponse.json(
        { user: null },
        { status: 200 }
      );
    }

    await mongooseConnect();

    const user = await User.findById(userId).select('-password -verificationToken');
    
    if (!user) {
      cookieStore.delete('userId');
      return NextResponse.json(
        { user: null },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { 
        user: {
          id: user._id.toString(),
          email: user.email,
          emailVerified: user.emailVerified,
          name: user.name,
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get user error:', error);
    return NextResponse.json(
      { error: 'Error fetching user data' },
      { status: 500 }
    );
  }
}

