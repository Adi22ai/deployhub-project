# DeployHub - Self-Hosted CI/CD Platform

A modern, self-hosted CI/CD platform that allows you to deploy applications on your own hardware with real-time monitoring and management.

## 🚀 Features

- **Real-time Deployment**: Deploy applications with live logs and status updates
- **Multi-Agent Support**: Connect multiple devices as deployment agents
- **Modern UI**: Beautiful, responsive dashboard with real-time updates
- **Authentication**: Secure user authentication and authorization
- **Environment Management**: Configure environment variables for deployments
- **GitHub Integration**: Deploy directly from GitHub repositories
- **Health Monitoring**: Monitor agent status and deployment health
- **WebSocket Communication**: Real-time updates and notifications

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Web Client    │    │   DeployHub     │    │   Agent(s)      │
│   (React)       │◄──►│   Server        │◄──►│   (Node.js)     │
│   Port: 5173    │    │   Port: 4000    │    │   Various       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Git
- A GitHub repository to deploy

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd deployhub-project
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install

# Install agent dependencies
cd ../agent
npm install

# Install web client dependencies
cd ../web
npm install
```

### 3. Environment Setup

Create a `.env` file in the server directory:

```bash
cd server
cp .env.example .env
```

Edit the `.env` file:

```env
NODE_ENV=development
PORT=4000
SERVER_URL=http://localhost:4000
```

## 🚀 Running the Application

### Option 1: Run All Services (Recommended)

```bash
# From the root directory
npm run dev
```

### Option 2: Run Services Individually

**Terminal 1 - Start the Server:**
```bash
cd server
npm start
```

**Terminal 2 - Start the Agent:**
```bash
cd agent
npm start
```

**Terminal 3 - Start the Web Client:**
```bash
cd web
npm run dev
```

## 🌐 Access the Application

- **Web Dashboard**: http://localhost:5173
- **Server API**: http://localhost:4000
- **Health Check**: http://localhost:4000/health

## 📖 Usage

### 1. First Time Setup

1. Open http://localhost:5173 in your browser
2. Create an account or sign in
3. The agent should automatically connect (you'll see it in the "Connected Agents" section)

### 2. Deploy an Application

1. Enter a GitHub repository URL (e.g., `https://github.com/username/repo`)
2. Select an online agent
3. Click "Deploy"
4. Monitor the deployment in real-time

### 3. Manage Deployments

- View all deployments and their status
- Start, stop, or restart deployments
- Configure environment variables
- View deployment logs
- Delete deployments

## 🔧 Configuration

### Agent Configuration

Set environment variables for the agent:

```bash
export SERVER_URL=http://localhost:4000
export AGENT_NAME="My Development Machine"
export AGENT_ID="unique-agent-id"
```

### Server Configuration

Configure the server in `server/.env`:

```env
NODE_ENV=production
PORT=4000
CORS_ORIGIN=https://yourdomain.com
```

## 🐛 Troubleshooting

### Common Issues

**1. Agent Not Connecting**
- Check if the server is running on port 4000
- Verify the SERVER_URL environment variable
- Check firewall settings

**2. Deployment Fails**
- Ensure the repository URL is correct and public
- Check if the agent has git installed
- Verify the repository has the required files (package.json, etc.)

**3. Web Client Not Loading**
- Ensure the web client is running on port 5173
- Check browser console for errors
- Verify the server is accessible

### Logs

- **Server logs**: Check the terminal where you started the server
- **Agent logs**: Check the terminal where you started the agent
- **Web client logs**: Check browser developer console

## 🔒 Security

- All API endpoints require authentication
- Tokens expire after 24 hours
- CORS is configured for development and production
- Environment variables are not logged

## 🚀 Production Deployment

### 1. Build the Web Client

```bash
cd web
npm run build
```

### 2. Configure Environment

```bash
# server/.env
NODE_ENV=production
PORT=4000
CORS_ORIGIN=https://yourdomain.com
```

### 3. Use PM2 for Process Management

```bash
# Install PM2 globally
npm install -g pm2

# Start server
cd server
pm2 start src/index.js --name "deployhub-server"

# Start agent
cd ../agent
pm2 start index.js --name "deployhub-agent"

# Save PM2 configuration
pm2 save
pm2 startup
```

## 📊 Monitoring

- **Health Check**: GET /health
- **Agent Status**: Real-time agent monitoring
- **Deployment Logs**: Live deployment logs
- **System Metrics**: CPU, memory, and disk usage

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues:

1. Check the troubleshooting section
2. Review the logs
3. Create an issue on GitHub
4. Check the documentation

## 🔄 Updates

To update DeployHub:

1. Pull the latest changes
2. Run `npm install` in each directory
3. Restart the services
4. Check the changelog for breaking changes

---

**Happy Deploying! 🚀**