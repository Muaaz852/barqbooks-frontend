"use client";
import theme from "@/constants/theme";
import { Button } from "@mantine/core";
import { FaRegCircle, FaCheckCircle } from "react-icons/fa";
import { useState } from "react";

type PlanType = "annual" | "monthly";

interface SubscriptionPlanType {
  id: PlanType;
  title: string;
  description: string;
  price: string;
}

const subscriptionData: SubscriptionPlanType[] = [
  {
    id: "annual",
    title: "Annual Subscription",
    description: "Renews every 365 days.",
    price: "99/Yearly",
  },
  {
    id: "monthly",
    title: "Monthly Subscription",
    description: "Renews every 30 days.",
    price: "10/Monthly",
  },
];
export const SubscriptionPlan = () => {
  const [selectedPlan, setSelectedPlan] = useState<PlanType>("annual");
  const handlePlanSelection = (planId: PlanType) => {
    setSelectedPlan(planId);
  };
  const handleStart = () => {
    console.log("Selected Plan:", selectedPlan);
  };
  return (
    <div className="tw-bg-barqbooks-white tw-p-[24px] tw-rounded-[12px] tw-flex tw-flex-col tw-gap-[14px] tw-w-full">
      <div className="tw-flex tw-flex-col tw-gap-[14px]">
        <h2 className="tw-text-[18px] tw-font-[600]">Subscription Plan</h2>
        <div className="">
          <h3 className="tw-text-[16px] tw-font-[500]">Free Trials</h3>
          <div className="tw-flex tw-justify-between tw-items-center tw-text-barqbooks-danger">
            <span className="tw-text-sm tw-font-normal">
              Your free trail is ending in
            </span>
            <span className="tw-text-[16px] tw-font-[500]">5 Days</span>
          </div>
        </div>
        <span className="tw-text-[14px] md:tw-text-[16px] tw-font-[500]">
          Activate your account by choosing your plan
        </span>
      </div>
      <div className="tw-flex tw-justify-between lg:tw-flex-row tw-flex-col tw-w-full tw-gap-4 tw-mb-6">
        {subscriptionData.map((plan) => (
          <div
            key={plan.id}
            className={`tw-flex tw-flex-col tw-justify-between
            tw-cursor-pointer tw-gap-[14px] lg:tw-w-[50%] tw-py-[20px] tw-px-[16px] tw-h-[143px] tw-rounded-[8px]
           ${
             selectedPlan === plan.id
               ? "tw-bg-barqbooks-success tw-text-barqbooks-white"
               : "tw-bg-barqbooks-secondary-extraLight tw-text-barqbooks-secondary-color tw-border tw-border-barqbooks-secondary-border "
           }
              
          `}
            onClick={() => handlePlanSelection(plan.id)}
          >
            <div className="tw-flex tw-justify-between tw-items-start">
              <h2 className="tw-text-[16px] tw-font-medium">{plan.title}</h2>
              {selectedPlan === plan.id ? (
                <FaCheckCircle className="tw-h-6 tw-w-6" />
              ) : (
                <FaRegCircle className="tw-h-6 tw-w-6" />
              )}
            </div>
            <div className="tw-flex tw-justify-between tw-items-end">
              <div className="tw-text-sm">{plan.description}</div>
              <div className="tw-text-[14px] md:tw-text-xl tw-font-medium">
                {" "}
                <span className="tw-text-xs">$</span>
                {plan.price}
              </div>
            </div>
          </div>
        ))}
      </div>
      <Button
        styles={{
          root: {
            fontSize: 14,
            fontWeight: 500,
            backgroundColor: theme.primary.default,
            borderRadius: 8,
            padding: 10,
          },
        }}
        onClick={handleStart}
      >
        Start Subscription
      </Button>
    </div>
  );
};
