# Deploying to Kamatera VPS

To move your Windows XP Simulator from Replit to Kamatera, follow these steps:

## 1. Prepare Your Code
Download your code from Replit as a ZIP file or push it to a GitHub repository.

## 2. Set Up Your Kamatera Server
1. Log in to your Kamatera console and create a new server.
2. Choose **Ubuntu 22.04 LTS** as your operating system.
3. Select a configuration with at least **2GB RAM**.

## 3. Server Installation
SSH into your server and run the following commands:

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js (Version 20+)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install Git
sudo apt install -y git
```

## 4. Deploy the Application
```bash
# Clone your project
git clone <your-repo-url>
cd <your-project-folder>

# Install dependencies
npm install

# Build the project
npm run build
```

## 5. Set Up Database
Since this project uses PostgreSQL, you'll need to either:
1. Install PostgreSQL on your VPS: `sudo apt install postgresql`
2. Or use a managed database service like Neon (similar to what Replit uses).

Set your `DATABASE_URL` in a `.env` file:
```bash
echo "DATABASE_URL=your_postgresql_connection_string" > .env
```

## 6. Run with PM2
To keep the app running forever:
```bash
sudo npm install -g pm2
pm2 start dist/index.js --name "windows-xp-sim"
pm2 save
pm2 startup
```

## 7. Configure Nginx (Optional but Recommended)
Install Nginx to serve your app on port 80:
```bash
sudo apt install -y nginx
```
Create a config file `/etc/nginx/sites-available/xp-sim`:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```
Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/xp-sim /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```
