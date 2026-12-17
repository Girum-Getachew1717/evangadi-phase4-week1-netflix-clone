import "./App.css";
import { Route, Routes } from "react-router-dom";
import Header from "./Components/Header/Header";
import Banner from "./Components/Banner/Banner";
import Row from "./Components/Row/Row";
import Footer from "./Components/Footer/Footer";
import { rows } from "./Data/movies";

function HomePage() {
  return (
    <>
      <Banner />
      {rows.map((row) => (
        <Row key={row.title} title={row.title} movies={row.movies} />
      ))}
      <Footer />
    </>
  );
}

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}

export default App;
