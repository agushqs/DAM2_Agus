import React, { useState } from "react";

function SearchBar({onSearch}){
    const [busqueda, setBusqueda] = useState('');

    const submit = (e) => {
        e.preventDefault();
        onSearch(busqueda);
    }

    return (
        <form onSubmit={submit}>
            <input type="text" value={busqueda} placeholder="Search character.."
                onChange={(e) => setBusqueda(e.target.value)}
            />
            <button type="submit">Search</button>
        </form>
    );
}

export default SearchBar;