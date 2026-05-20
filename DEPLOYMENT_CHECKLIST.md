# 🚀 Smart Leads Dashboard - Deployment Checklist

This checklist will guide you through deploying the Smart Leads Dashboard to production.

---

## Phase 1: Pre-Deployment Setup

### 1.1 MongoDB Atlas Setup (Free Tier)
- [ ] Create account at https://www.mongodb.com/cloud/atlas
- [ ] Create a new cluster (M0 free tier)
- [ ] Create database user with username and password
- [ ] Whitelist IP addresses:
  - For development: `0.0.0.0/0`
  - For production: Add your server/VPS IP
- [ ] Get connection string from: Connect > Connect your application
- [ ] Test connection locally using MongoDB Compass

### 1.2 Environment Variables
- [ ] Copy `.env.example` to `.env`
- [ ] Update `MONGODB_URI` with your Atlas connection string
- [ ] Generate a strong `JWT_SECRET` (use: `openssl rand -base64 32`)
- [ ] Set `NODE_ENV=production`
- [ ] Set `PORT=5000`

---

## Phase 2: Choose Deployment Method

### Option A: Docker Deployment (Recommended for Testing)

#### 2A.1 Prerequisites
- [ ] Docker installed on your machine
- [ ] Docker Compose installed

#### 2A.2 Deploy
```bash
# Navigate to project root
cd ServiceHive_Assignment

# Build and start containers
docker compose up --build -d

# Check logs
docker compose logs -f

# Access application
# Frontend: http://localhost
# Backend: http://localhost:5000
# Health Check: http://localhost:5000/health
```

#### 2A.3 Verify
- [ ] Frontend loads at http://localhost
- [ ] Can register a new user
- [ ] Can login with registered user
- [ ] Can create leads
- [ ] Can filter and paginate leads
- [ ] Can export CSV
- [ ] Dark mode works

---

### Option B: Cloud Deployment (Render + Vercel)

#### 2B.1 Backend Deployment (Render)

##### Prerequisites
- [ ] GitHub account
- [ ] Render account (free tier available)
- [ ] Code pushed to GitHub repository

##### Steps
1. **Create Render Project**
   - [ ] Log in to https://render.com
   - [ ] Click "New +" > "Web Service"
   - [ ] Connect your GitHub repository
   - [ ] Set root directory: `backend`
   - [ ] Build command: `npm run build`
   - [ ] Start command: `npm start`
   - [ ] Node version: `18`

2. **Environment Variables**
   - [ ] `PORT=5000`
   - [ ] `NODE_ENV=production`
   - [ ] `MONGODB_URI=<your-atlas-connection-string>`
   - [ ] `JWT_SECRET=<your-secret>`
   - [ ] `JWT_EXPIRES_IN=1d`

3. **Deploy**
   - [ ] Click "Create Web Service"
   - [ ] Wait for deployment to complete
   - [ ] Copy the backend URL (e.g., `https://smart-leads-api.onrender.com`)

#### 2B.2 Frontend Deployment (Vercel)

##### Prerequisites
- [ ] Vercel account (free)
- [ ] Backend URL from Render

##### Steps
1. **Create Vercel Project**
   - [ ] Log in to https://vercel.com
   - [ ] Click "Add New..." > "Project"
   - [ ] Import your GitHub repository
   - [ ] Set root directory: `frontend`
   - [ ] Build command: `npm run build`
   - [ ] Output directory: `dist`

2. **Environment Variables**
   - [ ] `VITE_API_URL=<your-render-backend-url>`

3. **Update Vite Config**
   - [ ] Edit `frontend/vite.config.ts`
   - [ ] Comment out or remove the proxy configuration for production
   - [ ] The frontend will use `VITE_API_URL` environment variable

4. **Deploy**
   - [ ] Click "Deploy"
   - [ ] Wait for deployment to complete
   - [ ] Copy the frontend URL

#### 2B.3 Update Frontend API Configuration
- [ ] Edit `frontend/src/services/api.ts`
- [ ] Update `baseURL` to use environment variable:
```typescript
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});
```

#### 2B.4 Verify
- [ ] Frontend loads at Vercel URL
- [ ] Can register/login
- [ ] API calls work (check browser console)
- [ ] All features functional

---

### Option C: VPS Deployment (Ubuntu)

#### 2C.1 Server Setup
- [ ] Purchase VPS (DigitalOcean, Linode, AWS EC2)
- [ ] SSH into server: `ssh root@your-server-ip`
- [ ] Update system: `sudo apt update && sudo apt upgrade -y`

#### 2C.2 Install Dependencies
```bash
# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt update
sudo apt install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod

# Install Nginx
sudo apt install -y nginx

# Install PM2 (process manager)
sudo npm install -g pm2
```

#### 2C.3 Clone Repository
```bash
cd /var/www
sudo git clone <your-repo-url> smart-leads
cd smart-leads
```

#### 2C.4 Deploy Backend
```bash
cd backend
npm install
npm run build

# Create .env file
sudo nano .env
# Add your environment variables

# Start with PM2
pm2 start dist/server.js --name smart-leads-api
pm2 save
pm2 startup
```

#### 2C.5 Deploy Frontend
```bash
cd /var/www/smart-leads/frontend
npm install
npm run build
```

#### 2C.6 Configure Nginx
```bash
sudo nano /etc/nginx/sites-available/smart-leads
```

Add this configuration:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Frontend
    location / {
        root /var/www/smart-leads/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/smart-leads /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 2C.7 SSL Certificate (Let's Encrypt)
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

#### 2C.8 Verify
- [ ] Site loads at http://your-domain.com
- [ ] HTTPS works
- [ ] All features functional

---

## Phase 3: Post-Deployment

### 3.1 Testing
- [ ] Register new user (Admin role)
- [ ] Register new user (Sales role)
- [ ] Test login for both roles
- [ ] Create multiple leads
- [ ] Test filtering by status
- [ ] Test filtering by source
- [ ] Test search functionality
- [ ] Test pagination
- [ ] Test CSV export
- [ ] Test dark mode toggle
- [ ] Verify RBAC (Sales cannot delete leads)
- [ ] Test logout

### 3.2 Security
- [ ] Change default JWT_SECRET to strong random value
- [ ] Enable CORS for specific domains only
- [ ] Set up rate limiting (consider using express-rate-limit)
- [ ] Enable HTTPS (SSL/TLS)
- [ ] Review MongoDB Atlas whitelist
- [ ] Set up database backups
- [ ] Monitor logs for suspicious activity

### 3.3 Monitoring
- [ ] Set up application monitoring (Sentry, LogRocket, etc.)
- [ ] Configure error tracking
- [ ] Set up uptime monitoring (UptimeRobot, Pingdom)
- [ ] Monitor database performance
- [ ] Set up alerts for downtime

### 3.4 Backup Strategy
- [ ] Configure MongoDB Atlas automated backups
- [ ] Test backup restoration
- [ ] Document backup process
- [ ] Set up disaster recovery plan

---

## Phase 4: Documentation

### 4.1 Update README
- [ ] Add live deployment URL
- [ ] Update environment variable examples
- [ ] Add deployment-specific notes
- [ ] Document any custom configurations

### 4.2 Team Handoff
- [ ] Create deployment guide PDF
- [ ] Document admin credentials
- [ ] Provide API documentation link
- [ ] Share Postman collection
- [ ] Document troubleshooting steps

---

## Troubleshooting

### Common Issues

**Issue: MongoDB Connection Failed (ECONNREFUSED 127.0.0.1:27017)**
- **Root Cause**: Application is trying to connect to local MongoDB instead of MongoDB Atlas
- **Solution**: You MUST use MongoDB Atlas for cloud deployment (Render, Railway, Vercel)
- **Steps**:
  1. Create MongoDB Atlas account: https://www.mongodb.com/cloud/atlas
  2. Create a new cluster (M0 free tier)
  3. Create database user with username and password
  4. Whitelist IP addresses (0.0.0.0/0 for development)
  5. Get connection string from: Connect > Connect your application
  6. Update `MONGODB_URI` environment variable in Render/Railway:
     ```
     MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/smart-leads?retryWrites=true&w=majority
     ```
  7. Redeploy the application

**Issue: MongoDB Connection Failed (General)**
- Check MONGODB_URI is correct
- Verify IP whitelist in MongoDB Atlas
- Check network connectivity
- Review MongoDB Atlas logs

**Issue: Frontend Cannot Connect to Backend**
- Verify backend is running
- Check CORS configuration
- Verify API URL in environment variables
- Check browser console for errors

**Issue: JWT Token Expired**
- Check JWT_EXPIRES_IN setting
- Verify system time is correct
- Check JWT_SECRET matches between restarts

**Issue: Docker Containers Won't Start**
- Check Docker is running: `docker ps`
- Review logs: `docker compose logs`
- Verify no port conflicts
- Check environment variables

---

## Support Resources

- **MongoDB Atlas Docs**: https://docs.atlas.mongodb.com
- **Render Docs**: https://render.com/docs
- **Vercel Docs**: https://vercel.com/docs
- **Docker Docs**: https://docs.docker.com
- **Nginx Docs**: https://nginx.org/en/docs

---

## Quick Reference Commands

### Docker
```bash
docker compose up --build -d    # Build and start
docker compose down            # Stop and remove
docker compose logs -f          # View logs
docker compose ps              # List containers
```

### PM2
```bash
pm2 list                       # List processes
pm2 logs smart-leads-api       # View logs
pm2 restart smart-leads-api    # Restart
pm2 stop smart-leads-api       # Stop
pm2 delete smart-leads-api     # Remove
```

### Nginx
```bash
sudo nginx -t                  # Test configuration
sudo systemctl restart nginx   # Restart
sudo systemctl status nginx    # Check status
```

---

**Deployment Status**: Ready to deploy
**Estimated Deployment Time**: 30-60 minutes
**Difficulty Level**: Intermediate
