// Environment Configuration
import dotenv from 'dotenv';

dotenv.config();

export const Config = {
  baseUrl: process.env.BASE_URL ?? '',
  username: process.env.SF_USERNAME ?? '',
  password: process.env.SF_PASSWORD ?? '',
  headless: process.env.HEADLESS === 'true',
  timeout: Number(process.env.TIMEOUT ?? 30000),
};