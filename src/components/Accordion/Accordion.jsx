import { useState } from "react";
import AccordionItem from "../AccordionItem/AccordionItem";

const Accordion = ({ items, accordionId = "accordionExample" }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="accordion" id={accordionId}>
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          index={index + 1}
          title={item.title}
          accordionId={accordionId}
          isOpen={activeIndex === index + 1}
          onToggle={handleToggle}
        >
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
};

export default Accordion;
