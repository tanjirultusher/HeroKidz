import nodemailer from 'nodemailer';

// ============================================
// EMAIL SERVICE - Send order invoices
// ============================================

/**
 * Create email transporter using Gmail
 */
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

/**
 * Generate HTML email template for order invoice
 * @param {object} order - Order details
 * @returns {string} HTML email content
 */
const generateOrderEmailHTML = (order) => {
  const itemsHTML = order.items
    .map((item) => {
      const discountedPrice = item.discount
        ? item.price - (item.price * item.discount) / 100
        : item.price;
      
      return `
        <tr>
          <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">
            <strong>${item.title}</strong><br>
            <span style="color: #6b7280; font-size: 14px;">Quantity: ${item.quantity}</span>
          </td>
          <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right;">
            ৳${discountedPrice.toFixed(2)} × ${item.quantity}
          </td>
          <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right; font-weight: bold;">
            ৳${(discountedPrice * item.quantity).toFixed(2)}
          </td>
        </tr>
      `;
    })
    .join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Order Confirmation - Hero Kidz</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f3f4f6;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f3f4f6; padding: 20px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              
              <!-- Header -->
              <tr>
                <td style="background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%); padding: 40px 20px; text-align: center;">
                  <h1 style="color: #ffffff; margin: 0; font-size: 28px;">Hero Kidz</h1>
                  <p style="color: #ffffff; margin: 10px 0 0 0; font-size: 16px;">Order Confirmation</p>
                </td>
              </tr>

              <!-- Success Message -->
              <tr>
                <td style="padding: 40px 30px 20px 30px; text-align: center;">
                  <div style="background-color: #10b981; color: white; padding: 15px; border-radius: 50px; display: inline-block; margin-bottom: 20px;">
                    <span style="font-size: 40px;">✓</span>
                  </div>
                  <h2 style="color: #1f2937; margin: 0 0 10px 0;">Thank You for Your Order!</h2>
                  <p style="color: #6b7280; margin: 0; font-size: 16px;">
                    Your order has been received and is being processed.
                  </p>
                </td>
              </tr>

              <!-- Order Details -->
              <tr>
                <td style="padding: 0 30px 30px 30px;">
                  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f9fafb; border-radius: 8px; padding: 20px;">
                    <tr>
                      <td style="padding: 10px;">
                        <strong style="color: #1f2937;">Order ID:</strong><br>
                        <span style="color: #6b7280; font-family: monospace;">${order._id.toString().slice(-8).toUpperCase()}</span>
                      </td>
                      <td style="padding: 10px; text-align: right;">
                        <strong style="color: #1f2937;">Order Date:</strong><br>
                        <span style="color: #6b7280;">${new Date(order.createdAt).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}</span>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Items Table -->
              <tr>
                <td style="padding: 0 30px 30px 30px;">
                  <h3 style="color: #1f2937; margin: 0 0 15px 0;">Order Items</h3>
                  <table width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden;">
                    <thead>
                      <tr style="background-color: #f9fafb;">
                        <th style="padding: 12px; text-align: left; color: #6b7280; font-weight: 600;">Item</th>
                        <th style="padding: 12px; text-align: right; color: #6b7280; font-weight: 600;">Price</th>
                        <th style="padding: 12px; text-align: right; color: #6b7280; font-weight: 600;">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${itemsHTML}
                    </tbody>
                  </table>
                </td>
              </tr>

              <!-- Total -->
              <tr>
                <td style="padding: 0 30px 30px 30px;">
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="padding: 10px 0; text-align: right; color: #6b7280;">Subtotal:</td>
                      <td style="padding: 10px 0; text-align: right; font-weight: bold; width: 120px;">৳${order.totalAmount.toFixed(2)}</td>
                    </tr>
                    <tr>
                      <td style="padding: 10px 0; text-align: right; color: #6b7280;">Shipping:</td>
                      <td style="padding: 10px 0; text-align: right; font-weight: bold; color: #10b981;">FREE</td>
                    </tr>
                    <tr style="border-top: 2px solid #e5e7eb;">
                      <td style="padding: 15px 0; text-align: right; font-size: 18px; font-weight: bold; color: #1f2937;">Total:</td>
                      <td style="padding: 15px 0; text-align: right; font-size: 20px; font-weight: bold; color: #3b82f6;">৳${order.totalAmount.toFixed(2)}</td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Shipping Address -->
              <tr>
                <td style="padding: 0 30px 30px 30px;">
                  <div style="background-color: #f9fafb; border-radius: 8px; padding: 20px;">
                    <h3 style="color: #1f2937; margin: 0 0 15px 0;">Shipping Address</h3>
                    <p style="color: #6b7280; margin: 5px 0; line-height: 1.6;">
                      <strong style="color: #1f2937;">${order.userName}</strong><br>
                      ${order.address}<br>
                      ${order.city}, ${order.postalCode}<br>
                      Phone: ${order.phone}
                    </p>
                  </div>
                </td>
              </tr>

              <!-- Payment Method -->
              <tr>
                <td style="padding: 0 30px 30px 30px;">
                  <div style="background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; border-radius: 4px;">
                    <strong style="color: #92400e;">Payment Method:</strong>
                    <span style="color: #78350f; text-transform: capitalize;">
                      ${order.paymentMethod.replace('_', ' ')}
                    </span>
                  </div>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="background-color: #f9fafb; padding: 30px; text-align: center; border-top: 1px solid #e5e7eb;">
                  <p style="color: #6b7280; margin: 0 0 10px 0; font-size: 14px;">
                    Thank you for shopping with Hero Kidz!
                  </p>
                  <p style="color: #9ca3af; margin: 0; font-size: 12px;">
                    If you have any questions, please contact us at support@herokidz.com
                  </p>
                  <div style="margin-top: 20px;">
                    <a href="http://localhost:3000" style="color: #3b82f6; text-decoration: none; margin: 0 10px;">Visit Website</a>
                    <span style="color: #d1d5db;">|</span>
                    <a href="http://localhost:3000/profile" style="color: #3b82f6; text-decoration: none; margin: 0 10px;">View Orders</a>
                  </div>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
};

/**
 * Send order confirmation email
 * @param {object} order - Order details
 * @returns {Promise<object>} Email send result
 */
export const sendOrderConfirmationEmail = async (order) => {
  try {
    // Step 1: Create transporter
    const transporter = createTransporter();

    // Step 2: Generate email HTML
    const emailHTML = generateOrderEmailHTML(order);

    // Step 3: Email options
    const mailOptions = {
      from: {
        name: 'Hero Kidz',
        address: process.env.EMAIL_USER,
      },
      to: order.userEmail,
      subject: `Order Confirmation - Order #${order._id.toString().slice(-8).toUpperCase()}`,
      html: emailHTML,
    };

    // Step 4: Send email
    const info = await transporter.sendMail(mailOptions);

    console.log('Order confirmation email sent:', info.messageId);

    return {
      success: true,
      messageId: info.messageId,
    };
  } catch (error) {
    console.error('Error sending order confirmation email:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};