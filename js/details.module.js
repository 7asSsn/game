import { UI } from "./ui.module.js";
export class details {
  constructor(id) {
    document.getElementById("btnClose").addEventListener("click", () => {
      document.getElementById("details").classList.add("d-none");
      document.getElementById("games").classList.remove("d-none");
    });
    this.loading = document.querySelector(".loading");
     

    this.getDetails(id );
  }
  async getDetails(id) {
    this.loading.classList.remove("d-none");
    //fetch details by id
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "f693077ae5msh3c10f18f9e036f8p1561e0jsn4330c0c76990",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };

    const api = await fetch(
      `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,
      options
    );
    const response = await api.json();
    this.loading.classList.add("d-none");
    console.log(response);
    new UI().displayDetails(response);
  }
}
