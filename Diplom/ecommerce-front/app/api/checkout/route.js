import { NextResponse } from 'next/server';
import { mongooseConnect } from "@/lib/mongoose";
import { Product } from "@/models/Product";
import { Order } from "@/models/Order";
import { User } from "@/models/User";
import Stripe from 'stripe';
import { CURRENCY, ERROR_MESSAGES, HTTP_STATUS } from "@/lib/constants";
import { getBaseUrl, getFullUrl } from "@/lib/utils/url";
import { createErrorResponse, handleApiError } from "@/lib/utils/errors";
import { logger } from "@/lib/utils/logger";
import { validateEmail } from "@/lib/utils/validation";

const stripe = new Stripe(process.env.STRIPE_SK);

export async function POST(req) {
  try {
    const {
      name, email, city,
      postalCode, streetAddress, country,
      cartProducts,
    } = await req.json();

    const emailError = validateEmail(email);
    if (emailError) return emailError;

    await mongooseConnect();
    
    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (!existingUser) {
      return NextResponse.json(
        { error: 'Email не найден в системе. Пожалуйста, зарегистрируйтесь перед оформлением заказа.' },
        { status: HTTP_STATUS.BAD_REQUEST }
      );
    }
    
    const baseUrl = getBaseUrl(req);
    
    const productsIds = cartProducts;
    const uniqueIds = [...new Set(productsIds)];
    const productsInfos = await Product.find({ _id: uniqueIds });

    let line_items = [];
    for (const productId of uniqueIds) {
      const productInfo = productsInfos.find(p => p._id.toString() === productId);
      const quantity = productsIds.filter(id => id === productId)?.length || 0;
      
      if (quantity > 0 && productInfo) {
        line_items.push({
          quantity,
          price_data: {
            currency: CURRENCY.DEFAULT,
            product_data: { name: productInfo.title },
            unit_amount: productInfo.price * CURRENCY.CENTS_MULTIPLIER,
          },
        });
      }
    }

    const orderDoc = await Order.create({
      line_items,
      name,
      email,
      city,
      postalCode,
      streetAddress,
      country,
      paid: false,
    });

    const session = await stripe.checkout.sessions.create({
      line_items,
      mode: 'payment',
      customer_email: email,
      success_url: getFullUrl(baseUrl, '/cart?success=1'),
      cancel_url: getFullUrl(baseUrl, '/cart?canceled=1'),
      metadata: { 
        orderId: orderDoc._id.toString(),
      },
    });

    return NextResponse.json({
      url: session.url,
    });

  } catch (error) {
    logger.error('Checkout error:', error);
    return createErrorResponse(
      ERROR_MESSAGES.CHECKOUT_ERROR,
      500,
      process.env.NODE_ENV === 'development' ? error.message : null
    );
  }
}

