import { useLoaderData } from "react-router";
import Apps from "../Apps/Apps";
import Banner from "../Banner/Banner";

const Home = () => {

    const data = useLoaderData();
    console.log(data);
    

    return (
        <div>
           <Banner></Banner> 
           <Apps data={data}></Apps>
        </div>
    );
};

export default Home;