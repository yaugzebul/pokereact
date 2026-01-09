import React from 'react';
import Navigation from "../components/Navigation.jsx";
import Pokemons from "../components/Pokemons.jsx";

function Home() {
    return (
        <div>
            <h2>Home</h2>
            <Navigation />
            <Pokemons />
        </div>
    );
}

export default Home;