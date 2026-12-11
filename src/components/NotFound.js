import React from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiSearch, FiFolder } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";
import { openPalette } from "./CommandPalette";

/** Friendly 404 instead of a silent redirect, with the most useful ways out. */
export default function NotFound() {
  const { language } = useLanguage();
  const fr = language === "fr";
  return (
    <section className="relative z-10 mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 pt-28 text-center">
      <p className="font-display text-7xl font-semibold text-gradient-futuristic sm:text-8xl">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
        {fr ? "Cette page n’existe pas" : "This page doesn’t exist"}
      </h1>
      <p className="mt-4 max-w-md text-brand-text/75">
        {fr
          ? "Le lien est peut-être ancien ou mal copié. Voici de quoi retrouver votre chemin."
          : "The link may be outdated or mistyped. Here is how to find your way."}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link to="/" className="btn-gradient">
          <FiArrowLeft aria-hidden="true" />
          {fr ? "Retour à l’accueil" : "Back to home"}
        </Link>
        <Link
          to="/project"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-brand-text transition hover:border-brand-accent/40 hover:bg-brand-accent/10 hover:text-white"
        >
          <FiFolder aria-hidden="true" />
          {fr ? "Voir les projets" : "See the projects"}
        </Link>
        <button
          type="button"
          onClick={openPalette}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-brand-text transition hover:border-brand-accent/40 hover:bg-brand-accent/10 hover:text-white"
        >
          <FiSearch aria-hidden="true" />
          {fr ? "Rechercher (Ctrl K)" : "Search (Ctrl K)"}
        </button>
      </div>
    </section>
  );
}
