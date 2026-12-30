// 𓆩𝐍 ɪ ᴊ ᴊ 𝐔 𝐌 ᴅ ⃟🇦🇱𓆪 — setting/config.js
// Ye file tumhari apni hai — naam, number, channel yahan se badlo.
// Database band hai: bot local files se chalta hai, koi MongoDB nahi chahiye.
const fs = require('fs')

global.owner = "918586979092" // owner ka number, country code ke saath
global.OWNER_NAME = "𓆩𝐍 ɪ ᴊ ᴊ 𝐔 ⃟🇦🇱𓆪"
global.BOT_NAME = "𓆩𝐍 ɪ ᴊ ᴊ 𝐔 𝐌 ᴅ ⃟🇦🇱𓆪"
global.botName = "𓆩𝐍 ɪ ᴊ ᴊ 𝐔 𝐌 ᴅ ⃟🇦🇱𓆪"
global.botname = "𓆩𝐍 ɪ ᴊ ᴊ 𝐔 𝐌 ᴅ ⃟🇦🇱𓆪"
global.creatorName = "𓆩𝐍 ɪ ᴊ ᴊ 𝐔 ⃟🇦🇱𓆪"
global.author = "𓆩𝐍 ɪ ᴊ ᴊ 𝐔 ⃟🇦🇱𓆪"
global.footer = "©𓆩𝐍 ɪ ᴊ ᴊ 𝐔 𝐌 ᴅ ⃟🇦🇱𓆪"
global.version = "V1"
global.location = "India"

global.logo = "https://user37753.na.imgto.link/public/20261230/8abfae39b44b144bd9cb410c-aa4d1e9e-507d-4e84-8b65-2142d607de17-1-all-21113.avif"
global.banner = "https://user37753.na.imgto.link/public/20261230/8abfae39b44b144bd9cb410c-aa4d1e9e-507d-4e84-8b65-2142d607de17-1-all-21113.avif"
global.menuImages = ["https://user37753.na.imgto.link/public/20261230/8abfae39b44b144bd9cb410c-aa4d1e9e-507d-4e84-8b65-2142d607de17-1-all-21113.avif"]
global.channelJid = "120363412127089969@newsletter"
global.channelName = "𓆩𝐍 ɪ ᴊ ᴊ 𝐔 𝐌 ᴅ ⃟🇦🇱𓆪"

// Database OFF — bina database ke chalega, sessions/settings local disk par.
global.database = false
global.mongoUri = ""

global.prefa = ['.', '!', '#', '/', '@']
global.xprefix = '.'
global.status = false // false = self mode, true = public mode

global.link = "https://whatsapp.com/channel/0029VbDxWkGJpe8XlYuuZ23D"
global.wagc = "https://whatsapp.com/channel/0029VbDxWkGJpe8XlYuuZ23D"
global.thumbnail = "https://user37753.na.imgto.link/public/20261230/8abfae39b44b144bd9cb410c-aa4d1e9e-507d-4e84-8b65-2142d607de17-1-all-21113.avif"
global.packname = "𓆩𝐍 ɪ ᴊ ᴊ 𝐔 ⃟🇦🇱𓆪"
global.themeemoji = "💀"

global.autoRecording = false
global.autoTyping = false
global.autorecordtype = false
global.autoread = false
global.autobio = true
global.autoswview = false

global.mess = {
  wait: "⏳ 𓆩𝐍 ɪ ᴊ ᴊ 𝐔 𝐌 ᴅ ⃟🇦🇱𓆪 soch raha hai...",
  success: "✔️ Done — 𓆩𝐍 ɪ ᴊ ᴊ 𝐔 𝐌 ᴅ ⃟🇦🇱𓆪",
  on: "✔️ 𓆩𝐍 ɪ ᴊ ᴊ 𝐔 𝐌 ᴅ ⃟🇦🇱𓆪 ACTIVE",
  off: "❌ OFF",
  query: { text: "Text kahan hai?", link: "Link kahan hai?" },
  error: { fitur: "Sorry, is feature me error aaya. Dobara try karo ya owner se rabta karo." },
  only: {
    group: "Sorry, ye feature sirf group me chalti hai.",
    private: "Sorry, ye feature sirf private chat me chalti hai.",
    owner: "Aap owner nahi hain, is liye ye command use nahi kar sakte. Ye command sirf 𓆩𝐍 ɪ ᴊ ᴊ 𝐔 𝐌 ᴅ ⃟🇦🇱𓆪 ke owner ke liye hai.",
    premium: "👑 Ye premium command hai — premium lene ke liye owner se rabta karein.",
    admin: "Sorry, ye feature sirf group admins ke liye hai.",
    badmin: "Pehle bot ko group admin banao.",
  }
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log('\x1b[0;32m' + __filename + ' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})
