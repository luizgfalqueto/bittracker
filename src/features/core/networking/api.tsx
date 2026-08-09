import axios from 'axios';

const api_key = "CG-rTmbXSQNMX1gxWWpxaw9MGB7";

export const api = axios.create(
  {
    baseURL: "https://api.coingecko.com/api/v3/coins/bitcoin",
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
      'x-cg-demo-api-key': api_key
    },
  }
);