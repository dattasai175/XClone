import { Post, Comment, User } from '../types'
import { mockPosts, mockUsers } from '../data/mockData'

// In-memory store for posts and comments
// In a real app, this would be replaced with API calls to a backend
class PostStore {
  private posts: Post[] = [...mockPosts]
  private comments: Map<string, Comment[]> = new Map()
  private currentUser: User = mockUsers[0]

  // Initialize with some mock comments
  constructor() {
    // Add initial comments to multiple posts
    this.comments.set('post1', [
      {
        id: 'comment1',
        author: mockUsers[1],
        content: 'This is amazing! Great work! 🚀',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        likes: 45,
        isLiked: false,
        replyTo: 'post1',
      },
      {
        id: 'comment2',
        author: mockUsers[2],
        content: 'Can\'t wait to try this out!',
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        likes: 23,
        isLiked: true,
        replyTo: 'post1',
      },
      {
        id: 'comment3',
        author: mockUsers[3],
        content: 'Love this feature! When will it be available?',
        createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        likes: 12,
        isLiked: false,
        replyTo: 'post1',
      },
    ])
    
    this.comments.set('post2', [
      {
        id: 'comment4',
        author: mockUsers[3],
        content: 'Interesting perspective on this topic.',
        createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
        likes: 12,
        isLiked: false,
        replyTo: 'post2',
      },
      {
        id: 'comment5',
        author: mockUsers[4],
        content: 'This is groundbreaking! The implications are huge.',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        likes: 8,
        isLiked: false,
        replyTo: 'post2',
      },
    ])

    this.comments.set('post4', [
      {
        id: 'comment6',
        author: mockUsers[5],
        content: 'Excited to see what you\'re working on! ✨',
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        likes: 5,
        isLiked: false,
        replyTo: 'post4',
      },
    ])

    this.comments.set('post5', [
      {
        id: 'comment7',
        author: mockUsers[6],
        content: 'Great work! I\'ll definitely check it out on GitHub.',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        likes: 15,
        isLiked: true,
        replyTo: 'post5',
      },
      {
        id: 'comment8',
        author: mockUsers[7],
        content: 'Just starred it! Looking forward to contributing.',
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        likes: 7,
        isLiked: false,
        replyTo: 'post5',
      },
    ])

    this.comments.set('post7', [
      {
        id: 'comment9',
        author: mockUsers[1],
        content: 'The future is electric! Can\'t wait for more innovations.',
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        likes: 89,
        isLiked: false,
        replyTo: 'post7',
      },
      {
        id: 'comment10',
        author: mockUsers[2],
        content: 'This is the way forward. Exciting times ahead!',
        createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
        likes: 56,
        isLiked: true,
        replyTo: 'post7',
      },
      {
        id: 'comment11',
        author: mockUsers[3],
        content: 'Amazing progress! What\'s next on the roadmap?',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        likes: 34,
        isLiked: false,
        replyTo: 'post7',
      },
    ])

    // Update reply counts on posts to match actual comment counts
    this.posts.forEach((post) => {
      const postComments = this.comments.get(post.id) || []
      post.replies = postComments.length
    })
  }

  getAllPosts(): Post[] {
    return this.posts.map((post) => {
      const postComments = this.comments.get(post.id) || []
      return {
        ...post,
        comments: postComments,
        replies: postComments.length, // Ensure reply count matches comment count
      }
    })
  }

  getPostById(id: string): Post | undefined {
    const post = this.posts.find((p) => p.id === id)
    if (!post) return undefined
    const postComments = this.comments.get(id) || []
    return {
      ...post,
      comments: postComments,
      replies: postComments.length, // Ensure reply count matches comment count
    }
  }

  addPost(content: string, media?: string[]): Post {
    const newPost: Post = {
      id: `post${Date.now()}`,
      author: this.currentUser,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      retweets: 0,
      replies: 0,
      bookmarks: 0,
      isLiked: false,
      isRetweeted: false,
      isBookmarked: false,
      media: media?.map((url, index) => ({
        id: `media-${Date.now()}-${index}`,
        type: 'image' as const,
        url,
      })),
      comments: [],
    }

    this.posts.unshift(newPost) // Add to beginning
    this.comments.set(newPost.id, [])
    return newPost
  }

  addComment(postId: string, content: string): Comment {
    const newComment: Comment = {
      id: `comment${Date.now()}`,
      author: this.currentUser,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      isLiked: false,
      replyTo: postId,
    }

    const existingComments = this.comments.get(postId) || []
    const updatedComments = [...existingComments, newComment]
    this.comments.set(postId, updatedComments)

    // Update reply count on post to match actual comment count
    const post = this.posts.find((p) => p.id === postId)
    if (post) {
      post.replies = updatedComments.length
    }

    return newComment
  }

  toggleLikePost(postId: string): void {
    const post = this.posts.find((p) => p.id === postId)
    if (!post) return

    if (post.isLiked) {
      post.likes = Math.max(0, post.likes - 1)
      post.isLiked = false
    } else {
      post.likes += 1
      post.isLiked = true
    }
  }

  toggleLikeComment(postId: string, commentId: string): void {
    const comments = this.comments.get(postId)
    if (!comments) return

    const comment = comments.find((c) => c.id === commentId)
    if (!comment) return

    if (comment.isLiked) {
      comment.likes = Math.max(0, comment.likes - 1)
      comment.isLiked = false
    } else {
      comment.likes += 1
      comment.isLiked = true
    }
  }

  getCurrentUser(): User {
    return this.currentUser
  }
}

export const postStore = new PostStore()

