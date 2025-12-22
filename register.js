let firstName = document.getElementById("firstName")
let lastName = document.getElementById("lastName")
let emailInput = document.getElementById("emailInput")
let passwordInput = document.getElementById("passwordInput")
let submitBtn = document.getElementById("submitBtn")

let userData = {}

firstName.addEventListener("input", (e) => {
    userData = {
        ...userData,
        firstname: e.target.value
    }
})

lastName.addEventListener("input", (e) => {
  userData = {
    ...userData,
    lastname: e.target.value
  }
})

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

