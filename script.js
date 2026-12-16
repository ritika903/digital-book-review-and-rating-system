
function showMessage(bookName) {
    alert("You selected: " + bookName);
}


const reviewForm = document.getElementById("reviewForm");

if (reviewForm) {

    reviewForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("username").value;
        let book = document.getElementById("book").value;
        let rating = document.getElementById("rating").value;
        let review = document.getElementById("review").value;

        let reviewList = document.getElementById("reviewList");

        let card = document.createElement("div");
        card.className = "review-card";

        let heading = document.createElement("h3");
        heading.textContent = book;

        let user = document.createElement("p");
        user.textContent = "By: " + name;

        let stars = document.createElement("p");
        stars.textContent = "Rating: " + "⭐".repeat(Number(rating));

        let comment = document.createElement("p");
        comment.textContent = review;

        card.append(heading, user, stars, comment);
        reviewList.prepend(card);

        reviewForm.reset();

        alert("Your review has been submitted!");
    });
}



// Signup Demo
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Signup form submitted successfully!");

        signupForm.reset();
    });
}

// Login Demo
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Login form submitted successfully!");

        loginForm.reset();
    });
}
