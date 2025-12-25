import React, { useState } from "react";
import PropTypes from "prop-types";

const AccordionItem = ({
  title,
  children,
  index,
  isOpen,
  onToggle,
  accordionId = "accordionExample",
  className = "",
  titleClassName = "",
  contentClassName = "",
  showNumber = true,
  numberedTitle = true,
}) => {
  const collapseId = `collapse-${accordionId}-${index}`;
  const headingId = `heading-${accordionId}-${index}`;

  const formattedTitle =
    numberedTitle && showNumber
      ? `${String(index).padStart(2, "0")}. ${title}`
      : title;

  return (
    <div className={`accordion-item ${className}`}>
      <h2 className="accordion-header" id={headingId}>
        <button
          className={`accordion-button ${
            isOpen ? "" : "collapsed"
          } ${titleClassName}`}
          type="button"
          onClick={() => onToggle(index)}
          aria-expanded={isOpen}
          aria-controls={collapseId}
        >
          {formattedTitle}
        </button>
      </h2>

      <div
        id={collapseId}
        className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}
        aria-labelledby={headingId}
      >
        <div className={`accordion-body ${contentClassName}`}>{children}</div>
      </div>
    </div>
  );
};

export default AccordionItem;
