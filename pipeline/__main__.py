"""CLI: python -m pipeline [download|layers|grids|build|release|fine] [layer ...]"""
import sys
from . import download, build, he3_fine, release


def main(argv):
    step = argv[0] if argv else "build"
    names = argv[1:] or None
    if step == "download":
        download.run(names)
    elif step == "release":
        release.run()
    elif step == "fine":
        he3_fine.run()
    elif step in ("layers", "grids", "build"):
        if step == "build":
            download.run()
        build.run(step, names)
    else:
        sys.exit(__doc__)


main(sys.argv[1:])
