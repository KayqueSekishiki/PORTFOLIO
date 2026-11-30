"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import RocketIcon from "../assets/rocket-icon.svg";
import styles from "./home.module.scss";
import SpecialButton from "@/components/SpecialButton/SpecialButton";
import { getDictionary, type Locale } from "@/lib/getDictionary";

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");
  const dict = getDictionary(locale);

  useEffect(() => {
    document.documentElement.lang = locale === "en" ? "en" : "pt-BR";
  }, [locale]);

  const portfolioHref = locale === "en" ? "/en/main" : "/main";

  return (
    <div className={styles.page}>
      <div
        className={styles.languageSelector}
        role="group"
        aria-label={dict.home.languageSelector}
      >
        <button
          className={locale === "pt" ? styles.activeLanguage : ""}
          type="button"
          aria-pressed={locale === "pt"}
          onClick={() => setLocale("pt")}
        >
          PT
        </button>
        <span aria-hidden="true">|</span>
        <button
          className={locale === "en" ? styles.activeLanguage : ""}
          type="button"
          aria-pressed={locale === "en"}
          onClick={() => setLocale("en")}
        >
          EN
        </button>
      </div>

      <main className={styles.main}>
        <div className={styles.top}>
          <div className={styles.lineLeft}></div>
          <Image
            className={styles.rocketIcon}
            src={RocketIcon}
            alt={dict.home.rocketAlt}
          />
          <div className={styles.lineRight}></div>
        </div>
        <div className={styles.intro}>
          <p className={styles.title}>{dict.home.title}</p>
          <h1>Kayque Sekishiki</h1>
          <p className={styles.tagline}>
            {dict.home.roles.map((role) => (
              <span key={role}>{role}</span>
            ))}
          </p>
        </div>
        <SpecialButton href={portfolioHref} label={dict.home.enterPortfolio} />
      </main>
    </div>
  );
}
