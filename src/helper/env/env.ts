import * as dotenv from 'dotenv';

export const getEnv = () => {
  return dotenv.config({
    override: true,
    path: `src/helper/env/.env.prod`
  });
};