let jokeTextEl = document.getElementById("jokeText");
let jokeBtnEl = document.getElementById("jokeBtn");
let spinner = document.getElementById("spinner");

function getJokes() {
    spinner.classList.remove("d-none");
    jokeTextEl.textContent = "";
    let options = {
        method: "GET"
    };
    let url = "https://apis.ccbp.in/jokes/random";
    fetch(url, options)
        .then(function(response) {
            return response.json();
        })
        .then(function(jsonData) {
            let data = jsonData;
            jokeTextEl.textContent = data.value;
            spinner.classList.add("d-none");
        });
}

jokeBtnEl.addEventListener("click", getJokes);