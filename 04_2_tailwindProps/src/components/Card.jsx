//props destructuring
function Card({ img="/fallback.jpg", imgAlt="Resort Image", eyebrow, title="Untitled Stay", pricing="Price on request", url="#", owner="Unknown host", paymentOptions=[]}) {
    return(
        <div className="w-72">
            <img className="rounded-lg" src={img} alt={imgAlt}/>
            <div className="mt-4">
                <div className="text-xs font-bold text-sky-500">{eyebrow}</div>
                <div className="text-xs font-bold text-sky-500">{owner}</div>
                <div className="text-xs font-bold text-sky-500 flex gap-2">{paymentOptions.map((option) => (
                    <span key={option}>{option}</span>
                ))}</div>
                <div className="mt-1 font-bold text-gray-200">
                    <a href={url} className="hover:underline">{title}</a>
                </div>
                <div className="mt-2 text-sm text-gray-200">{pricing}</div>
            </div>
        </div>
    );
}

export default Card;

//img="/fallback.jpg" this is example of we put default value
//Defaults only apply when the prop is missing or undefined not when it's null or ""