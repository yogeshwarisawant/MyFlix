require("dotenv").config();
const mongoose = require("mongoose");
const Movie = require("../models/Movie");

async function main() {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const result = await Movie.updateOne(
      { title: "MyFlix Demo Movie" },
      {
        $set: {
          trailer: "https://www.youtube.com/embed/aqz-KE-bpKQ"
        }
      }
    );

    console.log("MyFlix Demo Movie trailer updated:", result.modifiedCount);
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
}

main();
