import Header from './components/Header';
import Content from './components/Content';
import Image from './components/Image';
import GoodsCard from './components/GoodsCard';
import goods from './goods';

function App() {
    return (
        <>
            <section>
                <Header />
                <Content />
                <Image />
            </section>
            <section>
                <h2>Галерея товарів</h2>
                <div className="gallery">
                    {goods.map((item) => (
                        <GoodsCard key={item.id} image={item.image} name={item.name} price={item.price} />
                    ))}
                </div>
            </section>
        </>
    );
}

export default App;
