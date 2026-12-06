import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Lock, Key } from "lucide-react";

interface DoorType {
  id: string;
  label: string;
  icon: string;
}

const doorTypes: DoorType[] = [
  {
    id: "single",
    label: "باب دفه",
    icon: "single"
  },
  {
    id: "quarter",
    label: "باب دفه و ربع", 
    icon: "quarter"
  },
  {
    id: "double",
    label: "باب دفتين",
    icon: "double"
  }
];

const DoorIcon = ({ type }: { type: string }) => {
  const iconStyle = "w-full h-full rounded-lg bg-white border-2 border-primary/30 shadow-md";
  
  switch (type) {
    case "single":
      return (
        <div className="w-full h-full flex items-center justify-center bg-white rounded-lg p-2">
          <div className={`${iconStyle} w-20 h-28 relative`}>
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-primary rounded-full"></div>
            <Lock className="absolute top-2 left-2 w-3 h-3 text-primary/60" />
            <div className="absolute bottom-2 left-2 right-2 h-0.5 bg-primary/20"></div>
          </div>
        </div>
      );
    case "quarter":
      return (
        <div className="w-full h-full flex items-center justify-center gap-1 bg-white rounded-lg p-2">
          <div className={`${iconStyle} w-16 h-28 relative`}>
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-primary rounded-full"></div>
            <Lock className="absolute top-2 left-1 w-3 h-3 text-primary/60" />
          </div>
          <div className={`${iconStyle} w-6 h-28 relative`}>
            <div className="absolute bottom-2 left-1 right-1 h-0.5 bg-primary/20"></div>
          </div>
        </div>
      );
    case "double":
      return (
        <div className="w-full h-full flex items-center justify-center gap-1 bg-white rounded-lg p-2">
          <div className={`${iconStyle} w-10 h-28 relative`}>
            <div className="absolute right-1 top-1/2 transform -translate-y-1/2 w-1.5 h-1.5 bg-primary rounded-full"></div>
            <Lock className="absolute top-2 left-1 w-2.5 h-2.5 text-primary/60" />
          </div>
          <div className={`${iconStyle} w-10 h-28 relative`}>
            <div className="absolute left-1 top-1/2 transform -translate-y-1/2 w-1.5 h-1.5 bg-primary rounded-full"></div>
            <Key className="absolute top-2 right-1 w-2.5 h-2.5 text-primary/60" />
          </div>
        </div>
      );
    default:
      return null;
  }
};

const DoorTypeSelector = () => {
  const [selectedType, setSelectedType] = useState<string>("");
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextType = () => {
    setCurrentIndex((prev) => (prev + 1) % doorTypes.length);
  };

  const prevType = () => {
    setCurrentIndex((prev) => (prev - 1 + doorTypes.length) % doorTypes.length);
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-bold mb-6 text-center">اختر نوع الباب</h3>
        
        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <Button
            variant="outline"
            size="icon"
            onClick={prevType}
            className="h-12 w-12 rounded-full border-2 hover:border-primary"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
          
          <div className="flex gap-2">
            {doorTypes.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
                  currentIndex === index ? "bg-primary" : "bg-primary/20"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
          
          <Button
            variant="outline"
            size="icon"
            onClick={nextType}
            className="h-12 w-12 rounded-full border-2 hover:border-primary"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
        </div>

        {/* Door Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {doorTypes.map((type, index) => (
            <Card
              key={type.id}
              className={`cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 min-h-[200px] ${
                selectedType === type.id
                  ? "ring-4 ring-primary border-primary shadow-lg bg-primary/5"
                  : currentIndex === index
                  ? "border-primary/50 shadow-md"
                  : "hover:border-primary/30"
              }`}
              onClick={() => setSelectedType(type.id)}
            >
              <CardContent className="p-6 text-center h-full flex flex-col justify-between">
                <div className="w-full h-32 mx-auto mb-4 flex items-center justify-center bg-gradient-to-br from-secondary/20 to-secondary/5 rounded-lg">
                  <DoorIcon type={type.icon} />
                </div>
                <div>
                  <p className="text-lg font-bold mb-2">{type.label}</p>
                  <div className="flex justify-center gap-2">
                    <Lock className="w-4 h-4 text-primary/60" />
                    <Key className="w-4 h-4 text-primary/60" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      
      {selectedType && (
        <div className="p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl border-2 border-primary/20">
          <div className="flex items-center justify-center gap-3">
            <Lock className="w-5 h-5 text-primary" />
            <p className="text-lg font-semibold">
              النوع المختار: <span className="text-primary">
                {doorTypes.find(type => type.id === selectedType)?.label}
              </span>
            </p>
            <Key className="w-5 h-5 text-primary" />
          </div>
        </div>
      )}
    </div>
  );
};

export default DoorTypeSelector;