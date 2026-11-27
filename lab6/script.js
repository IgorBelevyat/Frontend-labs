const API_URL = 'https://randomuser.me/api/?results=5';

const loadButton = document.getElementById('load-button');
const statusText = document.getElementById('status');
const usersContainer = document.getElementById('users');

function createCard(user) {
    const card = document.createElement('div');
    card.className = 'card';

    const picture = document.createElement('img');
    picture.src = user.picture.large;
    picture.alt = `${user.name.first} ${user.name.last}`;
    card.appendChild(picture);

    const rows = [
        ['Місто', user.location.city],
        ['Мобільний', user.cell],
        ['Країна', user.location.country],
        ['Email', user.email]
    ];
    rows.forEach(([label, value]) => {
        const paragraph = document.createElement('p');
        const title = document.createElement('b');
        title.textContent = `${label}: `;
        paragraph.append(title, value);
        card.appendChild(paragraph);
    });

    return card;
}

loadButton.addEventListener('click', () => {
    statusText.textContent = 'Завантаження...';
    fetch(API_URL)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            return response.json();
        })
        .then((data) => {
            usersContainer.replaceChildren(...data.results.map(createCard));
            statusText.textContent = 'Дані успішно завантажено';
        })
        .catch((error) => {
            statusText.textContent = `Помилка завантаження: ${error.message}`;
        });
});
