// const section = document.querySelector('.hscroll');
// const track = document.querySelector('.box-tugas');   // sebelumnya .hscroll-track

// let distance = 0;

// function setup() {
//     distance = track.scrollWidth - window.innerWidth;
//     if (distance < 0) distance = 0;
//     section.style.height = (distance + window.innerHeight) + 'px';
//     update();
// }

// function update() {
//     if (distance === 0) return;
//     const rect = section.getBoundingClientRect();
//     const progress = Math.min(Math.max(-rect.top / distance, 0), 1);
//     track.style.transform = `translateX(${-progress * distance}px)`;
// }

// let ticking = false;
// window.addEventListener('scroll', () => {
//     if (!ticking) {
//         requestAnimationFrame(() => { update(); ticking = false; });
//         ticking = true;
//     }
// });

// window.addEventListener('resize', setup);
// window.addEventListener('load', setup);
// setup();

const section = document.querySelector('.hscroll');
const track = document.querySelector('.box-tugas');

let distance = 0;

function setup() {
    distance = Math.max(track.scrollWidth - window.innerWidth, 0);
    section.style.height = (distance + window.innerHeight) + 'px';
    update();
}

function update() {
    if (distance === 0) return;
    const rect = section.getBoundingClientRect();
    const progress = Math.min(Math.max(-rect.top / distance, 0), 1);
    track.style.transform = `translateX(${-progress * distance}px)`;
}

window.addEventListener('scroll', update, { passive: true });
window.addEventListener('resize', setup);
window.addEventListener('load', setup);
setup();

// pokeball scroll

const sectionLoreScroll = document.querySelector(".hscroll-lore");
const boxLore = document.querySelector(".box-lore");
const lastCardYear = boxLore?.querySelector(".card-year:last-child");
const pokeballLore = document.querySelector(".pokeball-roll");

let loreDistance = 0;

function setupLoreScroll() {
    if (!sectionLoreScroll || !boxLore) return;

    boxLore.style.transform = "translate3d(0px, 0, 0)";

    const viewportWidth = window.innerWidth;
    let scrollDistance = 0;

    if (lastCardYear) {
        const containerEl = boxLore.closest(".conteiner-lore");
        const containerStyle = containerEl ? window.getComputedStyle(containerEl) : null;
        const paddingRight = containerStyle ? parseFloat(containerStyle.paddingRight) || 0 : 0;

        const endOfLastCard = lastCardYear.offsetLeft + lastCardYear.offsetWidth + paddingRight;
        scrollDistance = Math.max(endOfLastCard - viewportWidth, 0);
    } else {
        scrollDistance = Math.max(boxLore.scrollWidth - viewportWidth, 0);
    }

    loreDistance = scrollDistance;
    sectionLoreScroll.style.height = `${loreDistance + window.innerHeight}px`;
    updateLoreScroll();
}

function updateLoreScroll() {
    if (!sectionLoreScroll || !boxLore) return;

    if (loreDistance <= 0) {
        boxLore.style.transform = "translate3d(0px, 0, 0)";
        return;
    }

    const rect = sectionLoreScroll.getBoundingClientRect();
    const progress = Math.min(Math.max(-rect.top / loreDistance, 0), 1);

    const currentX = -progress * loreDistance;
    boxLore.style.transform = `translate3d(${currentX}px, 0, 0)`;

    if (pokeballLore) {
        const angle = progress * 720;
        pokeballLore.style.transform = `translateY(-50%) rotate(${angle}deg)`;
    }
}

window.addEventListener("scroll", updateLoreScroll, { passive: true });
window.addEventListener("resize", setupLoreScroll);
window.addEventListener("load", setupLoreScroll);
setupLoreScroll();