"""Private configuration is optional. Only public defaults are used for the built-in demo."""
from functools import lru_cache
from pathlib import Path
import json
import math
import sys

def _merge(base, changes, key=""):
    if isinstance(base, dict):
        if not isinstance(changes, dict):
            raise ValueError("Expected an object in " + key)
        result = dict(base)
        for name, value in changes.items():
            if name in base:
                result[name] = _merge(base[name], value, name)
            elif key in ("default_book_discount_by_source", "default_book_discount_by_publisher"):
                result[name] = _merge(1.0, value, "discount")
            else:
                raise ValueError("Unknown field in local store rules: " + name)
        return result
    if isinstance(base, list):
        if not isinstance(changes, list):
            raise ValueError("Expected a list for " + key)
        if key == "expense_items":
            if not changes or any(not isinstance(v, dict) or not isinstance(v.get("name"), str)
                                  or not isinstance(v.get("default_remark",""), str) for v in changes):
                raise ValueError("Invalid expense items")
        elif any(not isinstance(v, str) or not v.strip() for v in changes):
            raise ValueError("Expected a list of non-empty strings for " + key)
    elif key in {"discount", "default_book_discount", "default_cultural_discount"}:
        if type(changes) not in (int, float) or not math.isfinite(changes) or not 0 < changes <= 1:
            raise ValueError("A purchase discount must be in (0, 1]")
    elif type(changes) != type(base):
        raise ValueError("Incompatible value for " + key)
    return changes

@lru_cache(maxsize=2)
def config(filename):
    base = Path(__file__).resolve().parent
    defaults = json.loads((base / filename).read_text(encoding="utf-8-sig"))
    local = base.parent / ".local" / filename
    if local.exists():
        if local.is_symlink() or local.resolve().parent != (base.parent / ".local").resolve():
            raise ValueError("Local profile must be inside the private directory")
        merged = _merge(defaults, json.loads(local.read_text(encoding="utf-8-sig")))
        if sys.argv[1:2] != ["test"]:
            return merged
    return defaults

