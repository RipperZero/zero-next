import { FC } from "react";

import { TimeSection } from "../_internal/components/client/TimeSection";
import { getRenderTimestamp } from "../_internal/getRenderTimestamp";

type SSGPageProps = {
  /**
   * An object containing the [dynamic route parameters](https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes)
   * from the root segment down to that page.
   *
   * @see [Page Params → optional](https://nextjs.org/docs/app/api-reference/file-conventions/page#params-optional)
   */
  params: Promise<unknown>;
  /**
   * An object containing the search parameters of the current URL.
   *
   * @see [Layout Searchparams → optional](https://nextjs.org/docs/app/api-reference/file-conventions/page#searchparams-optional)
   */
  searchParams: Promise<unknown>;
};

// @see https://nextjs.org/docs/app/guides/migrating/app-router-migration#static-site-generation-getstaticprops
const SSGPage: FC<SSGPageProps> = async () => {
  const timestamp = await getRenderTimestamp("max");
  // #region hooks start
  // #endregion hooks end

  // #region useEffect functions start
  // #endregion useEffect functions end

  // #region logic functions start
  // #endregion logic functions end

  // #region render functions start
  return (
    <main>
      <TimeSection
        title="SSG"
        description="Fetched at build time and revalidated after 30 days."
        timestamp={timestamp}
      />
    </main>
  );
  // #endregion render functions end
};

export type { SSGPageProps };
export default SSGPage;
