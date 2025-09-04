# Faucet Scheduler

Automatically requests USDC tokens from Circle's testnet faucet every 1 hour.

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Run the application:
```bash
npm start
```

The scheduler will run immediately and then every hour thereafter.

## Hosting Options

### Railway (Recommended)
1. Create account at [Railway](https://railway.app)
2. Connect your GitHub repository or deploy directly
3. Railway will auto-detect the Node.js app and deploy

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Deploy: `vercel --prod`
3. Note: Vercel has function timeout limits for free tier

### Docker
Build and run with Docker:
```bash
docker build -t faucet-scheduler .
docker run -d --name faucet-scheduler faucet-scheduler
```

### VPS/Server
1. Upload files to your server
2. Install Node.js 18+
3. Install dependencies: `npm install`
4. Use PM2 for process management:
```bash
npm install -g pm2
pm2 start index.js --name faucet-scheduler
pm2 save
pm2 startup
```

## Configuration

To modify the destination address or other parameters, edit the `FAUCET_CONFIG` object in `index.js`:

```javascript
const FAUCET_CONFIG = {
  // ... configuration options
  data: {
    variables: {
      input: {
        destinationAddress: "YOUR_ADDRESS_HERE",
        token: "USDC",
        blockchain: "ETH"
      }
    }
  }
};
```

## Monitoring

The application logs all requests and responses with timestamps. Check your hosting platform's logs to monitor activity.