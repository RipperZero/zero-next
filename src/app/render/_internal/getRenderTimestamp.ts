import { cacheLife } from "next/cache";

import type { Result } from "@/shared/utils/createAxiosInstance";
import { getApiServerURL } from "@/shared/utils/envUtils";

/**
 * Returns a Unix timestamp in seconds for the SSG and ISR demos.
 * @param lifetime - The "max" cache profile for SSG or the ISR revalidation interval in seconds.
 */
export async function getRenderTimestamp(lifetime: "max" | 5 | 20) {
  "use cache";

  // The lifetime is part of the cache key, so each demo refreshes independently.
  if (lifetime === "max") {
    cacheLife("max");
  } else {
    cacheLife({ revalidate: lifetime });
  }

  // Ignore the committed local clock setting when Vercel supplies VERCEL_ENV.
  if (
    process.env.RENDER_TIMESTAMP_SOURCE === "local" &&
    !process.env.VERCEL_ENV
  ) {
    return Math.floor(Date.now() / 1000);
  }

  const res = await fetch(`${getApiServerURL()}/time/getTimestamp`);
  const body = (await res.json()) as Omit<Result<number>, "axios"> | undefined;
  return body?.data;
}
