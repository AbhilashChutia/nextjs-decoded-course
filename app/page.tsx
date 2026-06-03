import Image from "next/image";
import React from "react";
// import Counter from "./components/Counter";
// import Link from "next/link";

const Home = () => {
    return (
        <>
            <h1 className="text-3xl font-bold">Home Page</h1>
            <div>This is the home page of the NextJs Application</div>
            <Image
                src="/hero-parrot.jpg"
                alt="Image of a macaw parrot"
                width={150}
                height={150}
                className="p-2"
            />
            {/* <Counter />
            <Link href="/server-client-demo">Go to Server Client Demo</Link> */}
        </>
    );
};

export default Home;
