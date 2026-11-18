export function movieCardTemplate(data) {
    let card = document.createElement("article");
    card.classList.add("movie-card");
    let html = `<img src="${data.image}" alt="a picture of ${data.title}'s movie poster">
                <section>
                    <h4>${data.title}</h4>
                    <h4>Director: ${data.director}</h4>
                    <h4>Rotten Tomatoes Score: ${data.rt_score}</h4>
                    <p>${data.description}</p>
                    <button class="add-to-wishlist"><img src="images/star.png" alt="Click to add to Watch List"></button>
                    <button class="hide"><img src="images/thumbs-down.png" alt="Click to hide this film"></button>
                </section>`;
    card.innerHTML = html;
    return card;
}