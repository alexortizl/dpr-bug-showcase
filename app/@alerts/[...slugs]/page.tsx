export function generateStaticParams() {
  return [{ slugs: ['placeholder'] }];
}

export default async function AlertsSlot({ params }: { params: Promise<{ slugs: string[] }> }) {
  const { slugs } = await params;
  console.log('Received slug:', slugs);

  const path = `/${slugs.join('/')}`;

  return `Placeholder for Alerts slot at path: ${path}`;
}
