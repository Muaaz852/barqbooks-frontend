"use client";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

interface SelectYearProps {
  options: { value: string; label: string }[];
}

export function SelectYear({ options }: SelectYearProps) {
  const [selectedYear, setSelectedYear] = useState(options[0]?.value);
  const handleChange = (newValue: string) => {
    setSelectedYear(newValue);
    console.log(selectedYear, newValue);
  };
  return (
    <Select value={selectedYear} onValueChange={handleChange}>
      <SelectTrigger className="tw-w-[100px] tw-h-[30px] focus:tw-outline-none focus:tw-ring-0 focus:tw-ring-offset-0">
        <SelectValue placeholder="Select year" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {options.map((item) => (
            <SelectItem value={item.value} key={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
