import { useState } from 'react';

const IMAGE_SRC = 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/%D0%9B%D0%B0%D0%B2%D1%80%D0%B0.jpg/1280px-%D0%9B%D0%B0%D0%B2%D1%80%D0%B0.jpg';
const SIZE_STEP = 64;
const MIN_SIZE = 64;

function Image() {
    const [count, setCount] = useState(1);
    const [width, setWidth] = useState(640);

    return (
        <div>
            <a href="https://kyivcity.gov.ua/" target="_blank" rel="noreferrer">
                {Array.from({ length: count }, (_, index) => (
                    <img key={index} className="city-image" src={IMAGE_SRC} alt="Києво-Печерська лавра, Київ" width={width} />
                ))}
            </a>
            <div className="buttons">
                <button type="button" onClick={() => setCount(count + 1)}>Додати</button>
                <button type="button" onClick={() => setWidth(width + SIZE_STEP)}>Збільшити</button>
                <button type="button" onClick={() => setWidth(Math.max(MIN_SIZE, width - SIZE_STEP))}>Зменшити</button>
                <button type="button" onClick={() => setCount(Math.max(0, count - 1))}>Видалити</button>
            </div>
        </div>
    );
}

export default Image;
