const searchInput = document.getElementById("searchInput");
const blogCards = document.querySelectorAll(".blog-card");

searchInput.addEventListener("keyup", function () {
    const filter = searchInput.value.toLowerCase();

    blogCards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(filter)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});