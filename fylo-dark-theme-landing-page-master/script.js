const form = document.querySelector(".form");
const inputEmail = document.getElementById("input-email");
const formBox = document.querySelector(".form-box");
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const value = inputEmail.value.trim();
    const isValidEmail = (email) => emailRegex.test(email);
    if (inputEmail.value === "") {
        showError();
    } else if (!isValidEmail(value)) {
        showError();
    } else {
        showSuccess();
    }
});

function showSuccess() {
    formBox.classList.remove("error");
}
function showError() {
    formBox.classList.add("error");
}
inputEmail.addEventListener("input", () => {
    formBox.classList.remove("error");
});
