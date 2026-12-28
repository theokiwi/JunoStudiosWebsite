import React from "react";
import junoAnimation from '../../assets/imgs/JunoWalking.webp';

export default function JunoWalking({width = "1140", height = "740"}) {
  return (
    <img
      src={junoAnimation}
      alt="Mascote da marca JunoStudios (um tatu azul) andando em uma animação em loop"
      width={width}
      height={height}
      fetchPriority="high"
      className="juno-gif duration-300
                 ease-in-out
                 hover:scale-110"
    />
  );
}
