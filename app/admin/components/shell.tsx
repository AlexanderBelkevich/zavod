"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName, Logo } from "./icons";
import { isPublicDemo } from "../data";

const navigation: { name: string; href: string; icon: IconName }[] = [
  { name: "Обзор", href: "/admin", icon: "home" },
  { name: "Референсы", href: "/admin/references", icon: "image" },
  { name: "Форматы", href: "/admin/formats", icon: "layers" },
  { name: "Производство", href: "/admin/production", icon: "production" },
  { name: "Публикации", href: "/admin/publications", icon: "calendar" },
  { name: "Эксперименты", href: "/admin/experiments", icon: "flask" },
];

export function FactoryShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname().replace(/\/+$/, "") || "/";
  const active = (href: string) =>
    href === "/admin"
      ? pathname === href || (isPublicDemo && pathname === "/")
      : pathname === href || pathname.startsWith(href + "/");

  function navLink(item: (typeof navigation)[number]) {
    const current = active(item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        className={`factory-nav-link ${current ? "is-current" : ""}`}
        aria-label={item.name}
        aria-current={current ? "page" : undefined}
      >
        <Icon name={item.icon} />
        <span>{item.name}</span>
      </Link>
    );
  }

  return (
    <div className="factory">
      <aside className="factory-sidebar">
        <Link
          href="/admin"
          className="factory-brand"
          aria-label="Завод — обзор"
        >
          <Logo />
          <span>завод</span>
        </Link>
        <nav className="factory-nav" aria-label="Разделы завода">
          {navigation.map(navLink)}
        </nav>
        <div className="factory-sidebar-bottom">
          <nav aria-label="Управление" className="factory-utility">
            {navLink({
              name: "Настройки",
              href: "/admin/settings",
              icon: "settings",
            })}
            {!isPublicDemo &&
              navLink({
                name: "Проект",
                href: "/admin/project",
                icon: "document",
              })}
          </nav>
          <div className="factory-workspace">
            <div className="factory-avatar">V</div>
            <div className="factory-workspace-name">
              <strong>vibecoding.tech</strong>
              <span>
                {isPublicDemo
                  ? "Публичная демонстрация"
                  : "Рабочее пространство"}
              </span>
            </div>
            {!isPublicDemo && (
              <a
                className="factory-logout"
                href="/logout"
                title="Выйти"
                aria-label="Выйти"
              >
                <Icon name="logout" size={18} />
              </a>
            )}
          </div>
        </div>
      </aside>
      <main className="factory-main">{children}</main>
    </div>
  );
}
