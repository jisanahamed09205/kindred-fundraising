const Banner = () => {
    return (
        <div className="lg:h-[600px]">
            <div className="hero h-[30vh] md:h-[50vh] lg:h-[70vh]" style={{backgroundImage: 'url(https://i.ibb.co/nPktXDp/banner.png)'}}>
                <div className="hero-overlay bg-opacity-80 bg-white"></div>
                <div className="hero-content text-center text-neutral-content">
                    <div className="max-w-md text-black">
                        <h1 className="mb-5 text-xl md:text-2xl font-bold">I Grow By Helping People In Need</h1>
                        <button className="btn btn-primary">Get Started</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;