import Banner from "./components/banner";
import Footer from "./components/footer";
import ProductHighlights from "./components/ProductHighlights";

export default async function Home() {
  // console.log("Session Data:", session);
  return (
    <div className="">
      <Banner></Banner>
      <ProductHighlights></ProductHighlights>
    </div>
  );
}
