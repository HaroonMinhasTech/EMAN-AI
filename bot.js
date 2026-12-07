const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys');
const qrcode = require('qrcode-terminal');
const pino = require('pino');
const http = require('http');

const EMAN_LOCAL_URL = "http://127.0.0.1:8080/ask";
let sock = null;
let messageStore = new Map();

async function connectToWhatsApp() {
    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
    const { version } = await fetchLatestBaileysVersion();

    sock = makeWASocket({
        version,
        auth: state,
        printQRInTerminal: false,
        logger: pino({ level: 'silent' }),
        browser: ["Chrome", "Mac OS", "1.0.0"],
        markOnlineOnConnect: false,
        syncFullHistory: false,
        getMessage: async (key) => {
            if (messageStore.has(key.id)) return messageStore.get(key.id);
            return { conversation: "retry" };
        }
    });

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect, qr } = update;

        if (qr) {
            console.log("\n📱 Is QR code ko WhatsApp se scan karein:\n");
            qrcode.generate(qr, { small: true });
        }

        if (connection === 'close') {
            const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
            if (shouldReconnect) {
                console.log("Connection closed. Reconnecting...");
                connectToWhatsApp();
            }
        } else if (connection === 'open') {
            console.log('\n✅ EMAN AI WhatsApp Bot Connected!');
        }
    });

    // ==========================================
    // MESSAGE RECEIVE & AI REPLY
    // ==========================================
    sock.ev.on('messages.upsert', async (m) => {
        if (m.type !== 'notify') return;

        const msg = m.messages[0];
        if (!msg.message || msg.key.fromMe) return;

        const from = msg.key.remoteJid;
        if (from.endsWith('@g.us')) return;

        const text = msg.message.conversation || 
                     msg.message.extendedTextMessage?.text || 
                     msg.message.imageMessage?.caption;
        if (!text) return;

        console.log(`\n📩 Message from ${from}: ${text}`);

        try {
            const response = await fetch(EMAN_LOCAL_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain' },
                body: text
            });
            const aiReply = await response.text();
            
            const sent = await sock.sendMessage(from, { text: aiReply });
            if (sent && sent.key && sent.key.id) {
                messageStore.set(sent.key.id, { text: aiReply });
            }
            console.log(`🤖 EMAN Reply: ${aiReply}`);
        } catch (error) {
            console.error("App se connect nahi ho saka.", error);
            await sock.sendMessage(from, { text: "EMAN AI app se connection nahi ho raha." });
        }
    });

    // ==========================================
    // MESSAGE DELIVERY STATUS
    // ==========================================
    sock.ev.on('messages.update', (updates) => {
        for (const update of updates) {
            if (update.update.status) {
                const statusMap = { 1: 'PENDING', 2: 'SENT', 3: 'DELIVERED', 4: 'READ' };
                console.log(`📊 Msg ${update.key.id} -> ${statusMap[update.update.status] || update.update.status}`);
            }
        }
    });
}

// ==========================================
// LOCAL SERVER (App se message send karne ke liye)
// ==========================================
const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/send') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', async () => {
            let data;
            try {
                // ✅ FIX: JSON parse error handle karein
                data = JSON.parse(body);
            } catch (e) {
                console.error("❌ JSON parse error:", e.message);
                console.error("   Body:", body);
                res.writeHead(400, {'Content-Type': 'text/plain'});
                res.end("Invalid JSON: " + e.message);
                return;
            }

            try {
                let cleanNumber = data.number.replace(/\D/g, '');
                if (cleanNumber.startsWith('0')) {
                    cleanNumber = '92' + cleanNumber.substring(1);
                } else if (!cleanNumber.startsWith('92')) {
                    cleanNumber = '92' + cleanNumber;
                }
                const jid = cleanNumber + "@s.whatsapp.net";
                const message = data.message;

                console.log(`\n📞 Checking if ${jid} is on WhatsApp...`);
                const result = await sock.onWhatsApp(jid);
                if (result.length === 0 || !result[0].exists) {
                    console.log(`❌ ${jid} WhatsApp par nahi hai!`);
                    res.writeHead(400, {'Content-Type': 'text/plain'});
                    res.end('Number not on WhatsApp');
                    return;
                }

                console.log(`\n🚀 Sending message to ${jid}...`);
                const sentMsg = await sock.sendMessage(jid, { text: message });
                if (sentMsg && sentMsg.key && sentMsg.key.id) {
                    messageStore.set(sentMsg.key.id, { text: message });
                }
                res.writeHead(200, {'Content-Type': 'text/plain'});
                res.end('Message Sent');
            } catch (e) {
                console.error("❌ Send error:", e);
                res.writeHead(400, {'Content-Type': 'text/plain'});
                res.end('Error: ' + e.message);
            }
        });
    } else {
        res.writeHead(404, {'Content-Type': 'text/plain'});
        res.end('Not Found');
    }
});

// Port 3000 par server start karein
server.listen(3000, '0.0.0.0', () => {
    console.log('🚀 Bot Send Server running on all interfaces, port 3000');
});

// Bot connect karein
connectToWhatsApp();
