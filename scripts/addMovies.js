require("dotenv").config();
const mongoose = require("mongoose");
const Movie = require("../models/Movie");

const movies = [
  {
    title: "The Dark Knight",
    description: "A superhero faces a dangerous criminal threatening Gotham City.",
    image: "/images/myflix-banner.png",
    imageSmall: "/images/myflix-poster.jpg",
    year: "2008",
    limit: 13,
    genre: "Action",
    duration: "2h 32m",
    trailer: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    isSeries: false
  },
  {
    title: "Inception",
    description: "A skilled thief enters dreams to steal valuable secrets.",
    image: "/images/myflix-banner.png",
    imageSmall: "/images/myflix-poster.jpg",
    year: "2010",
    limit: 13,
    genre: "Sci-Fi",
    duration: "2h 28m",
    trailer: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    isSeries: false
  },
  {
    title: "Interstellar",
    description: "Explorers travel through space to find a new home for humanity.",
    image: "/images/myflix-banner.png",
    imageSmall: "/images/myflix-poster.jpg",
    year: "2014",
    limit: 13,
    genre: "Sci-Fi",
    duration: "2h 49m",
    trailer: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    isSeries: false
  },
  {
    title: "Wednesday",
    description: "A mysterious student investigates strange events at her school.",
    image: "/images/myflix-banner.png",
    imageSmall: "/images/myflix-poster.jpg",
    year: "2022",
    limit: 13,
    genre: "Mystery",
    duration: "1 Season",
    trailer: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    isSeries: true
  },
  {
    title: "Stranger Things",
    description: "Friends discover supernatural mysteries in their town.",
    image: "/images/myflix-banner.png",
    imageSmall: "/images/myflix-poster.jpg",
    year: "2016",
    limit: 16,
    genre: "Sci-Fi",
    duration: "4 Seasons",
    trailer: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    isSeries: true
  }
];

async function main() {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const result = await Movie.insertMany(movies);
    console.log("Successfully added:", result.length, "movies");

  } catch (error) {
    console.error("Error adding movies:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

main();
