/*
 * The two addresses of a page: /research in French, /en/research in English. Inside the
 * application a page has one path, the French one; context/LanguageRouter.js writes the other in
 * the address bar and in the links while the site is read in English.
 */

/** The path of a page, whatever the language of its address: "/en/research" is "/research". */
export const pathOf = (address) => address.replace(/^\/en(?=\/|$)/, "") || "/";

/** The address of a page in a language. */
export const addressIn = (language, path) => (language === "en" ? `/en${path === "/" ? "" : path}` : path);
