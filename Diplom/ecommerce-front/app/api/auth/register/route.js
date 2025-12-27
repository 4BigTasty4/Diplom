import { NextResponse } from 'next/server';
import { mongooseConnect } from '../../../../lib/mongoose';
import { User } from '../../../../models/User';
import bcrypt from 'bcryptjs';
import { sendVerificationEmail } from '../../../../lib/email';
import crypto from 'crypto';
import { HTTP_STATUS, SUCCESS_MESSAGES, VALIDATION } from '../../../../lib/constants';
import { validateRegistrationData } from '../../../../lib/utils/validation';
import { handleApiError } from '../../../../lib/utils/errors';
import { logger } from '../../../../lib/utils/logger';

export async function POST(request) {
  try {
    const { email, password, name } = await request.json();

    const validationError = validateRegistrationData(email, password);
    if (validationError) {
      return validationError;
    }

    await mongooseConnect();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, VALIDATION.BCRYPT_ROUNDS);

    const verificationToken = crypto.randomBytes(VALIDATION.TOKEN_BYTES).toString('hex');
    const verificationTokenExpiry = new Date(
      Date.now() + VALIDATION.TOKEN_EXPIRY_HOURS * 60 * 60 * 1000
    );

    const user = new User({
      email,
      password: hashedPassword,
      name: name || '',
      username: name || email.split('@')[0],
      emailVerified: false,
      verificationToken,
      verificationTokenExpiry,
    });
    
    await user.save();

    const savedUser = await User.findById(user._id);
    logger.log('User created with token:', {
      email: savedUser.email,
      hasToken: !!savedUser.verificationToken,
      tokenLength: savedUser.verificationToken?.length,
      tokenPreview: savedUser.verificationToken?.substring(0, 20),
      expiry: savedUser.verificationTokenExpiry,
      tokenMatch: savedUser.verificationToken === verificationToken,
      originalToken: verificationToken.substring(0, 20),
      allFields: Object.keys(savedUser.toObject())
    });

    try {
      const emailSent = await sendVerificationEmail(user.email, verificationToken);
      if (!emailSent) {
        logger.error('Failed to send verification email to:', user.email);
      } else {
        logger.log('Verification email sent successfully to:', user.email);
      }
    } catch (emailError) {
      logger.error('Error sending verification email:', emailError);
    }

    return NextResponse.json(
      { 
        message: SUCCESS_MESSAGES.REGISTRATION_SUCCESS,
        userId: user._id 
      },
      { status: HTTP_STATUS.CREATED }
    );
  } catch (error) {
    return handleApiError(error, 'Registration');
  }
}

