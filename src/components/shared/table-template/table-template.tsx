"use client";
import {
  MantineReactTable,
  MRT_GlobalFilterTextInput,
  useMantineReactTable,
} from "mantine-react-table";
import theme from "@/constants/theme";
import { Button } from "@mantine/core";
import { LuDownload } from "react-icons/lu";
import { BsPlusLg } from "react-icons/bs";
import { FaCaretDown, FaCaretUp } from "react-icons/fa";
import { FaCaretLeft } from "react-icons/fa";
import { FaCaretRight } from "react-icons/fa";
import { RxCross1 } from "react-icons/rx";
import "./table-template.scss";
import Link from "next/link";
import { useFilterStore } from "@/store/useFilterStore";
import DateTimeFormatter from "@/utils/dateTimeHelper";
import FilterComponent from "./filter-component/filter-component";

type GenericTableProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: any;
  title?: string;
  seeAllButton?: {
    show?: boolean;
    path?: string;
  };
  addButton?: {
    show?: boolean;
    label?: string;
    path?: string;
  };
  filterButton?: {
    show: boolean;
    showAccount?: boolean;
    showStatus?: boolean;
    showDateRange?: boolean;
    showAmountRange?: boolean;
    showCategory?: boolean;
    showVerification?: boolean;
    filterKey: string;
  };
  exportButton?: {
    show: boolean;
  };
  pagination?: {
    show?: boolean;
    pageSize?: number;
    totalData?: number;
  };
  searchInput?: {
    show: boolean;
    alignSearchInput?: "RIGHT" | "LEFT";
  };
  placeholder?: string;
  columnOrder?: string[];
};
const TableTemplate = ({
  data,
  columns,
  title,
  seeAllButton,
  addButton,
  filterButton,
  exportButton,
  pagination,
  searchInput = { show: true, alignSearchInput: "LEFT" },
  placeholder,
  columnOrder = [],
}: GenericTableProps) => {
  const { filters } = useFilterStore();
  const hasFilters = Boolean(
    filterButton &&
      filters[filterButton.filterKey] &&
      (filters[filterButton.filterKey]?.selectedStatuses?.length ||
        filters[filterButton.filterKey]?.selectedAccount ||
        filters[filterButton.filterKey]?.selectedDateRange ||
        filters[filterButton.filterKey]?.selectedAmountRange?.length ||
        filters[filterButton.filterKey]?.selectedCategory ||
        filters[filterButton.filterKey]?.selectedVerification)
  );

  const table = useMantineReactTable({
    columns,
    data,
    state: {
      columnOrder,
    },
    icons: {
      IconSortAscending: () => (
        <FaCaretDown className="tw-text-barqbooks-secondary-extraExtraDard tw-relative tw-right-0" />
      ),
      IconSortDescending: () => (
        <FaCaretUp className="tw-text-barqbooks-secondary-extraExtraDard" />
      ),
      IconArrowsSort: () => (
        <FaCaretDown className="tw-text-barqbooks-secondary-extraExtraDard" />
      ),
    },
    initialState: {
      pagination: { pageSize: pagination?.pageSize || 5, pageIndex: 0 },
      showGlobalFilter: true,
    },
    enableColumnOrdering: false,
    enableColumnFilterModes: false,
    enableRowActions: false,
    enableFullScreenToggle: false,
    enableDensityToggle: false,
    enableHiding: false,
    enableFilters: true,
    enablePagination: pagination?.show ? true : false,
    enableBottomToolbar: pagination?.show ? true : false,
    enableGlobalFilter: true,
    enableColumnActions: false,
    enableStickyHeader: true,
    enableTopToolbar: true,
    enableSorting: true,
    mantineSearchTextInputProps: {
      placeholder: `Search ${placeholder}`,
    },
    mantineTableHeadCellProps: {
      style: {
        backgroundColor: theme.secondary.extraLight,
        fontSize: 14,
        fontWeight: 500,
        padding: "14px 12px",
        border: "none",
      },
    },
    mantinePaginationProps: {
      previousIcon: () => <FaCaretLeft color={theme.primary.default} />,
      nextIcon: () => <FaCaretRight color={theme.primary.default} />,
      withEdges: false,
      radius: "8px",
      size: "md",
      className: "tw-flex tw-gap-2 tw-items-center",
      showRowsPerPage: false,
    },
    paginationDisplayMode: "pages",
    renderTopToolbar: ({ table }) => {
      return (
        <div
          className={`tw-flex tw-justify-between tw-items-center tw-px-6 tw-bg-white tw-border-b ${
            searchInput.show ? "tw-py-4" : "tw-py-0"
          }`}
        >
          {searchInput.show && (
            <div
              className={`tw-flex ${
                searchInput.alignSearchInput === "RIGHT" &&
                "tw-w-full tw-justify-between"
              } ${
                searchInput.alignSearchInput === "LEFT" &&
                "tw-items-center tw-gap-4"
              }`}
            >
              <h2 className="tw-font-semibold tw-text-[20px]">{title}</h2>
              <MRT_GlobalFilterTextInput
                table={table}
                radius={"md"}
                variant="unstyled"
                styles={{
                  input: {
                    fontSize: 14,
                    fontWeight: 500,
                    color: theme.secondary.dark,
                    border: `1px solid ${theme.secondary.border}`,
                  },
                }}
              />
            </div>
          )}
          <div
            className={` ${
              searchInput.alignSearchInput === "RIGHT" && "tw-hidden"
            } ${
              searchInput.alignSearchInput === "LEFT" &&
              "tw-flex tw-items-center tw-gap-4"
            }`}
          >
            {/* Active Filter */}
            <div
              className={`${
                !hasFilters
                  ? "tw-border-none"
                  : "tw-border tw-border-barqbooks-secondary-border"
              } tw-rounded-[8px] tw-p-[5px] tw-flex tw-items-center tw-gap-[6px]`}
            >
              {filterButton &&
                filters[filterButton?.filterKey]?.selectedStatuses?.map(
                  (status, index) => (
                    <Button
                      key={index}
                      variant="default"
                      radius={4}
                      rightSection={
                        <RxCross1
                          width={5.5}
                          height={5.5}
                          className="tw-cursor-pointer"
                          onClick={() =>
                            useFilterStore
                              .getState()
                              .removeStatus(filterButton.filterKey, status)
                          }
                        />
                      }
                      styles={{
                        root: {
                          backgroundColor: theme.secondary.extraLight,
                          color: theme.secondary.dark,
                          fontSize: 12,
                          height: "26px",
                          fontWeight: 500,
                          border: "none",
                          cursor: "auto",
                        },
                      }}
                    >
                      {status}
                    </Button>
                  )
                )}
              {filterButton &&
                filters[filterButton?.filterKey]?.selectedAccount && (
                  <Button
                    variant="default"
                    radius={4}
                    rightSection={
                      <RxCross1
                        width={5.5}
                        height={5.5}
                        className="tw-cursor-pointer"
                        onClick={() =>
                          useFilterStore
                            .getState()
                            .removeAccount(filterButton.filterKey)
                        }
                      />
                    }
                    styles={{
                      root: {
                        backgroundColor: theme.secondary.extraLight,
                        color: theme.secondary.dark,
                        fontSize: 12,
                        height: "26px",
                        fontWeight: 500,
                        border: "none",
                        cursor: "auto",
                      },
                    }}
                  >
                    {filters[filterButton.filterKey]?.selectedAccount}
                  </Button>
                )}
              {filterButton &&
                filters[filterButton?.filterKey]?.selectedCategory && (
                  <Button
                    variant="default"
                    radius={4}
                    rightSection={
                      <RxCross1
                        width={5.5}
                        height={5.5}
                        className="tw-cursor-pointer"
                        onClick={() =>
                          useFilterStore
                            .getState()
                            .removeCategory(filterButton.filterKey)
                        }
                      />
                    }
                    styles={{
                      root: {
                        backgroundColor: theme.secondary.extraLight,
                        color: theme.secondary.dark,
                        fontSize: 12,
                        height: "26px",
                        fontWeight: 500,
                        border: "none",
                        cursor: "auto",
                      },
                    }}
                  >
                    {filters[filterButton.filterKey]?.selectedCategory}
                  </Button>
                )}
              {filterButton &&
                filters[filterButton?.filterKey]?.selectedVerification && (
                  <Button
                    variant="default"
                    radius={4}
                    rightSection={
                      <RxCross1
                        width={5.5}
                        height={5.5}
                        className="tw-cursor-pointer"
                        onClick={() =>
                          useFilterStore
                            .getState()
                            .removeVerification(filterButton.filterKey)
                        }
                      />
                    }
                    styles={{
                      root: {
                        backgroundColor: theme.secondary.extraLight,
                        color: theme.secondary.dark,
                        fontSize: 12,
                        height: "26px",
                        fontWeight: 500,
                        border: "none",
                        cursor: "auto",
                      },
                    }}
                  >
                    {filters[filterButton.filterKey]?.selectedVerification}
                  </Button>
                )}
              {filterButton &&
                filters[filterButton?.filterKey]?.selectedDateRange && (
                  <Button
                    variant="default"
                    radius={4}
                    rightSection={
                      <RxCross1
                        width={5.5}
                        height={5.5}
                        className="tw-cursor-pointer"
                        onClick={() =>
                          useFilterStore
                            .getState()
                            .removeDateRange(filterButton.filterKey)
                        }
                      />
                    }
                    styles={{
                      root: {
                        backgroundColor: theme.secondary.extraLight,
                        color: theme.secondary.dark,
                        fontSize: 12,
                        height: "26px",
                        fontWeight: 500,
                        border: "none",
                        cursor: "auto",
                      },
                    }}
                  >
                    {DateTimeFormatter.formatDateRange(
                      filters[filterButton?.filterKey]?.selectedDateRange
                    )}
                  </Button>
                )}
              {filterButton &&
                filters[filterButton?.filterKey]?.selectedAmountRange?.map(
                  (amountRange, index) => (
                    <Button
                      key={index}
                      variant="default"
                      radius={4}
                      rightSection={
                        <RxCross1
                          width={5.5}
                          height={5.5}
                          className="tw-cursor-pointer"
                          onClick={() =>
                            useFilterStore
                              .getState()
                              .removeAmountRange(
                                filterButton.filterKey,
                                amountRange
                              )
                          }
                        />
                      }
                      styles={{
                        root: {
                          backgroundColor: theme.secondary.extraLight,
                          color: theme.secondary.dark,
                          fontSize: 12,
                          height: "26px",
                          fontWeight: 500,
                          border: "none",
                          cursor: "auto",
                        },
                      }}
                    >
                      {amountRange}
                    </Button>
                  )
                )}
            </div>
            {filterButton?.show && (
              <FilterComponent
                filterKey={filterButton.filterKey}
                showAccount={filterButton.showAccount}
                showStatus={filterButton.showStatus}
                showDateRange={filterButton.showDateRange}
                showAmountRange={filterButton.showAmountRange}
                showCategory={filterButton.showCategory}
                showVerification={filterButton.showVerification}
              />
            )}

            {/* Sell All Button */}
            {seeAllButton?.show && (
              <Link href={seeAllButton.path || ""}>
                <Button
                  variant="default"
                  radius={8}
                  styles={{
                    root: {
                      backgroundColor: theme.secondary.extraLight,
                      color: theme.primary.default,
                      fontSize: 14,
                      fontWeight: 500,
                      padding: "10px 14px 10px 10px",
                      border: "none",
                    },
                  }}
                >
                  See All
                </Button>
              </Link>
            )}

            {/* Export Button */}
            {exportButton?.show && (
              <Button
                variant="default"
                radius={8}
                leftSection={<LuDownload className="tw-relative tw-left-1" />}
                styles={{
                  root: {
                    backgroundColor: theme.secondary.extraLight,
                    color: theme.primary.default,
                    fontSize: 14,
                    fontWeight: 500,
                    padding: "10px 14px 10px 10px",
                    border: "none",
                  },
                }}
              >
                Export
              </Button>
            )}

            {/* Add Button */}
            {addButton?.show && (
              <Link href={addButton.path || ""}>
                <Button
                  variant="default"
                  radius={8}
                  leftSection={
                    <BsPlusLg size={20} className="tw-relative tw-left-1" />
                  }
                  styles={{
                    root: {
                      backgroundColor: theme.primary.default,
                      color: theme.white.default,
                      fontSize: 14,
                      fontWeight: 500,
                      padding: "10px 14px 10px 10px",
                      border: "none",
                    },
                  }}
                >
                  {addButton.label}
                </Button>
              </Link>
            )}
          </div>
        </div>
      );
    },
  });

  const paginationState = table.getState().pagination;
  const pageSize = paginationState.pageSize;
  const pageIndex = paginationState.pageIndex;
  const totalRows = data.length;

  const startRow = pageIndex * pageSize + 1;
  const endRow = Math.min((pageIndex + 1) * pageSize, totalRows);

  return (
    <div
      className={`tw-relative ${
        pagination?.show ? "tw-rounded-[8px]" : "tw-rounded-t-[8px]"
      } tw-overflow-hidden`}
    >
      {pagination?.show && (
        <div className="tw-absolute tw-bottom-[20px] tw-left-[24px] tw-z-50 tw-text-barqbooks-secondary-color">
          Showing {startRow}-{endRow} from {totalRows}
        </div>
      )}
      <MantineReactTable table={table} />
    </div>
  );
};

export default TableTemplate;
