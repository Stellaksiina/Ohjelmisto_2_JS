const form = document.getElementById("searchForm");
const input = document.getElementById("query");
const results = document.getElementById("results");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const searchValue = input.value;

    const response = await fetch(`https://api.tvmaze.com/search/shows?q=${searchValue}`);
    const data = await response.json();

    results.innerHTML = "";

    data.forEach(tvShow => {
        const article = document.createElement("article");

        const name = document.createElement("h2");
        name.textContent = tvShow.show.name;

        const link = document.createElement("a");
        link.href = tvShow.show.url;
        link.target = "_blank";
        link.textContent = "View Details";

        const image = document.createElement("img");
        image.src = tvShow.show.image?.medium || "";
        image.alt = tvShow.show.name;

        const summary = document.createElement("div");
        summary.innerHTML = tvShow.show.summary;

        article.appendChild(name);
        article.appendChild(link);
        article.appendChild(image);
        article.appendChild(summary);

        results.appendChild(article);
    });
});