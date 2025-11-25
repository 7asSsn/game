import { details as Details } from "./details.module.js";
import { UI } from "./ui.module.js";

export class Home {
  constructor() {
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        this.changeActiveLink(link);
        const cat = link.getAttribute("data-category");
        this.getGames(cat);
      });
    });
    this.loading = document.querySelector(".loading");
    this.details = document.getElementById("details");
    this.games = document.getElementById("games");

    this.ui = new UI();

    this.getGames("mmorpg");
  }
  changeActiveLink(link) {
    document.querySelector(".navbar-nav .active").classList.remove("active");
    link.classList.add("active");
  }

  async getGames(cat) {
    this.loading.classList.remove("d-none");
    // this.details = document.getElementById("details");

    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "f693077ae5msh3c10f18f9e036f8p1561e0jsn4330c0c76990",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };
    const api = await fetch(
      `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${cat}`,
      options
    );

    const response = await api.json();
    this.loading.classList.add("d-none");

    console.log(response);

    this.ui.displayGames(response);

    document.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("click", () => {
        this.details.classList.remove("d-none");
        this.games.classList.add("d-none");
        new Details(card.dataset.id);
      });
      // return response;
    });
  }
}
