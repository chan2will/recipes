import { CreatePost } from '../components/CreatePost.jsx'
import { PostFilter } from '../components/PostFilter.jsx'
import { PostList } from '../components/PostList.jsx'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { getPosts } from '../api/posts.js'
import { PostSorting } from '../components/PostSorting.jsx'
import { Header } from '../components/Header.jsx'
export function Blog() {
  const [author, setAuthor] = useState('')
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortOrder, setSortOrder] = useState('descending')
  const postsQuery = useQuery({
    queryKey: ['posts', { author, sortBy, sortOrder }],
    queryFn: async () => getPosts({ author, sortBy, sortOrder }),
  })

  const posts = postsQuery.data ?? []

  return (
    <div style={{ padding: 8 }}>
      <Header />
      <br />
      {postsQuery.isLoading && <p>Loading posts...</p>}
      <CreatePost />
      <br />
      Filter by:
      <PostFilter
        field='author'
        value={author}
        onChange={(value) => setAuthor(value)}
      />
      <br />
      <PostSorting
        fields={['createdAt', 'updatedAt']}
        value={sortBy}
        onChange={(value) => setSortBy(value)}
        orderValue={sortOrder}
        onOrderChange={(value) => setSortOrder(value)}
      />
      <hr />
      <PostList posts={posts} />
    </div>
  )
}
