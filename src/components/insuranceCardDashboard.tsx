import type { insuranceCardType } from "../types/cardType";
import PrudentialLogo from "../../public/assets/images/PrudentialLogo.png";
import LineChartDefault from "./lineChart";
import AdiraLogo from "../../public/assets/images/AdiraLogo.png";
import ProgressiveLogo from "../../public/assets/images/ProgressiveLogo.png";
import { ArrowUp, ChevronDown, ChevronUp } from "lucide-react";

const InsuranceCardDashboard = ({
  cardTitle,
  cardSubText,
  numberOfCustomer,
  percentage,
}: insuranceCardType) => {
  const getIcon = (item: any) => {
    if (item === "Prudential Insurance") {
      return <img src={PrudentialLogo} height={60} width={60} />;
    } else if (item === "Adira Insurance") {
      return <img src={AdiraLogo} height={60} width={60} />;
    } else {
      return <img src={ProgressiveLogo} height={60} width={60} />;
    }
  };
  return (
    <div className="flex flex-row justify-between bg-white shadow-2xs hover:shadow-lg p-4 rounded-4xl w-auto transition-shadow duration-300">
      <div className="flex flex-col justify-between">
        <div>{getIcon(cardTitle)}</div>
        <div className="flex flex-col justify-start">
          <div>{cardTitle}</div>
          <div className="self-start text-gray-400 text-sm">{cardSubText}</div>
        </div>
      </div>
      <div className="flex flex-col justify-start self-center pb-7">
        <LineChartDefault />
      </div>
      <div className="flex flex-col justify-between gap-6">
        <div
          className={`self-end ${
            parseFloat(percentage) < 0 ? "text-red-500" : "text-blue-500"
          } flex flex-row`}
        >
          <div>{percentage}%</div>
          {parseFloat(percentage) < 0 ? <ChevronDown /> : <ChevronUp />}
        </div>

        <div className="flex flex-col justify-end">
          <div className="self-end">{numberOfCustomer}</div>
          <div className="self-end text-gray-400 text-sm">{"Customer"}</div>
        </div>
      </div>
    </div>
  );
};

export default InsuranceCardDashboard;
