import Image from "next/image";
import React from "react";

const Home = () => {
    return (
        <>
            <h1 className="text-3xl font-bold">Home Page</h1>
            <div>This is the home page of the NextJs Application</div>
            <Image
                src="/hero-parrot.jpg"
                alt="Image of a macaw parrot"
                width={150}
                height={200}
                className="p-2"
            />
        </>
    );
};

export default Home;
