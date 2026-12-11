"use client";

import { useState } from "react";
import Link from "next/link";
import { dealers, banners, type Brand } from "../../../lib/data";

type Tab =
  | "dashboard"
  | "dealers"
  | "editor"
  | "campaigns"
  | "permissions";

type Banner = {
  title: string;
  description: string;
  ctaText: string;
  ctaUrl: string;
  desktopImage: string;
  mobileImage: string;
};

export default function Workspace({ brand }: { brand: Brand }) {
  const list = dealers.filter((d) => d.brand === brand);

  const brandName = brand === "citroen" ? "Citroën" : "Peugeot";

  const [tab, setTab] = useState<Tab>("dashboard");
  const [dealerId, setDealerId] = useState(list[0]?.id ?? "");
  const [role, setRole] = useState<"admin" | "dealer">("admin");

  const [selected, setSelected] = useState<"banner" | "local">(
    "banner"
  );

  const [mobilePreview, setMobilePreview] = useState(false);

  const [banner, setBanner] = useState<Banner>({
    title: banners[brand].title,
    description: "Discover our latest models and offers.",
    ctaText: "Discover more",
    ctaUrl: "",
    desktopImage: "",
    mobileImage: "",
  });

  const [localNames, setLocalNames] = useState<
    Record<string, string>
  >({});

  const [editable, setEditable] = useState<
    Record<string, boolean>
  >({});

  const [localInput, setLocalInput] = useState("");

  const [notice, setNotice] = useState("");

  const dealer = list.find((d) => d.id === dealerId);

  const admin = role === "admin";
  const localAllowed = editable[dealerId] ?? true;

  const allowed =
    selected === "banner" ? admin : admin || localAllowed;

  const updateBanner = (field: keyof Banner, value: string) => {
    if (!admin) return;

    setBanner((previous) => ({
      ...previous,
      [field]: value,
    }));

    setNotice("Preview updated. Changes are not published.");
  };

  const choose = (component: "banner" | "local") => {
    setSelected(component);

    if (component === "local") {
      setLocalInput(
        localNames[dealerId] ?? dealer?.name ?? ""
      );
    }

    setNotice("");
  };

  const changeDealer = (id: string) => {
    setDealerId(id);

    const nextDealer = list.find((d) => d.id === id);

    setLocalInput(
      localNames[id] ?? nextDealer?.name ?? ""
    );

    setNotice("");
  };

  const applyLocal = () => {
    if (!allowed) return;

    const value = localInput.trim();

    if (!value) {
      setNotice("Please enter a dealership name.");
      return;
    }

    setLocalNames((previous) => ({
      ...previous,
      [dealerId]: value,
    }));

    setNotice("Local preview updated.");
  };

  const previewImage = mobilePreview
    ? banner.mobileImage || banner.desktopImage
    : banner.desktopImage;

  const imageBackground = previewImage
    ? `linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url("${previewImage}")`
    : "none";

  const bannerBackground =
    brand === "peugeot" ? "#17283e" : "#e1edf3";

  const bannerTextColor =
    previewImage || brand === "peugeot"
      ? "#ffffff"
      : "#17283e";

  const menu: { id: Tab; label: string }[] = [
    { id: "dashboard", label: "Dashboard" },
    { id: "dealers", label: "Dealerships" },
    { id: "editor", label: "Visual editor" },
    { id: "campaigns", label: "Campaigns" },
    { id: "permissions", label: "Permissions" },
  ];

  return (
    <div className="workspace">
      {/* SIDEBAR */}

      <aside className="sidebar">
        <h2>{brandName.toUpperCase()}</h2>

        <small>E-DEALER ADMIN · DEMO</small>

        {menu.map((item) => (
          <button
            key={item.id}
            type="button"
            className={tab === item.id ? "current" : ""}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}

        <p>
          <Link href="/admin">← Brand workspaces</Link>
        </p>
      </aside>

      {/* MAIN CONTENT */}

      <main className="content">
        <div className="card">
          <h1>
            {
              {
                dashboard: "Overview",
                dealers: "Dealerships",
                editor: "Visual page editor",
                campaigns: "Campaigns",
                permissions: "Permissions",
              }[tab]
            }
          </h1>

          <p className="muted">
            {brandName} only · Interactive demo
          </p>

          <div className="row">
            <label>
              Dealership

              <select
                value={dealerId}
                onChange={(e) => changeDealer(e.target.value)}
              >
                {list.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Simulated role

              <select
                value={role}
                onChange={(e) =>
                  setRole(e.target.value as "admin" | "dealer")
                }
              >
                <option value="admin">Central admin</option>
                <option value="dealer">Dealer editor</option>
              </select>
            </label>
          </div>
        </div>

        {/* DASHBOARD */}

        {tab === "dashboard" && (
          <div className="card">
            <h2>{brandName} Workspace</h2>

            <p>{list.length} demonstration dealership(s)</p>

            <p>1 shared national banner</p>

            <button
              type="button"
              onClick={() => setTab("editor")}
            >
              Open visual editor →
            </button>
          </div>
        )}

        {/* DEALERSHIPS */}

        {tab === "dealers" && (
          <div className="card">
            <h2>Dealerships</h2>

            {list.map((d) => (
              <p key={d.id}>
                {localNames[d.id] ?? d.name}

                {" · "}

                <button
                  type="button"
                  onClick={() => {
                    changeDealer(d.id);
                    choose("local");
                    setTab("editor");
                    setLocalInput(
                      localNames[d.id] ?? d.name
                    );
                  }}
                >
                  Edit preview
                </button>
              </p>
            ))}
          </div>
        )}

        {/* CAMPAIGNS */}

        {tab === "campaigns" && (
          <div className="card">
            <h2>National campaigns</h2>

            <h3>{banner.title}</h3>

            <p>{banner.description}</p>

            <p className="muted">
              Shared across all {brandName} dealerships.
            </p>

            <button
              type="button"
              onClick={() => {
                choose("banner");
                setTab("editor");
              }}
            >
              Edit national banner →
            </button>
          </div>
        )}

        {/* PERMISSIONS */}

        {tab === "permissions" && (
          <div className="card">
            <h2>Component permissions</h2>

            <label className="row">
              <input
                type="checkbox"
                checked={false}
                disabled
              />

              National banner: Admin only
            </label>

            <label className="row">
              <input
                type="checkbox"
                checked={localAllowed}
                disabled={!admin}
                onChange={(e) =>
                  setEditable((previous) => ({
                    ...previous,
                    [dealerId]: e.target.checked,
                  }))
                }
              />

              Allow local dealership information edits
            </label>

            <p className="muted">
              Permissions are simulated. Backend security
              will be implemented later.
            </p>
          </div>
        )}

        {/* VISUAL EDITOR */}

        {tab === "editor" && dealer && (
       <div className="editor">
            {/* WEBSITE PREVIEW */}

            <div className="web">
              <div className="webhead">
                <strong>{brandName.toUpperCase()}</strong>

                <span>
                  {localNames[dealerId] ?? dealer.name}
                </span>
              </div>

              <div style={{ padding: 12 }}>
                <button
                  type="button"
                  onClick={() => setMobilePreview(!mobilePreview)}
                  style={{ marginBottom: 12 }}
                >
                  {mobilePreview
                    ? "Desktop preview"
                    : "Mobile preview"}
                </button>
              </div>

              <div
                style={{
                  maxWidth: mobilePreview ? 375 : "100%",
                  margin: "0 auto",
                  transition: "max-width .2s",
                }}
              >
                {/* NATIONAL BANNER */}

                <section
                  onClick={() => choose("banner")}
                  style={{
                    backgroundColor: bannerBackground,
                    backgroundImage: imageBackground,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    color: bannerTextColor,
                    padding: mobilePreview ? 20 : 30,
                    minHeight: mobilePreview ? 380 : 280,
                    cursor: "pointer",
                    outline:
                      selected === "banner"
                        ? "3px solid #237bb1"
                        : "none",
                    outlineOffset: -3,
                    overflowWrap: "anywhere",
                  }}
                >
                  <small>National banner · Shared</small>

                  <h2 style={{ marginTop: 25 }}>
                    {banner.title}
                  </h2>

                  <p>{banner.description}</p>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();

                      setNotice(
                        banner.ctaUrl
                          ? `CTA destination: ${banner.ctaUrl}`
                          : "No CTA URL configured."
                      );
                    }}
                    style={{
                      background: "#ffffff",
                      color: "#17283e",
                      padding: "12px 20px",
                      borderRadius: 6,
                      border: "1px solid #17283e",
                      marginTop: 20,
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    {banner.ctaText || "Discover more"} →
                  </button>
                </section>

                {/* LOCAL COMPONENT */}

                <button
                  type="button"
                  className={
                    "block local " +
                    (selected === "local" ? "selected" : "")
                  }
                  onClick={() => choose("local")}
                >
                  <small>Local component</small>

                  <h2>
                    {localNames[dealerId] ?? dealer.name}
                  </h2>

                  <p>
                    {dealer.city} · Dealer-specific details
                  </p>
                </button>
              </div>
            </div>

            {/* COMPONENT SETTINGS */}

            <div className="card">
              {selected === "banner" ? (
                <>
                  <h2>National banner</h2>

                  <p className="muted">
                    Shared across all {brandName} dealerships.
                  </p>

                  <label>
                    Headline
                    <input
                      value={banner.title}
                      disabled={!admin}
                      onChange={(e) =>
                        updateBanner("title", e.target.value)
                      }
                    />
                  </label>

                  <label>
                    Description

                    <textarea
                      value={banner.description}
                      disabled={!admin}
                      onChange={(e) =>
                        updateBanner(
                          "description",
                          e.target.value
                        )
                      }
                      style={{
                              minHeight: 90,
                        padding: 10,
                        borderRadius: 6,
                        border: "1px solid #bbc8d6",
                      }}
                    />
                  </label>

                  <label>
                    CTA button text
                    <input
                      value={banner.ctaText}
                      disabled={!admin}
                      onChange={(e) =>
                        updateBanner(
                          "ctaText",
                          e.target.value
                        )
                      }
                    />
                  </label>

                  <label>
                    CTA destination URL
                    <input
                      value={banner.ctaUrl}
                      disabled={!admin}
                      placeholder="https://example.com"
                      onChange={(e) =>
                        updateBanner("ctaUrl", e.target.value)
                      }
                    />
                  </label>

                  <label>
                    Desktop image URL
                    <input
                      value={banner.desktopImage}
                      disabled={!admin}
                      placeholder="/images/banner-desktop.jpg"
                      onChange={(e) =>
                        updateBanner(
                          "desktopImage",
                          e.target.value
                        )
                      }
                    />
                  </label>

                  <label>
                    Mobile image URL
                    <input
                      value={banner.mobileImage}
                      disabled={!admin}
                      placeholder="/images/banner-mobile.jpg"
                      onChange={(e) =>
                        updateBanner(
                          "mobileImage",
                          e.target.value
                        )
                      }
                    />
                  </label>

                  <p className="muted">
                    {admin
                      ? "Changes update the preview immediately."
                      : "National banners are locked for dealership editors."}
                  </p>
                </>
              ) : (
                <>
                  <h2>Dealership information</h2>

                  <p className="muted">
                    Applies only to {dealer.name}.
                  </p>

                  <label>
                    Dealer display name

                    <input
                      value={localInput}
                      disabled={!allowed}
                      onChange={(e) =>
                        setLocalInput(e.target.value)
                      }
                    />
                  </label>

                  <button
                    type="button"
                    disabled={!allowed}
                    onClick={applyLocal}
                  >
                    Apply to preview
                  </button>
                </>
              )}

              <p className="muted" role="status">
                {notice ||
                  "Preview only. Changes are not published."}
              </p>

              <p>
                <Link href={"/dealers/" + dealer.slug}>
                  Open starter public page →
                </Link>
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}