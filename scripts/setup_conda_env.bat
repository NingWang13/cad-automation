@echo off
REM ============================================================
REM CAD Automation Skill — Conda Environment Setup Script
REM ============================================================
REM Creates an isolated conda environment with all required
REM dependencies for the CAD automation skill.
REM
REM Usage: setup_conda_env.bat [env_name] [python_version]
REM   env_name:     defaults to "cad-automation"
REM   python_version: defaults to "3.11"
REM ============================================================

set ENV_NAME=%1
set PYTHON_VERSION=%2

if "%ENV_NAME%"=="" set ENV_NAME=cad-automation
if "%PYTHON_VERSION%"=="" set PYTHON_VERSION=3.11

echo.
echo ========================================
echo CAD Automation Environment Setup
echo ========================================
echo Environment: %ENV_NAME%
echo Python: %PYTHON_VERSION%
echo.

REM Check if conda is available
where conda >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo ERROR: conda not found in PATH.
    echo Please install Miniconda or Anaconda first:
    echo   https://docs.conda.io/en/latest/miniconda.html
    pause
    exit /b 1
)

REM Create environment
echo [1/4] Creating conda environment...
call conda create -n %ENV_NAME% python=%PYTHON_VERSION% -y
if %ERRORLEVEL% neq 0 (
    echo ERROR: Failed to create conda environment.
    pause
    exit /b 1
)

REM Activate environment
echo [2/4] Activating environment...
call conda activate %ENV_NAME%

REM Install core dependencies
echo [3/4] Installing core dependencies...
call conda install -c conda-forge ezdxf opencv numpy numpy-stl trimesh -y
if %ERRORLEVEL% neq 0 (
    echo WARNING: Some conda packages failed, falling back to pip...
    call pip install ezdxf opencv-python numpy numpy-stl trimesh
)

REM Install cadquery (requires separate channel)
echo [4/4] Installing cadquery...
call conda install -c cadquery -c conda-forge cadquery -y
if %ERRORLEVEL% neq 0 (
    echo WARNING: cadquery conda install failed, trying pip...
    call pip install cadquery
)

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To activate the environment:
echo   conda activate %ENV_NAME%
echo.
echo To verify installation:
echo   python -c "import ezdxf; import cadquery; import cv2; print('All imports OK')"
echo.
pause
