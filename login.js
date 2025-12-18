let emailInput = document.getElementById("emailInput")
let passwordInput = document.getElementById("passwordInput")
let submitBtn = document.getElementById("submitBtn")

let userData = {}

emailInput.addEventListener("input", (e) => {
    userData = {
        ...userData,
        email: e.target.value
    }
})

passwordInput.addEventListener("input", (e) => {
    userData = {
        ...userData,
        password: e.target.value
    }
})

submitBtn.addEventListener("click", () => {
    console.log(userData)
})