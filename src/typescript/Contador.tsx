//rafc + enter

import { useState } from "react";

//Componente React
export const Contador = () => {
    //hook useState: permite cambiar el estado (valor) de variables, arreglos, objetos, componentes
    const [contador, setContador] = useState<number>(0);

    //función que va a trabajar con el setContador par actualizar el estado del contador
    const cambiarContador = (numero: number): void => { //1
        //llamar la función setContador para modificar el estado del contador
        setContador(contador + numero);
        //setContador(5)
    }

    /* const cambiarContador2 = (numero: number): void => { //1
        setContador(contador - numero);
    } */

    return (
        <div>
            <h3>Contador: <small>{contador}</small></h3>
            <button className="btn btn-primary"
                onClick={() => cambiarContador(1)}>
                +1
            </button>
            &nbsp;
            <button className="btn btn-primary"
                onClick={() => cambiarContador(-1)}>
                -1
            </button>
        </div>
    )
}
