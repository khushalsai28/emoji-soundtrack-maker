# Emoji Soundtrack Maker 🎵

A React application that generates music playlists based on emojis using Google's Gemini AI.

## Features

- **Emoji-to-Music Translation**: Convert emojis into curated music playlists
- **AI-Powered Recommendations**: Uses Google Gemini AI for intelligent music selection
- **Genre & Mood Preferences**: Customize playlists with genre and mood filters
- **Real-time Generation**: Get instant playlist suggestions
- **Modern UI**: Built with React, TypeScript, and Tailwind CSS

## Gemini API Integration

This project integrates Google's Gemini AI API for intelligent playlist generation:

### Setup Instructions

1. **Get a Gemini API Key**:
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the API key for configuration

2. **Configure the API Key**:
   - Open `gemini-backend.ts`
   - Replace `YOUR_GEMINI_API_KEY_HERE` with your actual API key
   - **Important**: Never commit your actual API key to version control

3. **Environment Variables** (Recommended):
   ```bash
   # Create a .env file
   VITE_GEMINI_API_KEY=your_actual_api_key_here
   ```

### Integration Details

The Gemini integration includes:

- **`gemini-backend.ts`**: Core integration file with playlist generation logic
- **`@google/generative-ai`**: Google's official Gemini SDK
- **Type Safety**: Full TypeScript interfaces for requests and responses
- **Error Handling**: Comprehensive error management and fallbacks
- **Sample Data**: Built-in sample playlists for testing

### API Features

- **Playlist Generation**: `generatePlaylistFromEmojis(request)`
- **API Validation**: `validateApiKey()`
- **Sample Data**: `getSamplePlaylist()`
- **Configurable Settings**: Genre preferences, mood settings, and song counts

## Project Setup

### Prerequisites

- Node.js & npm - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- A Gemini API key from Google AI Studio

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd emoji-soundtrack-maker

# Install dependencies
npm install

# Set up environment variables
echo "VITE_GEMINI_API_KEY=your_api_key_here" > .env

# Start development server
npm run dev
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technologies Used

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui components
- **AI Integration**: Google Gemini AI API
- **State Management**: React hooks
- **Build Tool**: Vite
- **Deployment**: Vercel

## Deployment

### Vercel Deployment

1. **Connect to Vercel**:
   - Push your code to GitHub
   - Connect your GitHub repository to Vercel
   - Configure environment variables in Vercel dashboard

2. **Environment Variables** (Required for production):
   ```
   VITE_GEMINI_API_KEY=your_production_api_key
   ```

3. **Deploy**:
   - Vercel will automatically deploy on push to main branch
   - Monitor deployment status in Vercel dashboard

### Manual Deployment

```bash
# Build the project
npm run build

# Deploy the dist folder to your hosting service
```

## Usage

1. **Enter Emojis**: Input emojis that represent your desired music vibe
2. **Set Preferences**: Optionally select genre and mood preferences
3. **Generate Playlist**: Click generate to get AI-powered music recommendations
4. **Enjoy**: Browse through the curated playlist based on your emoji input

## Development

### Project Structure

```
emoji-soundtrack-maker/
├── src/
│   ├── components/     # React components
│   ├── hooks/         # Custom React hooks
│   ├── lib/           # Utility functions
│   └── pages/         # Page components
├── gemini-backend.ts  # Gemini AI integration
├── package.json       # Dependencies and scripts
└── README.md         # This file
```

### Adding New Features

1. **Extend Gemini Integration**: Modify `gemini-backend.ts` to add new AI capabilities
2. **UI Components**: Add new components in `src/components/`
3. **Styling**: Use Tailwind CSS classes and shadcn/ui components
4. **Type Safety**: Maintain TypeScript interfaces for all data structures

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Ensure all tests pass
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Check the [Issues](../../issues) section
- Review the Gemini API documentation
- Ensure your API key is properly configured
