# GPU Monitor Frontend

React frontend for the GPU Job Monitoring Dashboard built with TypeScript, Material-UI, and Socket.IO.

## Features

- 📊 Real-time job monitoring dashboard
- 🚀 Job submission with file upload
- 💰 GPU pricing display
- 🔄 Live status updates via WebSockets
- 📱 Responsive Material-UI design
- 🌙 Modern UI with cards and tables

## Deployment on Vercel

### Prerequisites
1. Backend deployed on Render (or other service)
2. GitHub repository
3. Vercel account

### Environment Variables
Set these environment variables in Vercel:

```bash
REACT_APP_ENV=production
REACT_APP_API_URL=https://your-backend-domain.render.com
REACT_APP_SOCKET_URL=https://your-backend-domain.render.com
```

### Deployment Steps
1. Push this repository to GitHub
2. Import project in Vercel
3. Connect your GitHub repository
4. Add environment variables
5. Deploy

### Build Configuration
Vercel will automatically:
- Install dependencies with `npm install`
- Build the project with `npm run build`
- Serve the static files from the `build` directory

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` file:
   ```bash
   cp .env.example .env.local
   ```

3. Update `.env.local` with your backend URL

4. Run development server:
   ```bash
   npm start
   ```

5. Open http://localhost:3000

## Configuration

The app uses environment-based configuration:
- Development: Connects to localhost:5001
- Production: Uses environment variables for backend URL

## Features Overview

### Dashboard Stats
- Total jobs count
- Running jobs count  
- Pending jobs count
- Available GPU types

### Job Management
- Submit new jobs with model type and GPU selection
- File upload support for datasets/models
- Real-time status updates
- Stop running jobs

### GPU Pricing
- Live pricing information
- Memory and compute specifications
- Cost calculations

## Tech Stack

- **React 18** with TypeScript
- **Material-UI (MUI)** for components
- **Socket.IO Client** for real-time updates
- **Axios** for HTTP requests
- **Recharts** for potential future analytics
