import {useState, useEffect} from "react";

const useFetch = (url) => {
    const [data, setData] =useState (null);
    const [loading, setLoading] =useState (true);
    const [error, setError] =useState (null);

    const fetchData = async () =>{
        if (!url) return;

        try {
            setLoading (true);
            setError (null);

            const response = await fetch (url);
            
            if (!response.ok) {
                throw new Error ("Error al cargar los datos");
            }

            const result = await response.json();

            setData (result);
        } catch (err) {
            console.log("Error en la api", err);
            setError(err.message);
        } finally {
            setLoading (false);
        }
        
        };

        useEffect (()=> {
            fetchData ();
        }, [url]);

        return {
            data,
            loading,
            error,
            refetch: fetchData
        };

};
export default useFetch;
