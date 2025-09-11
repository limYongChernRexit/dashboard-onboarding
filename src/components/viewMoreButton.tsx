import { Button } from "./ui/button";

const ViewMoreButton = () => {
  return (
    <Button
      variant={"outline"}
      className="bg-transparent px-4 py-4 border border-blue-400 rounded-full font-bold text-blue-400 hover:text-blue-400"
    >
      View More
    </Button>
  );
};

export default ViewMoreButton;
