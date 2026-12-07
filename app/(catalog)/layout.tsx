// Reuse the site chrome without its loading boundary: category validation must
// finish before headers are sent, so missing categories receive HTTP 404.
export { default } from "../(site)/layout";
