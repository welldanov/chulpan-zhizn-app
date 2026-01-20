import axios from 'axios';

export const mailApi = axios.create({
  baseURL: 'https://чулпан-жизнь.рф/api/',
  headers: {
    'Content-Type': 'application/json',
  },
});
