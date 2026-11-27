from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_CONNECTOR, MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Inches, Pt
import os


OUT = os.path.join("presentation", "EV-Tunisia-Full-Presentation.pptx")
prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)

NAVY = "172944"
INK = "24364B"
MUTED = "64758A"
PAPER = "F6F3ED"
WHITE = "FFFFFF"
TEAL = "1B7C7A"
PALE_TEAL = "DCEDEA"
CORAL = "EF7C5B"
PALE_CORAL = "FBE5DC"
BLUE = "5279A5"
PALE_BLUE = "E2E9F2"
YELLOW = "F4C968"
LINE = "D9DED9"
FONT = "Aptos"


def rgb(value):
    return RGBColor.from_string(value)


def text(slide, x, y, w, h, value, size=16, color=INK, bold=False,
         align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.MIDDLE, font=FONT,
         margin=0.03):
    shape = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    frame = shape.text_frame
    frame.clear()
    frame.word_wrap = True
    frame.margin_left = Inches(margin)
    frame.margin_right = Inches(margin)
    frame.margin_top = Inches(margin)
    frame.margin_bottom = Inches(margin)
    frame.vertical_anchor = valign
    paragraph = frame.paragraphs[0]
    paragraph.alignment = align
    run = paragraph.add_run()
    run.text = value
    run.font.name = font
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = rgb(color)
    return shape


def box(slide, x, y, w, h, fill, shape=MSO_SHAPE.ROUNDED_RECTANGLE,
        line=None, radius=0.12):
    item = slide.shapes.add_shape(shape, Inches(x), Inches(y), Inches(w), Inches(h))
    item.fill.solid()
    item.fill.fore_color.rgb = rgb(fill)
    if line:
        item.line.color.rgb = rgb(line)
    else:
        item.line.fill.background()
    if shape == MSO_SHAPE.ROUNDED_RECTANGLE:
        item.adjustments[0] = radius
    return item


def circle(slide, x, y, diameter, fill, line=None):
    return box(slide, x, y, diameter, diameter, fill,
               MSO_SHAPE.OVAL, line=line)


def connector(slide, x1, y1, x2, y2, color=LINE, width=1.5):
    line = slide.shapes.add_connector(
        MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2)
    )
    line.line.color.rgb = rgb(color)
    line.line.width = Pt(width)
    return line


def slide_base(section, number, dark=False):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    slide.background.fill.solid()
    slide.background.fill.fore_color.rgb = rgb(NAVY if dark else PAPER)
    foreground = "AFC2D2" if dark else MUTED
    text(slide, 0.62, 7.12, 9.8, 0.18,
         "EV TUNISIA     /     " + section.upper(), 8, foreground, True)
    text(slide, 12.05, 7.08, 0.6, 0.22, f"{number:02d}", 9,
         foreground, True, align=PP_ALIGN.RIGHT)
    return slide


def heading(slide, eyebrow, title, subtitle=None, dark=False):
    title_color = WHITE if dark else NAVY
    accent = YELLOW if dark else TEAL
    text(slide, 0.72, 0.4, 11.9, 0.25, eyebrow.upper(), 9, accent, True)
    text(slide, 0.68, 0.78, 12, 0.6, title, 28, title_color, True)
    if subtitle:
        text(slide, 0.72, 1.43, 11.5, 0.38, subtitle, 12,
             "C3D0DC" if dark else MUTED)


def label(slide, x, y, value, fill=PALE_TEAL, fg=TEAL, w=1.7):
    box(slide, x, y, w, 0.33, fill)
    text(slide, x + 0.08, y + 0.01, w - 0.16, 0.28, value.upper(),
         8, fg, True, align=PP_ALIGN.CENTER)


def feature(slide, x, y, w, h, number, title, body, accent=TEAL):
    text(slide, x, y, 0.5, 0.46, number, 12, accent, True)
    text(slide, x + 0.58, y, w - 0.58, 0.42, title, 16, NAVY, True)
    text(slide, x + 0.58, y + 0.47, w - 0.72, h - 0.5, body,
         11, MUTED, valign=MSO_ANCHOR.TOP)


# 1 — An editorial cover with an abstract charging-network motif.
s = slide_base("Project overview", 1, dark=True)
text(s, 0.86, 0.78, 6.7, 0.32, "ELECTRIC MOBILITY  /  TUNISIA", 10, YELLOW, True)
text(s, 0.82, 1.63, 7.7, 1.18, "Charging clarity\nfor Tunisia.", 39, WHITE, True)
text(s, 0.88, 4.12, 6.2, 0.85,
     "An exploration-first web prototype for finding and understanding EV charging stations.",
     17, "D1DCE5", valign=MSO_ANCHOR.TOP)
label(s, 0.88, 5.42, "Product concept", fill="28415D", fg="E4EEF4", w=1.9)
text(s, 0.9, 6.05, 5.8, 0.3, "DISCOVER  ·  COMPARE  ·  INSPECT", 9, "AFC2D2", True)

# Decorative route illustration: intentionally schematic, not a geographic map.
box(s, 8.45, 0.0, 4.883, 7.5, "203A56", MSO_SHAPE.RECTANGLE)
circle(s, 9.45, 1.2, 2.85, "294863")
circle(s, 10.04, 1.79, 1.68, "203A56")
connector(s, 9.15, 5.55, 10.25, 4.55, "54718C", 2)
connector(s, 10.25, 4.55, 11.5, 5.08, "54718C", 2)
connector(s, 11.5, 5.08, 12.2, 3.65, "54718C", 2)
for px, py, col in [(9.02, 5.42, CORAL), (10.12, 4.42, YELLOW),
                    (11.37, 4.95, TEAL), (12.07, 3.52, CORAL)]:
    circle(s, px, py, 0.26, col)
text(s, 9.05, 2.25, 3.8, 0.48, "A network, made clearer.", 17, WHITE, True,
     align=PP_ALIGN.CENTER)
text(s, 9.1, 6.13, 3.7, 0.36, "CONCEPTUAL ROUTE  /  NOT TO SCALE", 8,
     "AFC2D2", True, align=PP_ALIGN.CENTER)

# 2 — The user problem.
s = slide_base("The opportunity", 2)
heading(s, "01  /  The driver’s question", "Useful charger information should be easy to find",
        "A driver needs more than a pin on a map.")
text(s, 0.8, 2.25, 4.35, 2.65, "“Can I find a charger\nthat works for my trip?”",
     25, NAVY, True, valign=MSO_ANCHOR.TOP)
text(s, 0.82, 5.12, 4.05, 0.72,
     "EV Tunisia brings the key decision details into one browsing experience.",
     13, MUTED, valign=MSO_ANCHOR.TOP)
feature(s, 5.55, 2.18, 6.4, 1.0, "A", "Location",
        "Find a station by name or city, then see where it sits in the network.", TEAL)
feature(s, 5.55, 3.55, 6.4, 1.0, "B", "Compatibility",
        "Check connector types and charging power before choosing a stop.", BLUE)
feature(s, 5.55, 4.92, 6.4, 1.0, "C", "Reported status",
        "Understand availability labels—and remember that this prototype uses sample data.",
        CORAL)
connector(s, 5.65, 3.15, 11.95, 3.15, LINE)
connector(s, 5.65, 4.52, 11.95, 4.52, LINE)

# 3 — A simple discovery journey.
s = slide_base("The experience", 3)
heading(s, "02  /  From question to choice", "A short journey from search to station detail",
        "Each step narrows the choice without hiding the useful context.")
steps = [
    ("01", "Search", "Type a station name\nor a city.", TEAL, PALE_TEAL),
    ("02", "Filter", "Narrow by status,\nconnector or power.", BLUE, PALE_BLUE),
    ("03", "Explore", "Scan results or\nbrowse map markers.", CORAL, PALE_CORAL),
    ("04", "Inspect", "Open a station for\naddress and equipment.", NAVY, PALE_BLUE),
]
for i, (num, title, body, accent, tint) in enumerate(steps):
    x = 0.85 + i * 3.12
    circle(s, x, 2.45, 0.58, accent)
    text(s, x, 2.47, 0.58, 0.48, num, 10, WHITE, True, align=PP_ALIGN.CENTER)
    if i < len(steps) - 1:
        connector(s, x + 0.72, 2.74, x + 2.68, 2.74, LINE, 2)
    box(s, x - 0.1, 3.35, 2.72, 1.82, tint)
    text(s, x + 0.08, 3.58, 2.3, 0.42, title, 17, NAVY, True)
    text(s, x + 0.08, 4.12, 2.35, 0.72, body, 12, MUTED, valign=MSO_ANCHOR.TOP)
box(s, 0.85, 5.78, 11.7, 0.6, NAVY)
text(s, 1.1, 5.87, 11.2, 0.38,
     "The goal: make a better-informed choice, not promise a live reservation.",
     12, WHITE, True, align=PP_ALIGN.CENTER)

# 4 — What is in the prototype.
s = slide_base("Inside the prototype", 4)
heading(s, "03  /  Product scope", "Four views, one shared station network",
        "The interface is organized around different ways of answering the same question.")
# An asymmetric page-layout composition, rather than a repeated card grid.
box(s, 0.82, 2.15, 5.0, 3.95, NAVY)
label(s, 1.12, 2.47, "Overview", fill="29445F", fg="F4C968", w=1.25)
text(s, 1.08, 3.03, 4.35, 0.75, "See the network\nat a glance.", 24, WHITE, True)
text(s, 1.12, 4.8, 4.25, 0.86,
     "Summary metrics, charts and a map preview connect the individual stations to a broader picture.",
     12, "D1DCE5", valign=MSO_ANCHOR.TOP)
feature(s, 6.55, 2.2, 5.65, 0.84, "01", "Dashboard",
        "Network summaries and distribution views.", TEAL)
feature(s, 6.55, 3.2, 5.65, 0.84, "02", "Station directory",
        "Searchable, filterable station results.", BLUE)
feature(s, 6.55, 4.2, 5.65, 0.84, "03", "Interactive map",
        "Geographic browsing with station popups.", CORAL)
feature(s, 6.55, 5.2, 5.65, 0.84, "04", "Station detail & statistics",
        "Equipment details plus city-level metrics.", TEAL)
connector(s, 6.62, 3.06, 11.95, 3.06, LINE)
connector(s, 6.62, 4.06, 11.95, 4.06, LINE)
connector(s, 6.62, 5.06, 11.95, 5.06, LINE)

# 5 — A visual walkthrough of search controls and sample result.
s = slide_base("A closer look", 5)
heading(s, "04  /  Find a compatible station", "Search and filters turn a long list into a useful shortlist",
        "The same station data supports both directory browsing and map exploration.")
box(s, 0.8, 2.15, 7.3, 3.9, WHITE, line=LINE)
text(s, 1.12, 2.43, 6.55, 0.35, "Station directory", 16, NAVY, True)
box(s, 1.12, 2.98, 6.55, 0.55, PAPER, line=LINE)
text(s, 1.32, 3.06, 6.1, 0.36, "⌕   Search station or city", 11, MUTED)
label(s, 1.12, 3.72, "Availability", PALE_TEAL, TEAL, 1.55)
label(s, 2.82, 3.72, "Connector type", PALE_BLUE, BLUE, 1.7)
label(s, 4.67, 3.72, "Minimum power", PALE_CORAL, CORAL, 1.75)
connector(s, 1.12, 4.28, 7.66, 4.28, LINE)
circle(s, 1.17, 4.57, 0.18, TEAL)
text(s, 1.48, 4.47, 3.85, 0.38, "Station result", 13, NAVY, True)
text(s, 1.48, 4.86, 5.0, 0.37,
     "City · connector · power · reported status", 10, MUTED)
box(s, 6.86, 4.52, 0.78, 0.34, PALE_TEAL)
text(s, 6.9, 4.55, 0.7, 0.25, "OPEN", 8, TEAL, True, align=PP_ALIGN.CENTER)
text(s, 8.72, 2.46, 3.7, 0.4, "A useful shortlist answers:", 15, NAVY, True)
feature(s, 8.72, 3.08, 3.6, 0.78, "01", "Where is it?", "City and address.", TEAL)
feature(s, 8.72, 4.03, 3.6, 0.78, "02", "Will it connect?", "Connector and power.", BLUE)
feature(s, 8.72, 4.98, 3.6, 0.78, "03", "What is its status?", "Sample status, not live telemetry.", CORAL)

# 6 — Dataset snapshot, clearly identified as illustrative.
s = slide_base("Sample data", 6, dark=True)
heading(s, "05  /  Prototype snapshot", "A compact sample network powers the demo",
        "These figures describe the project’s local sample dataset—not Tunisia’s live charging network.",
        dark=True)
metrics = [
    ("24", "sample stations", TEAL),
    ("10", "cities represented", BLUE),
    ("14", "marked available", "59B89C"),
]
for i, (value, caption, accent) in enumerate(metrics):
    x = 0.9 + i * 2.62
    box(s, x, 2.28, 2.25, 1.55, "233C57")
    text(s, x + 0.15, 2.48, 1.95, 0.62, value, 31, accent, True)
    text(s, x + 0.17, 3.18, 1.95, 0.4, caption, 10, "D1DCE5", True)
text(s, 9.0, 2.4, 3.2, 0.4, "REPORTED IN SAMPLE", 9, YELLOW, True)
for idx, (name, count, col, width) in enumerate([
    ("Available", "14", "59B89C", 2.4),
    ("Occupied", "7", CORAL, 1.2),
    ("Maintenance", "3", YELLOW, 0.55),
]):
    yy = 3.0 + idx * 0.84
    text(s, 9.0, yy, 2.0, 0.3, name, 11, WHITE, True)
    text(s, 11.3, yy, 0.55, 0.3, count, 11, WHITE, True, align=PP_ALIGN.RIGHT)
    box(s, 9.0, yy + 0.39, 2.85, 0.12, "38536D", MSO_SHAPE.RECTANGLE)
    box(s, 9.0, yy + 0.39, width, 0.12, col, MSO_SHAPE.RECTANGLE)
text(s, 0.95, 5.15, 3.0, 0.28, "CITIES IN THE CURRENT SAMPLE", 9, YELLOW, True)
text(s, 0.92, 5.58, 11.4, 0.72,
     "Tunis  ·  Ariana  ·  Ben Arous  ·  Bizerte  ·  Gabès  ·  Hammamet  ·  Monastir  ·  Nabeul  ·  Sfax  ·  Sousse",
     12, "D1DCE5")
text(s, 0.95, 6.53, 11.2, 0.25,
     "Availability and location records are illustrative; no live operator feed is connected.",
     9, "AFC2D2")

# 7 — Implementation, with a clear boundary between UI and live services.
s = slide_base("How it works", 7)
heading(s, "06  /  Implementation", "A front-end prototype with a replaceable data source",
        "The current build demonstrates the experience without a backend service.")
box(s, 0.9, 2.22, 3.35, 2.65, PALE_BLUE)
text(s, 1.2, 2.53, 2.75, 0.34, "BROWSER EXPERIENCE", 9, BLUE, True)
text(s, 1.18, 3.05, 2.8, 0.74, "React UI", 25, NAVY, True)
text(s, 1.2, 4.04, 2.72, 0.55,
     "Vite · Router · Tailwind", 12, MUTED)
connector(s, 4.48, 3.55, 5.68, 3.55, TEAL, 2)
circle(s, 5.0, 3.38, 0.34, TEAL)
box(s, 5.88, 2.22, 3.15, 2.65, PALE_TEAL)
text(s, 6.18, 2.53, 2.55, 0.34, "APP SERVICES", 9, TEAL, True)
text(s, 6.16, 3.05, 2.58, 0.74, "Shared logic", 22, NAVY, True)
text(s, 6.18, 4.04, 2.55, 0.55,
     "Search · filters · derived metrics", 11, MUTED)
connector(s, 9.24, 3.55, 10.2, 3.55, CORAL, 2)
circle(s, 9.61, 3.38, 0.34, CORAL)
box(s, 10.4, 2.22, 2.05, 2.65, PALE_CORAL)
text(s, 10.64, 2.53, 1.57, 0.34, "DATA", 9, CORAL, True)
text(s, 10.62, 3.05, 1.6, 0.74, "Local\nJSON", 21, NAVY, True)
text(s, 10.64, 4.04, 1.58, 0.55, "Sample records", 11, MUTED)
text(s, 1.02, 5.52, 11.3, 0.38,
     "Maps use Leaflet  ·  Charts use Recharts  ·  Metrics are derived from station records",
     12, NAVY, True, align=PP_ALIGN.CENTER)
text(s, 1.0, 6.0, 11.3, 0.34,
     "A future operator API can replace the local data layer; it is not part of this prototype.",
     10, MUTED, align=PP_ALIGN.CENTER)

# 8 — Honest boundaries and evolution.
s = slide_base("What comes next", 8)
heading(s, "07  /  Limits & next steps", "From convincing demo to dependable travel companion",
        "The biggest next step is trustworthy data, not another dashboard.")
box(s, 0.88, 2.17, 5.15, 3.45, NAVY)
label(s, 1.18, 2.48, "Today", fill="29445F", fg=YELLOW, w=1.05)
text(s, 1.16, 3.02, 4.35, 0.6, "A discovery prototype", 21, WHITE, True)
for i, item in enumerate([
    "Local sample station records",
    "Availability shown as demo status",
    "No accounts, booking or live updates",
]):
    circle(s, 1.2, 3.94 + i * 0.47, 0.12, CORAL)
    text(s, 1.45, 3.84 + i * 0.47, 4.0, 0.32, item, 11, "D1DCE5")
text(s, 6.75, 2.5, 5.35, 0.4, "Next, earn driver trust", 18, NAVY, True)
feature(s, 6.75, 3.13, 5.45, 0.74, "01", "Verify",
        "Connect validated operator and station information.", TEAL)
feature(s, 6.75, 4.08, 5.45, 0.74, "02", "Keep it fresh",
        "Show update times, opening details and pricing.", BLUE)
feature(s, 6.75, 5.03, 5.45, 0.74, "03", "Make it local",
        "Explore French and Arabic support, then route planning.", CORAL)
connector(s, 6.85, 3.88, 12.0, 3.88, LINE)
connector(s, 6.85, 4.83, 12.0, 4.83, LINE)
text(s, 0.92, 6.25, 11.4, 0.36,
     "A responsible rollout would also test accessibility, data freshness and real driver needs.",
     11, MUTED, True, align=PP_ALIGN.CENTER)

# 9 — Begin with version control.
s = slide_base("Development workflow", 9, dark=True)
heading(s, "08  /  01 · VERSION CONTROL", "Start with Git before expanding the app",
        "Version history makes each meaningful change reviewable.",
        dark=True)
box(s, 0.88, 2.18, 6.4, 2.92, "203A56")
text(s, 1.18, 2.48, 5.75, 0.34, "GIT BASH · PROJECT ROOT", 9, YELLOW, True)
text(s, 1.18, 3.02, 5.75, 1.65,
     "cd ~/Projects/ev-tunisia\ngit init\ngit branch -M main",
     14, WHITE, font="Cascadia Code", valign=MSO_ANCHOR.TOP)
box(s, 7.7, 2.18, 4.65, 2.92, "29445F")
text(s, 8.02, 2.53, 4.0, 0.4, "Current project check", 17, WHITE, True)
text(s, 8.02, 3.15, 3.95, 1.25,
     "This project folder is not currently a Git repository. Initialize it before tracking future changes.",
     12, "D1DCE5", valign=MSO_ANCHOR.TOP)
text(s, 0.95, 5.64, 11.2, 0.5,
     "These are setup instructions—not a claim that Git was already initialized.",
     11, "AFC2D2", True, align=PP_ALIGN.CENTER)

# 10 — Identify the existing Vite scaffold.
s = slide_base("Development workflow", 10)
heading(s, "09  /  02 · APP SCAFFOLD", "Vite is the build tool behind this React app",
        "Confirmed in package.json and vite.config.js; the current app is already scaffolded.")
box(s, 0.88, 2.18, 7.15, 2.72, NAVY)
text(s, 1.18, 2.48, 6.5, 0.34, "FOR A BRAND-NEW PROJECT ONLY", 9, YELLOW, True)
text(s, 1.18, 3.06, 6.4, 1.18,
     "npm create vite@latest . -- --template react\nnpm install",
     13, WHITE, font="Cascadia Code", valign=MSO_ANCHOR.TOP)
box(s, 8.42, 2.18, 3.92, 2.72, PALE_TEAL)
text(s, 8.72, 2.5, 3.25, 0.4, "Already in place", 16, TEAL, True)
text(s, 8.72, 3.12, 3.18, 1.16,
     "React + Vite are configured in this app. Don’t rerun the scaffold command over its existing files.",
     11, INK, valign=MSO_ANCHOR.TOP)
text(s, 0.95, 5.54, 11.2, 0.46,
     "Vite provides the development server and production build; npm installs and manages packages.",
     11, MUTED, True, align=PP_ALIGN.CENTER)

# 11 — Show the actual source layout.
s = slide_base("Development workflow", 11)
heading(s, "10  /  03 · APP STRUCTURE", "Organize the app by responsibility",
        "This is the structure present in the EV Tunisia source.")
box(s, 0.88, 2.12, 6.15, 4.28, NAVY)
text(s, 1.16, 2.37, 5.6, 3.75,
     "src/\n"
     "  assets/       brand assets\n"
     "  components/   shared UI\n"
     "  data/         stations.json\n"
     "  hooks/        useStations.js\n"
     "  pages/        dashboard, map, directory,\n"
     "                details, statistics\n"
     "  routes/       AppRoutes.jsx\n"
     "  services/     stationService.js\n"
     "  App.jsx · main.jsx · styles.css",
     11, WHITE, font="Cascadia Code", valign=MSO_ANCHOR.TOP)
text(s, 7.55, 2.35, 4.55, 0.42, "Why this layout works", 17, NAVY, True)
feature(s, 7.55, 3.02, 4.7, 0.84, "01", "Pages",
        "Each route has a focused screen.", TEAL)
feature(s, 7.55, 4.05, 4.7, 0.84, "02", "Shared components",
        "Reusable UI keeps patterns consistent.", BLUE)
feature(s, 7.55, 5.08, 4.7, 0.84, "03", "Data service",
        "One layer reads sample records and derives metrics.", CORAL)
connector(s, 7.62, 3.9, 12.02, 3.9, LINE)
connector(s, 7.62, 4.93, 12.02, 4.93, LINE)

# 12 — Dependencies and local Vite workflow.
s = slide_base("Development workflow", 12, dark=True)
heading(s, "11  /  04 · DEPENDENCIES & RUN", "Add the libraries, then launch Vite",
        "The current project already declares and installs these dependencies.",
        dark=True)
box(s, 0.86, 2.08, 7.55, 3.8, "203A56")
text(s, 1.15, 2.34, 6.95, 0.32, "INITIAL SETUP COMMANDS", 9, YELLOW, True)
text(s, 1.15, 2.86, 6.95, 2.65,
     "npm install react-router-dom leaflet react-leaflet\n"
     "npm install recharts lucide-react\n"
     "npm install -D tailwindcss postcss autoprefixer\n\n"
     "npm run dev\n"
     "npm run build",
     10, WHITE, font="Cascadia Code", valign=MSO_ANCHOR.TOP)
text(s, 8.88, 2.25, 3.25, 0.42, "What they power", 16, WHITE, True)
feature(s, 8.88, 2.92, 3.3, 0.82, "01", "Routes & UI",
        "React Router and Lucide icons.", TEAL)
feature(s, 8.88, 3.9, 3.3, 0.82, "02", "Map & charts",
        "Leaflet, React Leaflet and Recharts.", BLUE)
feature(s, 8.88, 4.88, 3.3, 0.82, "03", "Styling",
        "Tailwind CSS with PostCSS tooling.", CORAL)
connector(s, 8.95, 3.74, 12.08, 3.74, "38536D")
connector(s, 8.95, 4.72, 12.08, 4.72, "38536D")
text(s, 0.95, 6.13, 11.2, 0.34,
     "npm run dev starts the local app; npm run build checks the production bundle.",
     10, "AFC2D2", True, align=PP_ALIGN.CENTER)

# 13 — Review and publish only real Git history.
s = slide_base("Development workflow", 13)
heading(s, "12  /  05 · REVIEW, COMMIT & PUSH", "Review changes before sharing them",
        "Use Git Bash from the project root and publish only work that actually exists.")
box(s, 0.88, 2.12, 7.2, 3.95, NAVY)
text(s, 1.18, 2.37, 6.55, 0.32, "GIT CHECKPOINTS", 9, YELLOW, True)
text(s, 1.18, 2.83, 6.55, 2.95,
     "git status\ngit add .\ngit diff --cached\n"
     "git commit -m \"Build EV Tunisia app\"\n"
     "git remote add origin <repository-url>\n"
     "git push -u origin main",
     10, WHITE, font="Cascadia Code", valign=MSO_ANCHOR.TOP)
box(s, 8.48, 2.12, 3.86, 3.95, PALE_CORAL)
text(s, 8.78, 2.43, 3.2, 0.42, "Be precise", 17, CORAL, True)
text(s, 8.78, 3.08, 3.05, 1.45,
     "No Git repository or remote was found in the current project folder, so no commit or push is being claimed.",
     11, INK, valign=MSO_ANCHOR.TOP)
text(s, 8.78, 4.92, 3.05, 0.72,
     "If a remote is already set, inspect it with git remote -v instead of adding it twice.",
     10, MUTED)
text(s, 0.95, 6.33, 11.2, 0.32,
     "Only commit after reviewing staged files; push after confirming the correct remote.",
     10, MUTED, True, align=PP_ALIGN.CENTER)

# 14–17 — Diagram appendix.
picture_dir = r"C:\Users\Hamza\Desktop\Aziz's Project\Pictures"
diagram_images = [
    ("Sequence diagram", os.path.join(picture_dir, "Sequence.png")),
    ("Use case diagram", os.path.join(picture_dir, "Use case.png")),
    ("Flow diagram", os.path.join(picture_dir, "Digramme de flux.png")),
    ("Conceptual class diagram", os.path.join("presentation", "Class-Diagram.png")),
]
for number, (diagram_name, image_path) in enumerate(diagram_images, start=14):
    if not os.path.isfile(image_path):
        raise FileNotFoundError(f"Diagram image not found: {image_path}")
    s = slide_base("Diagram appendix", number)
    text(s, 0.72, 0.27, 11.9, 0.24,
         f"APPENDIX  /  {diagram_name.upper()}", 9, TEAL, True)
    image = s.shapes.add_picture(image_path, Inches(0), Inches(0))
    scale = min(Inches(12.0) / image.width, Inches(6.15) / image.height)
    image.width = int(image.width * scale)
    image.height = int(image.height * scale)
    image.left = (prs.slide_width - image.width) // 2
    image.top = Inches(0.65) + (Inches(6.15) - image.height) // 2

# 18 — Closing.
s = slide_base("EV Tunisia", 18, dark=True)
text(s, 0.92, 0.82, 11.4, 0.28, "EV TUNISIA  /  A PROJECT OVERVIEW", 9, YELLOW, True)
text(s, 0.88, 1.72, 8.5, 1.2, "Make the next charge\nan informed choice.", 34, WHITE, True)
text(s, 0.95, 4.05, 6.5, 0.7,
     "Discover the network. Compare the details. Improve the data over time.",
     16, "D1DCE5")
box(s, 8.65, 2.0, 3.45, 2.9, "203A56")
circle(s, 9.23, 2.55, 0.86, TEAL)
circle(s, 10.4, 3.55, 0.86, CORAL)
circle(s, 11.33, 2.46, 0.86, YELLOW)
connector(s, 9.9, 3.12, 10.5, 3.67, "7890A5", 2)
connector(s, 11.13, 3.6, 11.63, 3.18, "7890A5", 2)
text(s, 8.98, 5.43, 4.2, 0.32, "QUESTIONS  /  DISCUSSION", 10, YELLOW, True,
     align=PP_ALIGN.CENTER)

os.makedirs(os.path.dirname(OUT), exist_ok=True)
prs.save(OUT)
print(os.path.abspath(OUT))
