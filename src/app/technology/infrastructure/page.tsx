import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { CloudHero } from "./components/cloud/CloudHero";
import { CloudCapabilities } from "./components/cloud/CloudCapabilities";
import CloudScalingFlow from "./components/cloud/CloudScalingFlow";
import { CloudUseCases } from "./components/cloud/CloudUseCases";
import { CloudBenefits } from "./components/cloud/CloudBenefits";
import { CloudCTASection } from "./components/cloud/CloudCTASection";
import { BlockchainHero } from "./components/blockchain/BlockchainHero";
import { BlockchainFeatures } from "./components/blockchain/BlockchainFeatures";
import BlockCreationFlow from "./components/blockchain/BlockCreationFlow";
import { BlockchainApplications } from "./components/blockchain/BlockchainApplications";
import { BlockchainBenefits } from "./components/blockchain/BlockchainBenefits";
import { BlockchainCTASection } from "./components/blockchain/BlockchainCTASection";
import { IoTHero } from "./components/iot/IoTHero";
import { IoTCapabilities } from "./components/iot/IoTCapabilities";
import IoTConnectionFlow from "./components/iot/IoTConnectionFlow";
import { IoTApplications } from "./components/iot/IoTApplications";
import { IoTBenefits } from "./components/iot/IoTBenefits";
import { IoTCTASection } from "./components/iot/IoTCTASection";
import styles from "./page.module.css";



export default function InfrastructurePage() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        {/* Cloud Computing Section */}
        <section id="cloud-computing" className={styles.section}>
          <CloudHero />
          <CloudCapabilities />
          <CloudScalingFlow />
          <CloudUseCases />
          <CloudBenefits />
          <CloudCTASection />
        </section>

        {/* Blockchain Development Section */}
        <section id="blockchain-development" className={styles.section}>
          <BlockchainHero />
          <BlockchainFeatures />
          <BlockCreationFlow />
          <BlockchainApplications />
          <BlockchainBenefits />
          <BlockchainCTASection />
        </section>

        {/* Internet of Things Section */}
        <section id="internet-of-things" className={styles.section}>
          <IoTHero />
          <IoTCapabilities />
          <IoTConnectionFlow />
          <IoTApplications />
          <IoTBenefits />
          <IoTCTASection />
        </section>
      </main>
      <Footer />
    </div>
  );
}
