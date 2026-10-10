import { initDatabase } from './db/init.js'
import { Post } from './db/models/post.js'
await initDatabase()

const post = new Post({
  title: 'Hello Chandler',
  author: 'M. Williams',
  contents: 'my first blog post',
  tags: ['hello', 'mongoose'],
})

await post.save()

const posts = await Post.find()
console.log(posts)
