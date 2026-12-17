import killerSally from "../assets/image/10061.jpg";
import pepsi from "../assets/image/10066.jpg";
import fitForTv from "../assets/image/10067.jpg";
import theArt from "../assets/image/10072.jpg";
import champion from "../assets/image/10079.jpg";
import coldStorage from "../assets/image/coldStorage.webp";
import hamnet from "../assets/image/hamnet.webp";
import hoppers from "../assets/image/hoppers.webp";
import marshals from "../assets/image/marshals.webp";
import monarch from "../assets/image/monarchLegacyOfMonsters.webp";
import pursuit from "../assets/image/pursuitOfJade.webp";
import scream from "../assets/image/scream7.webp";
import theBride from "../assets/image/TheBride.webp";
import vladimir from "../assets/image/vladimir.webp";
import warMachine from "../assets/image/WareMachine.webp";
import youngSherlock from "../assets/image/youngSherlock.webp";

const makeMovie = (id, title, poster, genres, rating = "U/A 16+") => ({
  id,
  title,
  poster,
  genres,
  rating,
  quality: "HD",
  badge: "Recently added",
});

export const rows = [
  {
    title: "Popular on Netflix",
    movies: [
      makeMovie(1, "Monarch", monarch, ["Action", "Adventure", "Sci-Fi"]),
      makeMovie(2, "Hamnet", hamnet, ["Drama", "History"]),
      makeMovie(3, "Hoppers", hoppers, ["Animation", "Comedy", "Family"]),
      makeMovie(4, "Marshals", marshals, ["Crime", "Drama"]),
      makeMovie(5, "Pursuit of Jade", pursuit, ["Action", "Thriller"]),
      makeMovie(6, "Scream 7", scream, ["Horror", "Mystery"]),
    ],
  },
  {
    title: "Trending Now",
    movies: [
      makeMovie(7, "The Bride", theBride, ["Drama", "Romance"]),
      makeMovie(8, "Vladimir", vladimir, ["Drama"]),
      makeMovie(9, "War Machine", warMachine, ["Action", "Sci-Fi"]),
      makeMovie(10, "Young Sherlock", youngSherlock, ["Crime", "Mystery"]),
      makeMovie(11, "Cold Storage", coldStorage, ["Horror", "Thriller"]),
      makeMovie(12, "Killer Sally", killerSally, ["Crime", "Documentary"]),
    ],
  },
  {
    title: "Watch It Again",
    movies: [
      makeMovie(13, "Pepsi, Where's My Jet?", pepsi, ["Documentary"]),
      makeMovie(14, "Fit for TV", fitForTv, ["Documentary", "Sport"], "U/A 13+"),
      makeMovie(15, "The Art of...", theArt, ["Documentary"], "U/A 13+"),
      makeMovie(16, "Champion", champion, ["Drama", "Sport"], "U/A 13+"),
      makeMovie(17, "Monarch", monarch, ["Action", "Adventure"]),
      makeMovie(18, "Hamnet", hamnet, ["Drama"]),
    ],
  },
];
