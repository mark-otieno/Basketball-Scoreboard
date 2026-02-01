
let scoreHome = document.getElementById("digit-display-home")
let scoreGuest = document.getElementById("digit-display-guest")

let homeCount = 0
let guestCount = 0

function home1() {
    homeCount += 1
    scoreHome.textContent = homeCount
}

function home2() {
    homeCount += 2
    scoreHome.textContent = homeCount
}

function home3() {
    homeCount += 3
    scoreHome.textContent = homeCount
}

function guest1() {
    guestCount += 1
    scoreGuest.textContent = guestCount
}

function guest2() {
    guestCount += 2
    scoreGuest.textContent = guestCount
}

function guest3() {
    guestCount += 3
    scoreGuest.textContent = guestCount
}

