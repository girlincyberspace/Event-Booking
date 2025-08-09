import { MapPin, Clock, Heart } from "lucide-react";

interface EventProps {
  image: string;
  month: string;
  day: number;
  title: string;
  location: string;
  time: string;
}

function Event(props: EventProps) {
  return (
    <div className="flex flex-col">
      <div className="relative w-fit">
        <img
          src={props.image}
          alt="Event"
          className="w-60 h-48 border border-black rounded-2xl"
        />
        <Heart className="absolute top-2 right-2 w-4 h-4 stroke-white" />
        <div className="flex flex-col absolute top-2 left-2 bg-amber-400 p-1 rounded-md items-center">
          <p className="text-sm font-bold">{props.day}</p>
          <p className="text-xs">{props.month}</p>
        </div>
        {/* Added right-2 */}
      </div>
      <p className=" font-medium pt-2">{props.title}</p>
      <div className="flex items-center pt-2 gap-0.5 font-sans text-stone-500">
        <MapPin className="w-4 h-4" />
        <p className="text-sm">{props.location}</p>
      </div>
      <div className="flex items-center pt-1.5 gap-0.5 font-sans text-stone-500">
        <Clock className="w-4 h-4" />
        <p className="text-sm">{props.time}</p>
      </div>
    </div>
  );
}

export default Event;
