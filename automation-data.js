// Teeno automations ka data. Nayi tasveer: work/automation/ mein rakhein aur yahan naam likhein.
// items = jitni tasveerein / video, sab lightbox mein page ki tarah palatti hain (tasveerein card par bhi).
// col/ink = label card ka rang aur text ka rang, card = screenshot ke kis kone par baithe (tl, tr, bl, br), cr = card ka jhukao
// fx = hover par screenshot ke tukde: [x%, y%, chaura%, ooncha%, dx, dy, ghumao(deg), deri(ms)]
//      dx/dy cqw/cqh mein (frame ke hisaab se), negative dy = upar se, positive dy = neeche se, negative dx = baayen se, positive dx = daayen se
window.AUTOMATIONS = [
  { id: "youtube", a: "YouTube", b: "Upload", name: "YouTube", col: "#FF0000", ink: "#fffdf8", card: "tl", cr: -6, arrow: 0,
    hand: "uploads itself, title and all",
    note: "AI writes the title and description, then schedules the video.",
    fx: [[62, 0, 32, 24, "0", "-9cqh", 1.6, 40], [34, 0, 24, 20, "0", "-6cqh", -1.4, 0], [70, 36, 28, 28, "4cqw", ".5cqh", 2, 90], [4, 62, 30, 26, "-5cqw", "1cqh", -2.2, 60], [40, 74, 30, 26, "0", "9cqh", 1.2, 20]],
    items: [["youtube-demo.mp4", "Demo video"], ["youtube-n8n.png", "Workflow in n8n"], ["youtube-workflow.png", "Full workflow"], ["youtube-form.png", "Upload form"]] },
  { id: "email", a: "Email", b: "Auto Reply", name: "Email", col: "#EA4335", ink: "#fffdf8", card: "tr", cr: 5, arrow: 1,
    hand: "answers customers in seconds",
    note: "Reads a customer's email, writes a reply with AI and sends it back.",
    fx: [[0, 12, 26, 30, "-7cqw", "-.5cqh", -1.8, 0], [0, 56, 28, 28, "-6cqw", "1cqh", 1.6, 70], [72, 48, 28, 30, "7cqw", "0", 2, 40], [30, 0, 30, 22, "0", "-8cqh", -1.2, 100], [34, 76, 34, 24, "0", "8cqh", 1.4, 20]],
    items: [["email-n8n.png", "Workflow in n8n"], ["email-reply.png", "Customer email and auto reply"]] },
  { id: "whatsapp", a: "WhatsApp", b: "Assistant", name: "WhatsApp", col: "#25D366", ink: "#14100d", card: "br", cr: -4, arrow: 2,
    hand: "takes orders while I sleep",
    note: "Answers price questions, collects custom orders, saves them and emails the artist.",
    fx: [[0, 0, 30, 26, "-5cqw", "-6cqh", -2, 0], [68, 0, 30, 28, "5cqw", "-7cqh", 2, 50], [0, 40, 26, 30, "-7cqw", "0", 1.6, 90], [8, 74, 30, 26, "-4cqw", "7cqh", -1.6, 30], [74, 34, 26, 26, "7cqw", "-1cqh", 1.8, 70]],
    items: [["whatsapp-workflow.png", "Workflow"], ["whatsapp-chat.jpg", "Chat on phone"], ["whatsapp-n8n-prices.png", "Price questions"], ["whatsapp-n8n-summary.png", "Order summary"], ["order-sheet-email.png", "Google Sheets and Gmail"], ["whatsapp-gmail-alert.png", "Email alert to the artist"]] }
];
