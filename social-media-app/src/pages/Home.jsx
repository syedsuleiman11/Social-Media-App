import { useEffect, useState } from "react";
import { getTweets, createTweet, likeTweet } from "../services/api";
import TweetCard from "../components/TweetCard";
import CreateTweet from "../components/CreateTweet";

export default function Home() {
  const [tweets, setTweets] = useState([]);

  useEffect(() => {
    loadTweets();
  }, []);

  async function loadTweets() {
    const data = await getTweets();
    setTweets(data.reverse());
  }

  async function handleCreate(content) {
    await createTweet({
      content,
      author: "Suleiman",
      likes: 0,
    });
    loadTweets();
  }

  async function handleLike(tweet) {
    await likeTweet(tweet.id, tweet.likes + 1);
    loadTweets();
  }

  return (
    <div className="max-w-xl mx-auto p-4">
      <CreateTweet onCreate={handleCreate} />
      {tweets.map((t) => (
        <TweetCard
          key={t.id}
          tweet={t}
          onLike={() => handleLike(t)}
        />
      ))}
    </div>
  );
}
