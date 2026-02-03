require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./src/models/User");
const Post = require("./src/models/Post");

const connectDb = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  await mongoose.connect(uri, { autoIndex: true });
  console.log("Connected to MongoDB");
};

const seedData = async () => {
  try {
    await connectDb();

    // Clear existing data
    await User.deleteMany({});
    await Post.deleteMany({});

    // Create users
    const users = await User.create([
      { username: "Afrin Konjufca", email: "afrin@example.com", password: "password123" },
      { username: "Mike Fionnskie", email: "mike@example.com", password: "password123" },
      { username: "Sarah Johnson", email: "sarah@example.com", password: "password123" },
      { username: "Alex Chen", email: "alex@example.com", password: "password123" }
    ]);

    console.log(`Created ${users.length} users`);

    // Create posts
    const posts = await Post.create([
      {
        authorId: users[0]._id,
        authorUsername: users[0].username,
        text: "Sunsets and city lights — the perfect pause between hustle and calm.",
        imageUrl:
          "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?q=80&w=1600&auto=format&fit=crop",
        likes: [users[1].username, users[2].username],
        comments: [
          { username: users[1].username, text: "Beautiful shot!" },
          { username: users[2].username, text: "Love this!" }
        ]
      },
      {
        authorId: users[1]._id,
        authorUsername: users[1].username,
        text: "If you think Adventure is dangerous, try routine. It's genuine lethal! Good morning all friends.",
        imageUrl:
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
        likes: [users[0].username, users[3].username],
        comments: [
          { username: users[0].username, text: "Totally agree!" },
          { username: users[3].username, text: "Inspiring words" }
        ]
      },
      {
        authorId: users[2]._id,
        authorUsername: users[2].username,
        text: "Just finished a great workout! Feeling energized and ready to take on the day.",
        imageUrl:
          "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?q=80&w=1600&auto=format&fit=crop",
        likes: [users[0].username, users[1].username, users[3].username],
        comments: [
          { username: users[0].username, text: "Keep it up!" },
          { username: users[1].username, text: "Awesome dedication" }
        ]
      },
      {
        authorId: users[3]._id,
        authorUsername: users[3].username,
        text: "Coffee and code - the perfect combination for a productive morning",
        imageUrl:
          "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1600&auto=format&fit=crop",
        likes: [users[0].username],
        comments: [{ username: users[0].username, text: "True that!" }]
      }
    ]);

    console.log(`Created ${posts.length} posts`);
    console.log("Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedData();
