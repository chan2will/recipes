import { initDatabase } from './db/init.js'
import { Post } from './db/models/post.js'
await initDatabase()

const post = new Post({
  title: 'Hello Chandler anther 1',
  author: 'Black',
  contents: 'another  blog post',
  tags: ['hello', 'mongoose'],
})

const createdPost = await post.save()
await Post.findByIdAndUpdate(createdPost._id, {
  $set: { title: 'Hello twice, Chandler' },
})
await post.save()
const posts = await Post.find()
console.log(posts)
