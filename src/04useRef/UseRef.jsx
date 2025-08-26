import React from 'react'

export const UseRef = () => {
    /* usRef está aumentando el valor peor no lo renderiza, el aumento de valor se renderizara 
    solo cuando alla un evento  o un cambio que haga que se renderize el componente de nuevo */
    const countRef = React.useRef(0);

    function handleAddOne() {
        console.log('me llamaron incremntando...');
        countRef.current += 1;
    }

    return (
        <>
            <h1>Count: {countRef.current}</h1>
            <hr />
            {/* clicking this will not change display count */}
            <button onClick={handleAddOne}>+ 1</button>
        </>
    );
}
