import VendorsList from "@/features/purchase/vendors/components/vendors-list/vendors-list";
import React from "react";

const Vendors = () => {
  return (
    <VendorsList
      filterButton={{
        show: true,
        filterKey: "venderName",
        showAmountRange: true,
      }}
      addButton={{
        show: true,
        label: "Add Vendor",
        path: "/add-vendor",
      }}
    />
  );
};

export default Vendors;
