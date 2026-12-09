import { getMovies } from "./api.js";
import { movieCardTemplate } from "./templates.js";

const movieBox = document.querySelector(".movie-gallery");

async function getMovieCard() {
    const movieData = await getMovies();
    console.log(movieData);
    let cardArray = movieData.map(movieCardTemplate);
    console.log(cardArray);
    cardArray.forEach(card => {
        movieBox.appendChild(card);
    });
}

getMovieCard();

const quiz_button = document.querySelector("#quiz-button");
const quiz_submit = document.querySelector("#quiz-submit");
const quiz_exit = document.querySelector("#exit");
const modal = document.querySelector("#ghibli-quiz");
const results = document.querySelector("#sub-dialog");

quiz_button.addEventListener("click", openModal);
quiz_submit.addEventListener("click", showResults);
quiz_exit.addEventListener("click", closeModal)

function openModal(e)
{
    modal.show();
}

async function showResults(e)
{
    e.preventDefault();
    const movieData = await getMovies();
    let movie = 0;

    //I used AI here to help with the gathering the form values and selecting the right
    // movie to display. I built the forms, buttons, and event listeners by myself

    const genre =
        document.querySelector('input[name="genre"]:checked')?.value;

    const style =
        document.querySelector('input[name="style"]:checked')?.value;

    const tone =
        document.querySelector('input[name="tone"]:checked')?.value;

    let recommendation = "";

    if (genre === "Adventure")
    {
        if (style === "Fantasy")
        {
            recommendation =
                tone === "Exciting"
                ? "Princess Mononoke" 
                : "Spirited Away";
            movie =
                tone === "Exciting"
                ? 8
                : 10;
        }
        else
        {
            recommendation =
                tone === "Exciting"
                ? "The Wind Rises"
                : "Whisper of the Heart";
            movie =
                tone === "Exciting"
                ? 17
                : 7;
        }
    }
    else
    {
        if (style === "Fantasy")
        {
            recommendation =
                tone === "Exciting"
                ? "Howl's Moving Castle"
                : "My Neighbor Totoro";
            movie =
                tone === "Exciting"
                ? 12
                : 2;
        }
        else
        {
            recommendation =
                tone === "Exciting"
                ? "Kiki's Delivery Service"
                : "Only Yesterday";
            movie =
                tone === "Exciting"
                ? 3
                : 4;
        }
    }

    const element = document.querySelector("#results-box");
    element.textContent = `You should watch ${recommendation}!`;
    document.querySelector("#results-box").insertAdjacentHTML("beforeend", `<img src= ${movieData[movie].image}>`);

    results.showModal();
}


function closeModal(e)
{
    modal.close();
    results.close();
}

// Profile Modal
const dialog = document.getElementById("profileDialog");
const openBtn = document.getElementById("openProfileBtn");
const closeBtn = document.getElementById("closeBtn");
const saveBtn = document.getElementById("saveBtn");
 
const welcomeText = document.getElementById("welcome");
const nameInput = document.getElementById("nameInput");

// Open modal
openBtn.addEventListener("click", () => {
    dialog.showModal();
});

// Close modal
closeBtn.addEventListener("click", () => {
    dialog.close();
});

// Save settings
saveBtn.addEventListener("click", () => {
    console.log("Save button triggered");
    const themeSelect = document.querySelector("input[name='theme']:checked").value;
    console.log(themeSelect);
    // const name = nameInput.value.trim();
    const name = document.querySelector("input[name='text']").value.trim();
 
    const url =
        `index.html?name=${encodeURIComponent(name)}&theme=${themeSelect}`;
 
    window.location.href = url;
});
 
// Read URL parameters when page loads
const params = new URLSearchParams(window.location.search);
 
const name = params.get("name");
const theme = params.get("theme");
 
if (name) {
    welcomeText.textContent = `Welcome back ${name}!`;
}
 
if (theme === "dark") {
    document.body.classList.add("dark-mode");
}
 
// Fill modal fields with current values
if (name) {
    nameInput.value = name;
}
 
if (theme) {
    themeSelect.value = theme;
}

// Validated Contact Form
let emailEl = document.querySelector("#email");
const emailError = document.getElementById("emailError");

const formElement = document.forms[0];
let isValid = true;

emailEl.addEventListener("input", emailVal);

function emailVal() {
    // Email Validation
    const email = emailEl.value;
    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    } else {
        emailError.textContent = "";
        isValid = true;
    }
}
formElement.addEventListener("submit", function (e) {
    // stop the form from doing the default action.
    if (!isValid) {
        e.preventDefault();
    }
});
function sanitizeString(input) {
    console.log(input);
    let sanitized = "";
    // Loop through each character in the string
    for (let i = 0; i < input.length; i++) {
        const char = input[i];
        switch (char) {
            case "<":
                sanitized += "&lt;";
                break;
            case ">":
                sanitized += "&gt;";
                break;
            case '"':
                sanitized += "&quot;";
                break;
            case "'":
                sanitized += "&#39;";
                break;
            case "&":
                sanitized += "&amp;";
                break;
            default:
                sanitized += char;
        }
    }
    console.log(sanitized);
    return sanitized;
}
