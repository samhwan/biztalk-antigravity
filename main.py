import sys
from pathlib import Path

# Add backend to python path and import app from backend.main
ROOT_DIR = Path(__file__).resolve().parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from backend.main import app

__all__ = ["app"]
