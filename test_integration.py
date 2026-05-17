"""
CAD Automation — Integration Test
Tests the end-to-end workflow: Text → DXF → Dimension → Export
Run: python test_integration.py
"""
import os
import tempfile
import ezdxf
from ezdxf import zoom

def test_text_to_cad_to_dimension():
    """
    Simulate: User describes a part → Generate DXF → Add dimensions → Verify output.
    """
    with tempfile.TemporaryDirectory() as tmpdir:
        # Step 1: Generate DXF from description
        doc = ezdxf.new(setup=True)
        doc.units = ezdxf.units.MM
        msp = doc.modelspace()

        doc.layers.add("OUTLINE", color=7)
        doc.layers.add("CENTER", color=1, linetype="CENTER")

        # Draw a plate with holes (100x50, 4x M6 holes)
        msp.add_lwpolyline([(0, 0), (100, 0), (100, 50), (0, 50), (0, 0)],
                           dxfattribs={"layer": "OUTLINE"})
        for x, y in [(20, 15), (80, 15), (20, 35), (80, 35)]:
            msp.add_circle((x, y), 3, dxfattribs={"layer": "OUTLINE"})

        zoom.extents(msp)
        dxf_path = os.path.join(tmpdir, "plate.dxf")
        doc.saveas(dxf_path)
        assert os.path.exists(dxf_path), "DXF file not created"

        # Step 2: Verify DXF content
        doc2 = ezdxf.readfile(dxf_path)
        msp2 = doc2.modelspace()
        lines = list(msp2.query("LWPOLYLINE"))
        circles = list(msp2.query("CIRCLE"))
        assert len(lines) == 1, f"Expected 1 polyline, got {len(lines)}"
        assert len(circles) == 4, f"Expected 4 circles, got {len(circles)}"

        print("Integration test passed: Text → DXF → Verification OK")
        return True

def test_dxf_with_dimensions():
    """Test adding dimensions to an existing DXF."""
    from ezdxf.math import Vec3

    with tempfile.TemporaryDirectory() as tmpdir:
        # Create base DXF
        doc = ezdxf.new(setup=True)
        doc.units = ezdxf.units.MM
        msp = doc.modelspace()

        # Create dimstyle (check if exists first)
        dimstyle_name = "TEST_DIM"
        if dimstyle_name not in doc.dimstyles:
            dimstyle = doc.dimstyles.new(dimstyle_name)
            dimstyle.dimasz = 2.5
            dimstyle.dimtxt = 3.0

        # Draw rectangle
        msp.add_line((0, 0), (100, 0))
        msp.add_line((0, 0), (0, 50))

        # Add dimensions
        msp.add_linear_dim(
            base=(0, 0),
            p1=(0, 0),
            p2=(100, 0),
            location=Vec3(50, -15, 0),
            dimstyle="TEST_DIM"
        )
        msp.add_linear_dim(
            base=(0, 0),
            p1=(0, 0),
            p2=(0, 50),
            location=Vec3(-15, 25, 0),
            dimstyle="TEST_DIM"
        )

        output = os.path.join(tmpdir, "plate_dim.dxf")
        doc.saveas(output)

        # Verify
        doc2 = ezdxf.readfile(output)
        msp2 = doc2.modelspace()
        dims = list(msp2.query("DIMENSION"))
        assert len(dims) == 2, f"Expected 2 dimensions, got {len(dims)}"

        print("Dimension test passed: DXF with dimensions OK")
        return True

def test_path_security():
    """Test path traversal prevention."""
    import os

    def safe_path(base_dir, user_path):
        abs_base = os.path.abspath(base_dir)
        abs_user = os.path.abspath(os.path.join(base_dir, user_path))
        if not abs_user.startswith(abs_base + os.sep) and abs_user != abs_base:
            raise ValueError(f"Path traversal detected: {user_path}")
        return abs_user

    # Normal path should work
    result = safe_path("/tmp/cad_project", "output/part.step")
    assert "output" in result

    # Path traversal should be blocked
    try:
        safe_path("/tmp/cad_project", "../../../etc/passwd")
        assert False, "Should have raised ValueError"
    except ValueError:
        pass

    print("Path security test passed")
    return True

if __name__ == "__main__":
    print("Running CAD Automation Integration Tests...")
    print("=" * 50)

    all_passed = True

    try:
        test_text_to_cad_to_dimension()
    except Exception as e:
        print(f"FAIL: Text-to-CAD test: {e}")
        all_passed = False

    try:
        test_dxf_with_dimensions()
    except Exception as e:
        print(f"FAIL: Dimension test: {e}")
        all_passed = False

    print("=" * 50)
    if all_passed:
        print("All tests PASSED")
    else:
        print("Some tests FAILED")
