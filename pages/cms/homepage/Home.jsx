import MainLayout from "../../../layouts/MainLayout";
import "./style.css";

import "bootstrap/dist/css/bootstrap.min.css";

import Banner from "../../../components/home/Banner";
import Offer from "../../../components/home/Offer";
import Discover from "../../../components/home/Discover";
import Globe from "../../../components/home/Globe";
import Advantage from "../../../components/home/Advantage";
import Compare from "../../../components/home/Compare";
import Pricing from "../../../components/home/Pricing";
import SuccessSlider from "../../../components/home/SuccessSlider";
import Faq from "../../../components/home/Faq";
import ContactForm from "../../../components/home/ContactForm";

const Home = () => {
  return (
    <>
    <MainLayout>
        <Banner />
        <Offer />
        <Discover />
        <Globe />
        <Advantage />
        <Compare />
        <Pricing />
        <SuccessSlider />
        <Faq />
        <ContactForm />
      </MainLayout>
    </>
  );
};

export default Home;
