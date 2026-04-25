# HireUp - One Click Startup Guide

## Quick Start

### Windows (Recommended)
Double-click **`StartApp.bat`** in the main folder to start both frontend and backend servers automatically.

### PowerShell
Run the PowerShell script (requires unrestricted execution policy):
```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
.\StartApp.ps1
```

### Manual Start (npm)
From the project root:
```bash
npm start
```

## What Happens

The startup script will:
1. Check if npm is installed
2. Install frontend dependencies (if needed)
3. Install backend dependencies (if needed)
4. Start both servers in parallel

## Access the App

- **Frontend**: http://localhost:8080
- **Backend API**: http://localhost:5000/api

## Server Details

- **Frontend**: Vite dev server with hot module reloading (HMR)
- **Backend**: Express API with in-memory job/application storage

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "npm is not installed" | Install Node.js from https://nodejs.org |
| Port 8080 already in use | Stop the other application using port 8080 |
| Port 5000 already in use | Stop the other application using port 5000 |
| Dependencies won't install | Delete `node_modules` and `node_modules` in `server/` folder, then try again |

## Environment Setup

Make sure `.env` file exists in the root with:
```
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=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
```

## Stop the App

Press **Ctrl+C** in the terminal where the app is running.
