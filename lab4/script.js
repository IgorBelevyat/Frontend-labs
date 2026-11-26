const IMAGE_SRC = 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/%D0%9B%D0%B0%D0%B2%D1%80%D0%B0.jpg/1280px-%D0%9B%D0%B0%D0%B2%D1%80%D0%B0.jpg';
const IMAGE_ALT = 'Києво-Печерська лавра, Київ';
const SIZE_STEP = 64;
const MIN_SIZE = 64;

const footballItem = document.getElementById('hobby-football');
const filmsTitle = document.querySelector('.films-title');

const footballColors = [
    { background: '#0000ff', text: '#ffffff' },
    { background: '#ffff00', text: '#0000ff' }
];

const filmsColors = [
    { background: '#00cc44', text: '#000000' },
    { background: '#cc0000', text: '#ffffff' }
];

function changeColors(element, colorSets) {
    const clicks = Number(element.dataset.clicks || 0);
    const colors = colorSets[clicks % colorSets.length];
    element.style.backgroundColor = colors.background;
    element.style.color = colors.text;
    element.dataset.clicks = clicks + 1;
}

footballItem.addEventListener('click', () => changeColors(footballItem, footballColors));
filmsTitle.addEventListener('click', () => changeColors(filmsTitle, filmsColors));

const cityLink = document.getElementById('city-link');
let imageWidth = 640;

function getImages() {
    return cityLink.querySelectorAll('img');
}

function applyWidth() {
    getImages().forEach((image) => {
        image.width = imageWidth;
    });
}

document.getElementById('add-button').addEventListener('click', () => {
    const image = document.createElement('img');
    image.src = IMAGE_SRC;
    image.alt = IMAGE_ALT;
    image.width = imageWidth;
    cityLink.appendChild(image);
});

document.getElementById('zoom-in-button').addEventListener('click', () => {
    imageWidth += SIZE_STEP;
    applyWidth();
});

document.getElementById('zoom-out-button').addEventListener('click', () => {
    imageWidth = Math.max(MIN_SIZE, imageWidth - SIZE_STEP);
    applyWidth();
});

document.getElementById('remove-button').addEventListener('click', () => {
    const images = getImages();
    if (images.length > 0) {
        images[images.length - 1].remove();
    }
});
