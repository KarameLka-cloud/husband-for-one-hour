export interface NavItem {
  label: string;
  href: string | null;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Услуги", href: "#services" },
  { label: "Цены", href: null },
  { label: "Отзывы", href: null },
  { label: "Контакты", href: "#request" },
];
