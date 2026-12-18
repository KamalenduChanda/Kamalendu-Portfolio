import os, sys, re, json, subprocess
from playwright.sync_api import sync_playwright

BASE_DIR = r"C:\Users\pc\Documents\Codex\2026-10-01\may-name-is-kamalendu-create-a\outputs\kamalendu-portfolio-alternate"
ASSETS_DIR = os.path.join(BASE_DIR, "assets")
SCRIPT_JS_PATH = os.path.join(BASE_DIR, "script.js")

print("==================================================")
print("INTERACTIVE MASTER PORTFOLIO PDF GENERATOR")
print("==================================================")

# 1. Parse PROJECTS_CONFIG, SOCIAL_LINKS, and YOUTUBE_CONFIG from script.js via Node
node_extractor = """
const fs = require('fs');
const vm = require('vm');
const content = fs.readFileSync(process.argv[1], 'utf8');

const match = content.match(/const PROJECTS_CONFIG = (\\[[\\s\\S]*?\\]);\\s*\\/\\//);
const projects = vm.runInNewContext('(' + match[1] + ')');

const socialMatch = content.match(/const SOCIAL_LINKS = ({[\\s\\S]*?});/);
const socials = vm.runInNewContext('(' + socialMatch[1] + ')');

const ytMatch = content.match(/const YOUTUBE_CONFIG = ({[\\s\\S]*?});/);
const ytConfig = vm.runInNewContext('(' + ytMatch[1] + ')');

console.log(JSON.stringify({ projects, socials, ytConfig }));
"""

res = subprocess.run(["node", "-e", node_extractor, SCRIPT_JS_PATH], capture_output=True, text=True, check=True)
config_data = json.loads(res.stdout)
projects = config_data["projects"]
socials = config_data["socials"]
yt_config = config_data["ytConfig"]

print(f"Loaded {len(projects)} projects from script.js.")
print(f"Social Links: {list(socials.keys())}")

def get_abs_url(rel_path):
    if not rel_path:
        return ""
    full_path = os.path.normpath(os.path.join(BASE_DIR, rel_path))
    if not os.path.exists(full_path):
        print(f"Warning: File not found: {full_path}")
    return f"file:///{full_path.replace(os.sep, '/')}"

# Define software color mapping
TOOL_TAGS = {
    "ae": ("Ae", "After Effects", "#9999ff", "rgba(153, 153, 255, 0.15)", "rgba(153, 153, 255, 0.4)"),
    "pr": ("Pr", "Premiere Pro", "#ea77ff", "rgba(234, 119, 255, 0.15)", "rgba(234, 119, 255, 0.4)"),
    "ps": ("Ps", "Photoshop", "#31a8ff", "rgba(49, 168, 255, 0.15)", "rgba(49, 168, 255, 0.4)"),
    "ai": ("Ai", "Illustrator", "#ff9a00", "rgba(255, 154, 0, 0.15)", "rgba(255, 154, 0, 0.4)"),
    "genai": ("AI", "Generative AI", "#00f2fe", "rgba(0, 242, 254, 0.15)", "rgba(0, 242, 254, 0.4)")
}

def render_software_pills(soft_list):
    pills = []
    for s in soft_list:
        key = s.lower()
        if key in TOOL_TAGS:
            tag, name, color, bg, border = TOOL_TAGS[key]
            pills.append(f'<span class="tool-pill" style="color:{color}; background:{bg}; border-color:{border};"><span class="pill-chip">{tag}</span> {name}</span>')
        else:
            pills.append(f'<span class="tool-pill">{s.upper()}</span>')
    return " ".join(pills)

# Build HTML Slides
slides_html = []
current_page_num = 1

def make_header(section_title, page_idx, total_pages_str=""):
    return f"""
    <header class="pdf-header">
      <div class="header-left">
        <a href="https://kamalenduchanda.github.io/Kamalendu-Portfolio/" target="_blank" class="brand-link">
          <span class="brand-monogram">K.</span>
          <span class="brand-name">KAMALENDU CHANDA</span>
        </a>
        <span class="header-sep">/</span>
        <span class="header-section-tag">{section_title.upper()}</span>
      </div>
      <div class="header-right">
        <a href="https://kamalenduchanda.github.io/Kamalendu-Portfolio/" target="_blank" class="header-nav-btn">🌐 Live Site ↗</a>
        <a href="https://www.youtube.com/@kc__din70" target="_blank" class="header-nav-btn">▶ YouTube ↗</a>
        <a href="mailto:kamalenduwork70@gmail.com" class="header-nav-btn">✉ Email ↗</a>
        <span class="header-page-badge">PAGE {page_idx:02d}</span>
      </div>
    </header>
    """

def make_footer():
    return """
    <footer class="pdf-footer">
      <div class="footer-left">
        <span>Kamalendu Chanda • Motion & Video Editor • Graphic Designer</span>
        <span class="footer-sep">•</span>
        <a href="mailto:kamalenduwork70@gmail.com" class="footer-link">kamalenduwork70@gmail.com</a>
        <span class="footer-sep">•</span>
        <a href="https://www.youtube.com/@kc__din70" target="_blank" class="footer-link">youtube.com/@kc__din70</a>
      </div>
      <div class="footer-right">
        <span class="footer-auth">AUTHENTIC CREATOR ARCHIVE • © KC_DIN</span>
      </div>
    </footer>
    """

# -------------------------------------------------------------
# SLIDE 1: COVER
# -------------------------------------------------------------
portrait_url = get_abs_url("assets/kamalendu-portrait.png")

cover_html = f"""
<div class="pdf-page cover-page" id="slide-{current_page_num}">
  <div class="cover-bg-grid"></div>
  <div class="cover-glow"></div>

  <div class="cover-container">
    <div class="cover-left">
      <div class="cover-badge-row">
        <span class="badge-dot"></span>
        <span class="badge-text">OFFICIAL MASTER PORTFOLIO LOOKBOOK • 2026</span>
      </div>

      <h1 class="cover-title">
        Visual Rhythm.<br>
        <span class="lime-text">Cinematic Motion.</span>
      </h1>

      <p class="cover-tagline">
        KAMALENDU CHANDA &bull; MOTION DESIGNER &amp; VIDEO EDITOR &bull; BRAND IDENTITY ARTIST
      </p>

      <div class="cover-bio-box">
        <p>
          Welcome to the comprehensive master portfolio lookbook of Kamalendu Chanda. 
          Compiled across commercial advertising reels, 3D product motion, vector brand identities, 
          packaging suites, editorial infographics, and theatrical key art matte paintings.
        </p>
        <p>
          Every piece is authored in After Effects, Premiere Pro, Photoshop, and Illustrator, 
          engineered with exact technical precision, rhythm-based pacing, and client-ready deliverables.
        </p>
      </div>

      <div class="cover-skills-list">
        <div class="cover-skill-pill"><span>🎬</span> Motion &amp; 3D Video</div>
        <div class="cover-skill-pill"><span>✒️</span> Vector Brand Identity</div>
        <div class="cover-skill-pill"><span>📦</span> Packaging Suites</div>
        <div class="cover-skill-pill"><span>🎨</span> Key Art &amp; Matte Painting</div>
      </div>

      <div class="cover-actions">
        <a href="https://kamalenduchanda.github.io/Kamalendu-Portfolio/" target="_blank" class="btn-cta btn-lime">
          <span>🌐 Open Live Web Portfolio ↗</span>
        </a>
        <a href="https://www.youtube.com/@kc__din70" target="_blank" class="btn-cta btn-glass">
          <span>▶ Watch 4K Showreels (YouTube) ↗</span>
        </a>
        <a href="mailto:kamalenduwork70@gmail.com" class="btn-cta btn-glass">
          <span>✉ Direct Project Inquiry ↗</span>
        </a>
      </div>
    </div>

    <div class="cover-right">
      <div class="portrait-card">
        <div class="portrait-frame">
          <img src="{portrait_url}" alt="Kamalendu Chanda" class="portrait-img">
        </div>
        <div class="portrait-caption">
          <h3>KAMALENDU CHANDA</h3>
          <p>Founder &amp; Creative Director &bull; Verified Designer</p>
          <div class="portrait-stats">
            <div><strong>{len(projects)}+</strong><span>Production Works</span></div>
            <div><strong>5</strong><span>Creative Tools &amp; AI</span></div>
            <div><strong>100%</strong><span>Vector &amp; 4K Motion</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {make_footer()}
</div>
"""
slides_html.append(cover_html)
current_page_num += 1

# -------------------------------------------------------------
# SLIDE 2: INTERACTIVE TABLE OF CONTENTS / INDEX
# -------------------------------------------------------------
toc_items_html = []
for p in projects:
    p_id = p["id"]
    p_title = p["title"]
    p_sub = p["subtitle"]
    p_cat = p["category"]
    p_thumb = get_abs_url(p["image"])
    is_video = bool(p.get("youtubeUrl") or p.get("youtubeId"))
    video_badge = '<span class="toc-video-badge">▶ Video</span>' if is_video else ''
    
    toc_items_html.append(f"""
    <a href="#proj-{p_id}" class="toc-card">
      <div class="toc-thumb-wrap">
        <img src="{p_thumb}" alt="{p_title}" class="toc-thumb">
        {video_badge}
        <span class="toc-id-badge">#{p_id:02d}</span>
      </div>
      <div class="toc-meta">
        <span class="toc-cat">{p_cat}</span>
        <h4 class="toc-title">{p_title}</h4>
      </div>
    </a>
    """)

toc_html = f"""
<div class="pdf-page" id="slide-{current_page_num}">
  {make_header("TABLE OF CONTENTS &bull; VISUAL DIRECTORY", current_page_num)}
  
  <div class="page-body toc-body">
    <div class="section-intro-bar">
      <div>
        <span class="sub-kicker">01 &bull; PORTFOLIO INDEX</span>
        <h2 class="section-title">Visual Project Directory.</h2>
      </div>
      <p class="section-desc">Click any card below to navigate directly to the detailed production case study and full-resolution gallery.</p>
    </div>

    <div class="toc-grid">
      {''.join(toc_items_html)}
    </div>
  </div>

  {make_footer()}
</div>
"""
slides_html.append(toc_html)
current_page_num += 1

# -------------------------------------------------------------
# SLIDES: PROJECT SHOWCASES & MULTI-ARTWORK GALLERIES
# -------------------------------------------------------------
for p in projects:
    p_id = p["id"]
    p_title = p["title"]
    p_sub = p["subtitle"]
    p_cat = p["category"]
    p_soft = p.get("software", [])
    p_desc = p.get("desc", "")
    p_pipeline = p.get("pipeline", [])
    p_deliverables = p.get("deliverables", "")
    p_main_img = get_abs_url(p["image"])
    p_gallery = p.get("gallery", [])
    p_uploaded = p.get("uploadedAt", "")
    p_updated = p.get("updatedAt", "")
    if p_updated and p_uploaded and p_updated != p_uploaded:
        p_time_meta = f"Updated {p_updated}"
    elif p_uploaded:
        p_time_meta = f"Uploaded {p_uploaded}"
    else:
        p_time_meta = ""
    p_id_pill_text = f"ID #{p_id:02d} &bull; {p_time_meta}" if p_time_meta else f"ID #{p_id:02d}"
    
    youtube_url = p.get("youtubeUrl")
    if not youtube_url and p.get("youtubeId"):
        youtube_url = f"https://www.youtube.com/watch?v={p['youtubeId']}"

    # Build Pipeline Bullets
    pipe_bullets = "".join([f"<li><span>&bull;</span> {step}</li>" for step in p_pipeline])

    # Video Action Block (if video exists)
    video_banner_html = ""
    if youtube_url:
        video_banner_html = f"""
        <div class="project-video-cta">
          <div class="video-cta-left">
            <span class="video-cta-icon">▶</span>
            <div class="video-cta-info">
              <strong>Watch 4K Video Commercial Reel</strong>
              <p>Rhythm cuts &bull; 4K 60FPS &bull; Synced Audio &bull; 9:16 Vertical Reel</p>
            </div>
          </div>
          <a href="{youtube_url}" target="_blank" class="btn-play-video">
            <span>▶ Play on YouTube ↗</span>
          </a>
        </div>
        """

    # MAIN CASE STUDY SLIDE
    main_slide_html = f"""
    <div class="pdf-page project-slide" id="proj-{p_id}">
      {make_header(f"SELECTED WORK &bull; PROJECT {p_id:02d} OF {len(projects)}", current_page_num)}
      
      <div class="page-body project-grid-layout">
        <!-- Left: Case Study & Specs -->
        <div class="project-info-pane">
          <div class="project-cat-row">
            <span class="project-cat-pill">{p_cat}</span>
            <span class="project-id-pill">{p_id_pill_text}</span>
          </div>

          <h2 class="project-heading">{p_title}</h2>
          <p class="project-subheading">{p_sub}</p>

          <div class="project-tools-row">
            <span class="tools-label">SOFTWARE TOOLS:</span>
            {render_software_pills(p_soft)}
          </div>

          {video_banner_html}

          <div class="project-block">
            <h4 class="block-title">PROJECT OVERVIEW &amp; OBJECTIVE</h4>
            <p class="block-p">{p_desc}</p>
          </div>

          <div class="project-block">
            <h4 class="block-title">TECHNICAL PRODUCTION PIPELINE</h4>
            <ul class="pipeline-list">
              {pipe_bullets}
            </ul>
          </div>

          <div class="project-deliverables-box">
            <strong>CLIENT DELIVERABLES:</strong>
            <p>{p_deliverables}</p>
          </div>
        </div>

        <!-- Right: Primary Artwork Plate -->
        <div class="project-visual-pane">
          <div class="artwork-card">
            <div class="artwork-viewport">
              <img src="{p_main_img}" alt="{p_title}" class="artwork-main-img">
              {f'<a href="{youtube_url}" target="_blank" class="artwork-video-overlay"><span class="play-btn-circle">▶</span><span class="play-overlay-label">Click to Play 4K Video</span></a>' if youtube_url else ''}
            </div>
            <div class="artwork-caption-bar">
              <span class="caption-title">{p_title}</span>
              <span class="caption-spec">{p.get("spec", "100% Original Resolution Master")}</span>
            </div>
          </div>
        </div>
      </div>

      {make_footer()}
    </div>
    """
    slides_html.append(main_slide_html)
    current_page_num += 1

    # GALLERY SUB-SPREAD (If project has multiple artworks, e.g. Holy India, Pixel Pulse, Trivana, Fine Up, KC Fashion, Infographics, etc.)
    if len(p_gallery) > 1:
        # Build gallery cards
        gallery_cards_html = []
        for g_idx, g_item in enumerate(p_gallery):
            g_url = get_abs_url(g_item["url"])
            g_label = g_item.get("label", f"Artwork Spec {g_idx+1:02d}")
            is_wide = g_item.get("wide", False)
            wide_cls = "gallery-wide" if is_wide else ""

            gallery_cards_html.append(f"""
            <div class="gallery-item-card {wide_cls}">
              <div class="gallery-item-img-wrap">
                <img src="{g_url}" alt="{g_label}" class="gallery-item-img">
              </div>
              <div class="gallery-item-label">
                <span class="label-idx">ASSET {g_idx+1:02d}</span>
                <span class="label-text">{g_label}</span>
              </div>
            </div>
            """)

        gallery_slide_html = f"""
        <div class="pdf-page gallery-slide" id="proj-{p_id}-gallery">
          {make_header(f"PRODUCTION ASSET SUITE &bull; PROJECT {p_id:02d} GALLERY", current_page_num)}
          
          <div class="page-body gallery-page-body">
            <div class="gallery-header-row">
              <div>
                <span class="sub-kicker">PROJECT {p_id:02d} ASSET ARCHIVE</span>
                <h3 class="gallery-title">{p_title} &mdash; Multi-Asset Production Breakdown</h3>
              </div>
              <div class="gallery-tools">
                {render_software_pills(p_soft)}
              </div>
            </div>

            <div class="gallery-dynamic-grid gallery-count-{len(p_gallery)}">
              {''.join(gallery_cards_html)}
            </div>
          </div>

          {make_footer()}
        </div>
        """
        slides_html.append(gallery_slide_html)
        current_page_num += 1

# -------------------------------------------------------------
# SLIDE: VERIFIED CREDENTIALS & INTERNSHIP CERTIFICATE
# -------------------------------------------------------------
cert_img_url = get_abs_url("assets/moretasks-certificate.jpg")
cert_pdf_url = get_abs_url("assets/moretasks-internship-certificate.pdf")

cert_html = f"""
<div class="pdf-page" id="slide-credentials">
  {make_header("EXPERIENCE &amp; VERIFIED CERTIFICATION", current_page_num)}
  
  <div class="page-body cert-page-body">
    <div class="cert-left">
      <div class="cert-kicker">OFFICIAL VERIFIED INDUSTRY CREDENTIALS</div>
      <h2 class="cert-title">MoreTasks Business Solution Pvt. Ltd.</h2>
      <h3 class="cert-subtitle">Graphic Design Intern &bull; Dec 2024 &ndash; Feb 2025 (3 Months) &bull; Gurgaon, India</h3>

      <div class="cert-description">
        <p>
          During this 3-month graphic design internship, Kamalendu worked in a fast-paced agency 
          environment collaborating directly with creative leads, copywriters, and production teams.
        </p>
        <p>
          Key responsibilities included creating high-impact digital social graphics, multi-variant 
          product packaging wrappers, promotional infographics, and precision Adobe Illustrator vector brand kits.
        </p>
      </div>

      <div class="cert-highlights-box">
        <h4>CORE ACCOMPLISHMENTS:</h4>
        <ul>
          <li><span>&bull;</span> Designed commercial product packaging concepts and retail-ready die-cut vector files.</li>
          <li><span>&bull;</span> Crafted digital social ad assets, Instagram carousels, and visual identity guides.</li>
          <li><span>&bull;</span> Executed photo retouching, dynamic liquid compositing, and color grading in Photoshop.</li>
          <li><span>&bull;</span> Awarded official certificate of internship completion with exemplary commendations.</li>
        </ul>
      </div>

      <div class="cert-actions">
        <a href="{cert_pdf_url}" target="_blank" class="btn-cta btn-lime">
          <span>📄 View Official Certificate PDF ↗</span>
        </a>
        <a href="https://www.moretasks.com/" target="_blank" class="btn-cta btn-glass">
          <span>🌐 Visit MoreTasks.com ↗</span>
        </a>
      </div>
    </div>

    <div class="cert-right">
      <div class="cert-card-frame">
        <img src="{cert_img_url}" alt="MoreTasks Internship Certificate" class="cert-img">
        <div class="cert-badge-tag">✓ Verified Authentic Credential</div>
      </div>
    </div>
  </div>

  {make_footer()}
</div>
"""
slides_html.append(cert_html)
current_page_num += 1

# -------------------------------------------------------------
# SLIDE: DIRECT CONTACT & CREATIVE COMMISSIONING
# -------------------------------------------------------------
contact_html = f"""
<div class="pdf-page contact-page" id="slide-contact">
  {make_header("DIRECT CONTACT &amp; CREATIVE COMMISSIONS", current_page_num)}
  
  <div class="page-body contact-body">
    <div class="contact-center-card">
      <div class="contact-brand-mark">K.</div>
      <h2 class="contact-headline">Let's Create Something Extraordinary.</h2>
      <p class="contact-intro">
        Available for full-time creative roles, long-term brand engagements, and freelance motion / graphic projects.
        Reach out directly through any of the verified channels below:
      </p>

      <div class="contact-links-grid">
        <a href="mailto:kamalenduwork70@gmail.com" class="contact-channel-card">
          <div class="channel-icon">✉</div>
          <div class="channel-info">
            <span class="channel-label">DIRECT EMAIL</span>
            <strong>kamalenduwork70@gmail.com</strong>
          </div>
          <span class="channel-arrow">↗</span>
        </a>

        <a href="https://www.youtube.com/@kc__din70" target="_blank" class="contact-channel-card">
          <div class="channel-icon">▶</div>
          <div class="channel-info">
            <span class="channel-label">YOUTUBE SHOWCASE</span>
            <strong>youtube.com/@kc__din70</strong>
          </div>
          <span class="channel-arrow">↗</span>
        </a>

        <a href="https://www.instagram.com/kc.din" target="_blank" class="contact-channel-card">
          <div class="channel-icon">📸</div>
          <div class="channel-info">
            <span class="channel-label">INSTAGRAM DIRECT</span>
            <strong>@kc.din</strong>
          </div>
          <span class="channel-arrow">↗</span>
        </a>

        <a href="https://www.linkedin.com/in/kamalendu-chanda-324703339" target="_blank" class="contact-channel-card">
          <div class="channel-icon">💼</div>
          <div class="channel-info">
            <span class="channel-label">LINKEDIN PROFILE</span>
            <strong>Kamalendu Chanda</strong>
          </div>
          <span class="channel-arrow">↗</span>
        </a>

        <a href="https://kamalenduchanda.github.io/Kamalendu-Portfolio/" target="_blank" class="contact-channel-card channel-highlight">
          <div class="channel-icon">🌐</div>
          <div class="channel-info">
            <span class="channel-label">OFFICIAL WEB PORTFOLIO</span>
            <strong>kamalenduchanda.github.io/Kamalendu-Portfolio</strong>
          </div>
          <span class="channel-arrow">↗</span>
        </a>

        <div class="contact-channel-card channel-info-only">
          <div class="channel-icon">📍</div>
          <div class="channel-info">
            <span class="channel-label">LOCATION &amp; AVAILABILITY</span>
            <strong>India &bull; Remote Worldwide Collaboration</strong>
          </div>
        </div>
      </div>

      <div class="creator-protection-statement">
        <strong>AUTHENTIC CREATOR ARCHIVE &bull; INTELLECTUAL PROPERTY NOTICE</strong>
        <p>
          All commercial advertising video reels, vector brand marks, packaging die-cuts, and key art composites 
          contained within this Lookbook are authored by Kamalendu Chanda (KC_Din). Unauthorized scraping, 
          re-uploading, or uncredited redistribution is prohibited.
        </p>
      </div>
    </div>
  </div>

  {make_footer()}
</div>
"""
slides_html.append(contact_html)

total_slides = len(slides_html)
print(f"Total compiled slides to render: {total_slides}")

# -------------------------------------------------------------
# MASTER CSS STYLING
# -------------------------------------------------------------
css_styling = """
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,400;0,500;0,700;1,400&family=Manrope:wght@300;400;500;600;700;800&family=Syne:wght@600;700;800&display=swap');

@page {
  size: 1920px 1080px;
  margin: 0;
}

*, *::before, *::after {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  background: #060b09;
  color: #f3f5ee;
  font-family: 'Manrope', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* Slide Base Container (16:9 Widescreen) */
.pdf-page {
  width: 1920px;
  height: 1080px;
  page-break-after: always;
  break-after: page;
  position: relative;
  overflow: hidden;
  background: #080e0c;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 44px 64px 34px 64px;
}

/* Background grid */
.pdf-page::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
  background-size: 80px 80px;
  pointer-events: none;
  z-index: 1;
}

/* Watermark Overlay for Preview Copy */
body.watermarked .pdf-page::after {
  content: '© KC_DIN • PREVIEW COPY • UNAUTHORIZED DISTRIBUTION PROHIBITED';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) rotate(-28deg);
  font-family: 'DM Mono', monospace;
  font-size: 42px;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.045);
  letter-spacing: 0.25em;
  white-space: nowrap;
  pointer-events: none;
  z-index: 99;
}

/* Top Header Bar */
.pdf-header {
  position: relative;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 24px;
  background: rgba(14, 24, 20, 0.85);
  border: 1px solid rgba(199, 255, 72, 0.22);
  border-radius: 12px;
  backdrop-filter: blur(8px);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.brand-link {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: #fff;
}

.brand-monogram {
  width: 32px;
  height: 32px;
  background: #c7ff48;
  color: #060b09;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 18px;
}

.brand-name {
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: 16px;
  letter-spacing: 0.08em;
}

.header-sep {
  color: rgba(255, 255, 255, 0.2);
  font-size: 18px;
}

.header-section-tag {
  font-family: 'DM Mono', monospace;
  font-size: 12px;
  font-weight: 600;
  color: #c7ff48;
  letter-spacing: 0.1em;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-nav-btn {
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  color: #c2cfc6;
  text-decoration: none;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 5px 12px;
  border-radius: 6px;
  transition: all 0.2s;
}

.header-page-badge {
  font-family: 'DM Mono', monospace;
  font-size: 12px;
  font-weight: 700;
  color: #060b09;
  background: #c7ff48;
  padding: 5px 12px;
  border-radius: 6px;
  letter-spacing: 0.05em;
}

/* Bottom Footer */
.pdf-footer {
  position: relative;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 12px;
  color: #8b9e92;
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.footer-sep {
  color: rgba(255, 255, 255, 0.2);
}

.footer-link {
  color: #c7ff48;
  text-decoration: none;
}

.footer-auth {
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  letter-spacing: 0.08em;
  color: #6a7c71;
}

/* Page Body Layout */
.page-body {
  position: relative;
  z-index: 5;
  flex: 1;
  display: flex;
  margin: 22px 0 16px 0;
  overflow: hidden;
}

/* -------------------------------------------------------------
   COVER PAGE STYLING
   ------------------------------------------------------------- */
.cover-page {
  padding: 60px 80px 40px 80px;
}

.cover-container {
  display: flex;
  gap: 60px;
  align-items: center;
  height: 100%;
}

.cover-left {
  flex: 1.25;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.cover-badge-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(199, 255, 72, 0.1);
  border: 1px solid rgba(199, 255, 72, 0.3);
  padding: 6px 14px;
  border-radius: 999px;
  margin-bottom: 22px;
  align-self: flex-start;
}

.badge-dot {
  width: 8px;
  height: 8px;
  background: #c7ff48;
  border-radius: 50%;
  box-shadow: 0 0 10px #c7ff48;
}

.badge-text {
  font-family: 'DM Mono', monospace;
  font-size: 12px;
  font-weight: 700;
  color: #c7ff48;
  letter-spacing: 0.1em;
}

.cover-title {
  font-family: 'Syne', sans-serif;
  font-size: 64px;
  line-height: 1.06;
  font-weight: 800;
  letter-spacing: -0.03em;
  margin: 0 0 18px 0;
}

.lime-text {
  color: #c7ff48;
}

.cover-tagline {
  font-family: 'DM Mono', monospace;
  font-size: 14px;
  font-weight: 600;
  color: #9aa89f;
  letter-spacing: 0.08em;
  margin: 0 0 24px 0;
}

.cover-bio-box {
  background: rgba(14, 24, 20, 0.7);
  border-left: 3px solid #c7ff48;
  padding: 16px 22px;
  border-radius: 0 10px 10px 0;
  margin-bottom: 24px;
}

.cover-bio-box p {
  font-size: 14.5px;
  line-height: 1.55;
  color: #d1ded6;
  margin: 0 0 8px 0;
}

.cover-bio-box p:last-child {
  margin: 0;
}

.cover-skills-list {
  display: flex;
  gap: 12px;
  margin-bottom: 32px;
  flex-wrap: wrap;
}

.cover-skill-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #f3f5ee;
}

.cover-actions {
  display: flex;
  gap: 16px;
}

.btn-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 24px;
  border-radius: 8px;
  font-weight: 700;
  font-size: 14px;
  text-decoration: none;
  letter-spacing: 0.02em;
}

.btn-lime {
  background: #c7ff48;
  color: #060b09;
  box-shadow: 0 0 24px rgba(199, 255, 72, 0.3);
}

.btn-glass {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #f3f5ee;
}

.cover-right {
  flex: 0.85;
  display: flex;
  justify-content: center;
}

.portrait-card {
  width: 480px;
  background: rgba(14, 24, 20, 0.9);
  border: 1.5px solid rgba(199, 255, 72, 0.35);
  border-radius: 18px;
  padding: 24px;
  box-shadow: 0 25px 60px rgba(0,0,0,0.7), 0 0 40px rgba(199, 255, 72, 0.15);
}

.portrait-frame {
  width: 100%;
  height: 480px;
  border-radius: 12px;
  overflow: hidden;
  background: #080d0b;
  display: flex;
  align-items: center;
  justify-content: center;
}

.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}

.portrait-caption {
  margin-top: 18px;
  text-align: center;
}

.portrait-caption h3 {
  font-family: 'Syne', sans-serif;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 0.05em;
  margin: 0 0 4px 0;
  color: #c7ff48;
}

.portrait-caption p {
  font-size: 13px;
  color: #9aa89f;
  margin: 0 0 16px 0;
}

.portrait-stats {
  display: flex;
  justify-content: space-around;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding-top: 14px;
}

.portrait-stats strong {
  display: block;
  font-family: 'DM Mono', monospace;
  font-size: 20px;
  color: #fff;
}

.portrait-stats span {
  font-size: 11px;
  color: #8b9e92;
}

/* -------------------------------------------------------------
   TABLE OF CONTENTS
   ------------------------------------------------------------- */
.toc-body {
  flex-direction: column;
}

.section-intro-bar {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 20px;
}

.sub-kicker {
  font-family: 'DM Mono', monospace;
  font-size: 12px;
  font-weight: 700;
  color: #c7ff48;
  letter-spacing: 0.1em;
}

.section-title {
  font-family: 'Syne', sans-serif;
  font-size: 34px;
  font-weight: 800;
  margin: 4px 0 0 0;
}

.section-desc {
  font-size: 14px;
  color: #9aa89f;
  max-width: 580px;
  margin: 0;
}

.toc-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-template-rows: repeat(4, 1fr);
  gap: 10px;
  flex: 1;
}

.toc-card {
  background: rgba(14, 24, 20, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  overflow: hidden;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  transition: all 0.2s;
}

.toc-thumb-wrap {
  position: relative;
  height: 120px;
  background: #080d0b;
  overflow: hidden;
}

.toc-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.toc-id-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  font-family: 'DM Mono', monospace;
  font-size: 10px;
  font-weight: 700;
  background: rgba(0, 0, 0, 0.7);
  color: #c7ff48;
  padding: 3px 6px;
  border-radius: 4px;
  border: 1px solid rgba(199, 255, 72, 0.3);
}

.toc-video-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  font-family: 'DM Mono', monospace;
  font-size: 10px;
  font-weight: 700;
  background: rgba(255, 0, 68, 0.85);
  color: #fff;
  padding: 3px 8px;
  border-radius: 4px;
}

.toc-meta {
  padding: 10px 12px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.toc-cat {
  font-family: 'DM Mono', monospace;
  font-size: 9.5px;
  font-weight: 600;
  color: #8b9e92;
  text-transform: uppercase;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.toc-title {
  font-size: 12.5px;
  font-weight: 700;
  color: #f3f5ee;
  margin: 0;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* -------------------------------------------------------------
   PROJECT SHOWCASE LAYOUT
   ------------------------------------------------------------- */
.project-grid-layout {
  display: flex;
  gap: 36px;
}

.project-info-pane {
  flex: 0.95;
  background: rgba(14, 24, 20, 0.75);
  border: 1px solid rgba(199, 255, 72, 0.2);
  border-radius: 14px;
  padding: 28px 32px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
}

.project-cat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.project-cat-pill {
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  font-weight: 700;
  color: #c7ff48;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.project-id-pill {
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  color: #8b9e92;
  background: rgba(255, 255, 255, 0.05);
  padding: 3px 8px;
  border-radius: 4px;
}

.project-heading {
  font-family: 'Syne', sans-serif;
  font-size: 28px;
  font-weight: 800;
  margin: 0 0 6px 0;
  line-height: 1.15;
  color: #fff;
}

.project-subheading {
  font-family: 'DM Mono', monospace;
  font-size: 12px;
  color: #9aa89f;
  margin: 0 0 16px 0;
  letter-spacing: 0.04em;
}

.project-tools-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.tools-label {
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  color: #7b8e83;
}

.tool-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 4px;
  border: 1px solid transparent;
}

.pill-chip {
  font-weight: 800;
}

.project-video-cta {
  background: linear-gradient(135deg, rgba(255, 0, 68, 0.15), rgba(199, 255, 72, 0.08));
  border: 1.5px solid rgba(255, 0, 68, 0.4);
  border-radius: 8px;
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.video-cta-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.video-cta-icon {
  width: 34px;
  height: 34px;
  background: #ff0044;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  box-shadow: 0 0 14px rgba(255, 0, 68, 0.5);
}

.video-cta-info strong {
  display: block;
  font-size: 13.5px;
  color: #fff;
}

.video-cta-info p {
  font-size: 11px;
  color: #c2cfc6;
  margin: 0;
}

.btn-play-video {
  background: #c7ff48;
  color: #060b09;
  text-decoration: none;
  font-family: 'DM Mono', monospace;
  font-size: 12px;
  font-weight: 800;
  padding: 8px 16px;
  border-radius: 6px;
  white-space: nowrap;
}

.project-block {
  margin-bottom: 14px;
}

.block-title {
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  font-weight: 700;
  color: #c7ff48;
  letter-spacing: 0.08em;
  margin: 0 0 6px 0;
}

.block-p {
  font-size: 13px;
  line-height: 1.5;
  color: #cdd9d1;
  margin: 0;
}

.pipeline-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.pipeline-list li {
  font-size: 12.5px;
  line-height: 1.45;
  color: #b5c4ba;
  margin-bottom: 4px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.pipeline-list li span {
  color: #c7ff48;
  font-weight: bold;
}

.project-deliverables-box {
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 10px 14px;
  margin-top: 6px;
}

.project-deliverables-box strong {
  display: block;
  font-family: 'DM Mono', monospace;
  font-size: 10.5px;
  color: #9aa89f;
  margin-bottom: 2px;
}

.project-deliverables-box p {
  font-size: 12px;
  color: #fff;
  margin: 0;
  line-height: 1.35;
}

/* Right Visual Pane */
.project-visual-pane {
  flex: 1.05;
  display: flex;
}

.artwork-card {
  width: 100%;
  height: 100%;
  background: rgba(14, 24, 20, 0.85);
  border: 1px solid rgba(199, 255, 72, 0.25);
  border-radius: 14px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 20px 50px rgba(0,0,0,0.6);
}

.artwork-viewport {
  position: relative;
  flex: 1;
  background: #060a08;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.artwork-main-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.artwork-video-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.35);
  text-decoration: none;
  transition: all 0.2s;
}

.play-btn-circle {
  width: 72px;
  height: 72px;
  background: #c7ff48;
  color: #060b09;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  box-shadow: 0 0 30px rgba(199, 255, 72, 0.6);
  margin-bottom: 12px;
}

.play-overlay-label {
  font-family: 'DM Mono', monospace;
  font-size: 14px;
  font-weight: 700;
  color: #fff;
  background: rgba(0, 0, 0, 0.7);
  padding: 6px 16px;
  border-radius: 999px;
  border: 1px solid rgba(199, 255, 72, 0.4);
}

.artwork-caption-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 14px;
  padding-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.caption-title {
  font-size: 13.5px;
  font-weight: 700;
  color: #fff;
}

.caption-spec {
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  color: #c7ff48;
}

/* -------------------------------------------------------------
   GALLERY SUB-SPREAD STYLING
   ------------------------------------------------------------- */
.gallery-page-body {
  flex-direction: column;
}

.gallery-header-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 18px;
}

.gallery-title {
  font-family: 'Syne', sans-serif;
  font-size: 26px;
  font-weight: 800;
  margin: 4px 0 0 0;
}

.gallery-dynamic-grid {
  display: grid;
  gap: 20px;
  flex: 1;
  height: calc(100% - 60px);
}

/* Adaptive Gallery Grids */
.gallery-count-2 {
  grid-template-columns: repeat(2, 1fr);
}

.gallery-count-3 {
  grid-template-columns: repeat(3, 1fr);
}

.gallery-count-4 {
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
}

.gallery-count-5, .gallery-count-6 {
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 1fr);
}

.gallery-count-7 {
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(2, 1fr);
}

.gallery-item-card {
  background: rgba(14, 24, 20, 0.75);
  border: 1px solid rgba(199, 255, 72, 0.2);
  border-radius: 12px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
}

.gallery-item-img-wrap {
  position: relative;
  flex: 1;
  background: #060a08;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.04);
}

.gallery-item-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.gallery-item-label {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.label-idx {
  font-family: 'DM Mono', monospace;
  font-size: 10px;
  font-weight: 700;
  color: #c7ff48;
  background: rgba(199, 255, 72, 0.1);
  padding: 2px 6px;
  border-radius: 4px;
}

.label-text {
  font-size: 12px;
  font-weight: 600;
  color: #f3f5ee;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* -------------------------------------------------------------
   CREDENTIALS & INTERNSHIP SLIDE
   ------------------------------------------------------------- */
.cert-page-body {
  display: flex;
  gap: 40px;
  align-items: center;
}

.cert-left {
  flex: 1;
  background: rgba(14, 24, 20, 0.75);
  border: 1px solid rgba(199, 255, 72, 0.2);
  border-radius: 14px;
  padding: 36px 40px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.cert-kicker {
  font-family: 'DM Mono', monospace;
  font-size: 12px;
  font-weight: 700;
  color: #c7ff48;
  letter-spacing: 0.1em;
}

.cert-title {
  font-family: 'Syne', sans-serif;
  font-size: 32px;
  font-weight: 800;
  margin: 6px 0;
  color: #fff;
}

.cert-subtitle {
  font-family: 'DM Mono', monospace;
  font-size: 13px;
  color: #9aa89f;
  margin: 0 0 20px 0;
}

.cert-description p {
  font-size: 14.5px;
  line-height: 1.55;
  color: #d1ded6;
  margin: 0 0 10px 0;
}

.cert-highlights-box {
  background: rgba(0, 0, 0, 0.35);
  border-left: 3px solid #c7ff48;
  padding: 16px 20px;
  border-radius: 0 8px 8px 0;
  margin: 14px 0 22px 0;
}

.cert-highlights-box h4 {
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  font-weight: 700;
  color: #c7ff48;
  margin: 0 0 8px 0;
}

.cert-highlights-box ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.cert-highlights-box li {
  font-size: 13px;
  line-height: 1.45;
  color: #b5c4ba;
  margin-bottom: 4px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.cert-highlights-box li span {
  color: #c7ff48;
}

.cert-actions {
  display: flex;
  gap: 16px;
}

.cert-right {
  flex: 1;
  height: 100%;
  display: flex;
}

.cert-card-frame {
  position: relative;
  width: 100%;
  height: 100%;
  background: rgba(14, 24, 20, 0.85);
  border: 1px solid rgba(199, 255, 72, 0.25);
  border-radius: 14px;
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cert-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.6);
}

.cert-badge-tag {
  position: absolute;
  top: 14px;
  right: 14px;
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  font-weight: 700;
  background: #c7ff48;
  color: #060b09;
  padding: 4px 10px;
  border-radius: 4px;
}

/* -------------------------------------------------------------
   CONTACT & COMMISSIONING SLIDE
   ------------------------------------------------------------- */
.contact-body {
  align-items: center;
  justify-content: center;
}

.contact-center-card {
  width: 1200px;
  background: rgba(14, 24, 20, 0.85);
  border: 1.5px solid rgba(199, 255, 72, 0.3);
  border-radius: 20px;
  padding: 44px 56px;
  text-align: center;
  box-shadow: 0 30px 80px rgba(0,0,0,0.8), 0 0 50px rgba(199, 255, 72, 0.12);
}

.contact-brand-mark {
  width: 54px;
  height: 54px;
  background: #c7ff48;
  color: #060b09;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 28px;
  margin-bottom: 16px;
  box-shadow: 0 0 24px rgba(199, 255, 72, 0.4);
}

.contact-headline {
  font-family: 'Syne', sans-serif;
  font-size: 40px;
  font-weight: 800;
  margin: 0 0 12px 0;
  letter-spacing: -0.02em;
}

.contact-intro {
  font-size: 15px;
  color: #9aa89f;
  max-width: 760px;
  margin: 0 auto 32px auto;
  line-height: 1.55;
}

.contact-links-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin-bottom: 30px;
}

.contact-channel-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  text-decoration: none;
  text-align: left;
  transition: all 0.2s;
}

.channel-highlight {
  border-color: rgba(199, 255, 72, 0.35);
  background: rgba(199, 255, 72, 0.06);
}

.channel-icon {
  font-size: 24px;
}

.channel-info {
  flex: 1;
}

.channel-label {
  display: block;
  font-family: 'DM Mono', monospace;
  font-size: 10px;
  font-weight: 700;
  color: #c7ff48;
  letter-spacing: 0.08em;
  margin-bottom: 2px;
}

.channel-info strong {
  display: block;
  font-size: 13.5px;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.channel-arrow {
  color: #c7ff48;
  font-size: 18px;
  font-weight: bold;
}

.creator-protection-statement {
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  padding: 14px 20px;
  max-width: 900px;
  margin: 0 auto;
}

.creator-protection-statement strong {
  display: block;
  font-family: 'DM Mono', monospace;
  font-size: 10.5px;
  color: #c7ff48;
  letter-spacing: 0.08em;
  margin-bottom: 4px;
}

.creator-protection-statement p {
  font-size: 11.5px;
  line-height: 1.45;
  color: #8b9e92;
  margin: 0;
}
"""

def generate_pdf(is_watermarked=False):
    target_cls = "watermarked" if is_watermarked else ""
    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Kamalendu Chanda &bull; Master Portfolio Lookbook</title>
  <style>
    {css_styling}
  </style>
</head>
<body class="{target_cls}">
  {''.join(slides_html)}
</body>
</html>
"""
    temp_html_name = "portfolio_preview_build.html" if is_watermarked else "portfolio_master_build.html"
    temp_html_path = os.path.join(BASE_DIR, temp_html_name)
    
    with open(temp_html_path, "w", encoding="utf-8") as f:
        f.write(full_html)

    out_filename = "kamalendu-portfolio-watermarked-preview.pdf" if is_watermarked else "kamalendu-master-portfolio-unwatermarked.pdf"
    out_pdf_path = os.path.join(ASSETS_DIR, out_filename)

    label_type = "WATERMARKED PREVIEW" if is_watermarked else "UNWATERMARKED MASTER"
    print(f"Generating {label_type} PDF with Playwright...")

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1920, "height": 1080})
        page.goto(f"file:///{temp_html_path.replace(os.sep, '/')}", wait_until="networkidle")
        page.pdf(
            path=out_pdf_path,
            print_background=True,
            width="1920px",
            height="1080px",
            prefer_css_page_size=True,
            margin={"top": "0", "right": "0", "bottom": "0", "left": "0"}
        )
        browser.close()

    size_mb = os.path.getsize(out_pdf_path) / (1024 * 1024)
    print(f"✓ Saved {out_filename}: {size_mb:.2f} MB ({os.path.getsize(out_pdf_path)} bytes)")

    # Clean up temp html
    if os.path.exists(temp_html_path):
        os.remove(temp_html_path)

# Build Unwatermarked Master PDF
generate_pdf(is_watermarked=False)

# Build Watermarked Preview PDF
generate_pdf(is_watermarked=True)

print("==================================================")
print("SUCCESS: BOTH INTERACTIVE PDFS COMPILED CLEANLY!")
print("==================================================")
