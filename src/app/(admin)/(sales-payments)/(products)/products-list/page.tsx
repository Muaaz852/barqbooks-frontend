import ProductsList from "@/features/sales-payments/products/components/products-list/products-list";
import React from "react";

const Products = () => {
  return (
    <ProductsList
      filterButton={{
        show: true,
        filterKey: "productName",
        showAmountRange: true,
      }}
      addButton={{
        show: true,
        label: "Add Products",
        path: "/add-product",
      }}
    />
  );
};

export default Products;
