const searchbar = document.querySelector(".search-bar");
const inputbox = document.getElementById("inputbox");
const resultcontainer = document.querySelector(".grid");
const showmorebtn = document.querySelector(".load-more");

let keyword = "";
let page = 1;

showmorebtn.style.display = "none";

async function searchimage() {
    keyword = inputbox.value.trim();

    if (keyword === "") {
        alert("Please enter a search term.");
        return;
    }

    showmorebtn.disabled = true;
    showmorebtn.textContent = "Loading...";

    const url = `/api/search?page=${page}&query=${encodeURIComponent(keyword)}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to fetch images.");
        }

        const results = data.results;

        if (page === 1) {
            resultcontainer.innerHTML = "";
        }

        if (page === 1 && results.length === 0) {
            resultcontainer.innerHTML =
                "<h2 style='text-align:center;'>No images found.</h2>";

            showmorebtn.style.display = "none";
            return;
        }

        results.forEach((result) => {
            const imgwrapper = document.createElement("figure");
            imgwrapper.classList.add("card");

            const img = document.createElement("img");
            img.src = result.urls.small;
            img.alt = result.alt_description || "Unsplash Image";
            img.loading = "lazy";

            const imglink = document.createElement("a");
            imglink.href = result.links.html;
            imglink.target = "_blank";
            imglink.rel = "noopener noreferrer";

            imglink.appendChild(img);

            imgwrapper.appendChild(imglink);

            resultcontainer.appendChild(imgwrapper);
        });

        if (page < data.total_pages) {
            showmorebtn.style.display = "block";
        } else {
            showmorebtn.style.display = "none";
        }

    } catch (error) {
        console.error(error);
        alert("Unable to fetch images. Please try again.");
    } finally {
        showmorebtn.disabled = false;
        showmorebtn.textContent = "Load More Results ↓";
    }
}

searchbar.addEventListener("submit", (e) => {
    e.preventDefault();

    page = 1;
    searchimage();
});

showmorebtn.addEventListener("click", () => {
    page++;
    searchimage();
});