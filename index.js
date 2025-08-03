const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

let orders = [];

app.post("/orders", (req, res) => {
  const { name, phone, items } = req.body;
  if (!name || !phone || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Missing name, phone, or items" });
  }

  const newOrder = {
    id: Date.now(),
    name,
    phone,
    items,
    time: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
  };

  orders.unshift(newOrder);
  res.json({ message: "Order received", order: newOrder });
});

app.get("/dashboard", (req, res) => {
  let orderHtml = orders.map(order => {
    return `
      <div class="order">
        <h3>${order.name} - ${order.phone}</h3>
        <small>${order.time}</small>
        <pre>${order.items.map(i => `${i.name} - ₹${i.price}`).join('\n')}</pre>
      </div>
    `;
  }).join('');

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Order Dashboard</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          padding: 20px;
          background: #f9f9f9;
        }
        h1 {
          color: #c0392b;
        }
        .order {
          background: #fff;
          padding: 15px;
          margin-bottom: 15px;
          border-left: 5px solid #27ae60;
          box-shadow: 0 2px 5px rgba(0,0,0,0.05);
        }
        .order h3 {
          margin: 0 0 5px;
        }
        .order small {
          color: #777;
        }
        pre {
          background: #f4f4f4;
          padding: 10px;
          border-radius: 5px;
          overflow-x: auto;
        }
      </style>
    </head>
    <body>
      <h1>🧾 Incoming Orders</h1>
      ${orderHtml}
    </body>
    </html>
  `;

  res.send(html);
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
