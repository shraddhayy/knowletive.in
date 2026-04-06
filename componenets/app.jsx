// App.jsx
import styles from "./style";
import HeroSection from "./HeroSection"
import ContactUs from "./contact/page";
const App = () => (
  <div className={`bg-primary ${styles.flexStart}`}>
    <div className={`${styles.boxWidth}`}>
      <HeroSection />
      < ContactUs/>
    </div>
  </div>
);
export default App;