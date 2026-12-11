"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
export default function BannerEditor() {
  const params = useParams();
  const brand = params.brand === "peugeot" ? "peugeot" : "citroen";
  const brandName = brand === "peugeot" ? "Peugeot" : "Citroën";

  const [title, setTitle] = useState(`Discover ${brandName}`);
  const [description, setDescription] = useState(
    "Discover our latest models and offers."
  );
  const [buttonText, setButtonText] = useState("Discover more");
  const [buttonUrl, setButtonUrl] = useState("");
  const [desktopImage, setDesktopImage] = useState("");
  const [mobileImage, setMobileImage] = useState("");
  const [mobilePreview, setMobilePreview] = useState(false);

  const previewImage = mobilePreview
    ? mobileImage || desktopImage
    : desktopImage;

  return (
    <main style={{ maxWidth: 1400, margin: "auto", padding: 24 }}>
      <Link href={`/admin/${brand}`}>← Back to dashboard</Link>

      <h1>{brandName} Banner Editor</h1>
      <p>Edit your banner and see changes instantly.</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 24,
          marginTop: 24,
        }}
      >
        <section className="card">
          <h2>Banner settings</h2>

          <label>
            Headline
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          <label>
            Description
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ width: "100%", minHeight: 90, padding: 10 }}
            />
          </label>

          <label>
            CTA text
            <input
              value={buttonText}
              onChange={(e) => setButtonText(e.target.value)}
            />
          </label>

          <label>
            CTA URL
            <input
              value={buttonUrl}
              onChange={(e) => setButtonUrl(e.target.value)}
              placeholder="https://example.com"
            />
          </label>

          <label>
            Desktop image URL
            <input
              value={desktopImage}
              onChange={(e) => setDesktopImage(e.target.value)}
              placeholder="/images/banner-desktop.jpg"
            />
          </label>

          <label>
            Mobile image URL
            <input
              value={mobileImage}
              onChange={(e) => setMobileImage(e.target.value)}
              placeholder="/images/banner-mobile.jpg"
            />
          </label>
        </section>

        <section className="card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
            }}
          >
            <h2>Live Preview</h2>

            <button
              type="button"
              onClick={() => setMobilePreview(!mobilePreview)}
            >
              {mobilePreview ? "Desktop" : "Mobile"}
            </button>
          </div>

          <div
            style={{
              maxWidth: mobilePreview ? 375 : "100%",
              margin: "20px auto",
            }}
          >
            <div
              style={{
                minHeight: mobilePreview ? 450 : 350,
                padding: 30,
                borderRadius: 12,
                backgroundColor:
                  brand === "peugeot" ? "#17252f" : "#dcecf2",
                backgroundImage: previewImage
                  ? `linear-gradient(#0005, #0005), url("${previewImage}")`
                  : "none",
                backgroundSize: "cover",
                backgroundPosition: "center",
                color:
                  previewImage || brand === "peugeot"
                    ? "#ffffff"
                    : "#17252f",
              }}
            >
              <small>{brandName.toUpperCase()}</small>

              <h1 style={{ marginTop: 40 }}>{title}</h1>

              <p>{description}</p>

             <button
  type="button"
  onClick={() => {
    alert(buttonUrl || "No CTA URL configured");
  }}
  style={{
    backgroundColor: "#ffffff",
    color: "#17252f",
    padding: "12px 24px",
    border: "1px solid #17252f",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: 600,
    marginTop: 20,
  }}
>
  {buttonText || "Discover more"} →
</button>
            </div>
          </div>

          <p className="muted">
            Preview only. Changes are not saved or published.
          </p>
        </section>
      </div>
    </main>
  );
}