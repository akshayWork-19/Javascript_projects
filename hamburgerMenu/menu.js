const hamburgerButton = document.getElementById("hamburger");
const nav = document.getElementById("nav");
const closeBtn = document.getElementById("close");


let isModalOpen = true;

hamburgerButton.addEventListener('click', function () {
    if (isModalOpen) {
        console.log(closeBtn.style.display);
        console.log("worked-true");
        closeBtn.style.display = "none";
        nav.style.display = "none";
        isModalOpen = false;
    } else {
        console.log("worked-false");
        closeBtn.style.display = "inline";
        isModalOpen = true;
        nav.style.display = "flex";
    }
})


closeBtn.addEventListener('click', function () {
    if (isModalOpen) {
        nav.style.display = "none";
        isModalOpen = false;
    } else {
        nav.style.display = "flex";
        isModalOpen = true;
    }
})
