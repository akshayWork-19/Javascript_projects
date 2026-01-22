let imageSrc = document.getElementById("image");
let userName = document.getElementById("userName");
let userRole = document.getElementById("userRole");
let userAbout = document.getElementById("userAbout");
let backButton = document.getElementById("back-button");
let forwardButton = document.getElementById("forward-button");
let surpriseButton = document.getElementById("surprise");


let reviews = [];
let currentIndex = 0;

async function getReviews() {
    const response = await fetch('http://localhost:3000/reviews');
    reviews = await response.json();
    console.log(reviews);

    currentReview(currentIndex);
    setUpEventListeners();
}


function currentReview(index) {
    if (reviews.length == 0) return;
    const review = reviews[index];

    imageSrc.src = review.profile_url;
    userName.textContent = review.profile_name;
    userAbout.textContent = review.about;
    userRole.textContent = review.role;
}

function setUpEventListeners() {
    backButton.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
        currentReview(currentIndex);
    })
    forwardButton.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % reviews.length;
        currentReview(currentIndex);
    })
    surpriseButton.addEventListener('click', () => {
        currentIndex = Math.floor(Math.random() * (reviews.length));
        currentReview(currentIndex);
    })
}


getReviews();






