// PLACEHOLDER: the postal code areas the client serves. Each entry is a prefix, so "00" covers
// 00100–00990. While the list is empty, every postal code counts as inside the area.
// Out-of-area requests are still sent; the visitor just sees a friendly note first.
export const serviceArea = {
  placeholder: true,
  postalPrefixes: [] as string[],
};
