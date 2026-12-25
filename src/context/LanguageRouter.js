import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Router } from "react-router-dom";
import { createBrowserHistory, parsePath } from "@remix-run/router";
import { addressIn, pathOf } from "../data/addresses";
import { useLanguage } from "./LanguageContext";

/**
 * The site's router. Each page has an address per language (data/addresses.js), and the pages do
 * not have to know it: they read and link to "/research", the address bar and the links say
 * "/en/research" while the site is in English. A change of language rewrites the address in
 * place: same page, same scroll position, nothing is mounted again and Back still works.
 */
export default function LanguageRouter({ children }) {
  const { language } = useLanguage();
  const historyRef = useRef(null);
  if (!historyRef.current) historyRef.current = createBrowserHistory({ v5Compat: true });
  const history = historyRef.current;
  const [current, setCurrent] = useState(() => ({ action: history.action, location: history.location }));

  useLayoutEffect(() => history.listen(setCurrent), [history]);

  // The address follows the language: after a switch, on the way back to a page read in the other
  // language, or when a link asked for one with ?lang=, which the address then says by itself.
  useLayoutEffect(() => {
    const { pathname, search, hash } = window.location;
    const params = new URLSearchParams(search);
    const asked = params.has("lang");
    params.delete("lang");
    const rest = params.toString();
    const wanted = addressIn(language, pathOf(pathname)) + (asked ? rest && `?${rest}` : search) + hash;
    if (wanted !== pathname + search + hash) window.history.replaceState(window.history.state, "", wanted);
  }, [language, current]);

  const location = useMemo(() => ({ ...current.location, pathname: pathOf(current.location.pathname) }), [current]);

  const navigator = useMemo(() => {
    const localised = (to) => {
      const parts = typeof to === "string" ? parsePath(to) : to;
      return parts.pathname ? { ...parts, pathname: addressIn(language, pathOf(parts.pathname)) } : parts;
    };
    return {
      createHref: (to) => history.createHref(localised(to)),
      encodeLocation: (to) => history.encodeLocation(to),
      push: (to, state) => history.push(localised(to), state),
      replace: (to, state) => history.replace(localised(to), state),
      go: (delta) => history.go(delta),
    };
  }, [history, language]);

  return (
    <Router location={location} navigationType={current.action} navigator={navigator}>
      {children}
    </Router>
  );
}
