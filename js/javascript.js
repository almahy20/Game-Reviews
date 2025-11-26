let display = document.querySelector("#display");
let main = document.querySelectorAll(".nav-item .nav-link");
let lear = document.querySelector(".lear");

async function displayApi(e = "mmorpg") {
  try {
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "e6500a244dmshc1b81e106afb859p1f163fjsn8fcfa43ba90b",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };

    let x = await fetch(
      `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${e}`,
      options
    );
    let pre = await x.json();
    console.log(pre);

    displayCard(pre);
  } catch (error) {
    console.log(error);
  } finally {
    lear.classList.add("d-none");
  }
}
displayApi();
function displayCard(data) {
  try {
    cartona = ``;

    for (let i = 0; i < data.length; i++) {
      cartona += `
    
        <div
          class="card-2  col-md-3 col-sm-6 "
          onclick="wasf('${data[i].id}')"
        >
        <div class="card text-white rounded rounded-3 p-2 border border-1 border-black"><div class="img">
            <img
              src="${data[i].thumbnail}"
              class="w-100 rounded rounded-3"
              alt=""
            />
          </div>
          <div
            class="name d-flex justify-content-between align-items-center mt-4"
          >
            <h5>${data[i].title}</h5>
            <span class="rounded rounded-3 span">free</span>
          </div>
          <p class="text-center px-2 mt-2">
            ${data[i].short_description}
          </p>
          <div class="headr d-flex justify-content-between align-items-center">
            <span class="p-1 rounded rounded-3 ">${data[i].genre}</span>
            <span class="p-1 rounded rounded-3 text-center">${data[i].platform}</span>
          </div></div>
          
        </div>`;
    }

    display.innerHTML = cartona;
  } catch (error) {
    console.log(error);
  } finally {
    lear.classList.add("d-none");
    console.log("jnjhj");
  }
}

async function wasf(id) {
  try {
    console.log(id);

    display.innerHTML = "";
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "e6500a244dmshc1b81e106afb859p1f163fjsn8fcfa43ba90b",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };
    let x2 = await fetch(
      `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,
      options
    );
    let pre2 = await x2.json();
    console.log(pre2);
    cartona2 = `

      <div class="row">
        <h3 class="text-white py-3">Details Game</h3>
        <div class="col-md-4 me-auto">
          <img
            src="${pre2.thumbnail}"
            class="w-100 rounded rounded-3  "
            alt=""
          />
        </div>
        <div class="col-md-8">
          <h3 class="text-white py-2"><span>Title:</span> ${pre2.title}</h3>
          <h5 class="text-white py-2 fs-6">
            <span>Category: </span>
            <span class="bg-body-secondary p-1 rounded rounded-2 text-black"
              >${pre2.genre}</span
            >
          </h5>
          <h5 class="text-white py-2 fs-6">
            <span>Platform: </span>
            <span class="bg-body-secondary p-1 rounded rounded-2 text-black"
              >${pre2.platform}</span
            >
          </h5>
          <h5 class="text-white py-2 fs-6">
            <span>Status: </span>
            <span class="bg-body-secondary p-1 rounded rounded-2 text-black"
              >${pre2.status}</span
            >
          </h5>
          <p class="text-white">
            ${pre2.description}
          </p>
          <a href="${pre2.game_url}"><button type="button" class="btn btn-outline-warning w-sm-25 mb-3">
            Show Game
          </button></a>

        </div>
      </div>
  `;
    display.innerHTML += cartona2;
  } catch (error) {
    console.log(error);
  } finally {
    lear.classList.add("d-none");
  }
}

for (let i = 0; i < main.length; i++) {
  main[i].addEventListener("click", function () {
    for (let t = 0; t < main.length; t++) {
      main[t].classList.remove("active");
    }
    main[i].classList.add("active");
  });
}
