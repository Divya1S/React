function Card({ img, imgAlt, eyebrow, title, pricing, url }) {
    return(
        <div className="w-72">
            <img className="rounded-lg" src={img} alt={imgAlt}/>
            <div className="mt-4">
                <div className="text-xs font-bold text-sky-500">{eyebrow}</div>
                <div className="mt-1 font-bold text-gray-200">
                    <a href={url} className="hover:underline">{title}</a>
                </div>
                <div className="mt-2 text-sm text-gray-200">{pricing}</div>
            </div>
        </div>
    );
}

export default Card;