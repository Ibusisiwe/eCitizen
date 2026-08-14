import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  
  // You can even read the MDX file to get the title
  const { default: Post, metadata: postMetadata } = await import(
    `@/content/policies/${slug}.mdx`
  )
  
  // Convert slug to title case: "terms-and-conditions" -> "Terms and Conditions"
  const formatSlugToTitle = (slug: string) => {
    return slug
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  return {
    title: `${postMetadata?.title || formatSlugToTitle(slug)} | eCitizen`,
    description: postMetadata?.description || 'Government of Kenya services simplified',
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const { default: Post } = await import(`@/content/policies/${slug}.mdx`)
  
  return (
    <div className="prose p-2" 
    style={{ 
    color: 'var(--foreground)',
    '--tw-prose-body': 'var(--foreground)',
    '--tw-prose-headings': 'var(--foreground)',
    '--tw-prose-bold': 'var(--foreground)',
  } as React.CSSProperties}
    >
      <Post />
    </div>
    )
}

export function generateStaticParams() {
  return [
    { slug: 'help-and-support' },
    { slug: 'terms-and-conditions' },
    { slug: 'privacy-policy' },
  ]
}

export const dynamicParams = false