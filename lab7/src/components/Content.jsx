import { Component } from 'react';

const FOOTBALL_COLORS = [
    { background: '#0000ff', text: '#ffffff' },
    { background: '#ffff00', text: '#0000ff' }
];

const FILMS_COLORS = [
    { background: '#00cc44', text: '#000000' },
    { background: '#cc0000', text: '#ffffff' }
];

class Content extends Component {
    state = {
        footballClicks: 0,
        filmsClicks: 0
    };

    getStyle(clicks, colors) {
        if (clicks === 0) {
            return undefined;
        }
        const current = colors[(clicks - 1) % colors.length];
        return { backgroundColor: current.background, color: current.text };
    }

    handleFootballClick = () => {
        this.setState((state) => ({ footballClicks: state.footballClicks + 1 }));
    };

    handleFilmsClick = () => {
        this.setState((state) => ({ filmsClicks: state.filmsClicks + 1 }));
    };

    render() {
        const { footballClicks, filmsClicks } = this.state;
        return (
            <main>
                <p>Дата і місце народження: 22 січня 2007 року, м. Миколаїв</p>
                <p>Освіта: Миколаївський ліцей №41; КПІ ім. Ігоря Сікорського, ФІОТ, група ІМ-42</p>
                <p>Хобі:</p>
                <ul>
                    <li>Проєктування систем і застосунків</li>
                    <li>Комп'ютерні ігри</li>
                    <li
                        className="clickable"
                        style={this.getStyle(footballClicks, FOOTBALL_COLORS)}
                        onClick={this.handleFootballClick}
                    >
                        Футбол
                    </li>
                </ul>
                <p
                    className="clickable"
                    style={this.getStyle(filmsClicks, FILMS_COLORS)}
                    onClick={this.handleFilmsClick}
                >
                    Улюблені фільми та книги:
                </p>
                <ol>
                    <li>«Інтерстеллар», 2014</li>
                    <li>«Одіссея», 2026</li>
                    <li>«Людина в пошуках справжнього сенсу», Віктор Франкл</li>
                </ol>
                <p>
                    Київ - столиця України та одне з найстаріших міст Східної Європи, що розкинулося на обох берегах
                    Дніпра. Тут поруч стоять Софійський собор, Києво-Печерська лавра й Золоті ворота, а між ними -
                    сучасні квартали, парки та набережні. Найбільше мені подобаються київські схили над Дніпром,
                    звідки видно лівий берег і мости. Саме в Києві я навчаюся в КПІ, тому це місто стало для мене
                    другим домом.
                </p>
            </main>
        );
    }
}

export default Content;
