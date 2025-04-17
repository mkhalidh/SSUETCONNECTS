const Hero: any = () => {
    return (
        <div>
            <div className="min-h-[80vh] flex items-center justify-center bg-[#EFEAF4] px-4  mx-auto backdrop:blur-md">
                <div className="flex items-center justify-center flex-col text-center">
                    <h1 className="text-4xl md:text-3xl lg:text-6xl text-[#34B04A] font-extrabold">
                        Share Your <br /> Queries
                    </h1>
                    <p className="text-lg text-gray-500 my-3  ">
                        Discover stories, thinking, and expertise from seniors
                        on any topic.{" "}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Hero;
