import { getMovies } from "./api.js";

// Your website pages
const pages = [
    "index.html",
    "watchLater.html",
    "contact.html",
    "about.html"
];

// Search bar elements
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const searchResults = document.querySelector("#searchResults");

// Search both API and HTML content
searchForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const searchTerm = searchInput.value.toLowerCase().trim();

    searchResults.innerHTML = "";

    if (!searchTerm) return;

    // Get movie information from API
    const movies = await getMovies() || [];

    // Search API movies
    const movieResults = movies.filter(movie => {
        return [
            movie.title,
            movie.original_title,
            movie.original_title_romanised,
            movie.description,
            movie.director,
            movie.producer
        ].some(value =>
            String(value || "").toLowerCase().includes(searchTerm)
        );
    });

    // Search hard-coded HTML pages
    const pageResults = [];

    for (const page of pages) {
        try {
            const response = await fetch(page);

            if (!response.ok) continue;

            const html = await response.text();

            const parser = new DOMParser();
            const pageDocument = parser.parseFromString(
                html,
                "text/html"
            );

            const pageText = pageDocument.body.innerText.toLowerCase();

            if (pageText.includes(searchTerm)) {
                pageResults.push({
                    title: pageDocument.title || page,
                    url: page
                });
            }

        } catch (error) {
            console.error("Error searching page:", page, error);
        }
    }

    // Display movie results
    movieResults.forEach(movie => {
        const link = document.createElement("a");

        link.href = "films.html";
        link.textContent = movie.title;

        searchResults.appendChild(link);
    });

    // Display HTML page results
    pageResults.forEach(page => {
        const link = document.createElement("a");

        link.href = page.url;
        link.textContent = page.title;

        searchResults.appendChild(link);
    });

    // No results
    if (movieResults.length === 0 && pageResults.length === 0) {
        searchResults.textContent = "No results found.";
    }

    document.addEventListener("click", function(event) {

    const search = document.querySelector(".search");
    if (!search.contains(event.target)) {
        searchResults.innerHTML = "";
    }

});
});