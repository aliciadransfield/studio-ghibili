const pages = [
    "index.html",
    "watchLater.html",
    "about.html",
    "contact.html",
];

// Get the HTML elements
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const searchButton= document.querySelector(".search button");

console.log(searchButton);
// Search
searchButton.addEventListener("submit", async function(event) {
    console.log("Event Triggered");
    // event.preventDefault();
    const searchTerm = searchInput.value.toLowerCase().trim();
    console.log(searchTerm);
    searchResults.innerHTML = "";
    if (!searchTerm) return;
    const results = [];

    for (const page of pages) {
        try {
            const response = await fetch(page.url);
            const html = await response.text();
            const parser = new DOMParser();
            const documentPage = parser.parseFromString(html, "text/html");
            const pageText = documentPage.body.innerText.toLowerCase();
            if (
                page.title.toLowerCase().includes(searchTerm) ||
                pageText.includes(searchTerm)
            ) {
                results.push(page);
            }
        } catch (error) {
            console.log("Could not search:", page.url);
        }
    }
    if (results.length > 0) {
        results.forEach(function(page) {
            const link = document.createElement("a");

            link.href = page.url;
            link.textContent = page.title;

            searchResults.appendChild(link);
        });
    } else {
        searchResults.textContent = "No results found.";
    }
});