import { BlogPosts } from 'app/components/posts'

export default function Page() {
  return (
      <section>
          <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[4pt] bg-[#39d98a]"
          />
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        My Portfolio
      </h1>
      <p className="mb-4">
        {`Senior at Barnard College, Columbia University. Double-majoring in Architecture and Computer Science.`}
      </p>
      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  )
}
