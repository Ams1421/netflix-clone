import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Row from "./components/Row";
import requests from "./requests";

export default function App() {
  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />

      <Banner />

      <div className="mt-5">
        <Row
          title="Trending Now"
          fetchUrl={requests.fetchTrending}
        />

        <Row
          title="Top Rated"
          fetchUrl={requests.fetchTopRated}
        />

        <Row
          title="Action Movies"
          fetchUrl={requests.fetchActionMovies}
        />

        <Row
          title="Comedy Movies"
          fetchUrl={requests.fetchComedyMovies}
        />

        <Row
          title="Horror Movies"
          fetchUrl={requests.fetchHorrorMovies}
        />
      </div>
    </div>
  );
}