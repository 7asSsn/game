// async function getGames() {
//   const url =
//     "https://free-to-play-games-database.p.rapidapi.com/api/games?category=shooter";
//   const options = {
//     method: "GET",
//     headers: {
//       "x-rapidapi-key": "f693077ae5msh3c10f18f9e036f8p1561e0jsn4330c0c76990",
//       "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
//     },
//   };

//   try {
//     const response = await fetch(url, options);
//     const result = await response.text();
//     console.log(result);
//   } catch (error) {
//     console.error(error);
//   }

//   const api = await fetch(url, options);
//   const response = await api.json();

//   console.log(response);
// }
// getGames();
