/**
 * Global Configuration for WhatsApp MD Bot
 */

module.exports = {
    // Bot Owner Configuration
    ownerNumber: ['2349160988166'], // Add your number without + or spaces (e.g., 919876543210)
    ownerName: ['Avengers'], // Owner names corresponding to ownerNumber array
    
    // Bot Configuration
    botName: 'Avengers',
    prefix: '.',
    sessionName: 'session',
    sessionID: process.env.SESSION_ID || 'KnightBot!H4sIAAAAAAAAA5VUXbOiOBD9K1N5vdYIiIBW3apRRMRP/ATZmocAAaMQIAkoTvnft/DOnTsPu7N335JO6vTpPqf7ByAZZmiGatD/AXKKK8hRc+R1jkAfDMsoQhS0QAg5BH1grsr5MKxviMiTaupZXeSc4L2QbpubZ67otGDq3iETa2csXsGjBfLST3DwB0A8idW1He3Vmxu7m5231aqY8unJul+IfwmloaGt5l50vxLjFTwaRIgpJrGRn1CKKExmqLYhpp+jX896gifvjjW/29fp3SxkSYfegRZRYkjJMoRmJ5X8cyKY8efoZy6jRyeWBUODy/GLVCeOH0vHUJtEHr6xnTQKz5ZYh3YneKPPcExQaIWIcMzrT/cdD9uaoJ2T6TXIxrL0cg43LydRYqp9Ns+KsDrt7suzN5ubzieJV2vHZ1g2Kr7qbLN0PI3UbKNW88FMMVfRxZBm4e2uddqpe/yduE3fvXL5P30vRoF7cjPf5pMX+RgvagRTxWMdcSrzEXwpepfk7kZBlDrsc/T364OSwSzR2wjCTdlWlOVIGFsv18OYy7ewXu/NeH+UdUcXPuhDXtI/sWwL7mRQ3Texmly7lhivLFIFthXiqBNDQ2nProth2p3VFVH03kg6dFzTciXbPuejy2S8E9HY8PZKd3RH42h93ovypPDi6+uzoguqrRD0xUcLUBRjxinkOCPPmCC0AAyrLQoo4s/2gpzgoDwStj5KPWfvLcrLyh7v8a7OuNI2BbEbWeZJnJ5OzvoVtEBOswAxhsIJZjyj9QIxBmPEQP+v7y1A0I2/Cdek64gtEGHK+J6UeZLB8F3V90cYBFlJ+LYmgd4cEAV94SOMOMckZk0fSwJpcMIV0k+QM9CPYMLQrwoRRSHoc1qiX1OrZ2HT+M1EG7j2rAdaIH0KgkPQB1JH7omK0NM0UVH64jf29drAwjz/ShAHLUBg8xvoGeGI8C8BRZBn9AtmX3wYXEALJE8cURDlriSqarfTFRSpL35r4o9fFTQJQ8QhTliDtsToOhuMjMUOkV5smgMjHujxAHxU/G6dN2mCjd9LzAtji2TpHHb+9qYtb2joXhjqBE5PunurS6kUmXwQXv8BpBlmRbejLFGLMFjyUgmGnkZXvNeWhdWVuGPcpotoiLeCRnu1vggmaTX3b9I5upDNPZqSvTrx7XmnuPDCHtRDlUwi9TyKX5tsIapwgH5PFvi9FWft0lerVWy67bMg6K7dTebFbXuUZl1andNCuOmHKjmlA1e5b7HlOPl4m9VTomt7mxO6nd1o9zTbYvG+dUOzxvGbqZ9DlfxcZvhpt0bL5hph9NwNPzX7T23fiDcWFB6t3zB+bpt/mdihazhtb5PP56Pp7pDsJYFFo8CND935hHfGVcikXT4vi2I1DsHj8b0F8gTyKKMp6AOW+hC0AM3KxtAWibI/ZNL1hWXEsdWUnUDGBx9DssMpYhymOeiLaq+raJIoSY+/AezWMjNaBwAA', //Paste your session here 
    newsletterJid: '120363161513685998@newsletter', // Newsletter JID for menu forwarding
    updateZipUrl: 'https://github.com/mruniquehacker/KnightBot-Mini/archive/refs/heads/main.zip', // URL to latest code zip for .update command
    
        // Sticker Configuration
        packname: 'Avengers',
    
        // Bot Behavior
        selfMode: false, // Private mode - only owner can use commands
        autoRead: false,
        autoTyping: false,
        autoBio: false,
        autoSticker: false,
        autoReact: false,
        autoReactMode: 'bot',
        autoDownload: false,
        
        // Group Settings Defaults
        defaultGroupSettings: {
          antilink: false,
          antilinkAction: 'delete', // 'delete', 'kick', 'warn'
          antitag: false,
          antitagAction: 'delete',
          antiall: false, // Owner only - blocks all messages from non-admins
          antiviewonce: false,
          antibot: false,
          antibotAction: 'warn', // 'warn' | 'kick'
          anticall: false, // Anti-call feature
          antigroupmention: false, // Anti-group mention feature
          antigroupmentionAction: 'delete', // 'delete', 'kick'
          antigroupstatus: false, // Block group status posts
          antigroupstatusAction: 'delete', // 'delete', 'kick'
          antisticker: false, // Stickers not allowed in group
          antistickerAction: 'delete', // 'delete', 'kick'
          antibadword: false, // Block bad words in group
          antibadwordAction: 'delete', // 'delete', 'kick', 'warn'
          welcome: false,
          welcomeMessage: '╭╼━≪•𝙽𝙴𝚆 𝙼𝙴𝙼𝙱𝙴𝚁•≫━╾╮\n┃𝚆𝙴𝙻𝙲𝙾𝙼𝙴: @user 👋\n┃Member count: #memberCount\n┃𝚃𝙸𝙼𝙴: time⏰\n╰━━━━━━━━━━━━━━━╯\n\n*@user* Welcome to *@group*! 🎉\n*Group 𝙳𝙴𝚂𝙲𝚁𝙸𝙿𝚃𝙸𝙾𝙽*\ngroupDesc\n\n> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ botName*',
          goodbye: false,
          goodbyeMessage: 'Goodbye @user 👋 We will never miss you!',
          antiSpam: false,
          antiSpamAction: 'warn', // 'warn' | 'kick'
          antidelete: false,
          detect: false,
          chatbot: false,
          suppress: false, // Members get no command reply; owner and admins still can
          autosticker: false // Auto-convert images/videos to stickers
        },
    
    // API Keys (add your own)
    apiKeys: {
      // Add API keys here if needed
      openai: '',
      deepai: '',
      remove_bg: '',
      telegram: '8834454929:AAFObZTD28Aa4w7fh3FbpPcZyPlPIkyi5ew' // @BotFather token — required for .tg / .tgsticker
    },
    
    // KnightBot Mini media API (song/video/tiktok/facebook downloaders)
    // Optional backup host via YT_API_FALLBACK_URL (none by default)
    mediaApiUrl: (process.env.YT_API_URL || 'https://knightbotapi.stream').replace(/\/$/, ''),
    mediaApiFallbackUrl: (process.env.YT_API_FALLBACK_URL || '').replace(/\/$/, ''),
    mediaApiKey: process.env.YT_API_KEY || process.env.KNIGHT_API_KEY || 'knight',
    // KnightBot public API (reactions GIFs, etc.)
    knightApiUrl: (process.env.KNIGHT_API_URL || 'https://knightbotapi.stream').replace(/\/$/, ''),
    knightApiKey: process.env.KNIGHT_API_KEY || 'knight',
    princeApiUrl: (process.env.PRINCE_API_URL || 'https://api.princetechn.com').replace(/\/$/, ''),
    princeApiKey: process.env.PRINCE_API_KEY || 'prince',

    // Message Configuration
    messages: {
      wait: '⏳ Please wait...',
      success: '✅ Success!',
      error: '❌ Error occurred!',
      ownerOnly: '👑 This command is only for bot owner!',
      adminOnly: '🛡️ This command is only for group admins!',
      groupOnly: '👥 This command can only be used in groups!',
      privateOnly: '💬 This command can only be used in private chat!',
      botAdminNeeded: '🤖 Bot needs to be admin to execute this command!',
      invalidCommand: '❓ Invalid command! Type .menu for help'
    },
    
    // Timezone
    timezone: 'Asia/Kolkata',
    
    // Limits
    maxWarnings: 3,
    
    // Social Links (optional)
    social: {
      github: 'https://github.com/mruniquehacker',
      instagram: 'https://instagram.com/kngightbotmd',
      youtube: 'http://youtube.com/@mr_unique_hacker'
    }
};
  
