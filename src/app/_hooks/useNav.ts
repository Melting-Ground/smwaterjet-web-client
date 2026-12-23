import { useState } from "react";

export const useNav = () => {
  const [isOpen, onOpen] = useState(false);
  const [currentItem, onNavItemHover] = useState("");

  return { isOpen, onOpen, currentItem, onNavItemHover };
};
