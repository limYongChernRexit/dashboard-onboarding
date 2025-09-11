import "./App.css";
import AreaTable from "./components/areaTable";
import DashboardCard from "./components/dashboardCard";
import TimePeriodSelector from "./components/timePeriodSelector";
import ViewMoreButton from "./components/viewMoreButton";
import TableDisplay from "./components/table";
import InsuranceCardDashboard from "./components/insuranceCardDashboard";
import { ChartPieDonutText } from "./components/pieChart";
import type { Invoice } from "./types/invoice";
import { renderInvoiceRow } from "./components/row/topSalesRow";
import { transactionRow } from "./components/row/transactionRow";
import type { Transaction } from "./types/transaction";

function App() {
  const weekMonthYear = [
    { value: "Week", label: "Week" },
    { value: "Month", label: "Month" },
    { value: "Year", label: "Year" },
  ];
  const topSales = [
    { value: "All", label: "All" },
    { value: "Active", label: "Active" },
    { value: "Inactive", label: "Inactive" },
  ];
  const monthYear = [
    { value: "Month", label: "Month" },
    { value: "Year", label: "Year" },
  ];
  const transaction = [
    { value: "All", label: "All" },
    { value: "Paid", label: "Paid" },
    { value: "Late", label: "Late" },
    { value: "Unpaid", label: "Unpaid" },
  ];

  const myInvoices: Invoice[] = [
    {
      customer: "INV001",
      insurance: "Prudential",
      totalValue: "$250.00",
      status: "Active",
    },
    {
      customer: "INV002",
      insurance: "ManuLife",
      totalValue: "$150.00",
      status: "Inactive",
    },
    {
      customer: "INV003",
      insurance: "Sinarmas",
      totalValue: "$350.00",
      status: "Inactive",
    },
    {
      customer: "INV004",
      insurance: "Sinarmas",
      totalValue: "$350.00",
      status: "Active",
    },
  ];

  const transactions: Transaction[] = [
    {
      customer: "INV001",
      insurance: "Prudential",
      totalValue: "$250.00",
      dueDate: "1/2/2025",
      invoice: "1234568",
      userId: "1234578",
      status: "Paid",
    },
    {
      customer: "INV002",
      insurance: "ManuLife",
      totalValue: "$150.00",
      dueDate: "3/1/2025",
      invoice: "1234678",
      userId: "12345678",
      status: "Late",
    },
    {
      customer: "INV003",
      insurance: "Sinarmas",
      totalValue: "$350.00",
      dueDate: "1/1/2025",
      invoice: "12345678",
      userId: "12345678",

      status: "Unpaid",
    },
  ];

  const TopSalesHeader = [
    { key: "customer", label: "Customer" },
    { key: "insurance", label: "Insurance" },
    { key: "totalValue", label: "Total Value" },
    { key: "status", label: "Status" },
  ] as const;

  return (
    <div className="flex flex-col gap-20">
      <div>
        <div className="flex justify-start items-start mb-5">
          <div className="font-bold text-3xl">Category</div>
        </div>
        <div className="flex flex-row gap-3">
          <DashboardCard
            cardSubText="2.200.000+"
            cardTitle="General Insurance"
          />
          <DashboardCard cardSubText="1.100.000+" cardTitle="Life Insurance" />
          <DashboardCard
            cardSubText="3.962.000+"
            cardTitle="Health Insurance"
          />
          <DashboardCard
            cardSubText="1.498.000+"
            cardTitle="Education Insurance"
          />
          <DashboardCard cardSubText="1.276.000+" cardTitle="Auto Insurance" />
        </div>
      </div>
      <div className="flex flex-row justify-between items-stretch gap-14">
        {/* Left Column: Total Revenue and Top Sales */}
        <div className="flex flex-col flex-1.5 gap-7">
          {/* This section will take up its natural height */}
          <div>
            <div className="flex justify-between gap-7 mb-5">
              <div className="flex items-end gap-7 mb-5">
                <div className="font-bold text-3xl">Total Revenue</div>
                <TimePeriodSelector options={weekMonthYear} />
              </div>
              <ViewMoreButton />
            </div>
            <AreaTable />
          </div>

          {/* This section will take up its natural height */}
          <div>
            <div className="flex justify-between gap-7 mb-5">
              <div className="flex items-end gap-7 mb-5">
                <div className="font-bold text-3xl">Top Sales</div>
                <TimePeriodSelector options={topSales} />
              </div>
              <ViewMoreButton />
            </div>
            <TableDisplay
              data={myInvoices}
              headers={TopSalesHeader}
              renderRow={renderInvoiceRow}
            />
          </div>
        </div>

        {/* Right Column: Best Insurance and Category Data */}
        <div className="flex flex-col flex-1 gap-7">
          {/* Best Insurance Section */}
          <div className="flex-1">
            <div className="flex justify-between gap-7 mb-5">
              <div className="flex gap-7 mb-5 item-start">
                <div className="font-bold text-3xl">Best Insurance</div>
              </div>
              <ViewMoreButton />
            </div>
            <div className="flex flex-col gap-1">
              <InsuranceCardDashboard
                cardSubText="Life Insurance"
                cardTitle="Prudential Insurance"
                numberOfCustomer={618151}
                percentage="+3.80"
              />
              <InsuranceCardDashboard
                cardSubText="General Insurance"
                cardTitle="Adira Insurance"
                numberOfCustomer={553689}
                percentage="+2.76"
              />
              <InsuranceCardDashboard
                cardSubText="Auto Insurance"
                cardTitle="Progressive Insurance"
                numberOfCustomer={413730}
                percentage="-1.06"
              />
            </div>
          </div>

          {/* This section will take up its natural height */}
          <div>
            <div className="flex justify-between gap-7 mb-5">
              <div className="flex gap-7 mb-5 item-start">
                <div className="font-bold text-3xl">Category Data</div>
                <TimePeriodSelector options={monthYear} />
              </div>
            </div>
            <ChartPieDonutText />
          </div>
        </div>
      </div>
      <div>
        <div className="flex justify-between items-start mb-5">
          <div className="flex gap-7 mb-5 item-start">
            <div className="font-bold text-3xl">Transaction</div>
            <TimePeriodSelector options={transaction} />
          </div>
          <ViewMoreButton />
        </div>
        <TableDisplay
          data={transactions}
          headers={TopSalesHeader}
          renderRow={transactionRow}
        />
      </div>
    </div>
  );
}

export default App;
