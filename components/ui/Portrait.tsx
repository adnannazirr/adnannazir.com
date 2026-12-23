import { Pic } from "./Pic";
import { Clip } from "@/components/animations/Reveal";

export function Portrait({ className = "" }: { className?: string }) {
  return <Clip className={className} from="bottom"><Pic img="adnan-profile" alt="Adnan Nazir in profile, wearing glasses and a dark jacket, with a city skyline behind" sizes="(max-width: 699px) 72vw, (max-width: 1023px) 46vw, 30vw" /></Clip>;
}
