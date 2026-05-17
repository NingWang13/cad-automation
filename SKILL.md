---
name: "cad-automation"
description: "CAD automation assistant for AutoCAD & SolidWorks. Generates DXF/DWG drawings from text or images, creates 3D models (STEP/STL), auto-dimensions, converts formats via ODA FileConverter, FreeCAD, LibreCAD. Invoke for CAD drawing, image-to-CAD, 3D modeling, DWG conversion, BOM generation, GD&T annotation, or parametric templates."
---

# CAD Automation Skill

Comprehensive CAD automation assistant supporting AutoCAD, SolidWorks, and general CAD workflows. Features a unified input interface accepting text descriptions, images, and CAD files. Integrates ODA FileConverter for DWG conversion, FreeCAD for 3D model analysis, and LibreCAD for DXF viewing and editing.

---

## 1. Capability Overview

### 1.1 Core Modules

| Module | Input | Output | Key Tech |
|--------|-------|--------|----------|
| Text-to-CAD | Natural language description | DXF/DWG drawing | ezdxf, AutoLISP |
| Image-to-CAD | Uploaded sketch/photo | DXF vector drawing | OpenCV edge detection + ezdxf |
| 3D Model Gen | Text description of 3D geometry | STEP/STL file | cadquery, OpenSCAD |
| Auto-Dimension | DXF drawing or description | Dimensioned DXF | ezdxf dimstyles |
| Script Gen | Task description | AutoLISP / Python script | AutoLISP, Python |
| Format Convert | Source file | DWG/DXF/STEP/STL | ezdxf, cadquery, trimesh |

### 1.2 Integrated Tool Modules

| Tool | Role | Input Types | Core Functions |
|------|------|-------------|----------------|
| ODA FileConverter | DWG ↔ DXF conversion | .dwg, .dxf files | Batch convert, version control, audit |
| FreeCAD | 3D model viewing & analysis | .step, .stl, .iges files | View, measure, script, export |
| LibreCAD | DXF viewing & editing | .dxf files, images | View, layer edit, measure, print |

### 1.3 Enhancement Modules

| Module | Input | Output | Key Tech |
|--------|-------|--------|----------|
| Parametric Templates | Part type + parameters | DXF/STEP file | ezdxf + cadquery template engine |
| BOM Auto-Generation | Assembly DXF/STEP | Excel/CSV BOM table | ezdxf entity analysis + openpyxl |
| GD&T Annotation | Dimensioned drawing + tolerance spec | Annotated DXF | ezdxf tolerance frames + symbols |

---

## 2. Unified Input Interface & Tool Router

The skill accepts three input modalities through a single entry point. The router analyzes the input type and dispatches to the appropriate processing pipeline.

### 2.1 Input Routing Matrix

```
User Input Received
    │
    ├── TEXT PROMPT ────────────────────────────────────────────┐
    │   ├── "draw/make/generate + [geometry]"  →  Text-to-CAD   │
    │   ├── "3D/model/solid + [shape]"         →  3D Model Gen   │
    │   ├── "dimension/annotate/measure"        →  Auto-Dimension │
    │   ├── "convert/export + [format]"         →  Format Convert │
    │   ├── "template/standard part + [type]"   →  Parametric Tpl │
    │   ├── "BOM/parts list/bill of materials"  →  BOM Generator  │
    │   └── "tolerance/GD&T/true position"      →  GD&T Annotate  │
    │                                                             │
    ├── IMAGE UPLOAD ───────────────────────────────────────────┐
    │   ├── Sketch/hand-drawing    →  Image-to-CAD → DXF        │
    │   ├── Blueprint/photo        →  Image-to-CAD → DXF        │
    │   └── Reference image        →  Analyze → suggest template │
    │                                                             │
    └── FILE UPLOAD ────────────────────────────────────────────┐
        ├── .dwg file              →  ODA FileConverter tool    │
        ├── .dxf file              →  LibreCAD tool             │
        ├── .step / .stp file      →  FreeCAD tool              │
        ├── .stl file              →  FreeCAD tool              │
        └── .iges / .igs file      →  FreeCAD tool              │
```

### 2.2 Input Type Detection Logic

When a user provides input, apply this detection sequence:

| Step | Check | If True | If False |
|------|-------|---------|----------|
| 1 | Is a file attached? | Identify extension → route per matrix above | Go to step 2 |
| 2 | Is an image attached? | Run image type classifier → Image-to-CAD pipeline | Go to step 3 |
| 3 | Is it a text prompt? | NLP intent classification → route per keywords above | Ask clarifying question |

### 2.3 Intent Classification Keywords

| Intent | Trigger Keywords (case-insensitive) |
|--------|-------------------------------------|
| Text-to-CAD | "draw", "create drawing", "make 2D", "sketch", "draft", "blueprint" |
| 3D Model | "3D", "solid", "extrude", "revolve", "model", "part", "component" |
| Auto-Dimension | "dimension", "annotate", "measure", "size", "label" |
| Format Convert | "convert", "export as", "save as", "change format", "to dwg", "to dxf" |
| Parametric Template | "template", "standard", "catalog", "pre-made", "library" |
| BOM | "BOM", "bill of materials", "parts list", "component list", "inventory" |
| GD&T | "tolerance", "GD&T", "true position", "flatness", "runout", "datum" |
| ODA Converter | User attaches .dwg or says "convert dwg", "dwg to dxf" |
| FreeCAD | User attaches .step/.stl or says "view 3D", "analyze model" |
| LibreCAD | User attaches .dxf or says "view dxf", "edit dxf", "check layers" |

### 2.4 Multi-Intent Handling

When a single user request spans multiple intents (e.g., "draw a bracket and add dimensions"), execute sequentially:

```
1. Parse all intents from prompt
2. Sort by dependency: [Generate Geometry] → [Annotate/Dimension] → [Export/Convert]
3. Execute pipeline in order, passing intermediate outputs
4. Deliver final result set (may contain multiple files)
```

### 2.5 Clarification Protocol

When intent is ambiguous, ask exactly ONE round of clarifying questions before generating anything. Focus on these three dimensions:

| Dimension | Question | Options |
|-----------|----------|---------|
| Units | "Millimeters or inches?" | mm / inch |
| Platform | "Which CAD software?" | AutoCAD / SolidWorks / Fusion 360 / FreeCAD / Universal |
| Format | "Which output format?" | DXF / DWG / STEP / STL (context-dependent) |

## 3. Text-to-CAD: Generate Drawings from Descriptions

### 3.1 Workflow

When a user describes a mechanical part, architectural element, or any 2D geometry, follow this pipeline:

```
User Description → Parse Geometry → Generate DXF → Optionally Convert to DWG
```

### 3.2 DXF Generation with Python (ezdxf)

Use the `ezdxf` library to programmatically create DXF files. This is the primary method for generating CAD drawings from text.

**Step 1: Install dependencies**
```bash
pip install ezdxf
```

**Step 2: Generate DXF from description**

For each user request, analyze the described geometry and generate the corresponding DXF entities. Common entity types:

| User Says | DXF Entity | ezdxf Method |
|-----------|-----------|--------------|
| "rectangle 100x50" | LWPOLYLINE (closed rect) | `msp.add_lwpolyline([...])` |
| "circle radius 25 at (50,50)" | CIRCLE | `msp.add_circle(center, radius)` |
| "line from (0,0) to (100,100)" | LINE | `msp.add_line(start, end)` |
| "arc from 0 to 90 degrees" | ARC | `msp.add_arc(center, radius, start_angle, end_angle)` |
| "text 'NOTE' at position" | TEXT / MTEXT | `msp.add_text(text, height, insert)` |
| "polygon with 6 sides" | LWPOLYLINE (closed, N points) | Calculate vertices, `msp.add_lwpolyline(points)` |

**Step 3: Template for DXF generation script**

```python
import ezdxf
from ezdxf import units, zoom
import math

def create_drawing():
    doc = ezdxf.new(setup=True)
    doc.units = units.MM
    msp = doc.modelspace()

    # --- Layer setup ---
    doc.layers.add("OUTLINE", color=7, linetype="CONTINUOUS")
    doc.layers.add("CENTER", color=1, linetype="CENTER")
    doc.layers.add("DIMENSIONS", color=3, linetype="CONTINUOUS")
    doc.layers.add("HIDDEN", color=8, linetype="HIDDEN")
    doc.layers.add("TEXT", color=4, linetype="CONTINUOUS")

    # --- INSERT GEOMETRY HERE based on user description ---
    # Example: a simple bracket
    # msp.add_lwpolyline([(0,0), (100,0), (100,50), (0,50), (0,0)], dxfattribs={"layer": "OUTLINE"})
    # msp.add_circle((50,25), 10, dxfattribs={"layer": "OUTLINE"})

    # --- Auto-zoom extents ---
    zoom.extents(msp)

    # --- Save ---
    doc.saveas("output.dxf")
    print("DXF saved: output.dxf")

if __name__ == "__main__":
    create_drawing()
```

### 3.3 Common Geometry Patterns

**Rectangular plate with holes:**
```python
def draw_plate_with_holes(msp, width, height, hole_diameter, hole_positions):
    msp.add_lwpolyline([(0,0), (width,0), (width,height), (0,height), (0,0)],
                       dxfattribs={"layer": "OUTLINE"})
    for x, y in hole_positions:
        msp.add_circle((x, y), hole_diameter/2, dxfattribs={"layer": "OUTLINE"})
```

**Shaft with keyway:**
```python
def draw_shaft(msp, length, diameter, keyway_width, keyway_depth):
    half_d = diameter / 2
    msp.add_line((0, half_d), (length, half_d), dxfattribs={"layer": "OUTLINE"})
    msp.add_line((0, -half_d), (length, -half_d), dxfattribs={"layer": "OUTLINE"})
    msp.add_line((0, half_d), (0, -half_d), dxfattribs={"layer": "OUTLINE"})
    msp.add_line((length, half_d), (length, -half_d), dxfattribs={"layer": "OUTLINE"})
    # Keyway
    kw_start = length * 0.3
    kw_end = length * 0.7
    msp.add_lwpolyline([
        (kw_start, half_d - keyway_depth),
        (kw_end, half_d - keyway_depth),
        (kw_end, half_d),
        (kw_start, half_d),
        (kw_start, half_d - keyway_depth)
    ], dxfattribs={"layer": "OUTLINE"})
```

**Gear profile (simplified involute approximation):**
```python
def draw_gear(msp, center_x, center_y, pitch_radius, num_teeth, tooth_height):
    points = []
    for i in range(num_teeth * 2):
        angle = (2 * math.pi * i) / (num_teeth * 2)
        r = pitch_radius + (tooth_height if i % 2 == 0 else -tooth_height * 0.5)
        x = center_x + r * math.cos(angle)
        y = center_y + r * math.sin(angle)
        points.append((x, y))
    points.append(points[0])
    msp.add_lwpolyline(points, dxfattribs={"layer": "OUTLINE"})
    msp.add_circle((center_x, center_y), pitch_radius - tooth_height * 0.8,
                   dxfattribs={"layer": "OUTLINE"})
```

### 3.4 AutoLISP Script Generation for AutoCAD

When the user works directly in AutoCAD, generate AutoLISP scripts they can load and run:

```lisp
;;; Auto-generated CAD script
;;; Load in AutoCAD: (load "script.lsp")

(defun c:draw_part ()
  (setq osmode_old (getvar "OSMODE"))
  (setvar "OSMODE" 0)

  ;; Create layers
  (command "._-LAYER" "_M" "OUTLINE" "_C" "7" "" "")
  (command "._-LAYER" "_M" "CENTER" "_C" "1" "_L" "CENTER" "" "")
  (command "._-LAYER" "_M" "DIMENSIONS" "_C" "3" "" "")

  ;; --- INSERT DRAWING COMMANDS HERE ---
  ;; Example: Rectangle 100x50
  (command "._RECTANGLE" "0,0" "100,50")

  ;; Example: Circle at center
  (command "._CIRCLE" "50,25" "10")

  ;; Restore settings
  (setvar "OSMODE" osmode_old)
  (command "._ZOOM" "_E")
  (princ "\nDrawing complete.")
  (princ)
)
```

---

## 4. Image-to-CAD: Sketch Recognition & Vectorization

### 4.1 Workflow

```
Uploaded Image → Preprocess → Edge Detection → Contour Extraction → Vectorize → DXF Output
```

### 4.2 Python Pipeline

```python
import cv2
import numpy as np
import ezdxf

def image_to_dxf(image_path, output_dxf, scale_mm_per_pixel=0.1):
    """
    Convert a sketch/blueprint image to DXF vector drawing.
    """
    # 1. Read and preprocess
    img = cv2.imread(image_path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    # 2. Denoise
    denoised = cv2.fastNlMeansDenoising(gray, None, 10, 7, 21)

    # 3. Adaptive threshold for sketches
    binary = cv2.adaptiveThreshold(
        denoised, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
        cv2.THRESH_BINARY_INV, 11, 2
    )

    # 4. Edge detection (Canny)
    edges = cv2.Canny(binary, 50, 150)

    # 5. Find contours
    contours, hierarchy = cv2.findContours(
        edges, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE
    )

    # 6. Create DXF
    doc = ezdxf.new(setup=True)
    doc.units = ezdxf.units.MM
    msp = doc.modelspace()

    doc.layers.add("SKETCH_OUTLINE", color=7)
    doc.layers.add("SKETCH_DETAIL", color=1)

    for i, contour in enumerate(contours):
        if len(contour) < 3:
            continue

        # Simplify contour (Douglas-Peucker)
        epsilon = 0.005 * cv2.arcLength(contour, True)
        approx = cv2.approxPolyDP(contour, epsilon, True)

        # Convert to DXF coordinates (flip Y for CAD coordinate system)
        points = []
        for pt in approx:
            x = pt[0][0] * scale_mm_per_pixel
            y = (img.shape[0] - pt[0][1]) * scale_mm_per_pixel
            points.append((x, y))

        if len(points) >= 2:
            layer = "SKETCH_OUTLINE" if len(points) > 10 else "SKETCH_DETAIL"
            if cv2.contourArea(contour) > 50:  # Filter noise
                if len(points) >= 3:
                    points.append(points[0])  # Close polygon
                    msp.add_lwpolyline(points, dxfattribs={"layer": layer})

    doc.saveas(output_dxf)
    print(f"DXF saved: {output_dxf}")
    print(f"Entities: {len(contours)} contours processed")

if __name__ == "__main__":
    image_to_dxf("sketch.jpg", "output.dxf")
```

### 4.3 Image Preprocessing Options

| Image Type | Recommended Preprocessing |
|------------|--------------------------|
| Pencil sketch on white paper | Adaptive threshold + Canny |
| Blueprint (blue background) | Color inversion + threshold |
| Photo of whiteboard | CLAHE equalization + Canny |
| Scanned technical drawing | Binary threshold + morphological close |
| Low-contrast image | Histogram equalization first |

### 4.4 Handling Different Sketch Types

**For hand-drawn sketches:**
- Use higher epsilon in Douglas-Peucker to smooth shaky lines
- Apply morphological closing to connect broken lines
- Consider Hough Line Transform for straight line detection

**For photos of existing drawings:**
- Apply perspective correction (find 4 corners, warp)
- Use higher resolution threshold
- Separate text regions from geometry regions

---

## 5. 3D Model Generation (STEP/STL)

### 5.1 Workflow

```
Text Description → Parametric Model → Export STEP/STL
```

### 5.2 Using cadquery (Recommended for Mechanical Parts)

```python
import cadquery as cq

def create_3d_model():
    """
    Generate 3D models from descriptions.
    Export to STEP and STL formats.
    """
    # --- Build model based on user description ---

    # Example: Bracket with holes
    result = (
        cq.Workplane("XY")
        .box(100, 50, 10)                          # Base plate
        .faces(">Z").workplane()
        .rect(80, 30, forConstruction=True)
        .vertices()
        .hole(6)                                    # 4x M6 holes
        .faces(">Z").workplane()
        .transformed(offset=(0, 0, 10))
        .circle(15).extrude(30)                     # Vertical boss
        .faces(">Z").workplane()
        .hole(10, 25)                               # Center bore
    )

    # Export
    cq.exporters.export(result, "bracket.step")
    cq.exporters.export(result, "bracket.stl", tolerance=0.01, angularTolerance=0.1)
    print("Exported: bracket.step, bracket.stl")

if __name__ == "__main__":
    create_3d_model()
```

### 5.3 Common 3D Geometry Patterns

**Shaft with steps:**
```python
def create_stepped_shaft(segments):
    """
    segments: list of (diameter, length) tuples
    """
    result = cq.Workplane("XY")
    z_pos = 0
    for i, (dia, length) in enumerate(segments):
        result = (
            result.workplane(offset=z_pos)
            .circle(dia / 2)
            .extrude(length)
        )
        z_pos += length
    return result
```

**Gear (using involute profile):**
```python
def create_spur_gear(module, num_teeth, thickness, pressure_angle=20):
    import cadquery as cq
    pitch_diameter = module * num_teeth
    addendum = module
    dedendum = 1.25 * module
    outer_radius = pitch_diameter / 2 + addendum
    root_radius = pitch_diameter / 2 - dedendum
    base_radius = pitch_diameter / 2 * math.cos(math.radians(pressure_angle))

    # Generate involute points
    points = []
    for i in range(num_teeth * 20):
        angle = (2 * math.pi * i) / (num_teeth * 20)
        r = outer_radius if (i // 20) % 2 == 0 else root_radius
        points.append((r * math.cos(angle), r * math.sin(angle)))

    result = (
        cq.Workplane("XY")
        .polyline(points).close()
        .extrude(thickness)
        .faces(">Z").workplane()
        .hole(pitch_diameter / 2 - dedendum)
    )
    return result
```

### 5.4 Using OpenSCAD (Alternative for Programmatic 3D)

For users who prefer OpenSCAD syntax:

```openscad
// Generate OpenSCAD code from description
module bracket() {
    difference() {
        // Base plate
        cube([100, 50, 10], center=true);

        // Mounting holes
        for (x = [-40, 40], y = [-15, 15]) {
            translate([x, y, -5])
                cylinder(h=12, d=6, center=true, $fn=50);
        }
    }

    // Vertical boss
    translate([0, 0, 5])
        cylinder(h=30, d=30, $fn=100);

    // Center bore
    translate([0, 0, 10])
        cylinder(h=30, d=20, $fn=100);
}

bracket();
```

---

## 6. Auto-Dimensioning

### 6.1 Adding Dimensions to DXF

```python
import ezdxf
from ezdxf.math import Vec3

def add_dimensions_to_dxf(input_dxf, output_dxf):
    """
    Read existing DXF, analyze geometry, add dimensions.
    """
    doc = ezdxf.readfile(input_dxf)
    msp = doc.modelspace()

    # Ensure DIMSTYLE exists
    if "EZDXF" not in doc.dimstyles:
        dimstyle = doc.dimstyles.new("EZDXF")
        dimstyle.dimasz = 2.5       # Arrow size
        dimstyle.dimtxt = 3.0       # Text height
        dimstyle.dimtad = 1         # Text above dimension line
        dimstyle.dimtih = 0         # Text not forced horizontal
        dimstyle.dimlunit = 2       # Decimal units
        dimstyle.dimdec = 1         # 1 decimal place

    # Collect all line entities
    lines = list(msp.query("LINE"))
    circles = list(msp.query("CIRCLE"))
    arcs = list(msp.query("ARC"))

    # Add linear dimensions for horizontal/vertical lines
    for line in lines:
        start = line.dxf.start
        end = line.dxf.end
        dx = abs(end.x - start.x)
        dy = abs(end.y - start.y)

        if dx > 1 and dy < 0.1:  # Horizontal line
            offset = 15
            msp.add_linear_dim(
                base=start,
                p1=start,
                p2=end,
                location=Vec3((start.x + end.x)/2, start.y - offset, 0),
                dimstyle="EZDXF"
            )
        elif dy > 1 and dx < 0.1:  # Vertical line
            offset = 15
            msp.add_linear_dim(
                base=start,
                p1=start,
                p2=end,
                location=Vec3(start.x - offset, (start.y + end.y)/2, 0),
                dimstyle="EZDXF"
            )

    # Add radial dimensions for circles
    for circle in circles:
        center = circle.dxf.center
        radius = circle.dxf.radius
        if radius > 2:
            msp.add_radial_dim(
                center=center,
                offset=radius,
                angle=45,
                dimstyle="EZDXF"
            )

    doc.saveas(output_dxf)
    print(f"Dimensioned DXF saved: {output_dxf}")
```

### 6.2 AutoLISP Auto-Dimensioning

```lisp
(defun c:auto_dim ()
  (setq ss (ssget "_X" '((0 . "LINE,CIRCLE,ARC"))))
  (setq i 0)
  (repeat (sslength ss)
    (setq ent (ssname ss i))
    (setq ent_type (cdr (assoc 0 (entget ent))))

    (cond
      ((= ent_type "LINE")
       (command "._DIMLINEAR" ent "" pause))
      ((= ent_type "CIRCLE")
       (command "._DIMRADIUS" ent "" pause))
      ((= ent_type "ARC")
       (command "._DIMRADIUS" ent "" pause))
    )
    (setq i (1+ i))
  )
  (princ)
)
```

---

## 7. File Format Support Matrix

### 7.1 Format Capabilities

| Format | Type | Read | Write | Best For |
|--------|------|------|-------|----------|
| **DXF** | 2D Vector | ezdxf | ezdxf | Drawings, laser cutting, CNC |
| **DWG** | 2D/3D | ezdxf (limited) | ezdxf → ODA FileConverter | AutoCAD native format |
| **STEP (.step/.stp)** | 3D Solid | cadquery | cadquery | CAD interchange, manufacturing |
| **STL** | 3D Mesh | trimesh, numpy-stl | cadquery, numpy-stl | 3D printing, rapid prototyping |
| **IGES (.iges/.igs)** | 3D Surface | cadquery (limited) | cadquery | Legacy CAD interchange |
| **SVG** | 2D Vector | ezdxf addon | ezdxf addon | Web display, laser engraving |

### 7.2 Format Conversion Recipes

**DXF → DWG (requires ODA FileConverter):**
```bash
# Download ODA FileConverter from opendesign.com
ODAFileConverter "input.dxf" "output.dwg" "ACAD 2018" 0 1
```

**DXF → STL (for 2.5D extrusion):**
```python
import ezdxf
import numpy as np
from stl import mesh

def dxf_to_stl_extrude(dxf_path, stl_path, thickness=5.0):
    doc = ezdxf.readfile(dxf_path)
    msp = doc.modelspace()

    all_vertices = []
    for polyline in msp.query("LWPOLYLINE"):
        points = [(p[0], p[1]) for p in polyline.get_points()]
        # Extrude 2D profile to 3D
        bottom = [(x, y, 0) for x, y in points]
        top = [(x, y, thickness) for x, y in points]
        # Generate triangular faces (simplified)
        for i in range(len(points) - 1):
            all_vertices.append([bottom[i], bottom[i+1], top[i]])
            all_vertices.append([top[i], bottom[i+1], top[i+1]])

    # Write STL
    faces = np.array(all_vertices)
    stl_mesh = mesh.Mesh(np.zeros(len(faces), dtype=mesh.Mesh.dtype))
    for i, f in enumerate(faces):
        stl_mesh.vectors[i] = f
    stl_mesh.save(stl_path)
```

**STEP → STL:**
```python
import cadquery as cq

result = cq.importers.importStep("input.step")
cq.exporters.export(result, "output.stl", tolerance=0.01, angularTolerance=0.1)
```

---

## 8. Multi-Platform Support

### 8.1 AutoCAD Workflow

When the user works with AutoCAD, generate:

1. **AutoLISP scripts** (.lsp) - Load via `APPLOAD` or `(load "script.lsp")`
2. **Script files** (.scr) - Run via `SCRIPT` command
3. **DXF files** - Open directly or import via `DXFIN`

**AutoCAD Script (.scr) template:**
```
; AutoCAD script - run with SCRIPT command
-LAYER M OUTLINE C 7  M CENTER C 1 L CENTER  M DIMENSIONS C 3  
RECTANGLE 0,0 100,50
CIRCLE 50,25 10
ZOOM E
```

### 8.2 SolidWorks Workflow

For SolidWorks users:

1. **Macro generation** (VBA): Generate .swp macro files
2. **STEP import**: Generate STEP files for import into SolidWorks
3. **Equation-driven models**: Provide design table logic

**SolidWorks VBA Macro template:**
```vba
' SolidWorks VBA Macro
Dim swApp As Object
Dim Part As Object

Sub main()
    Set swApp = Application.SldWorks
    Set Part = swApp.NewDocument("C:\ProgramData\SolidWorks\...\Part.prtdot", 0, 0, 0)

    ' Insert sketch
    Part.InsertSketch2 True
    Part.CreateRectangle 0, 0, 0, 0.1, 0.05, 0

    ' Extrude
    Part.FeatureExtrusion2 True, False, False, 0, 0, 0.01, 0.01, False, False, False, False, 0, 0, False, False, False, False, True, True, True, 0, 0, False
End Sub
```

### 8.3 Platform Detection

Ask the user which platform they use, then adapt output:

| User Says | Generate |
|-----------|----------|
| "I use AutoCAD" | AutoLISP + DXF + SCR scripts |
| "I use SolidWorks" | STEP + VBA macros |
| "I use Fusion 360" | STEP + Python scripts |
| "I use FreeCAD" | Python macros + STEP |
| "I need universal format" | DXF (2D) + STEP (3D) |
| "For CNC/laser cutting" | DXF with single layer |
| "For 3D printing" | STL with appropriate tolerance |

---

## 9. Tool Module: ODA FileConverter (DWG ↔ DXF)

ODA FileConverter is the industry-standard tool for converting between DWG and DXF formats. This module provides a complete automation pipeline around it.

### 9.1 Input Types Supported

| Input | Processing Path | Output |
|-------|----------------|--------|
| .dwg file uploaded | DWG → DXF conversion via ODA | .dxf file for further processing |
| .dxf file + "convert to DWG" | DXF → DWG conversion via ODA | .dwg file |
| .dwg + "audit" | DWG audit via ODA | Audit report + cleaned .dwg |
| .dwg + version target | Version downgrade/upgrade | Target version .dwg |
| Batch of .dwg files | Batch conversion | Batch of .dxf files |
| .dwg + "extract text" | DWG → DXF → text extraction | Text/annotation report |

### 9.2 ODA FileConverter Automation Script

```python
import subprocess
import os
import glob

class ODAConverter:
    """
    ODA FileConverter automation wrapper.
    Prerequisite: Install ODA FileConverter from https://www.opendesign.com/guestfiles/odaFileConverter
    """
    def __init__(self, oda_path=None):
        if oda_path is None:
            oda_path = r"C:\Program Files\ODA\ODAFileConverter\ODAFileConverter.exe"
        self.oda_path = oda_path
        self.supported_versions = [
            "ACAD 2000", "ACAD 2004", "ACAD 2007", "ACAD 2010",
            "ACAD 2013", "ACAD 2018", "ACAD 2021", "ACAD 2024"
        ]

    def dwg_to_dxf(self, input_path, output_dir=None, version="ACAD 2018"):
        if output_dir is None:
            output_dir = os.path.dirname(input_path)
        cmd = [
            self.oda_path,
            input_path,
            output_dir,
            version,
            "0",   # 0 = DWG→DXF, 1 = DXF→DWG
            "1"    # 0 = visible only, 1 = all entities
        ]
        result = subprocess.run(cmd, capture_output=True, text=True)
        base = os.path.splitext(os.path.basename(input_path))[0]
        output_file = os.path.join(output_dir, f"{base}.dxf")
        return output_file if os.path.exists(output_file) else None

    def dxf_to_dwg(self, input_path, output_dir=None, version="ACAD 2018"):
        if output_dir is None:
            output_dir = os.path.dirname(input_path)
        cmd = [
            self.oda_path,
            input_path,
            output_dir,
            version,
            "1",   # 1 = DXF→DWG
            "1"
        ]
        result = subprocess.run(cmd, capture_output=True, text=True)
        base = os.path.splitext(os.path.basename(input_path))[0]
        output_file = os.path.join(output_dir, f"{base}.dwg")
        return output_file if os.path.exists(output_file) else None

    def batch_convert(self, input_dir, output_dir, direction="dwg_to_dxf", version="ACAD 2018"):
        pattern = "*.dwg" if direction == "dwg_to_dxf" else "*.dxf"
        files = glob.glob(os.path.join(input_dir, pattern))
        results = []
        for f in files:
            if direction == "dwg_to_dxf":
                out = self.dwg_to_dxf(f, output_dir, version)
            else:
                out = self.dxf_to_dwg(f, output_dir, version)
            results.append({"input": f, "output": out, "success": out is not None})
        return results

    def audit_dwg(self, input_path):
        cmd = [
            self.oda_path,
            input_path,
            os.path.dirname(input_path),
            "ACAD 2018",
            "0",
            "1",
            "1"   # Audit flag
        ]
        result = subprocess.run(cmd, capture_output=True, text=True)
        return result.stdout

    def downgrade_version(self, input_path, target_version="ACAD 2010"):
        output_dir = os.path.dirname(input_path)
        base = os.path.splitext(os.path.basename(input_path))[0]
        ext = os.path.splitext(os.path.basename(input_path))[1].lower()
        direction = "0" if ext == ".dwg" else "1"
        cmd = [self.oda_path, input_path, output_dir, target_version, direction, "1"]
        subprocess.run(cmd, capture_output=True, text=True)
        out_ext = ".dxf" if direction == "0" else ".dwg"
        return os.path.join(output_dir, f"{base}_v{target_version.replace(' ', '')}{out_ext}")
```

### 9.3 Interactive Workflow

When a user attaches a .dwg file or requests DWG operations:

```
1. Detect .dwg attachment → invoke ODA module
2. DWG → DXF conversion (enables ezdxf analysis)
3. Extract metadata: layers, entities, blocks, layouts
4. Present summary to user: "File contains 12 layers, 234 entities, 3 layouts"
5. Ask: "What would you like to do? [Convert]/[Audit]/[Downgrade]/[Extract text]/[Analyze]"
6. Execute and deliver result
```

### 9.4 Common ODA Use Cases

| User Request | Pipeline |
|-------------|----------|
| "Convert this DWG to DXF" | `dwg_to_dxf()` → deliver .dxf |
| "Save as AutoCAD 2010 format" | `downgrade_version(target="ACAD 2010")` |
| "Check this DWG for errors" | `audit_dwg()` → report issues |
| "Convert all DWGs in this folder" | `batch_convert()` → summary table |
| "I have a DWG, add dimensions to it" | DWG→DXF via ODA → dimension via ezdxf (Section 6) → DXF |

---

## 10. Tool Module: FreeCAD (3D Model Viewing & Analysis)

FreeCAD provides free, open-source 3D CAD capabilities. This module integrates FreeCAD for viewing, analyzing, and scripting 3D models from STEP, STL, and IGES files.

### 10.1 Input Types Supported

| Input | Processing Path | Output |
|-------|----------------|--------|
| .step / .stp uploaded | Import → analyze → scripted export | Analysis report + STL/STEP export |
| .stl uploaded | Import → analyze (watertight check, volume) | Mesh analysis report |
| .iges / .igs uploaded | Import → convert → STEP export | Converted STEP file |
| Text: "analyze this 3D model" | Import → measure → properties | Measurement report |
| Text: "export as STL" | Import → tessellate → export | STL file |
| Text: "create 2D drawing from 3D" | Import → TechDraw workbench script | DXF drawing |

### 10.2 FreeCAD Python Automation

```python
import sys
sys.path.append(r"C:\Program Files\FreeCAD 0.21\bin")  # Adjust to FreeCAD install path
import FreeCAD
import Import
import Mesh
import Part

class FreeCADAnalyzer:
    """
    FreeCAD headless analysis and conversion.
    Run from FreeCAD's Python console or as a macro.
    """

    def __init__(self):
        self.doc = FreeCAD.newDocument("Analysis")

    def import_step(self, step_path):
        shape = Part.Shape()
        shape.read(step_path)
        obj = self.doc.addObject("Part::Feature", "ImportedPart")
        obj.Shape = shape
        return obj

    def import_stl(self, stl_path):
        mesh_obj = Mesh.Mesh()
        mesh_obj.read(stl_path)
        obj = self.doc.addObject("Mesh::Feature", "ImportedMesh")
        obj.Mesh = mesh_obj
        return obj

    def analyze_shape(self, obj):
        shape = obj.Shape
        report = {
            "volume_mm3": shape.Volume,
            "surface_area_mm2": shape.Area,
            "center_of_mass": (shape.CenterOfMass.x, shape.CenterOfMass.y, shape.CenterOfMass.z),
            "bounding_box": {
                "x": (shape.BoundBox.XMin, shape.BoundBox.XMax),
                "y": (shape.BoundBox.YMin, shape.BoundBox.YMax),
                "z": (shape.BoundBox.ZMin, shape.BoundBox.ZMax),
            },
            "num_faces": len(shape.Faces),
            "num_edges": len(shape.Edges),
            "num_vertices": len(shape.Vertexes),
            "is_solid": shape.isClosed() and shape.isValid(),
            "is_watertight": shape.isClosed(),
        }
        return report

    def analyze_mesh(self, obj):
        mesh = obj.Mesh
        report = {
            "num_facets": mesh.CountFacets,
            "num_points": mesh.CountPoints,
            "volume_mm3": mesh.Volume,
            "is_watertight": mesh.isSolid(),
            "self_intersections": mesh.hasNonManifolds(),
        }
        return report

    def export_step(self, obj, output_path):
        obj.Shape.exportStep(output_path)

    def export_stl_from_shape(self, obj, output_path, tolerance=0.1):
        mesh = obj.Shape.tessellate(tolerance)
        mesh_obj = Mesh.Mesh(mesh)
        mesh_obj.write(output_path)

    def create_2d_drawing(self, obj, output_dxf, projection_dir=(0, 0, 1)):
        """
        Generate a 2D projection DXF from a 3D model.
        Requires FreeCAD TechDraw workbench.
        """
        import Drawing
        page = self.doc.addObject("Drawing::FeaturePage", "Page")
        template = FreeCAD.getResourceDir() + "Mod/Drawing/Templates/A3_Landscape.svg"
        page.Template = template

        view = self.doc.addObject("Drawing::FeatureViewPart", "View")
        view.Source = obj
        view.Direction = projection_dir
        page.addObject(view)

        self.doc.recompute()
        # Note: DXF export requires post-processing with ezdxf
        return "2D projection created on drawing page"

    def close(self):
        FreeCAD.closeDocument(self.doc.Name)


def quick_analyze_step(step_path):
    fc = FreeCADAnalyzer()
    try:
        obj = fc.import_step(step_path)
        report = fc.analyze_shape(obj)
        print("=== FreeCAD Analysis Report ===")
        print(f"Volume: {report['volume_mm3']:.2f} mm³")
        print(f"Surface Area: {report['surface_area_mm2']:.2f} mm²")
        print(f"Faces: {report['num_faces']}, Edges: {report['num_edges']}")
        print(f"Watertight: {report['is_watertight']}")
        print(f"Bounding Box (mm): X[{report['bounding_box']['x'][0]:.1f}, {report['bounding_box']['x'][1]:.1f}] Y[{report['bounding_box']['y'][0]:.1f}, {report['bounding_box']['y'][1]:.1f}] Z[{report['bounding_box']['z'][0]:.1f}, {report['bounding_box']['z'][1]:.1f}]")
        return report
    finally:
        fc.close()
```

### 10.3 Interactive Workflow

```
1. Detect .step/.stl/.iges attachment → invoke FreeCAD module
2. Import file into FreeCAD (headless)
3. Run analysis: volume, surface area, bounding box, watertight check
4. Present summary to user with key metrics
5. Offer actions: [Analyze deeper]/[Export STL]/[Export STEP]/[Make 2D drawing]/[Check printability]
6. Execute selected action, deliver result
```

### 10.4 3D Model Quick Commands

| User Request | Agent Action |
|-------------|--------------|
| "What's the volume of this part?" | Import → `analyze_shape()` → report volume |
| "Is this STL printable?" | Import → check watertight + self-intersections |
| "Convert STEP to high-quality STL" | Import STEP → tessellate fine → export |
| "Make a 2D top view of this 3D model" | Import → TechDraw projection → DXF export |
| "Check if this model is manifold" | Import → `isClosed()` + `isValid()` → report |

---

## 11. Tool Module: LibreCAD (DXF Viewing & Editing)

LibreCAD is a free, open-source 2D CAD application for DXF files. This module provides DXF viewing, layer management, measurement, and editing capabilities.

### 11.1 Input Types Supported

| Input | Processing Path | Output |
|-------|----------------|--------|
| .dxf file uploaded | Analyze via ezdxf → layer/entity report | Structured analysis |
| .dxf + "clean up layers" | Analyze layers → merge/delete unused | Cleaned .dxf |
| .dxf + "measure distance" | Entity analysis → distance calculation | Measurement report |
| .dxf + "count entities" | Query all entity types | Entity count summary |
| .dxf + "check standards" | Validate against ISO/ANSI conventions | Compliance report |
| .dxf + "export as PDF/SVG" | ezdxf → matplotlib/cairo → PDF/SVG | Exported file |

### 11.2 DXF Analysis & Editing Pipeline

```python
import ezdxf
from ezdxf import recover
from collections import Counter
import math

class LibreCADAnalyzer:
    """
    DXF analysis and editing module.
    Mirrors LibreCAD's capabilities programmatically via ezdxf.
    """

    def __init__(self, dxf_path):
        try:
            self.doc = ezdxf.readfile(dxf_path)
        except Exception:
            self.doc, auditor = recover.readfile(dxf_path)
        self.msp = self.doc.modelspace()

    def get_layer_summary(self):
        layers = {}
        for layer in self.doc.layers:
            entities = list(self.msp.query(f'*[layer=="{layer.dxf.name}"]'))
            layers[layer.dxf.name] = {
                "color": layer.dxf.color,
                "linetype": layer.dxf.linetype,
                "entity_count": len(entities),
                "is_frozen": layer.is_frozen(),
                "is_locked": layer.is_locked(),
            }
        return layers

    def get_entity_summary(self):
        counter = Counter()
        for entity in self.msp:
            counter[entity.dxftype()] += 1
        return dict(counter)

    def measure_distance(self, p1, p2):
        return math.sqrt((p2[0] - p1[0])**2 + (p2[1] - p1[1])**2)

    def get_bounding_box(self):
        min_x = min_y = float('inf')
        max_x = max_y = float('-inf')
        for entity in self.msp:
            if hasattr(entity, 'dxf'):
                for attr in ['start', 'end', 'center', 'insert']:
                    if hasattr(entity.dxf, attr):
                        pt = getattr(entity.dxf, attr)
                        if hasattr(pt, 'x'):
                            min_x = min(min_x, pt.x)
                            max_x = max(max_x, pt.x)
                            min_y = min(min_y, pt.y)
                            max_y = max(max_y, pt.y)
        return {"min": (min_x, min_y), "max": (max_x, max_y),
                "width": max_x - min_x, "height": max_y - min_y}

    def cleanup_layers(self, keep_layers=None):
        if keep_layers is None:
            keep_layers = ["0"]
        removed = []
        for layer in list(self.doc.layers):
            if layer.dxf.name not in keep_layers:
                entities = list(self.msp.query(f'*[layer=="{layer.dxf.name}"]'))
                for ent in entities:
                    ent.dxf.layer = "0"
                removed.append(layer.dxf.name)
        return {"moved_to_layer_0": removed}

    def remove_empty_layers(self):
        removed = []
        for layer in list(self.doc.layers):
            entities = list(self.msp.query(f'*[layer=="{layer.dxf.name}"]'))
            if len(entities) == 0 and layer.dxf.name != "0":
                self.doc.layers.remove(layer.dxf.name)
                removed.append(layer.dxf.name)
        return {"removed_empty_layers": removed}

    def check_standards(self, standard="ISO"):
        issues = []
        entities = list(self.msp)
        if len(entities) == 0:
            issues.append("WARNING: Drawing contains no entities")

        if "0" not in [l.dxf.name for l in self.doc.layers]:
            issues.append("WARNING: Layer '0' is missing")

        text_entities = self.msp.query("TEXT MTEXT")
        if len(list(text_entities)) == 0 and len(entities) > 10:
            issues.append("INFO: Drawing has no text annotations")

        dim_entities = self.msp.query("DIMENSION")
        if len(list(dim_entities)) == 0 and len(list(self.msp.query("LINE"))) > 5:
            issues.append("INFO: Drawing has no dimensions")

        return issues

    def save(self, output_path):
        self.doc.saveas(output_path)
        return output_path

    def export_layer_report(self, output_txt):
        layers = self.get_layer_summary()
        entities = self.get_entity_summary()
        bbox = self.get_bounding_box()
        with open(output_txt, 'w') as f:
            f.write("=== DXF Analysis Report ===\n\n")
            f.write(f"Total Entities: {sum(entities.values())}\n")
            f.write(f"Bounding Box: {bbox['width']:.1f} x {bbox['height']:.1f} units\n\n")
            f.write("--- Entity Breakdown ---\n")
            for etype, count in sorted(entities.items()):
                f.write(f"  {etype}: {count}\n")
            f.write("\n--- Layer Summary ---\n")
            for name, info in layers.items():
                f.write(f"  {name}: {info['entity_count']} entities, color={info['color']}, "
                        f"frozen={info['is_frozen']}, locked={info['is_locked']}\n")
        return output_txt
```

### 11.3 Interactive Workflow

```
1. Detect .dxf attachment → invoke LibreCAD module
2. Parse DXF via ezdxf (LibreCAD-compatible format)
3. Generate quick summary: layers, entity counts, bounding box
4. Present to user: "DXF contains 8 layers, 156 entities, bounds: 210x297mm (A4)"
5. Offer actions: [View layers]/[Clean up]/[Measure]/[Standards check]/[Export report]
6. Execute and deliver
```

### 11.4 Common DXF Operations

| User Request | Processing |
|-------------|------------|
| "Show me all layers in this DXF" | `get_layer_summary()` → formatted table |
| "How many circles/lines in this drawing?" | `get_entity_summary()` → count by type |
| "Clean up unused layers" | `remove_empty_layers()` → list removed |
| "Check if this meets ISO standards" | `check_standards("ISO")` → issues list |
| "What's the drawing size?" | `get_bounding_box()` → dimensions |
| "Export layer report" | `export_layer_report()` → .txt file |

---

## 12. Enhancement: Parametric Template Library

Pre-built parametric templates for common mechanical parts. Users select a template type and provide dimensions — the system generates the complete CAD file.

### 12.1 Template Catalog

```
Parametric Template Library
├── FASTENERS
│   ├── Hex Bolt (ISO 4014)        params: diameter, length, thread_pitch
│   ├── Hex Nut (ISO 4032)         params: diameter, thread_pitch
│   ├── Washer (ISO 7089)          params: inner_dia, outer_dia, thickness
│   └── Socket Head Cap Screw      params: diameter, length
├── SHAFTS & AXLES
│   ├── Stepped Shaft              params: [(dia1, len1), (dia2, len2), ...]
│   ├── Spline Shaft               params: dia, num_splines, length
│   └── Keyed Shaft                params: dia, length, keyway_w, keyway_d
├── GEARS & SPROCKETS
│   ├── Spur Gear                  params: module, teeth, thickness, pressure_angle
│   ├── Helical Gear               params: module, teeth, thickness, helix_angle
│   └── Sprocket                   params: pitch, teeth, thickness
├── BEARINGS & HOUSINGS
│   ├── Ball Bearing (ISO 15)      params: bore, outer_dia, width
│   ├── Pillow Block Housing       params: bearing_bore, base_width, bolt_spacing
│   └── Flange Bearing             params: bore, flange_dia, bolt_circle_dia
├── STRUCTURAL
│   ├── I-Beam Profile             params: height, flange_width, web_thickness, flange_thickness
│   ├── Channel Profile            params: height, flange_width, web_thickness, flange_thickness
│   └── Angle Profile              params: leg_a, leg_b, thickness, length
├── SHEET METAL
│   ├── Bracket (L-shape)          params: width, height, thickness, hole_dia, hole_positions
│   ├── Enclosure Base             params: width, depth, height, thickness
│   └── Panel with Vent Holes      params: width, height, hole_dia, spacing, margin
└── PIPING & FITTINGS
    ├── Flange (ANSI B16.5)        params: nominal_size, class_rating, face_type
    ├── Pipe Elbow 90°             params: nominal_dia, radius, wall_thickness
    └── Reducer                    params: large_dia, small_dia, length
```

### 12.2 Template Engine Architecture

```python
class ParametricTemplateEngine:
    """
    Template-based CAD generation.
    Maps template name + parameters → DXF/STEP output.
    """

    TEMPLATES = {
        "hex_bolt_iso4014": {
            "category": "fasteners",
            "params": ["diameter", "length", "thread_pitch"],
            "output_formats": ["dxf", "step"],
            "generator_2d": "_gen_hex_bolt_2d",
            "generator_3d": "_gen_hex_bolt_3d",
        },
        "stepped_shaft": {
            "category": "shafts",
            "params": ["segments"],  # [(d, l), ...]
            "output_formats": ["dxf", "step"],
            "generator_2d": "_gen_stepped_shaft_2d",
            "generator_3d": "_gen_stepped_shaft_3d",
        },
        "spur_gear": {
            "category": "gears",
            "params": ["module", "teeth", "thickness", "pressure_angle"],
            "output_formats": ["dxf", "step"],
            "generator_2d": "_gen_spur_gear_2d",
            "generator_3d": "_gen_spur_gear_3d",
        },
        "l_bracket": {
            "category": "sheet_metal",
            "params": ["width", "height", "thickness", "hole_dia", "hole_positions"],
            "output_formats": ["dxf", "step"],
            "generator_2d": "_gen_l_bracket_2d",
            "generator_3d": "_gen_l_bracket_3d",
        },
    }

    def list_templates(self, category=None):
        if category:
            return {k: v for k, v in self.TEMPLATES.items() if v["category"] == category}
        return self.TEMPLATES

    def generate(self, template_name, params, output_format="dxf"):
        if template_name not in self.TEMPLATES:
            return f"Unknown template: {template_name}. Available: {list(self.TEMPLATES.keys())}"

        template = self.TEMPLATES[template_name]
        if output_format not in template["output_formats"]:
            return f"Format {output_format} not supported for {template_name}. Use: {template['output_formats']}"

        if output_format == "dxf":
            generator = getattr(self, template["generator_2d"])
        else:
            generator = getattr(self, template["generator_3d"])

        return generator(**params)

    def _gen_l_bracket_2d(self, width, height, thickness, hole_dia, hole_positions):
        import ezdxf
        doc = ezdxf.new(setup=True)
        doc.units = ezdxf.units.MM
        msp = doc.modelspace()
        doc.layers.add("OUTLINE", color=7)
        doc.layers.add("CENTER", color=1, linetype="CENTER")
        doc.layers.add("BEND", color=5, linetype="PHANTOM")

        msp.add_lwpolyline([
            (0, 0), (width, 0), (width, thickness),
            (thickness, thickness), (thickness, height),
            (0, height), (0, 0)
        ], dxfattribs={"layer": "OUTLINE"})

        msp.add_line((thickness, 0), (thickness, thickness),
                     dxfattribs={"layer": "BEND"})

        for x, y in hole_positions:
            msp.add_circle((x, y), hole_dia / 2, dxfattribs={"layer": "OUTLINE"})
            msp.add_line((x - hole_dia, y), (x + hole_dia, y),
                         dxfattribs={"layer": "CENTER"})
            msp.add_line((x, y - hole_dia), (x, y + hole_dia),
                         dxfattribs={"layer": "CENTER"})

        from ezdxf import zoom
        zoom.extents(msp)
        filename = f"bracket_{width}x{height}x{thickness}.dxf"
        doc.saveas(filename)
        return filename

    def _gen_hex_bolt_2d(self, diameter, length, thread_pitch):
        import ezdxf
        from ezdxf import zoom
        import math
        doc = ezdxf.new(setup=True)
        doc.units = ezdxf.units.MM
        msp = doc.modelspace()
        doc.layers.add("OUTLINE", color=7)
        doc.layers.add("THREAD", color=1, linetype="DASHED")
        doc.layers.add("CENTER", color=1, linetype="CENTER")

        head_height = diameter * 0.7
        head_width = diameter * 1.5
        shank_x = head_width / 2 + 5

        head_points = []
        for i in range(6):
            angle = math.radians(60 * i)
            x = head_width / 2 * math.cos(angle)
            y = head_width / 2 * math.sin(angle)
            head_points.append((x, y))
        head_points.append(head_points[0])
        msp.add_lwpolyline(head_points, dxfattribs={"layer": "OUTLINE"})

        msp.add_line((diameter / 2, -head_height / 2), (diameter / 2, head_height / 2),
                     dxfattribs={"layer": "OUTLINE"})
        msp.add_line((-diameter / 2, -head_height / 2), (-diameter / 2, head_height / 2),
                     dxfattribs={"layer": "OUTLINE"})

        for y in range(int(-length / 2), int(length / 2), int(thread_pitch)):
            msp.add_line((diameter / 2 - 1, y), (diameter / 2, y),
                         dxfattribs={"layer": "THREAD"})
            msp.add_line((-diameter / 2 + 1, y), (-diameter / 2, y),
                         dxfattribs={"layer": "THREAD"})

        msp.add_line((0, -head_height / 2 - length / 2), (0, head_height / 2 + length / 2),
                     dxfattribs={"layer": "CENTER"})

        zoom.extents(msp)
        filename = f"hex_bolt_M{diameter}x{length}.dxf"
        doc.saveas(filename)
        return filename

    def _gen_hex_bolt_3d(self, diameter, length, thread_pitch):
        import cadquery as cq
        import math
        head_height = diameter * 1.5
        head_width = diameter * 1.5

        head = cq.Workplane("XY").polygon(6, head_width).extrude(head_height)
        shank = (
            cq.Workplane("XY")
            .workplane(offset=-length)
            .circle(diameter / 2)
            .extrude(length)
        )
        result = head.union(shank)
        filename = f"hex_bolt_M{diameter}x{length}.step"
        cq.exporters.export(result, filename)
        return filename

    def _gen_stepped_shaft_2d(self, segments):
        import ezdxf
        from ezdxf import zoom
        doc = ezdxf.new(setup=True)
        doc.units = ezdxf.units.MM
        msp = doc.modelspace()
        doc.layers.add("OUTLINE", color=7)
        doc.layers.add("CENTER", color=1, linetype="CENTER")

        x_pos = 0
        for dia, length in segments:
            half_d = dia / 2
            msp.add_line((x_pos, half_d), (x_pos + length, half_d),
                         dxfattribs={"layer": "OUTLINE"})
            msp.add_line((x_pos, -half_d), (x_pos + length, -half_d),
                         dxfattribs={"layer": "OUTLINE"})
            if x_pos == 0:
                msp.add_line((x_pos, -half_d), (x_pos, half_d),
                             dxfattribs={"layer": "OUTLINE"})
            x_pos += length
        last_dia = segments[-1][0]
        msp.add_line((x_pos, -last_dia / 2), (x_pos, last_dia / 2),
                     dxfattribs={"layer": "OUTLINE"})

        total_length = sum(l for _, l in segments)
        msp.add_line((0, 0), (total_length, 0),
                     dxfattribs={"layer": "CENTER"})

        zoom.extents(msp)
        filename = f"stepped_shaft_{len(segments)}seg.dxf"
        doc.saveas(filename)
        return filename

    def _gen_stepped_shaft_3d(self, segments):
        import cadquery as cq
        result = cq.Workplane("XY")
        z_pos = 0
        for dia, length in segments:
            result = (
                result.workplane(offset=z_pos)
                .circle(dia / 2)
                .extrude(length)
            )
            z_pos += length
        filename = f"stepped_shaft_{len(segments)}seg.step"
        cq.exporters.export(result, filename)
        return filename

    def _gen_spur_gear_2d(self, module, teeth, thickness, pressure_angle=20):
        import ezdxf
        from ezdxf import zoom
        import math
        doc = ezdxf.new(setup=True)
        doc.units = ezdxf.units.MM
        msp = doc.modelspace()
        doc.layers.add("OUTLINE", color=7)
        doc.layers.add("CENTER", color=1, linetype="CENTER")
        doc.layers.add("PITCH", color=3, linetype="DASHED")

        pitch_radius = module * teeth / 2
        addendum = module
        dedendum = 1.25 * module
        outer_radius = pitch_radius + addendum
        root_radius = pitch_radius - dedendum

        points = []
        tooth_angle = 360 / teeth
        for i in range(teeth):
            base_angle = i * tooth_angle
            points.append((root_radius * math.cos(math.radians(base_angle - tooth_angle * 0.15)),
                           root_radius * math.sin(math.radians(base_angle - tooth_angle * 0.15))))
            points.append((outer_radius * math.cos(math.radians(base_angle - tooth_angle * 0.05)),
                           outer_radius * math.sin(math.radians(base_angle - tooth_angle * 0.05))))
            points.append((outer_radius * math.cos(math.radians(base_angle + tooth_angle * 0.05)),
                           outer_radius * math.sin(math.radians(base_angle + tooth_angle * 0.05))))
            points.append((root_radius * math.cos(math.radians(base_angle + tooth_angle * 0.15)),
                           root_radius * math.sin(math.radians(base_angle + tooth_angle * 0.15))))
        points.append(points[0])
        msp.add_lwpolyline(points, dxfattribs={"layer": "OUTLINE"})
        msp.add_circle((0, 0), root_radius * 0.3, dxfattribs={"layer": "OUTLINE"})
        msp.add_circle((0, 0), pitch_radius, dxfattribs={"layer": "PITCH"})
        msp.add_line((-outer_radius - 5, 0), (outer_radius + 5, 0),
                     dxfattribs={"layer": "CENTER"})
        msp.add_line((0, -outer_radius - 5), (0, outer_radius + 5),
                     dxfattribs={"layer": "CENTER"})

        zoom.extents(msp)
        filename = f"spur_gear_m{module}_z{teeth}.dxf"
        doc.saveas(filename)
        return filename

    def _gen_spur_gear_3d(self, module, teeth, thickness, pressure_angle=20):
        import cadquery as cq
        import math
        pitch_radius = module * teeth / 2
        addendum = module
        dedendum = 1.25 * module
        outer_radius = pitch_radius + addendum
        root_radius = pitch_radius - dedendum

        points = []
        tooth_angle = 360 / teeth
        for i in range(teeth):
            base_angle = i * tooth_angle
            points.append((root_radius * math.cos(math.radians(base_angle - tooth_angle * 0.15)),
                           root_radius * math.sin(math.radians(base_angle - tooth_angle * 0.15))))
            points.append((outer_radius * math.cos(math.radians(base_angle - tooth_angle * 0.05)),
                           outer_radius * math.sin(math.radians(base_angle - tooth_angle * 0.05))))
            points.append((outer_radius * math.cos(math.radians(base_angle + tooth_angle * 0.05)),
                           outer_radius * math.sin(math.radians(base_angle + tooth_angle * 0.05))))
            points.append((root_radius * math.cos(math.radians(base_angle + tooth_angle * 0.15)),
                           root_radius * math.sin(math.radians(base_angle + tooth_angle * 0.15))))

        result = (
            cq.Workplane("XY")
            .polyline(points).close()
            .extrude(thickness)
            .faces(">Z").workplane()
            .hole(root_radius * 0.6)
        )
        filename = f"spur_gear_m{module}_z{teeth}.step"
        cq.exporters.export(result, filename)
        return filename

    def _gen_l_bracket_3d(self, width, height, thickness, hole_dia, hole_positions):
        import cadquery as cq
        leg1 = cq.Workplane("XY").box(width, thickness, height)
        leg2 = (
            cq.Workplane("XY")
            .workplane(offset=width - thickness)
            .box(thickness, height, height)
        )
        result = leg1.union(leg2)

        for x, y in hole_positions:
            result = (
                result.faces("<X").workplane(offset=x)
                .center(0, y - height / 2)
                .hole(hole_dia, throughAll=True)
            )

        filename = f"bracket_{width}x{height}x{thickness}.step"
        cq.exporters.export(result, filename)
        return filename
```

### 12.3 Template Interaction Flow

```
User says: "I need an M8x30 hex bolt" or "Make a spur gear module 2, 20 teeth"

1. Parse template type → "hex_bolt_iso4014" or "spur_gear"
2. Extract parameters from user description
3. Validate parameters against template schema
4. Generate 2D DXF + optionally 3D STEP
5. Deliver files with dimension annotations
```

---

## 13. Enhancement: BOM Auto-Generation

Automatically extract Bills of Materials from assembly drawings or 3D models.

### 13.1 BOM Extraction Pipeline

```
Assembly DXF/STEP → Entity Parsing → Part Identification → Quantity Aggregation → BOM Table → Excel/CSV
```

### 13.2 BOM Generator

```python
import ezdxf
import csv
import re
from collections import defaultdict
import openpyxl
from openpyxl.styles import Font, Alignment, Border, Side, PatternFill

class BOMGenerator:
    """
    Extract Bill of Materials from DXF assembly drawings.
    Identifies parts by text labels, blocks, or layer conventions.
    """

    def __init__(self, dxf_path):
        self.doc = ezdxf.readfile(dxf_path)
        self.msp = self.doc.modelspace()
        self.parts = defaultdict(lambda: {"quantity": 0, "material": "", "description": "", "layer": ""})

    def extract_by_blocks(self):
        for block_ref in self.msp.query("INSERT"):
            block_name = block_ref.dxf.name
            if block_name.startswith("*"):
                continue
            self.parts[block_name]["quantity"] += 1
            self.parts[block_name]["layer"] = block_ref.dxf.layer
        return self

    def extract_by_text_labels(self):
        texts = list(self.msp.query("TEXT MTEXT"))
        for text in texts:
            content = text.dxf.text if text.dxftype() == "TEXT" else text.text
            part_match = re.search(r'(PART|ITEM|PN)[:\s]*(\w+[-]?\w*)', content, re.IGNORECASE)
            qty_match = re.search(r'(QTY|QTY.)[:\s]*(\d+)', content, re.IGNORECASE)
            mat_match = re.search(r'(MAT|MATERIAL)[:\s]*(\w+)', content, re.IGNORECASE)

            if part_match:
                part_id = part_match.group(2)
                self.parts[part_id]["quantity"] += int(qty_match.group(2)) if qty_match else 1
                if mat_match:
                    self.parts[part_id]["material"] = mat_match.group(2)
                self.parts[part_id]["description"] = content[:80]
        return self

    def extract_by_layer_convention(self):
        for entity in self.msp:
            layer_name = entity.dxf.layer.upper()
            if "PART_" in layer_name or "_COMPONENT" in layer_name:
                self.parts[layer_name]["quantity"] += 1
                self.parts[layer_name]["layer"] = layer_name
        return self

    def extract_all(self):
        self.extract_by_blocks()
        self.extract_by_text_labels()
        self.extract_by_layer_convention()
        if not self.parts:
            pcount = sum(1 for _ in self.msp.query("LWPOLYLINE LINE CIRCLE"))
            self.parts["UNKNOWN_ASSEMBLY"] = {"quantity": pcount, "material": "TBD", "description": "Auto-detected entities - manual review required"}
        return self

    def to_csv(self, output_path):
        with open(output_path, 'w', newline='', encoding='utf-8') as f:
            writer = csv.writer(f)
            writer.writerow(["Item #", "Part Number", "Description", "Material", "Quantity", "Unit", "Remarks"])
            for i, (part_id, info) in enumerate(sorted(self.parts.items()), 1):
                writer.writerow([i, part_id, info.get("description", ""), info.get("material", "TBD"), info["quantity"], "pcs", ""])
        return output_path

    def to_excel(self, output_path):
        wb = openpyxl.Workbook()
        ws = wb.active
        ws.title = "Bill of Materials"

        header_font = Font(bold=True, size=11)
        header_fill = PatternFill(start_color="4472C4", end_color="4472C4", fill_type="solid")
        header_font_white = Font(bold=True, size=11, color="FFFFFF")
        thin_border = Border(
            left=Side(style='thin'), right=Side(style='thin'),
            top=Side(style='thin'), bottom=Side(style='thin')
        )

        headers = ["Item #", "Part Number", "Description", "Material", "Quantity", "Unit", "Remarks"]
        for col, header in enumerate(headers, 1):
            cell = ws.cell(row=1, column=col, value=header)
            cell.font = header_font_white
            cell.fill = header_fill
            cell.alignment = Alignment(horizontal='center')
            cell.border = thin_border

        for i, (part_id, info) in enumerate(sorted(self.parts.items()), 1):
            row_data = [i, part_id, info.get("description", ""), info.get("material", "TBD"), info["quantity"], "pcs", ""]
            for col, value in enumerate(row_data, 1):
                cell = ws.cell(row=i + 1, column=col, value=value)
                cell.border = thin_border
                cell.alignment = Alignment(horizontal='center' if col in [1, 5, 6] else 'left')

        ws.column_dimensions['A'].width = 8
        ws.column_dimensions['B'].width = 25
        ws.column_dimensions['C'].width = 45
        ws.column_dimensions['D'].width = 15
        ws.column_dimensions['E'].width = 10
        ws.column_dimensions['F'].width = 8
        ws.column_dimensions['G'].width = 20

        wb.save(output_path)
        return output_path

    def to_summary(self):
        total_parts = len(self.parts)
        total_quantity = sum(info["quantity"] for info in self.parts.values())
        return {
            "unique_parts": total_parts,
            "total_quantity": total_quantity,
            "parts": dict(self.parts),
        }
```

### 13.3 BOM from STEP Assembly

```python
import re
from collections import defaultdict

def bom_from_step_assembly(step_path):
    """
    Extract part names and quantities from STEP assembly file.
    STEP format stores assembly structure as PRODUCT entities.
    """
    parts = defaultdict(int)
    with open(step_path, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()

    for match in re.finditer(r"PRODUCT\('([^']+)'", content):
        parts[match.group(1)] += 1

    return dict(parts) if parts else {"SINGLE_PART": 1}
```

### 13.4 BOM Interaction Flow

```
User says: "Generate BOM from this assembly DXF" or uploads assembly file

1. Detect assembly file (.dxf, .step)
2. Run BOMGenerator.extract_all()
3. If text labels found → use text extraction
4. If blocks found → use block-based counting
5. Present BOM preview table to user
6. Ask: "Export as Excel or CSV?"
7. Generate formatted BOM file
```

---

## 14. Enhancement: GD&T Annotation Support

Geometric Dimensioning and Tolerancing annotation for precision engineering drawings.

### 14.1 GD&T Symbol Reference

| Symbol | Name | ezdxf Code | Usage |
|--------|------|-----------|-------|
| ⌖ | Position | `tol_type=0` | True position of features |
| ⌭ | Concentricity | `tol_type=1` | Coaxial features |
| ⌮ | Symmetry | `tol_type=2` | Symmetric features |
| ⌰ | Parallelism | Custom MTEXT | Parallel surfaces/axes |
| ⌱ | Perpendicularity | Custom MTEXT | 90° relationships |
| ⌲ | Angularity | Custom MTEXT | Specific angle tolerance |
| ⌳ | Cylindricity | Custom MTEXT | Cylindrical surfaces |
| ⌴ | Flatness | Custom MTEXT | Planar surfaces |
| ⌵ | Circularity | Custom MTEXT | Circular elements |
| ⌶ | Straightness | Custom MTEXT | Linear elements |
| ⌷ | Profile of a line | Custom MTEXT | 2D profile tolerance |
| ⌸ | Profile of a surface | Custom MTEXT | 3D surface tolerance |
| ⌹ | Total runout | Custom MTEXT | Combined circular + axial |
| ⌺ | Circular runout | Custom MTEXT | Rotational tolerance |

### 14.2 GD&T Annotation Engine

```python
import os
import ezdxf
from ezdxf.math import Vec3

class GDTAnnotator:
    """
    Add GD&T annotations to DXF drawings.
    Supports ISO 1101 and ASME Y14.5 standards.
    """

    def __init__(self, dxf_path):
        self.doc = ezdxf.readfile(dxf_path)
        self.msp = self.doc.modelspace()
        self._ensure_layers()

    def _ensure_layers(self):
        for name, color, ltype in [
            ("GDT_FRAME", 1, "CONTINUOUS"),
            ("GDT_DATUM", 3, "CONTINUOUS"),
            ("GDT_LEADER", 2, "CONTINUOUS"),
        ]:
            if name not in self.doc.layers:
                self.doc.layers.add(name, color=color, linetype=ltype)

    def add_tolerance_frame(self, insert_point, symbol_char, tolerance_value,
                            datum_refs=None, modifier=None, standard="ASME"):
        """
        Add a GD&T feature control frame.
        Format: [symbol][tolerance][modifier][datum1][datum2][datum3]
        """
        frames = [symbol_char]

        if modifier:
            frames.append(f"{modifier}{tolerance_value}")
        else:
            frames.append(f"{tolerance_value}")

        if datum_refs:
            for d in datum_refs:
                frames.append(d)

        frame_text = "%X".join(frames) if standard == "ISO" else "|".join(frames)

        mtext = self.msp.add_mtext(
            frame_text,
            dxfattribs={
                "layer": "GDT_FRAME",
                "char_height": 3.5,
                "insert": insert_point,
                "attachment_point": 5,
            }
        )
        return mtext

    def add_datum_feature(self, insert_point, datum_letter, triangle_filled=True):
        fill_char = "\\U+25B6" if triangle_filled else "\\U+25B7"
        mtext = self.msp.add_mtext(
            f"{fill_char}{datum_letter}",
            dxfattribs={
                "layer": "GDT_DATUM",
                "char_height": 3.5,
                "insert": insert_point,
                "attachment_point": 5,
            }
        )
        return mtext

    def add_flatness(self, surface_points, tolerance_value, datum=None):
        center_x = sum(p[0] for p in surface_points) / len(surface_points)
        center_y = sum(p[1] for p in surface_points) / len(surface_points)
        leader_end = (center_x, center_y + 20)

        self.msp.add_leader(
            Vec3(center_x, center_y, 0),
            [Vec3(leader_end[0], leader_end[1], 0)],
            dxfattribs={"layer": "GDT_LEADER"}
        )

        self.add_tolerance_frame(
            insert_point=leader_end,
            symbol_char="⌴",
            tolerance_value=f"⌀{tolerance_value}" if datum else str(tolerance_value),
            datum_refs=[datum] if datum else None,
        )

    def add_position_tolerance(self, feature_center, tolerance_value,
                                datum_primary, datum_secondary=None, datum_tertiary=None,
                                feature_type="hole"):
        dia_prefix = "⌀" if feature_type == "hole" else ""
        datum_refs = [datum_primary]
        if datum_secondary:
            datum_refs.append(datum_secondary)
        if datum_tertiary:
            datum_refs.append(datum_tertiary)

        leader_end = (feature_center[0] + 25, feature_center[1] + 25)

        self.msp.add_leader(
            Vec3(feature_center[0], feature_center[1], 0),
            [Vec3(leader_end[0], leader_end[1], 0)],
            dxfattribs={"layer": "GDT_LEADER"}
        )

        self.add_tolerance_frame(
            insert_point=leader_end,
            symbol_char="⌖",
            tolerance_value=f"{dia_prefix}{tolerance_value}",
            datum_refs=datum_refs,
            modifier="Ⓜ" if feature_type == "hole" else None,
        )

    def add_datum_planar_surface(self, start_point, end_point, datum_letter):
        mid_x = (start_point[0] + end_point[0]) / 2
        mid_y = (start_point[1] + end_point[1]) / 2

        triangle_pos = (mid_x, mid_y - 12)
        self.add_datum_feature(triangle_pos, datum_letter)

        self.msp.add_line(
            start=(mid_x, mid_y), end=triangle_pos,
            dxfattribs={"layer": "GDT_LEADER"}
        )

    def auto_detect_and_annotate(self):
        circles = list(self.msp.query("CIRCLE"))
        lines = list(self.msp.query("LINE"))

        for circle in circles:
            center = (circle.dxf.center.x, circle.dxf.center.y)
            self.add_position_tolerance(
                feature_center=center,
                tolerance_value=0.1,
                datum_primary="A",
                datum_secondary="B",
                feature_type="hole"
            )

        if lines:
            horizontal_lines = [l for l in lines if abs(l.dxf.start.y - l.dxf.end.y) < 0.1]
            if horizontal_lines:
                longest = max(horizontal_lines,
                             key=lambda l: abs(l.dxf.end.x - l.dxf.start.x))
                start = (longest.dxf.start.x, longest.dxf.start.y)
                end = (longest.dxf.end.x, longest.dxf.end.y)
                self.add_datum_planar_surface(start, end, "A")

    def save(self, output_path):
        self.doc.saveas(output_path)
        return output_path


def quick_gdt_annotate(dxf_path, output_path=None):
    if output_path is None:
        base = os.path.splitext(dxf_path)[0]
        output_path = f"{base}_gdt.dxf"
    annotator = GDTAnnotator(dxf_path)
    annotator.auto_detect_and_annotate()
    annotator.save(output_path)
    print(f"GD&T annotated DXF saved: {output_path}")
    return output_path
```

### 14.3 GD&T Interaction Flow

```
User says: "Add position tolerance to all holes, datum A on bottom surface"

1. Parse tolerance requirements from user
2. Identify target features (holes, surfaces, edges)
3. Generate feature control frames
4. Place datum identifiers on specified reference surfaces
5. Connect frames to features with leader lines
6. Deliver annotated DXF
```

### 14.4 Common GD&T Requests

| User Request | Annotation Generated |
|-------------|---------------------|
| "Add position tolerance ⌀0.1 to all holes" | ⌖ ⌀0.1 | A | B | C on each hole |
| "Mark bottom surface as datum A" | Datum triangle + "A" on longest horizontal line |
| "Flatness 0.05 on top surface" | ⌴ 0.05 frame with leader to top surface |
| "True position of holes to A, B" | ⌖ ⌀0.2 | A | B | on each hole |
| "Runout 0.03 on shaft diameter" | ⌺ 0.03 | A-B | on shaft outline |

---

## 15. Complete Workflow Examples

### 15.1 "Draw a mounting bracket 100x50mm with 4x M6 holes"

**Response pattern:**
1. Parse: rectangular plate 100x50mm, 4 holes at corners, M6 = 6mm diameter
2. Generate Python DXF script
3. Provide the script for user to run
4. Also provide AutoLISP version if user uses AutoCAD

### 15.2 "I uploaded a hand sketch of a gear, convert it to CAD"

**Response pattern:**
1. Analyze image characteristics (sketch type, contrast, complexity)
2. Select appropriate preprocessing pipeline
3. Generate image-to-DXF Python script
4. Note: hand-drawn gears may need manual refinement of tooth profile
5. Offer to also generate a parametric gear if dimensions are known

### 15.3 "Create a 3D model of a stepped shaft: 30mm dia x 50mm, 40mm dia x 30mm, 25mm dia x 40mm"

**Response pattern:**
1. Parse shaft segments
2. Generate cadquery Python script
3. Export to STEP and STL
4. Provide visualization guidance

---

## 16. Installation & Dependencies

### 16.1 Python Environment Setup

```bash
pip install ezdxf cadquery opencv-python numpy numpy-stl trimesh
```

### 16.2 Optional Tools

| Tool | Purpose | Download |
|------|---------|----------|
| ODA FileConverter | DWG ↔ DXF conversion | opendesign.com |
| LibreCAD | Free DXF viewer/editor | librecad.org |
| FreeCAD | Free 3D CAD (STEP/STL) | freecad.org |
| OpenSCAD | Programmatic 3D modeling | openscad.org |

---

## 17. Quality Checklist

Before delivering any generated CAD file or script, verify:

- [ ] All layers are properly named and colored
- [ ] Drawing units are set (mm or inches as specified)
- [ ] Geometry is closed where appropriate (polylines closed)
- [ ] Dimensions use consistent style
- [ ] 3D models are manifold (watertight for STL)
- [ ] STEP files include proper units
- [ ] Scripts include error handling
- [ ] File paths use appropriate separators for user's OS

---

## 18. Limitations & Risk Notes

🟡 **Risk: Generated DXF may need manual cleanup** — AI-generated geometry from descriptions may not perfectly match user intent. Always recommend the user review the output in their CAD software and provide feedback for iteration.

🟡 **Risk: Image-to-CAD accuracy varies** — Hand-drawn sketches with heavy shading, low contrast, or perspective distortion will produce lower quality results. Recommend clean, high-contrast images for best results.

🟢 **Risk: 3D model complexity** — Very complex assemblies may exceed cadquery capabilities. For assemblies, generate individual parts and provide assembly instructions separately.

🔴 **Risk: DWG format limitations** — Direct DWG generation requires ODA libraries (proprietary). The skill generates DXF as primary format and provides DWG conversion guidance. For users who absolutely need native DWG, recommend the ODA FileConverter path.

---

## 19. Interaction Guidelines

When invoked, this skill should:

1. **First, ask clarifying questions** if the description is ambiguous:
   - Units (mm or inches)?
   - Target CAD platform?
   - Required output format?
   - Any specific standards (ISO, ANSI)?

2. **Generate the script/file** based on clarified requirements

3. **Provide usage instructions** specific to the user's platform

4. **Offer iteration** — "If the output doesn't match your expectations, describe what needs to change and I'll regenerate."

5. **For image inputs**, analyze the image first, describe what was detected, then generate the CAD output.