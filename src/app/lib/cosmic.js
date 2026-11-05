import "server-only";
import { createBucketClient } from "@cosmicjs/sdk"

export const cosmic = createBucketClient({
    bucketSlug: process.env.COSMIC_BUCKET_SLUG,
    readKey: process.env.COSMIC_READ_KEY,
});