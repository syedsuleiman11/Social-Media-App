const BASE_URL =
  "https://695693b1b9b81bad7af35e07.mockapi.io/tweets";

export async function getTweets() {
  const res = await fetch(BASE_URL);
  return res.json();
}

export async function createTweet(tweet) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tweet),
  });
  return res.json();
}

export async function likeTweet(id, likes) {
  await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ likes }),
  });
}
