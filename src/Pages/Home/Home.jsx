import { useLoaderData } from "react-router-dom";
import Banner from "../../Conponent/Header/Banner/Banner";
import CardDonations from "../../Conponent/CardDonations/CardDonations";

const Home = () => {
    const donation = useLoaderData();
    // console.log(donation);
    return (
        <div>
            <Banner></Banner>
            <CardDonations donation={donation}></CardDonations>
        </div>
    );
};

export default Home;