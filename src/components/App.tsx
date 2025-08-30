import Product from "./Product/Product";
import Button from "./Button/Button";
import Alert from "./Alert/Alert";
import Mailbox from "./Mailbox/Mailbox";
import UserMenu from "./User/UserMenu";
import Counter from "./Counter/Counter";
import ToggleClick from "./ToggleClick/ToggleClick";
import Coordinator from "./Coordinator/Coordinator";

import { useState } from "react";

export default function App() {
  const [clicks, setClicks] = useState(0);

  const handleClick = () => {
    setClicks(clicks + 1);
  };

  return (
    <>
      <Counter value={clicks} onUpdate={handleClick} />
      <Counter value={clicks} onUpdate={handleClick} />

      <Alert />
      <Alert type="success" />
      <Alert type="error" />

      <Coordinator />

      <ToggleClick />

      <UserMenu name="Bob" />

      <Button variant="primary" text="Login" />
      <Button variant="secondary" text="Follow" />

      <Mailbox username="Max" messages={["Hi", "How are you?"]} />

      <Product
        name="Tacos With Lime"
        imgUrl="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?w=640"
        price={10.99}
      />
      <Product
        name="Fries and Burger"
        imgUrl="https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?w=640"
        price={14.29}
      />
    </>
  );
}
