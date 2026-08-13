# SSR vs SSG — My Explanation

**SSR (getServerSideProps):** Data is fetched on the server for every request, so the user receives a page built with fresh request-time data. It is useful for dashboards, user-specific pages, and frequently changing information such as recent food orders.

**SSG (getStaticProps):** Data is fetched during the build process and the generated HTML can be served quickly to many users. It is useful for pages such as movie catalogs, blogs, documentation, and product content that does not need request-time personalization.
