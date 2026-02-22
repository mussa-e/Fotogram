let likeCounts = JSON.parse(localStorage.getItem("likeCounts")) || Array(pictures.length).fill(0);

function like(event) {
    event.stopPropagation();
    likeCounts[currentIndex]++;

    localStorage.setItem("likeCounts", JSON.stringify(likeCounts));

    let likeContainer = event.currentTarget;
    let countElem = likeContainer.querySelector(".like-count");
    countElem.textContent = likeCounts[currentIndex];
}