<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# AR Campus Navigator

An augmented reality campus navigation application with AI-powered college search, providing detailed campus information, outdoor map-based routing, and immersive indoor AR navigation.

## 🎯 Features

- **AI-Powered College Search** - Search any college/university using Gemini API
- **Interactive Campus Maps** - Outdoor navigation with visual paths
- **Indoor AR Navigation** - Floor-by-floor building navigation with camera overlay
- **Voice Guidance** - Text-to-speech directions during AR navigation
- **Admin Panel** - Manage college data and navigation points
- **Navigation History** - Track and reload previous routes

## 🚀 Quick Start

**Prerequisites:** Node.js 16+

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set your Gemini API Key** in `.env.local`:
   ```env
   GEMINI_API_KEY=your-api-key-here
   ```
   Get your API key at: https://aistudio.google.com/app/apikey

3. **Run the app:**
   ```bash
   npm run dev
   ```
   
4. **Open browser:** http://localhost:3000

📖 **For detailed setup:** See [QUICK_START.md](QUICK_START.md)


## 🎓 College Search

### Acharya Institute of Technology (Featured)
- **Full navigation support** with 11 real campus images
- Predefined outdoor/indoor navigation points
- Complete AR navigation experience

### Other Colleges
- **AI-powered search** using Gemini API
- Automatic description generation
- Course information and details
- Note: Navigation features only available for Acharya Institute

## 📱 Usage

1. **Search Colleges** - Find any college/university
2. **View Details** - See images, courses, and information  
3. **Navigate Campus** - Explore outdoor maps and indoor floor plans (Acharya only)
4. **AR Experience** - Start immersive AR navigation with voice guidance

## Admin Access

The application includes a secure admin panel for managing campus data.

**Default Admin Credentials:**
- Email: `admin@acharya.edu`
- Password: `Admin@2024#Secure`

**Security Features:**
- Password-protected admin access
- Failed login attempt tracking (3 attempts max)
- 15-minute account lockout after failed attempts
- 1-hour session expiration
- Session verification on all admin routes

For detailed information, see [ADMIN_CREDENTIALS.md](ADMIN_CREDENTIALS.md)

**Note:** Change the default admin password in production via environment variables.

## 📚 Documentation

- [QUICK_START.md](QUICK_START.md) - Get started in 3 steps
- [GEMINI_API_SETUP.md](GEMINI_API_SETUP.md) - Detailed API configuration
- [ADMIN_CREDENTIALS.md](ADMIN_CREDENTIALS.md) - Admin access guide

## 🛠️ Tech Stack

- **Framework:** React 19.2 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **AI:** Google Gemini API (2.5 Flash + TTS)
- **Navigation:** Dijkstra's pathfinding algorithm

## 🔑 Environment Variables

Create a `.env.local` file:

```env
GEMINI_API_KEY=your-gemini-api-key
ADMIN_EMAIL=admin@acharya.edu
ADMIN_PASSWORD=Admin@2024#Secure
```

## 🌟 What's Preserved

All original Acharya Institute of Technology data remains intact:
- ✅ 11 campus images (`/images/ait*.jpg`)
- ✅ Navigation points and paths
- ✅ Indoor/outdoor maps
- ✅ AR navigation features
- ✅ Voice-guided directions
