#!/bin/bash
# ============================================================
# CAD Automation Skill — Conda Environment Setup Script (Linux/macOS)
# ============================================================
# Creates an isolated conda environment with all required
# dependencies for the CAD automation skill.
#
# Usage: ./setup_conda_env.sh [env_name] [python_version]
#   env_name:     defaults to "cad-automation"
#   python_version: defaults to "3.11"
# ============================================================

ENV_NAME="${1:-cad-automation}"
PYTHON_VERSION="${2:-3.11}"

echo ""
echo "========================================"
echo "CAD Automation Environment Setup"
echo "========================================"
echo "Environment: $ENV_NAME"
echo "Python: $PYTHON_VERSION"
echo ""

# Check if conda is available
if ! command -v conda &> /dev/null; then
    echo "ERROR: conda not found in PATH."
    echo "Please install Miniconda or Anaconda first:"
    echo "  https://docs.conda.io/en/latest/miniconda.html"
    exit 1
fi

# Create environment
echo "[1/4] Creating conda environment..."
conda create -n "$ENV_NAME" python="$PYTHON_VERSION" -y
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to create conda environment."
    exit 1
fi

# Activate environment
echo "[2/4] Activating environment..."
eval "$(conda shell.bash hook)"
conda activate "$ENV_NAME"

# Install core dependencies
echo "[3/4] Installing core dependencies..."
conda install -c conda-forge ezdxf opencv numpy numpy-stl trimesh -y
if [ $? -ne 0 ]; then
    echo "WARNING: Some conda packages failed, falling back to pip..."
    pip install ezdxf opencv-python numpy numpy-stl trimesh
fi

# Install cadquery (requires separate channel)
echo "[4/4] Installing cadquery..."
conda install -c cadquery -c conda-forge cadquery -y
if [ $? -ne 0 ]; then
    echo "WARNING: cadquery conda install failed, trying pip..."
    pip install cadquery
fi

echo ""
echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "To activate the environment:"
echo "  conda activate $ENV_NAME"
echo ""
echo "To verify installation:"
echo "  python -c \"import ezdxf; import cadquery; import cv2; print('All imports OK')\""
echo ""
