const cron = require('node-cron');
const axios = require('axios');

const FAUCET_CONFIG = {
  url: 'https://faucet.circle.com/api/graphql',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImI4YWFlY2U3LWJlM2YtNDFjMC05ZWQ5LTAxMWNhNmNjZTg0NyIsImlhdCI6MTc1NjkwMjEyOSwiZXhwIjoxNzY0Njc4MTI5fQ.6dbSx6sEhNMpIJf3C20v_bBPABpii1MvccxGg_59XBA',
    'Cookie': '__cf_bm=kJx9Lg3yjd.HVtcIdPV.NsB6bYc.c2zPNcg7yBoxyao-1756992867-1.0.1.1-ZezZxl5SD.KIx_mzp_Vf8hVtD1_bnLFHPy52OXLge6eUFqpcejfx5Vhl_WNN3jBlsSwlWiYpREwuM4GbMUSTNvdh8hKfYkxUN33IpMxpbZ0; _cfuvid=Hr5XXSne72XXdxy.SSIyzh78zHVDczbwBoX6vNqVFDE-1756992867052-0.0.1.1-604800000'
  },
  data: {
    operationName: "RequestToken",
    variables: {
      input: {
        destinationAddress: "0x06e70f295B6337c213DDe82D13cc198027687A7B",
        token: "USDC",
        blockchain: "ETH"
      }
    },
    query: "mutation RequestToken($input: RequestTokenInput!) {\n  requestToken(input: $input) {\n    ...RequestTokenResponseInfo\n    __typename\n  }\n}\n\nfragment RequestTokenResponseInfo on RequestTokenResponse {\n  amount\n  blockchain\n  contractAddress\n  currency\n  destinationAddress\n  explorerLink\n  hash\n  status\n  __typename\n}"
  }
};

async function requestFaucetTokens() {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] Requesting faucet tokens...`);
  
  try {
    const response = await axios.post(FAUCET_CONFIG.url, FAUCET_CONFIG.data, {
      headers: FAUCET_CONFIG.headers,
      timeout: 30000
    });
    
    console.log(`[${timestamp}] Success:`, response.data);
    
    if (response.data.data && response.data.data.requestToken) {
      const tokenInfo = response.data.data.requestToken;
      console.log(`[${timestamp}] Token request details:`);
      console.log(`  - Amount: ${tokenInfo.amount}`);
      console.log(`  - Status: ${tokenInfo.status}`);
      console.log(`  - Hash: ${tokenInfo.hash}`);
      console.log(`  - Explorer: ${tokenInfo.explorerLink}`);
    }
  } catch (error) {
    console.error(`[${timestamp}] Error requesting tokens:`, {
      message: error.message,
      status: error.response && error.response.status,
      data: error.response && error.response.data
    });
  }
}

// Run immediately on startup
console.log('Faucet Scheduler started');
console.log('Next execution times:');
requestFaucetTokens();

// Schedule to run every 1 hour
const task = cron.schedule('0 * * * *', () => {
  requestFaucetTokens();
}, {
  scheduled: true,
  timezone: "UTC"
});

console.log('Scheduled to run every 1 hour');

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down gracefully...');
  task.stop();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\nReceived SIGTERM, shutting down...');
  task.stop();
  process.exit(0);
});