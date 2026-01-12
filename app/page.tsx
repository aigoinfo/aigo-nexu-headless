export default async function Home() {
  const domain = process.env.SHOPIFY_STORE_DOMAIN!;
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN!;

  const query = `{
    pages(first: 50) {
      edges {
        node { title handle }
      }
    }
  }`;

  const res = await fetch(`https://${domain}/api/2024-07/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({ query }),
    cache: "no-store",
  });

  const json = await res.json();
  const pages = json?.data?.pages?.edges?.map((e: any) => e.node) ?? [];

  return (
    <main style={{ padding: 24 }}>
      <h1>AIGO NEXUS (Headless)</h1>
      <ul>
        {pages.map((p: any) => (
          <li key={p.handle}>
            <a href={`/p/${p.handle}`}>{p.title}</a>
          </li>
        ))}
      </ul>
    </main>
  );
}
