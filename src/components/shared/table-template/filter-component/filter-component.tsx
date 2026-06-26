"use client";
import { Box, Button, Checkbox, Popover, Select, Text } from "@mantine/core";
import { IoMdCalendar } from "react-icons/io";
import { FaCaretDown } from "react-icons/fa";
import { FaSliders } from "react-icons/fa6";
import { DatePickerInput } from "@mantine/dates";
import theme from "@/constants/theme";
import { useFilterStore } from "@/store/useFilterStore";
import { useState } from "react";
import AmountFormatter from "@/utils/amountFormatter";

type FilterTypes = {
  filterKey: string;
  showAccount?: boolean;
  showStatus?: boolean;
  showDateRange?: boolean;
  showAmountRange?: boolean;
  showCategory?: boolean;
  showVerification?: boolean;
};

export default function FilterComponent({
  filterKey,
  showAccount,
  showStatus,
  showDateRange,
  showAmountRange,
  showCategory,
  showVerification,
}: FilterTypes) {
  const {
    filters,
    setAccount,
    setDateRange,
    setStatuses,
    setAmountRange,
    setCategory,
    setVerification,
  } = useFilterStore();
  const statuses = ["Pending", "Overdue", "Paid"];
  const amountRange = [
    `Less than ${AmountFormatter.formatAmount(25, "PKR")}`,

    `${AmountFormatter.formatAmount(
      150,
      "PKR"
    )} - ${AmountFormatter.formatAmount(250, "PKR")}`,

    `${AmountFormatter.formatAmount(
      250,
      "PKR"
    )} - ${AmountFormatter.formatAmount(350, "PKR")}`,

    `Greater than ${AmountFormatter.formatAmount(500, "PKR")}`,
  ];
  const selectedStatuses = filters[filterKey]?.selectedStatuses || [];
  const selectedAmountRange = filters[filterKey]?.selectedAmountRange || [];
  const selectedAccount = filters[filterKey]?.selectedAccount || null;
  const selectedDateRange = filters[filterKey]?.selectedDateRange || undefined;
  const selectedCategory = filters[filterKey]?.selectedCategory || null;
  const selectedVerification = filters[filterKey]?.selectedVerification || null;
  const [opened, setOpened] = useState(false);

  const toggleStatus = (status: string) => {
    setStatuses(
      filterKey,
      selectedStatuses.includes(status)
        ? selectedStatuses.filter((item) => item !== status)
        : [...selectedStatuses, status]
    );
  };

  const toggleAmountRange = (range: string) => {
    setAmountRange(
      filterKey,
      selectedAmountRange.includes(range)
        ? selectedAmountRange.filter((item) => item !== range)
        : [...selectedAmountRange, range]
    );
  };
  return (
    <Popover
      styles={{
        dropdown: {
          height: `${showCategory && "30rem"}`,
          overflow: "scroll",
        },
      }}
      shadow="md"
      radius={8}
      width={345}
      position="bottom-end"
      withArrow
      trapFocus
      opened={opened}
      onChange={setOpened}
      closeOnClickOutside
    >
      <Popover.Target>
        <Button
          onClick={() => setOpened((o) => !o)}
          variant="default"
          radius={8}
          leftSection={
            <FaSliders className="tw-text-barqbooks-secondary-color" />
          }
          styles={{
            root: {
              color: theme.primary.default,
              fontSize: 14,
              fontWeight: 500,
              padding: "10px 14px",
              border: `1px solid ${theme.secondary.border}`,
            },
          }}
        >
          Filter
        </Button>
      </Popover.Target>
      <Popover.Dropdown
        styles={{ dropdown: { padding: "25px 25px 35px 25px" } }}
      >
        <div className="">
          <Text fw={700} fz="lg" mb="sm">
            Filter
          </Text>
          <Box className="tw-flex tw-flex-col tw-gap-[16px]">
            {showAccount && (
              <Select
                styles={{
                  input: {
                    border: `1px solid ${theme.secondary.border}`,
                  },
                  label: {
                    fontSize: 14,
                    fontWeight: 500,
                    color: theme.secondary.color,
                  },
                }}
                size="md"
                label="Account Type"
                value={selectedAccount}
                onChange={(value) => {
                  setAccount(filterKey, value);
                  setOpened(true);
                }}
                radius="md"
                placeholder="Currrent"
                data={["Cash in hand"]}
                rightSection={<FaCaretDown />}
              />
            )}
            {showCategory && (
              <Select
                styles={{
                  input: {
                    border: `1px solid ${theme.secondary.border}`,
                  },
                  label: {
                    fontSize: 14,
                    fontWeight: 500,
                    color: theme.secondary.color,
                  },
                }}
                size="md"
                label="Category"
                value={selectedCategory}
                onChange={(value) => {
                  setCategory(filterKey, value);
                  setOpened(true);
                }}
                radius="md"
                placeholder="Category"
                data={["All", "Bills", "Invoices"]}
                rightSection={<FaCaretDown />}
              />
            )}
            {showVerification && (
              <Select
                styles={{
                  input: {
                    border: `1px solid ${theme.secondary.border}`,
                  },
                  label: {
                    fontSize: 14,
                    fontWeight: 500,
                    color: theme.secondary.color,
                  },
                }}
                size="md"
                label="Verified"
                value={selectedVerification}
                onChange={(value) => {
                  setVerification(filterKey, value);
                  setOpened(true);
                }}
                radius="md"
                placeholder="Verified"
                data={["Checked", "Unchecked"]}
                rightSection={<FaCaretDown />}
              />
            )}

            {showDateRange && (
              <DatePickerInput
                styles={{
                  input: {
                    border: `1px solid ${theme.secondary.border}`,
                  },
                  label: {
                    fontSize: 12,
                    fontWeight: 500,
                    color: theme.secondary.color,
                  },
                }}
                type="range"
                allowSingleDateInRange
                size="md"
                value={selectedDateRange}
                onChange={(value) => {
                  setDateRange(filterKey, value);
                  setOpened(true);
                }}
                label="Date Range"
                radius="md"
                placeholder="Select Date"
                rightSection={<IoMdCalendar width={40} height={40} />}
              />
            )}
            {showAmountRange && (
              <div className="tw-flex tw-flex-col tw-gap-[16px]">
                <p className="tw-text-[14px] tw-font-medium">Your Budget</p>
                {amountRange.map((range) => (
                  <Checkbox
                    color={theme.primary.default}
                    key={range}
                    label={range}
                    checked={selectedAmountRange.includes(range)}
                    onChange={() => {
                      toggleAmountRange(range);
                      setOpened(true);
                    }}
                  />
                ))}
              </div>
            )}

            {showStatus && (
              <div className="tw-flex tw-flex-col tw-gap-[16px]">
                <Box className="tw-flex tw-gap-[16px] tw-flex-col">
                  {statuses.map((status) => (
                    <Checkbox
                      color={theme.primary.default}
                      key={status}
                      label={status}
                      checked={selectedStatuses.includes(status)}
                      onChange={() => {
                        toggleStatus(status);
                        setOpened(true);
                      }}
                    />
                  ))}
                </Box>
                <Box className="tw-flex tw-text-[13px] tw-font-[500] tw-gap-2 tw-text-barqbook-success-color">
                  <span
                    className="tw-cursor-pointer"
                    onClick={() => setStatuses(filterKey, statuses)}
                  >
                    Select all
                  </span>
                  |
                  <span
                    className="tw-cursor-pointer"
                    onClick={() => setStatuses(filterKey, [])}
                  >
                    Unselect all
                  </span>
                </Box>
              </div>
            )}
          </Box>
        </div>
      </Popover.Dropdown>
    </Popover>
  );
}
