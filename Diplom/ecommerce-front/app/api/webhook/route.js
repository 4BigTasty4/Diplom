import { mongooseConnect } from "@/lib/mongoose";
import { Order } from "@/models/Order";
import { Product } from "@/models/Product";
import Stripe from 'stripe';
import { sendOrderConfirmationEmail } from "@/lib/email";

const stripe = new Stripe(process.env.STRIPE_SK);
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req) {
  await mongooseConnect();
  
  const body = await req.text();
  const signature = req.headers.get('stripe-signature');

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      webhookSecret
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return Response.json(
      { error: 'Webhook signature verification failed' },
      { status: 400 }
    );
  }

  switch (event.type) {
    case 'checkout.session.completed':
      const data = event.data.object;
      const orderId = data.metadata?.orderId;
      const paid = data.payment_status === 'paid';
      
      if (orderId && paid) {
        try {
          const order = await Order.findByIdAndUpdate(orderId, {
            paid: true,
          }, { new: true });
          
          console.log(`✅ Order ${orderId} marked as paid`);
          
          if (order && order.email) {
            try {
              const lineItems = order.line_items || [];
              const items = [];
              
              for (const item of lineItems) {
                if (item.price_data?.product_data?.name) {
                  items.push({
                    name: item.price_data.product_data.name,
                    quantity: item.quantity || 1,
                    price: (item.price_data?.unit_amount || 0) / 100,
                  });
                }
              }
              
              const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
              
              console.log('📧 Preparing to send order confirmation email to:', order.email);
              console.log('Order data:', {
                orderId: order._id.toString(),
                name: order.name,
                itemsCount: items.length,
                total: total,
              });
              
              const emailSent = await sendOrderConfirmationEmail(order.email, {
                orderId: order._id.toString(),
                name: order.name || 'Customer',
                items: items,
                total: total,
                shippingAddress: {
                  streetAddress: order.streetAddress,
                  city: order.city,
                  postalCode: order.postalCode,
                  country: order.country,
                },
              });
              
              if (emailSent) {
                console.log('✅ Order confirmation email sent successfully to:', order.email);
              } else {
                console.error('❌ Failed to send order confirmation email to:', order.email);
              }
            } catch (emailError) {
              console.error('❌ Error sending order confirmation email:', emailError);
              console.error('Full error:', JSON.stringify(emailError, null, 2));
            }
          }
        } catch (error) {
          console.error('❌ Error updating order:', error);
          return Response.json(
            { error: 'Error updating order' },
            { status: 500 }
          );
        }
      } else {
        if (!orderId) {
          console.warn('⚠️ No orderId found in session metadata');
        }
        if (!paid) {
          console.warn(`⚠️ Payment status is not paid: ${data.payment_status}`);
        }
      }
      break;
    
    case 'payment_intent.succeeded':
    case 'payment_intent.created':
    case 'charge.succeeded':
    case 'charge.updated':
    case 'mandate.updated':
      break;
    
    default:
      if (process.env.NODE_ENV === 'development') {
        console.log(`ℹ️ Unhandled event type: ${event.type}`);
      }
  }

  return Response.json({ received: true });
}
