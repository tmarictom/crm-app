import type { Customer } from "./customer-types";

export function filterCustomers(
  customers: Customer[],
  search: string,
  status: string,
  market: string
): Customer[] {
  return customers.filter((customer) => {
    const searchMatch =
      search.trim() === ""
        ? true
        : [
            customer.company_name,
            customer.market,
            customer.category,
            customer.status,
            customer.pipeline_stage,
          ]
            .filter(Boolean)
            .some((value) =>
              value!
                .toLowerCase()
                .includes(search.toLowerCase())
            );

    const statusMatch =
      status === "All"
        ? true
        : customer.status === status;

    const marketMatch =
      market === "All"
        ? true
        : customer.market === market;

    return (
      searchMatch &&
      statusMatch &&
      marketMatch
    );
  });
}

export function getMarkets(
  customers: Customer[]
): string[] {
  return Array.from(
    new Set(
      customers
        .map((c) => c.market)
        .filter(Boolean)
    )
  ).sort();
}

export function getCustomerStats(
  customers: Customer[]
) {
  return {
    total: customers.length,

    active: customers.filter(
      (c) =>
        c.status?.toLowerCase() ===
        "active"
    ).length,

    leads: customers.filter(
      (c) =>
        c.pipeline_stage === "Lead"
    ).length,

    markets: getMarkets(customers)
      .length,
  };
}

export function sortCustomers(
  customers: Customer[]
): Customer[] {
  return [...customers].sort((a, b) =>
    a.company_name.localeCompare(
      b.company_name
    )
  );
}