const darkmodeBtn = document.getElementById("darkmodeBtn");
const body = document.getElementById("body");

if(!localStorage.getItem("darkMode")) {
    localStorage.setItem("darkmode", "light")
}

const setBodyBg = () => {
    const currentMode = localStorage.getItem("darkmode")
    const header = document.querySelector("header")
    const footer = document.querySelector("footer")
    const blogCards = document.querySelectorAll(".border")
    const navLinks = document.querySelectorAll("nav a")
    if(currentMode === "light") {
        body.style.backgroundColor = "#ffffff"
        body.style.color = "#000000"

        header.style.backgroundColor = "#ffffff"
        header.style.color = "#000000"

        footer.style.backgroundColor = "#f3f4f6"
        footer.style.color = "#000000"

        blogCards.forEach(card => {
            card.style.backgroundColor = "#ffffff"
            card.style.color = "#000000"
            card.style.borderColor = "#e5e7eb"
        })

        navLinks.forEach(link => {
            link.style.color = "#4b5563"
        })

        darkmodeBtn.textContent = "Enable Dark mode"
        darkmodeBtn.style.backgroundColor = "#dc2626"
        darkmodeBtn.style.color = "#ffffff"
    } else {
        body.style.backgroundColor = "#0f172a"
        body.style.color = "#ffffff"

        header.style.backgroundColor = "#1e293b"
        header.style.color = "#ffffff"
        header.style.borderColor = "#334155"

        footer.style.backgroundColor = "#1e293b"
        footer.style.color = "#ffffff"
        footer.style.borderColor = "#334155"

        blogCards.forEach(card => {
            card.style.backgroundColor = "#1e293b"
            card.style.color = "#ffffff"
            card.style.borderColor = "#334155"
        })

        navLinks.forEach(link => {
            link.style.color = "#e2e8f0"
        })
        
        darkmodeBtn.textContent = "Enable Light mode"
        darkmodeBtn.style.backgroundColor = "#22c55e"
        darkmodeBtn.style.color = "#ffffff"
    }
}

setBodyBg()

darkmodeBtn.addEventListener("click", () => {
    const currentMode = localStorage.getItem("darkmode")

    const newMode = currentMode === "light" ? "dark" : "light"
    localStorage.setItem("darkmode", newMode)

    setBodyBg()
})