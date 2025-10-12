"use client";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export function Breadcrumbs() {
  const pathname = usePathname();

  const path = pathname.replace(/^\//, "");

  const segments = path
    .replace(/^dashboard\/?/, "")
    .split("/")
    .filter(Boolean);

  const breadcrumbs = [
    {
      name: "Dashboard",
      href: "/dashboard",
    },
    ...segments.map((seg, idx) => ({
      name: seg.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      href: "/dashboard/" + segments.slice(0, idx + 1).join("/"),
    })),
  ];

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {breadcrumbs.map((crumb, idx) => (
          <div key={idx}>
            <BreadcrumbItem
              key={crumb.href}
              className={idx === 0 ? "hidden md:block" : undefined}
            >
              {idx < breadcrumbs.length - 1 ? (
                <BreadcrumbLink href={crumb.href}>{crumb.name}</BreadcrumbLink>
              ) : (
                <BreadcrumbPage>{crumb.name}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
            {idx < breadcrumbs.length - 1 && (
              <BreadcrumbSeparator
                key={crumb.href + "-sep"}
                className={idx === 0 ? "hidden md:block" : undefined}
              />
            )}
          </div>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
