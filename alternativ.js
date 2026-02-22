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
    return `<div onclick="showPic(${index})" id="${index}" class="pic"><img src="${pictures[index]}" alt="Bild"></div>`;
  }


function showPic(index) {
    currentIndex = index;
    

    document.getElementById("main-div").classList.toggle("blurred");
    document.getElementById("footer").classList.toggle("blurred");
    document.getElementById("header").classList.toggle("blurred");

    let overlay = document.getElementById("overlay");
    overlay.classList.toggle("d_none");
    overlay.innerHTML = renderPopup(index);

}


function renderPopup(index) {

    let count = likeCounts[currentIndex];

    return ` <div class="gen-img-div-wrapper">
        <div class="gen-img-div">
            <img src="${pictures[index]}" alt="Bildvorschau">
            <div onclick="skipLeft(event, ${index})" class="arrow left-arrow"><i class="fas fa-chevron-left"></i></div>
            <div onclick="skipRight(event, ${index})" class="arrow right-arrow"><i class="fas fa-chevron-right"></i></div>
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
    document.getElementById("overlay").innerHTML = renderPopup(currentIndex);
}


function skipRight(event) {
    event.stopPropagation(); 
    currentIndex = (currentIndex + 1) % pictures.length;
    document.getElementById("overlay").innerHTML = renderPopup(currentIndex);
}


function template(){
    let overlay = document.getElementById("overlay");
    overlay.classList.toggle("d_none");

    document.getElementById("main-div").classList.toggle("blurred");
    document.getElementById("footer").classList.toggle("blurred");
    document.getElementById("header").classList.toggle("blurred");
}


  
