import React, { useState, useEffect } from "react";
import comp1 from "./assets/composition1.jpg";
import comp2 from "./assets/composition2.jpg";
import comp3 from "./assets/composition3.jpg";
import comp4 from "./assets/composition4.jpg";
import comp5 from "./assets/composition5.jpg";

const Comp = () => {
  const images = [comp1, comp2, comp3, comp4, comp5];
  const [current, setCurrent] = useState(0);
  const [manual, setManual] = useState(false);
  const [clicked, setClicked] = useState(false);


  useEffect(() => {
    if (manual) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [manual, images.length]);

  
  const handleChange = (index) => {
    if (index === current) return;
    setClicked(true);
    setManual(true);
    setTimeout(() => {
      setCurrent(index);
      setClicked(false);
      setTimeout(() => setManual(false), 1000);
    }, 300);
  };

  return (
    <div className="bg-[#3B181E] h-200 text-white overflow-hidden">
     
      <div className="relative w-140 h-140 left-20 overflow-hidden">
        
        {!clicked && (
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                className="w-140 h-140 flex-shrink-0 object-cover"
              />
            ))}
          </div>
        )}

        
        {clicked && (
          <img
            src={images[current]}
            alt=""
            className="absolute inset-0 w-140 h-140 object-cover transition-all duration-500 ease-in-out opacity-0 scale-50 translate-y-10"
          />
        )}
      </div>

      <h1 className="uppercase ml-180 text-2xl relative bottom-120">
        композиции и <br />
        шляпные коробки
      </h1>
      <p className="ml-180 relative bottom-120">__________</p>
      <p className="uppercase text-[11px] ml-180 relative bottom-115">
        Композиции могут собираться в любой таре: корзинке, шляпной коробке,
        вазочке <br />
        или декоративных ящиках. Их нет необходимости ставить в вазу, как
        букеты, <br />
        потому что цветы питаются при помощи специальной флористической губки{" "}
        <br />
        под названием оазис. <br />
        Композиции очень удобные для подарка, или оформления мероприятия.
      </p>

      <button className="uppercase text-white border p-4 text-xs w-45 relative bottom-110 left-180 cursor-pointer overflow-hidden group duration-300 hover:text-black">
        <span className="relative z-10">заказать</span>
        <span className="absolute left-0 top-0 w-0 h-full bg-white transition-all duration-300 group-hover:w-full"></span>
      </button>

      <div className="flex gap-5 ml-180 relative bottom-90">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt=""
            onClick={() => handleChange(i)}
            className={`w-20 h-20 cursor-pointer transition-all duration-300 ${
              current === i
                ? "opacity-100 scale-105"
                : "opacity-60 hover:opacity-100 hover:scale-105"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Comp;
