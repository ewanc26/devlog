---
title: Paintbrush, a language you paint
description: Paintbrush programs are two-colour pixel canvases that compile to C11, with a C conformance matrix, a language reference and the first examples.
date: '2026-12-01'
tags:
  - paintbrush
  - c
  - language
draft: false
atUri: at://did:plc:ofrbh253gwicbkc5nktqepol/site.standard.document/3n3nd3rkxb52z
---

Paintbrush is a language whose programs are pictures: each token is a two-colour cell pattern on a square canvas. The commits from 1 December add the compiler, the examples and the conformance matrix in one pass.

- Tokens encode as cell patterns, and an assembler paints and reads programs as text.
- Canvases read and write as square PNGs, and a `paintbrush` command runs them.
- A compiler translates canvases to C11, and reports errors in Paintbrush terms.
- C23 features are added in the compiler: typeof, nullptr, static_assert, alignof and alignas, _Generic, bit-fields, compound literals, inline and noreturn, volatile and restrict, and variadic functions.
- Differential tests compare canvases against equivalent C, and a conformance matrix tracks C99 to C23 parity against existing cases.
- Examples include hello, FizzBuzz, factorial, primes and cat, and a spinning torus (donut) engine.

The repository also has a language reference, a Nix dev shell, and CI on Ubuntu and macOS.
