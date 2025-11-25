export class UI {
  constructor() {}
  displayGames(data) {
    let gameBox = ``;
    for (let i = 0; i < data.length; i++) {
      gameBox += `
       <div class="col-md-6 col-lg-4 col-xl-3 mb-4 card-item">
                        <div data-id="${
                          data[i].id
                        }" class="card h-100 bg-transparent" role="button">
                            <div class="card-body ">
                                <figure class=" position-relative">
                                    <img src="${
                                      data[i].thumbnail
                                    }" class="card-img-top object-fit-cover h-100 w-100 "
                                        alt="">
                                </figure>
                                <figcaption>
                                    <div class="caption d-flex justify-content-between">
                                        <h3 class="h6 small card-title">${
                                          data[i].title
                                        }</h3>
                                        <span class="price">Free</span>
                                    </div>
                                    <p class="card-text small text-center opacity-50">
                                        ${data[i].short_description
                                          .split(" ", 8)
                                          .join(" ")} </p>
                                </figcaption>

                            </div>
                            <footer class="card-footer small  d-flex justify-content-between align-items-center">
                                <span class="badge badge-color">${
                                  data[i].genre
                                }</span>
                                <span class="badge badge-color">${
                                  data[i].platform
                                }</span>
                            </footer>
                        </div>
                    </div>
      `;
    }
    document.getElementById("gameData").innerHTML = gameBox;
  }

  displayDetails(data) {
    const thumb = data.thumbnail || "";
    const detailsBox = `
                    <div class="col-md-4">
                    <img src="${thumb}" class="w-100" alt="image details" onerror="this.style.display='none'">
                </div>
                <div class="col-md-8">
                    <h3>Title: ${data.title}</h3>
                    <p>Category: <span class="badge text-bg-info">${data.genre}</span></p>
                    <p>Platform: <span class="badge text-bg-info">${data.platform}</span></p>
                    <p>Status: <span class="badge text-bg-info">${data.status}</span></p>
                    <p class="small text-start">${data.description}</p>
                    <a class="btn btn-outline-warning" target="_blank" href="${data.game_url}">Show Game</a>

                </div>
    `;
    document.getElementById("detailsContent").innerHTML = detailsBox;
  }
}
