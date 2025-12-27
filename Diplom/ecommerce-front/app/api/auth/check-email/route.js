import { NextResponse } from 'next/server';
import { mongooseConnect } from '../../../../lib/mongoose';
import { User } from '../../../../models/User';
import { validateEmail } from '../../../../lib/utils/validation';
import { HTTP_STATUS } from '../../../../lib/constants';

export async function POST(request) {
  try {
    const { email } = await request.json();

    const emailError = validateEmail(email);
    if (emailError) {
      return NextResponse.json(
        { exists: false, error: 'Invalid email format' },
        { status: HTTP_STATUS.BAD_REQUEST }
      );
    }

    await mongooseConnect();

    const user = await User.findOne({ email: email.toLowerCase().trim() });

    return NextResponse.json({
      exists: !!user,
      email: email,
    });
  } catch (error) {
    console.error('Error checking email:', error);
    return NextResponse.json(
      { exists: false, error: 'Error checking email' },
      { status: HTTP_STATUS.INTERNAL_SERVER_ERROR }
    );
  }
}

