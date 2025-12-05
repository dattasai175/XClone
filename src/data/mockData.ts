import { User, Post, Trend, Notification, Conversation } from '../types'

export const mockUsers: User[] = [
  {
    id: 'user1',
    username: 'elonmusk',
    displayName: 'Elon Musk',
    avatar: 'https://i.pravatar.cc/150?img=1',
    banner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1500',
    bio: 'Mars & Cars, Chips & Dips',
    verified: true,
    followersCount: 150000000,
    followingCount: 500,
    isPremium: true,
  },
  {
    id: 'user2',
    username: 'verge',
    displayName: 'The Verge',
    avatar: 'https://i.pravatar.cc/150?img=2',
    bio: 'Technology news and reviews',
    verified: true,
    followersCount: 5000000,
    followingCount: 2000,
  },
  {
    id: 'user3',
    username: 'techcrunch',
    displayName: 'TechCrunch',
    avatar: 'https://i.pravatar.cc/150?img=3',
    bio: 'Breaking technology news',
    verified: true,
    followersCount: 8000000,
    followingCount: 1500,
  },
  {
    id: 'user4',
    username: 'sarahchen',
    displayName: 'Sarah Chen',
    avatar: 'https://i.pravatar.cc/150?img=4',
    bio: 'Designer & Developer | Building the future',
    verified: false,
    followersCount: 125000,
    followingCount: 850,
  },
  {
    id: 'user5',
    username: 'alexdev',
    displayName: 'Alex Developer',
    avatar: 'https://i.pravatar.cc/150?img=5',
    bio: 'Full-stack developer | Open source enthusiast',
    verified: false,
    followersCount: 45000,
    followingCount: 1200,
  },
  {
    id: 'user6',
    username: 'mariawriter',
    displayName: 'Maria Writer',
    avatar: 'https://i.pravatar.cc/150?img=6',
    bio: 'Content creator | Storyteller',
    verified: false,
    followersCount: 89000,
    followingCount: 600,
  },
  {
    id: 'user7',
    username: 'johndoe',
    displayName: 'John Doe',
    avatar: 'https://i.pravatar.cc/150?img=7',
    bio: 'Just another person on the internet',
    verified: false,
    followersCount: 1200,
    followingCount: 300,
  },
  {
    id: 'user8',
    username: 'janedesign',
    displayName: 'Jane Design',
    avatar: 'https://i.pravatar.cc/150?img=8',
    bio: 'UI/UX Designer | Creative thinker',
    verified: false,
    followersCount: 67000,
    followingCount: 950,
  },
]

const getRandomUser = (excludeId?: string): User => {
  const users = excludeId ? mockUsers.filter(u => u.id !== excludeId) : mockUsers
  return users[Math.floor(Math.random() * users.length)]
}

const getRandomDate = (daysAgo: number = 7): string => {
  const date = new Date()
  date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo))
  return date.toISOString()
}

export const mockPosts: Post[] = [
  {
    id: 'post1',
    author: mockUsers[0],
    content: 'Just launched a new feature! 🚀 What do you think?',
    createdAt: getRandomDate(1),
    likes: 125000,
    retweets: 15000,
    replies: 3200,
    bookmarks: 8900,
    isLiked: false,
    isRetweeted: false,
    media: [
      {
        id: 'media1',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
      },
    ],
  },
  {
    id: 'post2',
    author: mockUsers[1],
    content: 'Breaking: New AI model breaks all previous benchmarks. The future is here.',
    createdAt: getRandomDate(2),
    likes: 45000,
    retweets: 8900,
    replies: 1200,
    bookmarks: 3400,
    isLiked: true,
    isRetweeted: false,
  },
  {
    id: 'post3',
    author: mockUsers[2],
    content: 'Tech industry sees unprecedented growth in Q4. Here\'s what you need to know.',
    createdAt: getRandomDate(3),
    likes: 23000,
    retweets: 5600,
    replies: 890,
    bookmarks: 2100,
    isLiked: false,
    isRetweeted: true,
    retweetedBy: mockUsers[4],
  },
  {
    id: 'post4',
    author: mockUsers[3],
    content: 'Working on something exciting! Can\'t wait to share it with you all. Stay tuned! ✨',
    createdAt: getRandomDate(1),
    likes: 8900,
    retweets: 1200,
    replies: 450,
    bookmarks: 670,
    isLiked: false,
    isRetweeted: false,
    media: [
      {
        id: 'media2',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800',
      },
      {
        id: 'media3',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
      },
    ],
  },
  {
    id: 'post5',
    author: mockUsers[4],
    content: 'Just open-sourced a new library! Check it out on GitHub. Contributions welcome!',
    createdAt: getRandomDate(4),
    likes: 15600,
    retweets: 3400,
    replies: 780,
    bookmarks: 1200,
    isLiked: true,
    isRetweeted: false,
  },
  {
    id: 'post6',
    author: mockUsers[5],
    content: 'The art of storytelling in the digital age. What makes a story compelling?',
    createdAt: getRandomDate(2),
    likes: 6700,
    retweets: 890,
    replies: 340,
    bookmarks: 450,
    isLiked: false,
    isRetweeted: false,
  },
  {
    id: 'post7',
    author: mockUsers[0],
    content: 'Thinking about the future of transportation. Electric vehicles are just the beginning.',
    createdAt: getRandomDate(5),
    likes: 98000,
    retweets: 12000,
    replies: 4500,
    bookmarks: 7800,
    isLiked: false,
    isRetweeted: false,
    media: [
      {
        id: 'media4',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1593941707882-a5bac6861d75?w=800',
      },
    ],
  },
  {
    id: 'post8',
    author: mockUsers[6],
    content: 'Beautiful sunset today! 🌅',
    createdAt: getRandomDate(1),
    likes: 450,
    retweets: 67,
    replies: 23,
    bookmarks: 34,
    isLiked: false,
    isRetweeted: false,
    media: [
      {
        id: 'media5',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      },
    ],
  },
  {
    id: 'post9',
    author: mockUsers[7],
    content: 'New design system is live! Check out the updated components and let me know your thoughts.',
    createdAt: getRandomDate(3),
    likes: 12300,
    retweets: 2100,
    replies: 560,
    bookmarks: 890,
    isLiked: true,
    isRetweeted: false,
    media: [
      {
        id: 'media6',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
      },
    ],
  },
  {
    id: 'post10',
    author: mockUsers[1],
    content: 'Deep dive into the latest tech trends. What\'s next for the industry?',
    createdAt: getRandomDate(6),
    likes: 34000,
    retweets: 7800,
    replies: 1900,
    bookmarks: 4500,
    isLiked: false,
    isRetweeted: false,
  },
]

// Generate more posts to reach 50+
for (let i = 11; i <= 55; i++) {
  const author = getRandomUser()
  const hasMedia = Math.random() > 0.6
  const isRetweet = Math.random() > 0.8
  
  mockPosts.push({
    id: `post${i}`,
    author,
    content: `This is post number ${i}. ${hasMedia ? 'Check out this amazing content!' : 'Just sharing some thoughts here.'}`,
    createdAt: getRandomDate(7),
    likes: Math.floor(Math.random() * 50000),
    retweets: Math.floor(Math.random() * 10000),
    replies: Math.floor(Math.random() * 5000),
    bookmarks: Math.floor(Math.random() * 3000),
    isLiked: Math.random() > 0.7,
    isRetweeted: isRetweet,
    retweetedBy: isRetweet ? getRandomUser(author.id) : undefined,
    media: hasMedia ? [
      {
        id: `media${i}`,
        type: 'image',
        url: `https://images.unsplash.com/photo-${1500000000000 + i}?w=800`,
      },
    ] : undefined,
  })
}

export const mockTrends: Trend[] = [
  { id: 'trend1', title: 'Breaking News', category: 'Trending in Technology', postCount: '125K', trending: true },
  { id: 'trend2', title: 'AI Revolution', category: 'Technology', postCount: '89K', trending: true },
  { id: 'trend3', title: 'Space Exploration', category: 'Science', postCount: '67K', trending: true },
  { id: 'trend4', title: 'Web Development', category: 'Technology', postCount: '45K', trending: false },
  { id: 'trend5', title: 'Design Trends', category: 'Design', postCount: '34K', trending: false },
  { id: 'trend6', title: 'Open Source', category: 'Technology', postCount: '28K', trending: false },
  { id: 'trend7', title: 'Climate Change', category: 'News', postCount: '156K', trending: true },
  { id: 'trend8', title: 'Startup Life', category: 'Business', postCount: '22K', trending: false },
  { id: 'trend9', title: 'Remote Work', category: 'Business', postCount: '19K', trending: false },
  { id: 'trend10', title: 'Tech News', category: 'News', postCount: '78K', trending: true },
]

export const mockNotifications: Notification[] = [
  {
    id: 'notif1',
    type: 'like',
    user: mockUsers[1],
    post: mockPosts[0],
    createdAt: getRandomDate(1),
  },
  {
    id: 'notif2',
    type: 'retweet',
    user: mockUsers[2],
    post: mockPosts[1],
    createdAt: getRandomDate(2),
  },
  {
    id: 'notif3',
    type: 'reply',
    user: mockUsers[3],
    post: mockPosts[2],
    createdAt: getRandomDate(1),
  },
  {
    id: 'notif4',
    type: 'follow',
    user: mockUsers[4],
    createdAt: getRandomDate(3),
  },
  {
    id: 'notif5',
    type: 'mention',
    user: mockUsers[5],
    post: mockPosts[3],
    createdAt: getRandomDate(1),
  },
]

export const mockConversations: Conversation[] = [
  {
    id: 'conv1',
    participants: [mockUsers[0], mockUsers[1]],
    lastMessage: {
      id: 'msg1',
      sender: mockUsers[1],
      recipient: mockUsers[0],
      content: 'Hey! Thanks for the follow.',
      createdAt: getRandomDate(1),
      read: false,
    },
    unreadCount: 2,
  },
  {
    id: 'conv2',
    participants: [mockUsers[0], mockUsers[2]],
    lastMessage: {
      id: 'msg2',
      sender: mockUsers[2],
      recipient: mockUsers[0],
      content: 'Great post! Really enjoyed reading it.',
      createdAt: getRandomDate(2),
      read: true,
    },
    unreadCount: 0,
  },
]

