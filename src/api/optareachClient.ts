import axios from 'axios';

const client = axios.create({
  baseURL: 'https://optareach.com/api/v1',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': process.env.OPTAREACH_API_KEY || '',
  },
});

export default client;