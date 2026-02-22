let pictures = [
    "img/alley.jpg",
    "img/amsterdam.jpg",
    "img/autumn.jpg",
    "img/bridge.jpg",
    "img/bridge2.jpg",
    "img/country.jpg",
    "img/fruhling.jpg",
    "img/mountain.jpg",
    "img/namibia.jpg",
    "img/winter.jpg",
    "img/switzerland.jpg",
    "img/trees.jpg",
    "img/trees2.jpg",
    "img/still.jpg",
    "img/canal.jpg"
];

let description = [
    "'eine allee'",
    "'amsterdam'",
    "'herbst'",
    "'brücke'",
    "'stadt von oben'",
    "'winterlandschaft'",
    "'frühling'",
    "'gebirge'",
    "'wüste namibia",
    "'bergsee'",
    "'schweiz'",
    "'waldweg'",
    "'bäume im schnee'",
    "'häuserfassade'",
    "'gracht'"
];


let currentIndex = 0;


function render() {
    let gallery = document.getElementById("pic-section");

    for (let index = 0; index < pictures.length; index++) {
        gallery.innerHTML += getGal(index);
    }
}


function getGal(index) {
    return `<div onclick="showPic(${index})" id="${index}" 
            class="pic"><img src="${pictures[index]}"></div>`;
  }


function showPic(index) {
    currentIndex = index;

    let overlay = document.getElementById("overlay");
    overlay.classList.toggle("d_none");

    let container = document.getElementById(index);
    let img = container.querySelector("img");
    let src = img.getAttribute("src");
    // currentIndex = pictures.indexOf(src);

    document.getElementById("main-div").classList.toggle("blurred");
    document.getElementById("footer").classList.toggle("blurred");
    document.getElementById("header").classList.toggle("blurred");

    renderOverlay();
}


function renderOverlay() {
    let overlay = document.getElementById("overlay");
    let src = pictures[currentIndex];

    overlay.innerHTML = generateImageHTML(src);
}


function generateImageHTML(src) {
    let count = likeCounts[currentIndex];
    return `
        <div class="gen-img-div-wrapper">
            <div class="gen-img-div">
                <img src="${src}" alt="Bildvorschau">
                <div onclick="skipLeft(event)" class="arrow left-arrow"><i class="fas fa-chevron-left"></i></div>
                <div onclick="skipRight(event)" class="arrow right-arrow"><i class="fas fa-chevron-right"></i></div>
                <div class="icon-bar">
                    <div class="like-container" onclick="like(event)">
                        <i class="fas fa-heart icon-like"></i>
                        <span class="like-count">${count}</span>
                    </div>
                    <i class="fas fa-comment icon-comment"
                    data-description="${description[currentIndex] || 'Kein Text'}"></i>
                </div>
            </div>
        </div>`;
}


function skipLeft(event) {
    event.stopPropagation(); 
    currentIndex = (currentIndex - 1 + pictures.length) % pictures.length;
    renderOverlay();
}


function skipRight(event) {
    event.stopPropagation();
    currentIndex = (currentIndex + 1) % pictures.length;
    renderOverlay();
}


function template(){
    let overlay = document.getElementById("overlay");
    overlay.classList.toggle("d_none");

    document.getElementById("main-div").classList.toggle("blurred");
    document.getElementById("footer").classList.toggle("blurred");
    document.getElementById("header").classList.toggle("blurred");
}


  

            




