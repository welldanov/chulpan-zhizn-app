import axios from 'axios';

export const serverInstance = axios.create({
  baseURL: 'https://чулпан-жизнь.рф/api/',
});
