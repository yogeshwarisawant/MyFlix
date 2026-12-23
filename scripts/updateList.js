require("dotenv").config();
const mongoose = require("mongoose");
const Movie = require("../models/Movie");
const List = require("../models/List");

async function main() {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const list = await List.findOne({ title: "Popular Movies" });

    if (!list) {
      throw new Error("Popular Movies list not found");
    }

    const movies = await Movie.find({
      title: {
        $in: [
          "The Dark Knight",
          "Inception",
          "Interstellar",
          "Wednesday",
          "Stranger Things"
        ]
      }
    });

    const existingIds = list.content.map(id => id.toString());

    for (const movie of movies) {
      if (!existingIds.includes(movie._id.toString())) {
        list.content.push(movie._id.toString());
      }
    }

    await list.save();

    console.log("Updated list successfully!");
    console.log("Total movies in list:", list.content.length);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

main();
