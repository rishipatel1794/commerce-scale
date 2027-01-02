# Ui Guidelines

**Version:** 0.1 | **Status:** Draft for owner approval | **Day:** 1

## Design direction (proposed)
Modern neutral commerce UI, Inter or Geist, light-first storefront, light/dark admin where useful. Primary #2563EB, text #111827, background #F9FAFB, success #15803D, danger #B91C1C. Verify contrast for actual combinations. 4/8px spacing scale, 8px default radius, clear focus, semantic HTML. Tailwind and shadcn/ui for web; Expo UI choices later. Use Lucide icons with accessible labels.
## Sitemap
Storefront: home → category/search → product → cart → checkout → confirmation; account → orders, addresses, wishlist, support. Admin: login → dashboard → catalog, inventory, promotions, orders, customers, CMS, reports, roles, audit. Seller later: catalog, orders, settlements.
## Wireframes (text baseline)
Home: header/logo/search/account/cart; category navigation; hero; collections; product grid; footer. Product: breadcrumbs; gallery | title/price/variants/availability/add-to-cart; specifications/reviews. Checkout: address → delivery → payment → review; summary beside form on desktop, below on mobile. Admin: sidebar | header | KPI cards | chart | data table; mobile collapsible navigation.
## UX rules
Loading, empty, error, success and disabled states; keyboard navigation; mobile-first layouts; no fake ratings or metrics; no copied branding. Test actual screen widths and accessibility. Wireframes are conceptual, not final visual mockups.
