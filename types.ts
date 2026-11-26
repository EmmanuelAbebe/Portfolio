import { ReactNode } from "react";

export type SectionId = "about" | "projects" | "contacts";

export const SECTIONS: { id: SectionId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "contacts", label: "Contacts" },
];

export type AccordionProps = {
  heading: ReactNode;
  children: ReactNode;

  // authored on the item, read by AccordionGroup
  itemKey?: string;

  // injected by AccordionGroup
  isOpen?: boolean;
  onToggle?: () => void;
};

export type AccordionGroupProps = {
  children: ReactNode;
  defaultOpenKey?: string;
  collapsible?: boolean; // allow closing the currently open item
};

export type SectionProps = {
  id: string;
  title?: string; // omitted where the header already names the section
  className?: string;
  children: ReactNode;
};
