//rafc - componente react
export const TiposBasicos = () => {
    //Código typescript
    //Tipos de datos - variables
    //Cadenas - string
    //let nombre: string | number = "Viviana";
    //nombre = 34;
    //let nombre: string = "Viviana";

    //Tipos de datos - constantes
    const nombre: string = "Viviana";
    const edad: number = 34;
    const donanteOrganos: boolean = true;

    //Tipos de datos - arreglos
    const poderes: string[] = ["velocidad", "volar", "invisibilidad"];
    //agregar elementos en el arreglo
    poderes.push("fuerza");

    return (
        <div>
            <h3>Tipos básicos</h3>
            {nombre}, {edad}, {donanteOrganos ? "donante" : "no donante"}
            <br/>
            {poderes.join(", ")}
        </div>
    )
}
