"use client";
import React, { useEffect, useRef } from "react";
import NavSubList from "./NavSubList";
import NavList from "./NavList";
import styles from "./Header.module.scss";
import { useNav } from "@/_hooks/useNav";
import Link from "next/link";
import logo from "public/images/logo/logo.png";
import Image from "next/image";
import { Menu, Phone } from "lucide-react";

export default function Header() {
  const { isOpen, onOpen, currentItem, onNavItemHover } = useNav();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOutside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        onOpen(false);
        onNavItemHover("");
      }
    };
    document.addEventListener("pointerdown", closeOutside, true);
    return () => document.removeEventListener("pointerdown", closeOutside, true);
  }, [isOpen, onOpen, onNavItemHover]);

  return (
    <article
      ref={headerRef}
      className={styles["header-container"]}
      onBlurCapture={(event) => {
        // 터치 중에는 다음 포커스 대상이 없어도 링크 클릭이 이어질 수 있다.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          onOpen(false);
          onNavItemHover("");
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          onOpen(false);
          onNavItemHover("");
        }
      }}
    >
      <header className={styles.header}>
        <div className={styles["header-inner"]}>
          <a
            href="tel:033-261-4175"
            className={styles["mobile-phone"]}
            aria-label="대표전화 033-261-4175로 전화하기"
          >
            <Phone className={styles["mobile-icon"]} aria-hidden="true" />
          </a>
          <Link href="/" className={styles["logo-link"]}>
            <h1 className={styles.logo}>
              <Image width={190} src={logo} alt="성문워터젯" />
            </h1>
          </Link>
          <NavList
            onOpen={onOpen}
            onNavItemHover={onNavItemHover}
            currentItem={currentItem}
          />
          <button
            type="button"
            className={styles["mobile-menu-button"]}
            aria-label={isOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={isOpen}
            onClick={() => onOpen(!isOpen)}
          >
            <Menu className={styles["mobile-icon"]} aria-hidden="true" />
          </button>
        </div>
      </header>
      {/* display: none로 바꾸기?*/}
      <NavSubList
        isOpen={isOpen}
        onOpen={onOpen}
        onNavItemHover={onNavItemHover}
      />
    </article>
  );
}
