"""Compatibility entrypoint: RC40 replaces RC39's shortcut-only hub.
The historical RC39 assertions are archived; run the current regression instead.
"""
from pathlib import Path
import runpy
runpy.run_path(str(Path(__file__).with_name('test_rc40_ui.py')), run_name='__main__')
