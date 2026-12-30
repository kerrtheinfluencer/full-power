#!/bin/sh
# engine -> WebAssembly, plus the plain JavaScript copy for browsers without it
set -e; cd "$(dirname "$0")/.."; T=$(mktemp -d); W="$PWD/node_modules/.bin/wasm2js"; R=${RUSTC:-$(ls /usr/lib/rust-*/bin/rustc 2>/dev/null | tail -1)}; R=${R:-rustc}
F="--edition 2021 --target wasm32-unknown-unknown -C opt-level=3 -C lto=fat -C panic=abort -C strip=symbols -C codegen-units=1 --crate-type cdylib -A warnings"
$R $F rust/sim.rs -o assets/sim.wasm
$R $F -C target-cpu=mvp -C target-feature=-nontrapping-fptoint,-sign-ext,-bulk-memory,-multivalue,-reference-types rust/sim.rs -o "$T/mvp.wasm"
(cd "$T" && "$W" --enable-bulk-memory --enable-bulk-memory-opt --enable-nontrapping-float-to-int --enable-sign-ext --enable-mutable-globals -O2 mvp.wasm -o sim.js) && cp "$T/sim.js" gen/simjs.js; ls -l assets/sim.wasm gen/simjs.js
