import { useEffect, useState } from "react";

export const HookUseEffect = () => {
    //hook useState:permite cambiar el estado de una variable, objeto.....
    const [valor, setValor] = useState<boolean>(false);

    //función que trabaje con el setValor para mcabiar le estado
    const cambiarValor = (): void => {
        setValor(!valor);
    }

    //hook useEffect: permite ejecutar código en segundo plano dentro de nuestro componente
    //1. Se monta o se carga el componente (siempre)
    //2. Sí existe una lista de dependencias
    useEffect(() => {
        //código a ejecutar en segundo plano
        console.log("Desde el useEffect");
    }, [valor]);  //[] corchetes vacíos no tiene dependencias
    //eliminar los corchetes para que se ejecute el hook cada vez que el componente sufre un cambio

    return (
        <div>
            <h3>Hook - UseEffect</h3>
            <button onClick={cambiarValor}>Cambiar</button>
        </div>
    )
}
