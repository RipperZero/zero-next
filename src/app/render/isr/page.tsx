import { FC } from "react";

import { TimeSection } from "../_internal/components/client/TimeSection";
import { getRenderTimestamp } from "../_internal/getRenderTimestamp";

type ISRPageProps = {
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

// @see https://nextjs.org/docs/app/guides/migrating/app-router-migration#incremental-static-regeneration-getstaticprops-with-revalidate
const ISRPage: FC<ISRPageProps> = async () => {
  const timestamp = await getRenderTimestamp(5);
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
        title="ISR"
        description="If you visit after the revalidate time (5s), your next full refresh visit will trigger fetch."
        timestamp={timestamp}
      />
    </main>
  );
  // #endregion render functions end
};

export type { ISRPageProps };
export default ISRPage;
