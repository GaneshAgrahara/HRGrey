export const config = {
  baseUrl: process.env.GREYHR_BASE_URL || 'https://ctspl.greythr.com',
  username: process.env.GREYHR_USERNAME || '1741',
  password: process.env.GREYHR_PASSWORD || 'VeenaHemaBC*123!',
  headless: process.env.CI ? true : false,
  timeout: 30000,
};
