// import StorageInfo from "./components/StorageInfo";
// import { useState } from "react";
import StorageForm from "../features/storage/components/StorageForm";
// import StorageSummary from "./components/StorageSummary";
// import StorageHistory from "./components/StorageHistory";
import PageHeader from "@/components/layout/PageHeader";


const StorageUpdate = () => {
  return (
    <section className="storage">
      <PageHeader title="Update storage policy" description="Биба и Боба" />
      {/* <div className="storage-top">
        <StorageInfo />
        <StorageSummary />
      </div> */}
      <StorageForm />
      {/* <StorageHistory /> */}
    </section>
  );
};

export default StorageUpdate;
