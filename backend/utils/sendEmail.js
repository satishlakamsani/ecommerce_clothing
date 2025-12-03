// backend/utils/sendEmail.js
const nodemailer = require("nodemailer");

const sendEmail = async ({ to, orderId, items, totalPrice, orderDate }) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD, // Gmail App Password
      },
    });

    const itemsHTML = items
      .map(
        (item) => `
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #ddd;">${item.name}</td>
          <td style="padding: 10px; border-bottom: 1px solid #ddd;">${item.size}</td>
          <td style="padding: 10px; border-bottom: 1px solid #ddd;">${item.quantity}</td>
          <td style="padding: 10px; border-bottom: 1px solid #ddd;">₹${item.price}</td>
          <td style="padding: 10px; border-bottom: 1px solid #ddd;">₹${
            item.price * item.quantity
          }</td>
        </tr>
      `
      )
      .join("");

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              background-color: #f4f4f4;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              background-color: #fff;
              padding: 20px;
              border-radius: 8px;
              box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            }
            .header {
              background-color: #2196F3;
              color: white;
              padding: 20px;
              border-radius: 4px;
              text-align: center;
            }
            .header h1 {
              margin: 0;
              font-size: 28px;
            }
            .order-id {
              background-color: #f9f9f9;
              padding: 15px;
              border-left: 4px solid #2196F3;
              margin: 20px 0;
            }
            .order-id p {
              margin: 5px 0;
              font-weight: bold;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
            }
            table th {
              background-color: #f4f4f4;
              padding: 10px;
              text-align: left;
              font-weight: bold;
              border-bottom: 2px solid #2196F3;
            }
            .total-row {
              background-color: #f9f9f9;
              font-weight: bold;
              font-size: 16px;
            }
            .total-row td {
              padding: 15px;
              border-top: 2px solid #2196F3;
            }
            .footer {
              text-align: center;
              margin-top: 30px;
              padding-top: 20px;
              border-top: 1px solid #ddd;
              font-size: 12px;
              color: #666;
            }
            .thank-you {
              background-color: #4CAF50;
              color: white;
              padding: 15px;
              border-radius: 4px;
              text-align: center;
              margin: 20px 0;
              font-weight: bold;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🛍️ Order Confirmation</h1>
            </div>

            <p>Dear Customer,</p>
            <p>Thank you for your purchase! Your order has been placed successfully.</p>

            <div class="order-id">
              <p>Order ID: <span style="color: #2196F3;">#${orderId}</span></p>
              <p>Order Date: ${new Date(
                orderDate || Date.now()
              ).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}</p>
            </div>

            <h2 style="color: #2196F3;">Order Summary</h2>
            <table>
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>Size</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHTML}
                <tr class="total-row">
                  <td colspan="4" style="text-align: right;">Total Amount:</td>
                  <td>₹${totalPrice}</td>
                </tr>
              </tbody>
            </table>

            <div class="thank-you">
              ✅ Your order is confirmed and will be processed soon!
            </div>

            <p><strong>What's Next?</strong></p>
            <ul>
              <li>You will receive a shipping notification with tracking details soon.</li>
              <li>If you have any questions, please contact our customer support.</li>
              <li>You can track your order anytime using Order ID: <strong>#${orderId}</strong></li>
            </ul>

            <div class="footer">
              <p>This is an automated email. Please do not reply directly to this email.</p>
              <p>&copy; 2025 Clothing Brand. All rights reserved.</p>
              <p>Contact us: support@clothingbrand.com | Phone: +91-XXXXXXXXXX</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to,
      subject: `Order Confirmation - Order ID #${orderId}`,
      html: htmlContent,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", info.response);

    return {
      success: true,
      message: "Order confirmation email sent",
    };
  } catch (error) {
    console.error("Error sending email:", error.message);
    throw new Error(`Email sending failed: ${error.message}`);
  }
};

module.exports = sendEmail;
