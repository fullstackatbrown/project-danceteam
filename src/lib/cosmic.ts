// Simple module to create a Cosmic client using environment variables for the bucket slug and API keys.

import { createBucketClient } from '@cosmicjs/sdk';

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG! || '',
  readKey: process.env.COSMIC_READ_KEY! || '',
  writeKey: process.env.COSMIC_WRITE_KEY! || '',
});