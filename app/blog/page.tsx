import { BlogPosts } from 'app/components/posts'

export const metadata = {
  title: 'Blog',
  description: 'Read my blog.',
}

export default function Page() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">Caroline Zhang</h1>
      <p>Architecture x Computer Science @ Barnard & Columbia University</p>
      <p>Bridging physical space and digital logic.</p>
      <BlogPosts />
    </section>
  )
}
