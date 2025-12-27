import nodemailer from 'nodemailer';

const emailHost = process.env.SMTP_HOST || process.env.EMAIL_HOST || 'smtp.gmail.com';
const emailPort = parseInt(process.env.SMTP_PORT || process.env.EMAIL_PORT) || 587;
const emailSecure = process.env.SMTP_SECURE || process.env.EMAIL_SECURE;
const isSecure = emailPort === 465 || emailSecure === 'true' || emailSecure === true;

const transporter = nodemailer.createTransport({
  host: emailHost,
  port: emailPort,
  secure: isSecure,
  auth: {
    user: process.env.SMTP_USER || process.env.EMAIL_USER,
    pass: process.env.SMTP_PASSWORD || process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

transporter.verify(function (error, success) {
  if (error) {
    console.error('❌ SMTP connection error:', error);
  } else {
    console.log('✅ SMTP server is ready to send emails');
    console.log('SMTP config:', {
      host: emailHost,
      port: emailPort,
      secure: isSecure,
      user: process.env.SMTP_USER || process.env.EMAIL_USER,
      hasPassword: !!(process.env.SMTP_PASSWORD || process.env.EMAIL_PASS),
    });
  }
});

export async function sendVerificationEmail(email, verificationToken) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001';
  const verificationUrl = `${baseUrl}/verify-email?token=${verificationToken}`;
  
  console.log('Sending verification email:', {
    to: email,
    url: verificationUrl,
    tokenLength: verificationToken?.length
  });
  
  const mailOptions = {
    from: process.env.SMTP_FROM || process.env.EMAIL_FROM || process.env.SMTP_USER || process.env.EMAIL_USER,
    to: email,
    subject: 'Verify Your Email Address',
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
        <div style="background-color: #ffffff; border-radius: 8px; padding: 40px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <h2 style="color: #222; margin-top: 0; font-size: 24px; font-weight: 600;">Verify Your Email</h2>
          <p style="color: #666; font-size: 16px; line-height: 1.6;">Thank you for registering! Please verify your email address by clicking the button below:</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${verificationUrl}" style="display: inline-block; padding: 14px 32px; background-color: #222; color: #fff; text-decoration: none; border-radius: 6px; font-weight: 500; transition: background-color 0.2s;">Verify Email</a>
          </div>
          <p style="color: #666; font-size: 14px; margin-top: 30px;">Or copy and paste this link into your browser:</p>
          <p style="color: #999; font-size: 12px; word-break: break-all; background-color: #f9f9f9; padding: 10px; border-radius: 4px; margin: 10px 0;">${verificationUrl}</p>
          <p style="color: #999; font-size: 12px; margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px;">This link is valid for 24 hours.</p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}

export async function sendOrderConfirmationEmail(email, orderData) {
  const { orderId, name, items, total, shippingAddress } = orderData;
  
  const itemsHtml = items.map(item => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #eee;">${item.name}</td>
      <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
      <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: right;">$${(item.price * item.quantity).toFixed(2)}</td>
    </tr>
  `).join('');

  const mailOptions = {
    from: process.env.SMTP_FROM || process.env.EMAIL_FROM || process.env.SMTP_USER || process.env.EMAIL_USER,
    to: email,
    subject: 'Order Confirmation - Thank You for Your Purchase!',
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
        <div style="background-color: #ffffff; border-radius: 8px; padding: 40px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <h2 style="color: #222; margin-top: 0; font-size: 24px; font-weight: 600;">Thank You for Your Order!</h2>
          <p style="color: #666; font-size: 16px; line-height: 1.6;">Hello ${name},</p>
          <p style="color: #666; font-size: 16px; line-height: 1.6;">We've received your order and are processing it now. Your order details are below:</p>
          
          <div style="margin: 30px 0; padding: 20px; background-color: #f9f9f9; border-radius: 6px;">
            <h3 style="color: #222; font-size: 18px; margin-top: 0; margin-bottom: 15px;">Order #${orderId}</h3>
            
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
              <thead>
                <tr style="background-color: #f0f0f0;">
                  <th style="padding: 12px; text-align: left; border-bottom: 2px solid #ddd;">Product</th>
                  <th style="padding: 12px; text-align: center; border-bottom: 2px solid #ddd;">Quantity</th>
                  <th style="padding: 12px; text-align: right; border-bottom: 2px solid #ddd;">Total</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHtml}
              </tbody>
            </table>
            
            <div style="margin-top: 20px; padding-top: 20px; border-top: 2px solid #ddd;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                <span style="color: #666; font-weight: 600;">Total:</span>
                <span style="color: #222; font-weight: 700; font-size: 20px;">$${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
          
          ${shippingAddress ? `
          <div style="margin: 20px 0; padding: 20px; background-color: #f9f9f9; border-radius: 6px;">
            <h3 style="color: #222; font-size: 18px; margin-top: 0; margin-bottom: 15px;">Shipping Address</h3>
            <p style="color: #666; margin: 5px 0;">${name}</p>
            <p style="color: #666; margin: 5px 0;">${shippingAddress.streetAddress}</p>
            <p style="color: #666; margin: 5px 0;">${shippingAddress.city}, ${shippingAddress.postalCode}</p>
            <p style="color: #666; margin: 5px 0;">${shippingAddress.country}</p>
          </div>
          ` : ''}
          
          <p style="color: #666; font-size: 16px; line-height: 1.6; margin-top: 30px;">We will email you when your order has been shipped.</p>
          <p style="color: #999; font-size: 14px; margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px;">If you have any questions, please contact our support team.</p>
        </div>
      </div>
    `,
  };

  try {
    console.log('📧 Attempting to send order confirmation email...');
    console.log('Email config:', {
      from: mailOptions.from,
      to: mailOptions.to,
      host: emailHost,
      port: emailPort,
      secure: isSecure,
    });
    
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Order confirmation email sent successfully!');
    console.log('Message ID:', info.messageId);
    console.log('Response:', info.response);
    return true;
  } catch (error) {
    console.error('❌ Error sending order confirmation email:', error);
    console.error('Error details:', {
      code: error.code,
      command: error.command,
      response: error.response,
      responseCode: error.responseCode,
    });
    return false;
  }
}

