const menuButton = document.getElementById('menuButton');
const menu = document.getElementById('menu');
const closeMenuButton = document.getElementById('closeMenuButton');
let count = 0;
function openMenu() {
    if (count % 2 == 0) {
        console.log("Menu button clicked");
        menuButton.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        menu.style.display = 'flex';
        menu.classList.add('menu');
        menu.classList.remove('closeMenuButton');
        count++;
    }
    else {
        console.log("Close menu button clicked");
        menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
        menu.classList.add('closeMenuButton');
        menu.classList.remove('menu');
        count++;
    }
}


