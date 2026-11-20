/**
 * Product catalogue. Order here is the order on the page.
 *
 * `id`       also selects the `p-<id>` CSS hook and the localized name/
 *            description in `copy[lang].productNames` / `productDescriptions`.
 * `mark`     glyph shown on the fallback mock-up when there is no photo.
 * `caption`  small line under the mark on the fallback mock-up.
 * `price`    fixed price in GEL.
 */
export const products = [
  {
    id: "stand",
    soldOut: true,
    image: "/assets/gw_stand.webp",
    mark: "G",
    caption: "★★★★★",
    price: 48,
  },
  {
    id: "card",
    image: "/assets/gw_card.webp",
    mark: "G",
    caption: "★★★★★",
    price: 36,
  },
  {
    id: "sticker",
    image: "/assets/sticker.webp",
    mark: "G",
    caption: "★★★★★",
    price: 32,
  },
  {
    id: "instagram",
    image: "/assets/ig_card.webp",
    mark: "◎",
    caption: "Follow us",
    // Same physical product as `card`, just programmed for a different link.
    price: 36,
  },
  {
    id: "facebook",
    image: "/assets/fb_card.webp",
    mark: "f",
    caption: "Follow us",
    price: 36,
  },
];
