import {
  FirstAidIcon,
  GraduationCapIcon,
  PersonIcon,
  UsersIcon,
  VanIcon,
} from "@phosphor-icons/react";
import type { cardType } from "../types/cardType";

const DashboardCard = ({ cardTitle, cardSubText }: cardType) => {
  const getIcon = (item: any) => {
    if (item === "General Insurance") {
      return (
        <div className="bg-blue-200 p-1.5 rounded-4xl">
          <UsersIcon size={25} color="#81bbe9" />
        </div>
      );
    } else if (item === "Life Insurance") {
      return (
        <div className="bg-green-200 p-1.5 rounded-4xl">
          <PersonIcon size={25} color="#52c5a7" />
        </div>
      );
    } else if (item === "Health Insurance") {
      return (
        <div className="bg-orange-200 p-1.5 rounded-4xl">
          <FirstAidIcon size={25} color="#c6747b" />
        </div>
      );
    } else if (item === "Education Insurance") {
      return (
        <div className="bg-indigo-200 p-1.5 rounded-4xl">
          <GraduationCapIcon size={25} color="#7e99d3" />
        </div>
      );
    } else {
      return (
        <div className="bg-purple-200 p-1.5 rounded-4xl">
          <VanIcon size={25} color="#b981ea" />
        </div>
      );
    }
  };
  return (
    <div className="bg-white shadow-2xs hover:shadow-lg p-4 rounded-4xl w-60 transition-shadow duration-300">
      <div className="flex flex-row justify-start pb-7">
        {getIcon(cardTitle)}
      </div>

      <div className="flex flex-row justify-start">{cardTitle}</div>
      <div className="flex flex-row justify-start text-gray-400 text-sm">
        {cardSubText} customers
      </div>
    </div>
  );
};

export default DashboardCard;
