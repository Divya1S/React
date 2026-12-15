import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let ignore = false;

        setLoading(true);
        setError("");

        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((res) => {
            if(!res.ok) throw new Error("Request failed");
            return res.json();
        })
        .then((res) => { if (!ignore) setData(res[currency]);})
        .catch(() => { if (!ignore) setError("Could not load rates");})
        .finally(() => {if (!ignore) setLoading(false);});
        // console.log("in the useEffect", data);

        return () => {ignore = true};
    }, [currency])
    console.log("outside useEffect", data);
    return {data, loading, error};
} 

export default useCurrencyInfo;