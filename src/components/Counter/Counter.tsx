// import { useState } from "react";

// export default function Counter({ value, onUpdate }: ICounter) {
//   const [clicks, setClicks] = useState(0);
//   return <button onClick={setClicks(clicks + 1)}>Clicks: {clicks}</button>;
// }

interface ICounter {
  value: number;
  onUpdate: () => void;
}

export default function Counter({ value, onUpdate }: ICounter) {
  return <button onClick={onUpdate}>Clicks: {value}</button>;
}
