import { Pic } from "./Pic";
import { Clip } from "@/components/animations/Reveal";

/** Black and white, printed in the site's ink: the pale backdrop takes the indigo and the face stays natural in shape. */
export function Portrait({ className = "" }: { className?: string }) {
  return <Clip className={className} from="bottom"><div className="portrait"><Pic img="adnan-nazir" alt="Adnan Nazir" sizes="(max-width: 699px) 70vw, (max-width: 1023px) 40vw, 30vw" /></div></Clip>;
}
