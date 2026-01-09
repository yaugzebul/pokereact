import React, {useEffect, useState} from 'react';
import DataTable from "react-data-table-component";
import "../styles/Pokemons.css"
function Pokemons() {
    const[data , setData] = useState( []);
 const apiUrl = import.meta.env.VITE_POKEMON_API
   // console.log(data);

 // Hook de ReactJS qui vas se lancer automatiquement au chargement du composant
    useEffect(() => {
        const controller = new AbortController();

        // Définition d'une fonction asynchrone pour la requête
        const fetchPokemons = async () => {
            try {
        const response = await fetch(`${apiUrl}/pokemon?limit=151`, {
            signal : controller.signal,
            });

            if (!response.ok){
                throw new Error(`HTTP Error. ${Response.status}`);
            }

            const json = await response.json();
               // console.log(json);
            // Transformation des données
                const pokemons = json.results.map((pokemon) => {
                    pokemon.id = pokemon.url
                        .replace(`${apiUrl}/pokemon/`, "")
                        .slice(0, -1);
                         return pokemon;
                    // console.log(pokemon);
                });
                console.log(pokemons);
            setData(pokemons);
            } catch (err){
                if(err.name !== 'AbortError'){
                    console.log(err);
                }
            }
        };

        fetchPokemons();

        // Cleanup function pour annuler la requête si le composant se démonte
        return () => controller.abort();
    }, [apiUrl]);

    // Définition des colonnes pour DataTables
    const column = [
        {
            name: '#',
            selector: (row) => row.id,
            sortable: true,
            width: "50px",
        },
        {
        name: "Nom",
            selector: (row) => row.name,
            sortable: true,
        },
        {
            name: "Voir plus",
            cell: (row) => (<button>Afficher</button>),
            width: "150px"
        },
    ];

    return (
        <div className={"pokefull"}>
            <div className={"pokemons"}>
                <h1>Pokemons</h1>
                <DataTable
                    columns={column}
                    data={data}
                    pagination
                    striped={true}
                    title={"Liste des pokémons"}
                ></DataTable>
            </div>
        </div>
    );
}

export default Pokemons;