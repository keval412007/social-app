
# Super Social Universe

Super Social Universe is an all-in-one social media platform that combines the major functionalities of Instagram, WhatsApp, YouTube, Facebook, and X. It is built with a modern tech stack to provide a seamless and feature-rich user experience.

## Tech Stack

### Frontend

- **Framework:** Next.js (with App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **API Communication:** Axios
- **PWA Support:** Yes

### Backend

- **Framework:** Node.js + Express.js
- **Database:** MongoDB with Mongoose ORM
- **Real-time Communication:** Socket.io
- **Media Uploads:** Cloudinary
- **Authentication:** JWT
- **Voice/Video Calls:** WebRTC
- **AI Integrations:** Gemini or OpenAI API (optional)

## Features

- **Authentication:** Secure user registration, login, and session management.
- **User Profiles:** Customizable user profiles with followers, following, and more.
- **Feed System:** Create, share, and interact with posts in a dynamic feed.
- **Reels/Shorts:** Engaging short video content with likes, comments, and shares.
- **Chat System:** Real-time messaging with individuals and groups.
- **Notifications:** Instant updates on likes, comments, and other activities.
- **Explore & Search:** Discover new content, users, and trending topics.
- **Stories:** Share ephemeral moments with 24-hour photo and video stories.
- **Monetization:** Creator-focused features for monetization and fan engagement.
- **Admin Dashboard:** Comprehensive tools for platform management and moderation.
- **AI & Smart Features:** Enhance user experience with AI-powered functionalities.
- **UI/UX Enhancements:** Modern, responsive design with dark/light modes and more.

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB
- Cloudinary account

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/your-username/super-social-universe.git
   ```

2. **Navigate to the project directory:**

   ```bash
   cd super-social-universe
   ```

3. **Install server dependencies:**

   ```bash
   cd server
   npm install
   ```

4. **Install client dependencies:**

   ```bash
   cd ../client
   npm install
   ```

### Configuration

1. **Create a `.env` file in the `server` directory** and add the following environment variables:

   ```env
   PORT=5000
   MONGO_URI=your-mongodb-connection-string
   JWT_SECRET=your-jwt-secret
   CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
   CLOUDINARY_API_KEY=your-cloudinary-api-key
   CLOUDINARY_API_SECRET=your-cloudinary-api-secret
   ```

2. **Update the client-side configuration** in `client/src/lib/axios.js` with your server's API endpoint.

### Running the Application

1. **Start the backend server:**

   ```bash
   cd server
   npm start
   ```

2. **Start the frontend development server:**

   ```bash
   cd ../client
   npm run dev
   ```

## Deployment

### Frontend (Vercel)

1. **Push your code to a Git repository.**
2. **Import your repository on Vercel.**
3. **Configure the build settings:**
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
4. **Add your environment variables** in the Vercel project settings.
5. **Deploy!**

### Backend (Render)

1. **Create a new Web Service on Render.**
2. **Connect your Git repository.**
3. **Configure the build and start commands:**
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. **Add your environment variables** in the Render service settings.
5. **Deploy!**

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any bugs or feature requests.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
