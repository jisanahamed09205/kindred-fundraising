import { Link } from "react-router-dom";

const Cards = ({donation}) => {
    // console.log(donation);
    return (
        <div>
            <Link to='' >
                <div className="relative flex flex-col rounded-xl bg-white bg-clip-border text-gray-700 shadow-md">
                    <div className="relative h-96 lg:h-[283px] overflow-hidden rounded-t-xl bg-white bg-clip-border text-gray-700">
                        <img
                        src="https://images.unsplash.com/photo-1629367494173-c78a56567877?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;w=927&amp;q=80"
                        className="h-full w-full object-cover"
                        />
                    </div>
                    <div className="p-6">
                        <p className="block font-sans text-sm font-medium leading-relaxed text-blue-gray-900 antialiased">
                            <small>Health</small>
                        </p>
                        <p className="block font-sans  font-normal leading-normal antialiased">Apple Pods
                        </p>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default Cards;