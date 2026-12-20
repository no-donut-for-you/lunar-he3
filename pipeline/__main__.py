"""CLI: python -m pipeline [download|layers|grids|build|release|fine|candidate|candidate2] [layer ...]"""
import sys
from . import download, build, candidate_lha12, candidate_lha12_v2, he3_fine, release


def main(argv):
    step = argv[0] if argv else "build"
    names = argv[1:] or None
    if step == "download":
        download.run(names)
    elif step == "release":
        release.run()
    elif step == "candidate":
        candidate_lha12.fine() if names == ["fine"] else candidate_lha12.run()
    elif step == "candidate2":
        candidate_lha12_v2.fine() if names == ["fine"] else candidate_lha12_v2.run()
    elif step == "fine":
        he3_fine.run()
    elif step in ("layers", "grids", "build"):
        if step == "build":
            download.run()
        build.run(step, names)
    else:
        sys.exit(__doc__)


main(sys.argv[1:])
