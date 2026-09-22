import "./FeaturedPackages.css";

import packages from "../../data/packages";
import PackageCard from "../PackageCard/PackageCard";

function FeaturedPackages() {
  return (
    <section className="featured-packages">

      <h2>Featured Packages</h2>

      <div className="packages-container">

        {packages.map((packageData) => (
          <PackageCard
            key={packageData.id}
            tourPackage={packageData}
          />
        ))}

      </div>

    </section>
  );
}

export default FeaturedPackages;