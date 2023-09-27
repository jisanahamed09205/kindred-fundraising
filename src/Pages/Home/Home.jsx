import { useLoaderData } from "react-router-dom";
// import Banner from "../../Conponent/Header/Banner/Banner";
import CardDonations from "../../Conponent/CardDonations/CardDonations";
import { useState } from "react";

const Home = () => {
    const donations = useLoaderData();
    // console.log(donation);
    const [fullCampaigns, setFullCampaignes] = useState(donations);
    const [searchValue,setSearchValue] = useState(donations);
    const handleSearch = (e) => {
        const search = document.getElementById("searchInput").value;
        // console.log(search);
        e.preventDefault();
        if(search.length) {
            const filterCampaigns = fullCampaigns.filter(
                (campaign) => campaign.category.toLowerCase() === search.toLowerCase()
            );
            if(filterCampaigns){
                setSearchValue(filterCampaigns);
            }
        }
        else{
            setSearchValue(fullCampaigns);
        }
        // console.log('Hi ami handle search e cap dece');
    };

    // const emptyCampaigns = [];
    // emptyCampaigns.push (...donations);



    return (
        <div>
            <div className="lg:h-[600px]">
                <div className="hero h-[30vh] md:h-[50vh] lg:h-[70vh]" style={{backgroundImage: 'url(https://i.ibb.co/nPktXDp/banner.png)'}}>
                    <div className="hero-overlay bg-opacity-80 bg-white"></div>
                    <div className="hero-content text-center text-neutral-content">
                        <div className="max-w-md text-black">
                            <h1 className="mt-5 text-xl md:text-2xl font-semibold">I Grow By Helping People In Need</h1>
                            <div  className="w-full max-w-xl flex mx-auto p-20 text-xl">
                                <input
                                    id='searchInput'
                                    type="text"
                                    className="w-full outline-none shadow-2xl md:w-96 placeholder-gray-400 text-gray-900 rounded-l-lg p-4"
                                    placeholder="Search here"
                                    // onChange={search}
                                    // value={query}
                                />
                                <button onClick={handleSearch} className="bg-[#FF444A] text-white rounded-r-lg p-4">Search</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <CardDonations searchValue={searchValue}></CardDonations>
        </div>
    );
};

export default Home;