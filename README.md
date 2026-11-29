# Konium Library

The world parts library of [Konium Designer](https://konium.app): electronic parts found by their manufacturer's part number from inside the program, each with its schematic symbol and its footprint (with a 3D body where it has one).

## What is here

One folder for each part, at `parts/<the first two characters of its key>/<its key>`, holding four files: the part's record (`part.json`), its symbol's library, its footprint's library, and the library's note about it (`library.json`: who published it, when, which revision, and its standing).

A part's standing is one of three:

- **Unverified**: published, and checked by nobody but its author.
- **Confirmed**: two other people have compared it with its datasheet and found it right.
- **Proven**: confirmed, and somebody has built a board with it that works.

## How parts get here

Parts are published from inside Konium Designer by people who have signed in there. The library's service at konium.app makes the commits. Nothing is added by hand, and parts do not arrive by pull request.

## Licence

Everything in this repository is given to the public domain under CC0 1.0 Universal (see `LICENSE`). Every part is published under it.
