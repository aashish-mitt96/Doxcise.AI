import FooterSection from "./(components)/Footer";
import Header from "./(components)/Header";
import HowItWorksSection from "./(components)/HowItWorks";
import MainSection from "./(components)/MainSection";

export default function Home() {
  return (
    <div>
      <Header/>
      <MainSection/>
      <HowItWorksSection/>
      <FooterSection/>
    </div>
  );
}
