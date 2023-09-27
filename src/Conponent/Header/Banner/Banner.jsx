import { useState } from "react";



const Banner = ({donations}) => {
    const {id,picture,title,category,category_bg,card_bg,text_button_bg} = donation || {}


    const [allCards, setAllCards] = useState(donations);
    const [searched,setSearched] = useState(donations);

    const handleSearchCategory = (e) => {
        const search = document.getElementById("searchText").value;

        e.preventDefault();

        if(search.length) {
            const filterCards = allCards.filter((card) => card.category.toLowerCase());
            if(filterCards) {
                setSearched(filterCards);
            }
        }
        else{
            setSearched(allCards);
        }
    };

    // const [query, setQuery] = useState("")

    function search(e){
        
        setQuery(e.target.value)

    }
    return (
        <div className="lg:h-[600px]">
            <div className="hero h-[30vh] md:h-[50vh] lg:h-[70vh]" style={{backgroundImage: 'url(https://i.ibb.co/nPktXDp/banner.png)'}}>
                <div className="hero-overlay bg-opacity-80 bg-white"></div>
                <div className="hero-content text-center text-neutral-content">
                    <div className="max-w-md text-black">
                        <h1 className="mb-5 text-xl md:text-2xl font-bold">I Grow By Helping People In Need</h1>
                        <div  className="w-full max-w-xl flex mx-auto p-20 text-xl">
                            <input
                                id='searchText'
                                type="text"
                                className="w-full outline-none shadow-2xl md:w-96 placeholder-gray-400 text-gray-900 rounded-l-lg p-4"
                                placeholder="Search here"
                                // onChange={search}
                                // value={query}
                            />
                            <button onClick={handleSearchCategory} className="bg-[#FF444A] text-white rounded-r-lg p-4">Search</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;