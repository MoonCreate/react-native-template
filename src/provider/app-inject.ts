import { useState } from "react";
import { createInjection } from "../util/create-injection";

export const appInject = createInjection(() => {
  const counterState = useState(1);

  return {
    counterState,
  }
});
