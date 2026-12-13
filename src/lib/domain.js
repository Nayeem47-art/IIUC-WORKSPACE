// Allows name@ac.bd and name@anything.ac.bd (e.g. student@iiuc.ac.bd)
const RE = /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/i;
export const isCampusEmail = (email = "") => RE.test(email.trim());
