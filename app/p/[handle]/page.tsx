type Props = { params: { handle: string } };

export default async function Page({ params }: Props) {
  const { handle } = await params;
  const domain = process.env.SHOPIFY_STORE_DOMAIN!;
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN!;

  const query = `query($handle: String!) {
  pageByHandle(handle: $handle) {
    title
    body
  }
}`;

  const res = await fetch(`https://${domain}/api/2024-07/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({ query, variables: { handle } }),
    cache: "no-store",
  });

  const json = await res.json();
  const page = json?.data?.pageByHandle;

  if (!page) return <main style={{ padding: 24 }}>Page not found</main>;

  return (
    <main style={{ padding: 24 }}>
      <h1>{page.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: page.body }} />
    </main>
  );
}
