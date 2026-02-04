//rafc - componente de react

//Crear una interface que define la estructura del objeto persona
interface Persona {
    nombreCompleto: string;
    edad: number;
    direccion: Direccion;
}

interface Direccion {
    pais: string;
    ciudad: string;
    casaNumero: number;
}

export const Interfaces = () => {

    //Crear objeto
    const persona: Persona = {
        nombreCompleto: "Viviana Flores",
        edad: 34,
        direccion: {
            pais: "Ecuador",
            ciudad: "Quito",
            casaNumero: 365
        }
    }

    //acceder a las propiedades del objeto
    //persona.direccion;
    //persona.nombreCompleto = "Viviana Flores";
    //las interfaces no se pueden instanciar
    //const personaInstancia = new Persona();

    return (
        <div>
            <h3>Interfaces</h3>
            {JSON.stringify(persona)}
        </div>
    )
}
