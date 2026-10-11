import { PostList } from './components/PostList.jsx'
const posts = [
  {
    title: 'My First Post',
    contents: 'This is the content of my first post.',
    author: 'John Doe',
  },
  {
    title: 'My Second Post',
    contents: 'This is the content of my second post.',
    author: 'Jane Smith',
  },
]

export default function App() {
  return <PostList posts={posts} />
}
