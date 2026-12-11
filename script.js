// link aanroepen
const burgerMenuButton = document.querySelector('header button')
const burgerMenu = document.querySelector('header nav')

// link laten luisteren naar klik en functie uitvoeren
burgerMenuButton.addEventListener('click', toggleMenu)

// functie
function toggleMenu() {
    burgerMenu.classList.toggle('is-open')
}