"use client";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("home");
  return (
    <main>
      <div>{t("description")}</div>
      <h2>{t("why_hire_me")}</h2>
      <section>
        <img src="#" alt="me" />
        <h3>
          {t("i_am_a_software_engineer")}
          efficient solutions.
        </h3>
        <button> {t("download_resume")} </button>
      </section>
    </main>
  );
}
