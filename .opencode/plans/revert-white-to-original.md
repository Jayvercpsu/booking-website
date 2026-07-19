# Revert white → original glass/dark colors

## Booking.jsx (12 edits)

1. Form container: `bg-white rounded-3xl p-8 md:p-12 shadow-xl` → `glass rounded-3xl p-8 md:p-12`
2. Step 1 heading: `text-gray-900` → `text-brand-white`
3. Step 1 Inputs: remove `className="!bg-gray-100 !text-gray-900 !placeholder-gray-400"` from all 3
4. Step 2 heading: `text-gray-900` → `text-brand-white`
5. Step 2 Inputs + Select: remove all `className="!bg-gray-100..."` overrides (6 inputs + 1 select)
6. Step 3 heading: `text-gray-900` → `text-brand-white`
7. Step 3 Budget input: remove `className="!bg-gray-100..."`
8. Step 4 heading: `text-gray-900` → `text-brand-white`
9. Step 4 review cards: `bg-gray-50 rounded-2xl p-6 border border-gray-200` → `glass rounded-2xl p-6`
10. Step 4 text: `text-gray-800` → `text-brand-white`, `text-gray-500` → `text-gray-400`
11. Step 4 notes text: `text-gray-700` → `text-gray-300`
12. Step 4 "No services" text: `text-gray-500` → `text-gray-400`

## MyBookings.jsx (7 edits)

1. Empty state card: `bg-white... border-gray-200` → `glass... border border-white/5`
2. Empty state title: `text-gray-900` → `text-brand-white`
3. Empty state desc: `text-gray-600` → `text-gray-400`
4. Booking cards: `bg-white... border-gray-200` → `glass... border border-white/5`
5. Booking title: `text-gray-900` → `text-brand-white`
6. Booking details: `text-gray-600` → `text-gray-400`
7. Edit/Cancel buttons: `bg-gray-100 text-gray-600` → `glass text-gray-400`
8. Divider: `border-gray-200` → `border-white/5`

## KEPT (not reverted)
- Auto scroll-to-top on Next / Back / Submit
- "Back to Home" button on success screen
