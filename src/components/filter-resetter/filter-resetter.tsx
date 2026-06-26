"use client";
import { useFilterStore } from "@/store/useFilterStore";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export const FilterResetter = () => {
  const pathName = usePathname();
  const { reset } = useFilterStore();
  useEffect(() => {
    reset();
  }, [pathName]);

  return null;
};
