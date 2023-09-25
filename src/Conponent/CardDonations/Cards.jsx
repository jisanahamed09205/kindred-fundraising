import { Link } from "react-router-dom";

const Cards = ({donation}) => {
    // console.log(donation);

    const {id,picture,title,category,category_bg,card_bg,text_button_bg} = donation || {}


    return (
        <div>
            <Link to='' >
                <div className="relative flex  flex-col rounded-xl bg-white bg-clip-border text-gray-700 shadow-md">
                    <div className="relative h-96 lg:h-[283px] overflow-hidden rounded-t-xl bg-white bg-clip-border text-gray-700">
                        <img
                        src={picture}
                        className="h-full w-full lg:h-[194px] lg:w-[312px] object-cover"
                        />
                    </div>
                    <div className="p-6">
                        <p className="block font-sans text-sm font-medium leading-relaxed text-blue-gray-900 antialiased">
                            <small>{category}</small>
                        </p>
                        <p className="block font-sans font-normal leading-normal antialiased">{title}                        </p>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default Cards;