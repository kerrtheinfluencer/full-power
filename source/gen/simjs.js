
  var bufferView;
  var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
  for (var i = 25; i >= 0; --i) {
    base64ReverseLookup[48+i] = 52+i; // '0-9'
    base64ReverseLookup[65+i] = i; // 'A-Z'
    base64ReverseLookup[97+i] = 26+i; // 'a-z'
  }
  base64ReverseLookup[43] = 62; // '+'
  base64ReverseLookup[47] = 63; // '/'
  /** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
  function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
    var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
    for (; i < bLength; i += 4) {
      b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
      uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
      if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
      if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
    }
    return uint8Array;
  }
function initActiveSegments(imports) {
  base64DecodeToExistingUint8Array(bufferView, 1048576, "IGluZGV4IG91dCBvZiBib3VuZHM6IHRoZSBsZW4gaXMgwBIgYnV0IHRoZSBpbmRleCBpcyDAAC91c3Ivc3JjL3J1c3RjLTEuOTcuMS9saWJyYXJ5L3N0ZC9zcmMvc3lzL3N5bmMvcndsb2NrL25vX3RocmVhZHMucnMAcnVzdC9zaW0ucnMAL3Vzci9zcmMvcnVzdGMtMS45Ny4xL2xpYnJhcnkvYWxsb2Mvc3JjL3Jhd192ZWMvbW9kLnJzAC9ydXN0L2RlcHMvZGxtYWxsb2MtMC4yLjEzL3NyYy9kbG1hbGxvYy5ycwAAAAB7ABAACwAAACMAAABXAQ==");
  base64DecodeToExistingUint8Array(bufferView, 1048856, "ewAQAAsAAABGAAAAWQAAAHsAEAALAAAASgAAAJQAAAB7ABAACwAAAEoAAADzAAAAewAQAAsAAABKAAAAKwEAAHsAEAALAAAAbQEAAE8AAAB7ABAACwAAAB0BAACyAAAAAAAAAABAb0AAAAAAAIBvQAAAAAAAgG1AAAAAAAAAcEAAAAAAACBwQHsAEAALAAAACAEAAHYAAAB7ABAACwAAAD0BAACBAAAAewAQAAsAAABSAQAAewAAAHsAEAALAAAASQAAAIMAAAB7ABAACwAAAEkAAACwAAAAewAQAAsAAAA9AAAASgAAAHsAEAALAAAAPQAAAJQ=");
  base64DecodeToExistingUint8Array(bufferView, 1049189, "QI9AAAAAAABAj0A=");
  base64DecodeToExistingUint8Array(bufferView, 1049213, "QI9A");
  base64DecodeToExistingUint8Array(bufferView, 1049342, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1049381, "OI9A");
  base64DecodeToExistingUint8Array(bufferView, 1049422, "TkAAAAAAAEBwQA==");
  base64DecodeToExistingUint8Array(bufferView, 1049485, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1049521, "AQAAAAAAAAAJAAM=");
  base64DecodeToExistingUint8Array(bufferView, 1049637, "QI9AAAAAAABAj0A=");
  base64DecodeToExistingUint8Array(bufferView, 1049661, "QI9A");
  base64DecodeToExistingUint8Array(bufferView, 1049790, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1049829, "OI9A");
  base64DecodeToExistingUint8Array(bufferView, 1049870, "TkAAAAAAAEBwQA==");
  base64DecodeToExistingUint8Array(bufferView, 1049933, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1049969, "AQAAAAAAAAAJAAM=");
  base64DecodeToExistingUint8Array(bufferView, 1051540, "AQ==");
  base64DecodeToExistingUint8Array(bufferView, 1051550, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1051566, "8D97FK5H4XrEPw==");
  base64DecodeToExistingUint8Array(bufferView, 1051592, "/////wEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB");
  base64DecodeToExistingUint8Array(bufferView, 1051856, "Y2FwYWNpdHkgb3ZlcmZsb3cAAACHABAANgAAABwAAAAFAAAAMDAwMTAyMDMwNDA1MDYwNzA4MDkxMDExMTIxMzE0MTUxNjE3MTgxOTIwMjEyMjIzMjQyNTI2MjcyODI5MzAzMTMyMzMzNDM1MzYzNzM4Mzk0MDQxNDI0MzQ0NDU0NjQ3NDg0OTUwNTE1MjUzNTQ1NTU2NTc1ODU5NjA2MTYyNjM2NDY1NjY2NzY4Njk3MDcxNzI3Mzc0NzU3Njc3Nzg3OTgwODE4MjgzODQ4NTg2ODc4ODg5OTA5MTkyOTM5NDk1OTY5Nzk4OTlhdHRlbXB0IHRvIGNhbGN1bGF0ZSB0aGUgcmVtYWluZGVyIHdpdGggYSBkaXZpc29yIG9mIHplcm8AAAADAAAADAAAAAQAAAAEAAAABQAAAAYAAAAAAAAACAAAAAQAAAAHAAAACAAAAAkAAAAKAAAACwAAABAAAAAEAAAADAAAAA0AAAAOAAAADwAAAFz26V/cAva58cFwbPJhwSQDMRnZpd2K6TVT7POjf38BYXNzZXJ0aW9uIGZhaWxlZDogcHNpemUgPj0gc2l6ZSArIG1pbl9vdmVyaGVhZAAAvgAQACoAAACxBAAACQAAAGFzc2VydGlvbiBmYWlsZWQ6IHBzaXplIDw9IHNpemUgKyBtYXhfb3ZlcmhlYWQAAL4AEAAqAAAAtwQAAA0AAAByd2xvY2sgb3ZlcmZsb3dlZCByZWFkIGxvY2tzNwAQAEMAAAAVAAAALAAAAAAAAAAIAAAABAAAABAAAAADAAAADAAAAAQAAAARAAAAcndsb2NrIGhhcyBub3QgYmVlbiBsb2NrZWQgZm9yIHJlYWRpbmcAADcAEABDAAAAPgAAAAk=");
  base64DecodeToExistingUint8Array(bufferView, 1052534, "LkAAAAAAAAAuQAAAAAAAADBAAAAAAAAAMUAAAAAAAAASQAAAAAAAABRAAAAAAAAAFkAAAAAAAAAWQAAAAAAAAC5AAAAAAAAAMUAAAAAAAAA0QAAAAAAAADhAzczMzMzM7D8AAAAAAADwP5qZmZmZmfE/MzMzMzMz8z8AAAB/AAAAgQAAgQAAAH8AAwAAAAQAAAAEAAAABgAAAIP5ogBETm4A/CkVANFXJwDdNPUAYtvAADyZlQBBkEMAY1H+ALveqwC3YcUAOm4kANJNQgBJBuAACeouAByS0QDrHf4AKbEcAOg+pwD1NYIARLsuAJzphAC0JnAAQX5fANaROQBTgzkAnPQ5AItfhAAo+b0A+B87AN7/lwAPmAUAES/vAApaiwBtH20Az342AAnLJwBGT7cAnmY/AC3qXwC6J3UA5evHAD178QD3OQcAklKKAPtr6gAfsV8ACF2NADADVgB7/EYA8KtrACC8zwA29JoA46kdAF5hkQAIG+YAhZllAKAUXwCNQGgAgNj/ACdzTQAGBjEAylYVAMmocwB74mAAa4zAAAAAAED7Ifk/AAAAAC1EdD4AAACAmEb4PAAAAGBRzHg7AAAAgIMb8DkAAABAICV6OAAAAIAiguM2AAAAAB3zaTUAAAAAAADgPwAAAAAAAOC/AAAAAAAA8D8AAAAAAAD4PwAAAAAAAAAABtDPQ+v9TD4=");
  base64DecodeToExistingUint8Array(bufferView, 1053075, "QAO44j9Pu2EFZ6zdPxgtRFT7Iek/m/aB0gtz7z8YLURU+yH5P+JlLyJ/K3o8B1wUMyamgTy9y/B6iAdwPAdcFDMmppE8GC1EVPsh6T8YLURU+yHpv9IhM3982QJA0iEzf3zZAsA=");
  base64DecodeToExistingUint8Array(bufferView, 1053191, "gBgtRFT7IQlAGC1EVPshCcA=");
  base64DecodeToExistingUint8Array(bufferView, 1053293, "QI9AAAAAAABAj0A=");
  base64DecodeToExistingUint8Array(bufferView, 1053317, "QI9A");
  base64DecodeToExistingUint8Array(bufferView, 1053446, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1053485, "OI9A");
  base64DecodeToExistingUint8Array(bufferView, 1053526, "TkAAAAAAAEBwQA==");
  base64DecodeToExistingUint8Array(bufferView, 1053589, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1053625, "AQAAAAAAAAAJAAM=");
  base64DecodeToExistingUint8Array(bufferView, 1053741, "QI9AAAAAAABAj0A=");
  base64DecodeToExistingUint8Array(bufferView, 1053765, "QI9A");
  base64DecodeToExistingUint8Array(bufferView, 1053894, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1053933, "OI9A");
  base64DecodeToExistingUint8Array(bufferView, 1053974, "TkAAAAAAAEBwQA==");
  base64DecodeToExistingUint8Array(bufferView, 1054037, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1054073, "AQAAAAAAAAAJAAM=");
  base64DecodeToExistingUint8Array(bufferView, 1055644, "AQ==");
  base64DecodeToExistingUint8Array(bufferView, 1055654, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1055670, "8D97FK5H4XrEPw==");
  base64DecodeToExistingUint8Array(bufferView, 1055696, "/////wEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB");
  base64DecodeToExistingUint8Array(bufferView, 1055982, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056054, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056126, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056198, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056270, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056342, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056414, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056486, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056558, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056630, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056702, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056774, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056846, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056918, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056990, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057062, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057134, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057206, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057278, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057350, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057422, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057494, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057566, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057638, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057710, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057782, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057854, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057926, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057998, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058070, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058142, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058214, "8D8=");
}

  var scratchBuffer = new ArrayBuffer(16);
  var i32ScratchView = new Int32Array(scratchBuffer);
  var f32ScratchView = new Float32Array(scratchBuffer);
  var f64ScratchView = new Float64Array(scratchBuffer);
  
  function wasm2js_scratch_load_i32(index) {
    return i32ScratchView[index];
  }
      
  function wasm2js_scratch_store_i32(index, value) {
    i32ScratchView[index] = value;
  }
      
  function wasm2js_scratch_load_f64() {
    return f64ScratchView[0];
  }
      
  function wasm2js_scratch_store_f64(value) {
    f64ScratchView[0] = value;
  }
      function wasm2js_trap() { throw new Error('abort'); }

  function wasm2js_memory_copy(dest, source, size) {
    // TODO: traps on invalid things
    bufferView.copyWithin(dest, source, source + size);
  }
      
  function wasm2js_memory_fill(dest, value, size) {
    dest = dest >>> 0;
    size = size >>> 0;
    if (dest + size > bufferView.length) throw "trap: invalid memory.fill";
    bufferView.fill(value, dest, dest + size);
  }
      
function asmFunc(imports) {
 var buffer = new ArrayBuffer(3145728);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 var global$0 = 1048576;
 function $0($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0.0, $7 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0.0, $13 = 0;
  $11_1 = +($2_1 - 1 >>> 0);
  $4_1 = ($4_1 / $3_1 * .5 + .5) * $11_1;
  $4_1 = $4_1 != $4_1 ? 0.0 : $4_1;
  $6_1 = $4_1 > 0.0 ? $4_1 : 0.0;
  $4_1 = +($2_1 >>> 0) + -1.001;
  $7 = $4_1 != $4_1;
  $12_1 = $7 ? $6_1 : $4_1;
  $6_1 = $6_1 < $12_1 ? $6_1 : $12_1;
  $9_1 = $6_1 >= 0.0;
  block1 : {
   if ($6_1 < 4294967296.0 & $9_1) {
    $8_1 = ~~$6_1 >>> 0;
    break block1;
   }
   $8_1 = 0;
  }
  $9_1 = $6_1 > 4294967295.0 ? -1 : $9_1 ? $8_1 : 0;
  $3_1 = ($5_1 / $3_1 * .5 + .5) * $11_1;
  $3_1 = $3_1 != $3_1 ? 0.0 : $3_1;
  $3_1 = $3_1 > 0.0 ? $3_1 : 0.0;
  $4_1 = $7 ? $3_1 : $4_1;
  $4_1 = $3_1 < $4_1 ? $3_1 : $4_1;
  $7 = $4_1 >= 0.0;
  block7 : {
   block6 : {
    block5 : {
     if ($4_1 < 4294967296.0 & $4_1 >= 0.0) {
      $8_1 = ~~$4_1 >>> 0
     } else {
      $8_1 = 0
     }
     $13 = $4_1 > 4294967295.0 ? -1 : $7 ? $8_1 : 0;
     $7 = $9_1 + Math_imul($2_1, $13) | 0;
     if ($7 >>> 0 < $1_1 >>> 0) {
      $8_1 = $7 + 1 | 0;
      if ($1_1 >>> 0 <= $8_1 >>> 0) {
       break block5
      }
      $2_1 = $2_1 + $7 | 0;
      if ($1_1 >>> 0 <= $2_1 >>> 0) {
       break block6
      }
      $10_1 = $2_1 + 1 | 0;
      if ($1_1 >>> 0 > $10_1 >>> 0) {
       break block7
      }
      $1($10_1, $1_1, 1048812);
      wasm2js_trap();
     }
     $1($7, $1_1, 1048812);
     wasm2js_trap();
    }
    $1($8_1, $1_1, 1048812);
    wasm2js_trap();
   }
   $1($2_1, $1_1, 1048812);
   wasm2js_trap();
  }
  $3_1 = $4_1 - +($13 >>> 0);
  $4_1 = $6_1 - +($9_1 >>> 0);
  $6_1 = 1.0 - $4_1;
  return (1.0 - $3_1) * ($6_1 * +HEAPF32[($7 << 2) + $0_1 >> 2] + $4_1 * +HEAPF32[($8_1 << 2) + $0_1 >> 2]) + $3_1 * ($6_1 * +HEAPF32[($2_1 << 2) + $0_1 >> 2] + $4_1 * +HEAPF32[($10_1 << 2) + $0_1 >> 2]);
 }
 
 function $1($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  $1_1 = 1;
  $0_1 = 32;
  if (($0_1 & 63) >>> 0 >= 32) {
   $0_1 = $1_1 << $4_1;
   $4_1 = 0;
  } else {
   $0_1 = (1 << $4_1) - 1 & $1_1 >>> 32 - $4_1 | $4_1 << $4_1;
   $4_1 = $1_1 << $4_1;
  }
  $1_1 = $4_1 | $3_1 + 8;
  HEAP32[$3_1 + 24 >> 2] = $1_1;
  HEAP32[$3_1 + 28 >> 2] = $0_1;
  HEAP32[$3_1 + 16 >> 2] = $3_1 + 12 | $4_1;
  HEAP32[$3_1 + 20 >> 2] = $0_1;
  $53(1048576, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $2($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0.0, $4_1 = 0.0;
  $4_1 = $0_1 * $0_1 + $1_1 * $1_1;
  block1 : {
   $2_1 = Math_abs($1_1);
   $3_1 = Math_abs($0_1);
   $3_1 = $3_1 != $3_1 ? $2_1 : $3_1;
   $2_1 = $2_1 != $2_1 ? $3_1 : $2_1;
   block2 : {
    if (($2_1 < $3_1 ? $3_1 : $2_1) < 1150.0) {
     $2_1 = $0(1325536, 409600, 640, 1200.0, $0_1, $1_1);
     if (!($4_1 < 1.0e4)) {
      break block1
     }
     $0_1 = $0(1325536, 409600, 640, 1200.0, $0_1, $1_1);
     break block2;
    }
    $2_1 = $0(1063392, 65536, 256, 14.0e3, $0_1, $1_1);
    if (!($4_1 < 1.0e4)) {
     break block1
    }
    $0_1 = $0(1063392, 65536, 256, 14.0e3, $0_1, $1_1);
   }
   $1_1 = 0.0;
   if (!($0_1 < 0.0)) {
    $1_1 = $2_1 != $2_1 ? -120.0 : $2_1;
    $1_1 = $1_1 > -120.0 ? $1_1 : -120.0;
   }
   return $1_1;
  }
  $1_1 = $2_1 != $2_1 ? -120.0 : $2_1;
  return $1_1 > -120.0 ? $1_1 : -120.0;
 }
 
 function $3($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0.0, $4_1 = 0;
  $2_1 = Math_abs($1_1);
  $3_1 = Math_abs($0_1);
  $3_1 = $3_1 != $3_1 ? $2_1 : $3_1;
  $2_1 = $2_1 != $2_1 ? $3_1 : $2_1;
  $2_1 = $2_1 < $3_1 ? $3_1 : $2_1;
  block3 : {
   if ($0_1 * $0_1 + $1_1 * $1_1 < 1.0e4) {
    block2 : {
     if (!($2_1 < 1150.0)) {
      $3_1 = $0(1063392, 65536, 256, 14.0e3, $0_1, $1_1);
      break block2;
     }
     $3_1 = $0(1325536, 409600, 640, 1200.0, $0_1, $1_1);
    }
    $4_1 = 1;
    if ($3_1 < 0.0) {
     break block3
    }
   }
   block5 : {
    if (!($2_1 < 1150.0)) {
     $0_1 = $0(1063392, 65536, 256, 14.0e3, $0_1, $1_1);
     break block5;
    }
    $0_1 = $0(1325536, 409600, 640, 1200.0, $0_1, $1_1);
   }
   $4_1 = $0_1 < -120.0 ? 2 : 0;
  }
  return $4_1;
 }
 
 function $4() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0, $7 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16 = 0.0, $17_1 = 0.0, $18_1 = 0.0, $19_1 = 0.0, $20_1 = 0.0, $21_1 = 0.0, $22 = 0.0, $23_1 = 0.0, $24_1 = 0.0, $25_1 = 0.0, $26_1 = 0.0, $27 = 0.0, $28_1 = 0.0, $29_1 = 0.0, $30_1 = 0.0, $31_1 = 0.0, $32_1 = 0.0, $33_1 = 0.0, $34_1 = 0.0, $35_1 = 0.0, $36_1 = 0.0, $37_1 = 0.0, $38_1 = 0.0, $39_1 = 0.0, $40_1 = 0, $41_1 = 0, $42_1 = 0, $43_1 = 0, $44_1 = 0, $45_1 = 0, $46 = 0, $47_1 = 0, $48_1 = 0, $49_1 = 0, $50_1 = 0, $51 = 0, $52 = 0, $53_1 = 0, $54_1 = 0, $55 = 0, $56_1 = 0, $57_1 = 0, $58_1 = 0, $59_1 = 0, $60 = 0, $61_1 = 0;
  HEAPF64[392511] = HEAPF64[131956];
  HEAPF64[392513] = HEAPF64[131961];
  HEAPF64[392516] = HEAPF64[131967];
  HEAPF64[392517] = HEAPF64[131968];
  HEAPF64[392518] = HEAPF64[131969];
  HEAPF64[392510] = HEAPU32[263910];
  HEAPF64[392512] = HEAPU32[263920];
  HEAPF64[392514] = HEAP32[263924];
  HEAPF64[392515] = HEAPU8[1055768];
  HEAPF64[392519] = HEAPF64[131970];
  HEAPF64[392522] = HEAPF64[131976];
  HEAPF64[392520] = HEAPU8[1055769];
  HEAPF64[392521] = HEAPU8[1055816];
  $1_1 = HEAPU8[1055731];
  $2_1 = HEAPU8[1055730];
  $5_1 = HEAPU8[1055729];
  $6_1 = HEAPU8[1055728];
  $7 = HEAPU8[1055727];
  $8_1 = HEAPU8[1055726];
  $9_1 = HEAPU8[1055725];
  $10_1 = HEAPU8[1055724];
  $11_1 = HEAPU8[1055723];
  $12_1 = HEAPU8[1055722];
  $40_1 = HEAPU8[1055721];
  $41_1 = HEAPU8[1055720];
  $42_1 = HEAPU8[1055719];
  $43_1 = HEAPU8[1055718];
  $44_1 = HEAPU8[1055717];
  $45_1 = HEAPU8[1055716];
  $46 = HEAPU8[1055715];
  $47_1 = HEAPU8[1055714];
  $48_1 = HEAPU8[1055713];
  $49_1 = HEAPU8[1055712];
  $50_1 = HEAPU8[1055711];
  $51 = HEAPU8[1055710];
  $52 = HEAPU8[1055709];
  $53_1 = HEAPU8[1055708];
  $54_1 = HEAPU8[1055707];
  $55 = HEAPU8[1055706];
  $56_1 = HEAPU8[1055705];
  $57_1 = HEAPU8[1055704];
  $58_1 = HEAPU8[1055703];
  $59_1 = HEAPU8[1055702];
  $60 = HEAPU8[1055700];
  $61_1 = HEAPU8[1055701];
  HEAPF64[392990] = HEAPF64[131978];
  HEAPF64[392991] = HEAPF64[131980];
  HEAPF64[392992] = HEAPF64[131981];
  HEAPF64[392993] = HEAPF64[131982];
  HEAPF64[392994] = HEAPF64[131979];
  HEAPF64[392995] = HEAPF64[131983];
  HEAPF64[392996] = HEAPF64[131984];
  HEAPF64[392997] = HEAPF64[131985];
  HEAPF64[393011] = HEAPF64[131993] / 780.0;
  HEAPF64[392523] = (($60 | 0) == 1 | (($61_1 | 0) == 1 ? 2 : 0) | (($59_1 | 0) == 1 ? 4 : 0) | (($58_1 | 0) == 1 ? 8 : 0) | (($57_1 | 0) == 1 ? 16 : 0) | (($56_1 | 0) == 1 ? 32 : 0) | (($55 | 0) == 1 ? 64 : 0) | (($54_1 | 0) == 1 ? 128 : 0) | (($53_1 | 0) == 1 ? 256 : 0) | (($52 | 0) == 1 ? 512 : 0) | (($51 | 0) == 1 ? 1024 : 0) | (($50_1 | 0) == 1 ? 2048 : 0) | (($49_1 | 0) == 1 ? 4096 : 0) | (($48_1 | 0) == 1 ? 8192 : 0) | (($47_1 | 0) == 1 ? 16384 : 0) | (($46 | 0) == 1 ? 32768 : 0) | (($45_1 | 0) == 1 ? 65536 : 0) | (($44_1 | 0) == 1 ? 131072 : 0) | (($43_1 | 0) == 1 ? 262144 : 0) | (($42_1 | 0) == 1 ? 524288 : 0) | (($41_1 | 0) == 1 ? 1048576 : 0) | (($40_1 | 0) == 1 ? 2097152 : 0) | (($12_1 | 0) == 1 ? 4194304 : 0) | (($11_1 | 0) == 1 ? 8388608 : 0) | (($10_1 | 0) == 1 ? 16777216 : 0) | (($9_1 | 0) == 1 ? 33554432 : 0) | (($8_1 | 0) == 1 ? 67108864 : 0) | (($7 | 0) == 1 ? 134217728 : 0) | (($6_1 | 0) == 1 ? 268435456 : 0) | (($5_1 | 0) == 1 ? 536870912 : 0) | (($2_1 | 0) == 1 ? 1073741824 : 0) | (($1_1 | 0) == 1 ? -2147483648 : 0)) >>> 0;
  HEAPF64[393012] = HEAPF64[131689];
  HEAPF64[393013] = HEAPF64[131745];
  $2_1 = HEAP32[263412];
  $3_1 = +($2_1 << 8 >> 24) / 127.0;
  $4_1 = +($2_1 >> 24) / 127.0;
  $1_1 = 0;
  block : {
   if ($3_1 * $3_1 + $4_1 * $4_1 < .16) {
    break block
   }
   if (!(Math_abs($4_1) >= Math_abs($3_1))) {
    $1_1 = $3_1 < 0.0 ? 3 : 4;
    break block;
   }
   $1_1 = $4_1 > 0.0 ? 1 : 2;
  }
  HEAPF64[393016] = $1_1 >>> 0;
  $1_1 = HEAP32[263524];
  $3_1 = +($1_1 << 8 >> 24) / 127.0;
  $4_1 = +($1_1 >> 24) / 127.0;
  block2 : {
   if ($3_1 * $3_1 + $4_1 * $4_1 < .16) {
    break block2
   }
   if (!(Math_abs($4_1) >= Math_abs($3_1))) {
    $0_1 = $3_1 < 0.0 ? 3 : 4;
    break block2;
   }
   $0_1 = $4_1 > 0.0 ? 1 : 2;
  }
  HEAPF64[393017] = $0_1 >>> 0;
  HEAPF64[393e3] = HEAPF64[131972];
  $2_1 = HEAP32[263946];
  $0_1 = 0;
  $1_1 = HEAP32[$0_1 + 1055788 >> 2];
  HEAP32[$0_1 + 3144016 >> 2] = $2_1;
  HEAP32[$0_1 + 3144020 >> 2] = $1_1;
  $2_1 = HEAP32[0 + 1055792 >> 2];
  $0_1 = HEAP32[$0_1 + 1055796 >> 2];
  $1_1 = 0;
  HEAP32[$1_1 + 3144024 >> 2] = $2_1;
  HEAP32[$1_1 + 3144028 >> 2] = $0_1;
  $2_1 = HEAP32[263950];
  $0_1 = 0;
  $1_1 = HEAP32[$0_1 + 1055804 >> 2];
  HEAP32[$0_1 + 3144032 >> 2] = $2_1;
  HEAP32[$0_1 + 3144036 >> 2] = $1_1;
  HEAPF64[393014] = HEAPU8[1053634];
  HEAPF64[393015] = HEAPU8[1054082];
  HEAPF64[393001] = HEAPU8[1055936];
  $3_1 = +HEAPU8[1053636];
  HEAPF64[393018] = +HEAPU8[1053637] * 4.0 + ($3_1 + $3_1 + +HEAPU8[1053638]);
  $3_1 = +HEAPU8[1054084];
  HEAPF64[393019] = +HEAPU8[1054085] * 4.0 + ($3_1 + $3_1 + +HEAPU8[1054086]);
  $2_1 = HEAP32[0 + 1055904 >> 2];
  $0_1 = HEAP32[$0_1 + 1055908 >> 2];
  $1_1 = 0;
  HEAP32[$1_1 + 3144056 >> 2] = $2_1;
  HEAP32[$1_1 + 3144060 >> 2] = $0_1;
  $2_1 = HEAP32[263974];
  $0_1 = 0;
  $1_1 = HEAP32[$0_1 + 1055900 >> 2];
  HEAP32[$0_1 + 3144048 >> 2] = $2_1;
  HEAP32[$0_1 + 3144052 >> 2] = $1_1;
  $2_1 = HEAP32[0 + 1055888 >> 2];
  $0_1 = HEAP32[$0_1 + 1055892 >> 2];
  $1_1 = 0;
  HEAP32[$1_1 + 3144040 >> 2] = $2_1;
  HEAP32[$1_1 + 3144044 >> 2] = $0_1;
  $2_1 = HEAP32[263978];
  $0_1 = 0;
  $1_1 = HEAP32[$0_1 + 1055916 >> 2];
  HEAP32[$0_1 + 3144064 >> 2] = $2_1;
  HEAP32[$0_1 + 3144068 >> 2] = $1_1;
  $2_1 = HEAP32[0 + 1055920 >> 2];
  $0_1 = HEAP32[$0_1 + 1055924 >> 2];
  $1_1 = 0;
  HEAP32[$1_1 + 3144072 >> 2] = $2_1;
  HEAP32[$1_1 + 3144076 >> 2] = $0_1;
  $2_1 = HEAP32[263982];
  $0_1 = 0;
  $1_1 = HEAP32[$0_1 + 1055932 >> 2];
  HEAP32[$0_1 + 3144080 >> 2] = $2_1;
  HEAP32[$0_1 + 3144084 >> 2] = $1_1;
  $0_1 = HEAPU8[1053632];
  $1_1 = HEAPU8[1053633];
  $3_1 = HEAPF64[131651];
  $4_1 = HEAPF64[131652];
  $13 = HEAPF64[131653];
  $14_1 = HEAPF64[131654];
  $15_1 = HEAPF64[131655];
  $16 = HEAPF64[131656];
  $17_1 = HEAPF64[131657];
  $18_1 = HEAPF64[131658];
  $2_1 = HEAPU8[1053616];
  $19_1 = HEAPF64[131659];
  $5_1 = HEAPU8[1053618];
  $20_1 = HEAPF64[131661];
  $21_1 = HEAPF64[131662];
  $22 = HEAPF64[131663];
  $23_1 = HEAPF64[131664];
  $24_1 = HEAPF64[131666];
  $6_1 = HEAPU8[1053621];
  $7 = HEAPU8[1053619];
  $25_1 = HEAPF64[131670];
  $26_1 = HEAPF64[131671];
  $27 = HEAPF64[131672];
  $8_1 = HEAPU8[1053620];
  $28_1 = HEAPF64[131680];
  $29_1 = HEAPF64[131687];
  $9_1 = HEAPU8[1053625];
  $30_1 = HEAPF64[131665];
  $31_1 = HEAPF64[131686];
  $10_1 = HEAPU8[1053617];
  $11_1 = HEAPU8[1053630];
  $32_1 = HEAPF64[131673];
  $33_1 = HEAPF64[131682];
  $34_1 = HEAPF64[131667];
  $35_1 = HEAPF64[131668];
  $12_1 = HEAPU8[1053631];
  $36_1 = HEAPF64[131683];
  $37_1 = HEAPF64[131684];
  $38_1 = HEAPF64[131674];
  $39_1 = HEAPF64[131675];
  HEAPF64[392565] = HEAPF64[131676];
  HEAPF64[392564] = $39_1;
  HEAPF64[392563] = $38_1;
  HEAPF64[392561] = $37_1;
  HEAPF64[392560] = $36_1;
  HEAPF64[392559] = $12_1 >>> 0;
  HEAPF64[392558] = $35_1;
  HEAPF64[392557] = $34_1;
  HEAPF64[392556] = $33_1;
  HEAPF64[392555] = $32_1;
  HEAPF64[392554] = $11_1 >>> 0;
  HEAPF64[392553] = $10_1 >>> 0;
  HEAPF64[392552] = $31_1;
  HEAPF64[392551] = $30_1;
  HEAPF64[392550] = $9_1 >>> 0;
  HEAPF64[392549] = $29_1;
  HEAPF64[392548] = $28_1;
  HEAPF64[392547] = $8_1 >>> 0;
  HEAPF64[392546] = $27;
  HEAPF64[392545] = $26_1;
  HEAPF64[392544] = $25_1;
  HEAPF64[392543] = $7 >>> 0;
  HEAPF64[392542] = $6_1 >>> 0;
  HEAPF64[392541] = $24_1;
  HEAPF64[392540] = $23_1;
  HEAPF64[392539] = $22;
  HEAPF64[392538] = $21_1;
  HEAPF64[392537] = $20_1;
  HEAPF64[392536] = $5_1 >>> 0;
  HEAPF64[392535] = $19_1;
  HEAPF64[392534] = $2_1 >>> 0;
  HEAPF64[392533] = $18_1;
  HEAPF64[392532] = $17_1;
  HEAPF64[392531] = $16;
  HEAPF64[392530] = $15_1;
  HEAPF64[392529] = $14_1;
  HEAPF64[392528] = $13;
  HEAPF64[392527] = $4_1;
  HEAPF64[392526] = $3_1;
  HEAPF64[392562] = +($1_1 >>> 0) * 10.0 + +($0_1 >>> 0);
  $0_1 = HEAPU8[1054080];
  $1_1 = HEAPU8[1054081];
  $2_1 = HEAPU8[1054064];
  $5_1 = HEAPU8[1054066];
  $6_1 = HEAPU8[1054069];
  $7 = HEAPU8[1054067];
  $8_1 = HEAPU8[1054068];
  $9_1 = HEAPU8[1054073];
  $10_1 = HEAPU8[1054065];
  $11_1 = HEAPU8[1054078];
  $12_1 = HEAPU8[1054079];
  $3_1 = HEAPF64[131707];
  $4_1 = HEAPF64[131708];
  $13 = HEAPF64[131709];
  $14_1 = HEAPF64[131710];
  $15_1 = HEAPF64[131711];
  $16 = HEAPF64[131712];
  $17_1 = HEAPF64[131713];
  $18_1 = HEAPF64[131714];
  $19_1 = HEAPF64[131715];
  $20_1 = HEAPF64[131717];
  $21_1 = HEAPF64[131718];
  $22 = HEAPF64[131719];
  $23_1 = HEAPF64[131720];
  $24_1 = HEAPF64[131722];
  $25_1 = HEAPF64[131726];
  $26_1 = HEAPF64[131727];
  $27 = HEAPF64[131728];
  $28_1 = HEAPF64[131736];
  $29_1 = HEAPF64[131743];
  $30_1 = HEAPF64[131721];
  $31_1 = HEAPF64[131742];
  $32_1 = HEAPF64[131729];
  $33_1 = HEAPF64[131738];
  $34_1 = HEAPF64[131723];
  $35_1 = HEAPF64[131724];
  $36_1 = HEAPF64[131739];
  $37_1 = HEAPF64[131740];
  $38_1 = HEAPF64[131730];
  $39_1 = HEAPF64[131731];
  HEAPF64[392605] = HEAPF64[131732];
  HEAPF64[392604] = $39_1;
  HEAPF64[392603] = $38_1;
  HEAPF64[392601] = $37_1;
  HEAPF64[392600] = $36_1;
  HEAPF64[392598] = $35_1;
  HEAPF64[392597] = $34_1;
  HEAPF64[392596] = $33_1;
  HEAPF64[392595] = $32_1;
  HEAPF64[392592] = $31_1;
  HEAPF64[392591] = $30_1;
  HEAPF64[392589] = $29_1;
  HEAPF64[392588] = $28_1;
  HEAPF64[392586] = $27;
  HEAPF64[392585] = $26_1;
  HEAPF64[392584] = $25_1;
  HEAPF64[392581] = $24_1;
  HEAPF64[392580] = $23_1;
  HEAPF64[392579] = $22;
  HEAPF64[392578] = $21_1;
  HEAPF64[392577] = $20_1;
  HEAPF64[392575] = $19_1;
  HEAPF64[392573] = $18_1;
  HEAPF64[392572] = $17_1;
  HEAPF64[392571] = $16;
  HEAPF64[392570] = $15_1;
  HEAPF64[392569] = $14_1;
  HEAPF64[392568] = $13;
  HEAPF64[392567] = $4_1;
  HEAPF64[392566] = $3_1;
  HEAPF64[392599] = $12_1 >>> 0;
  HEAPF64[392594] = $11_1 >>> 0;
  HEAPF64[392593] = $10_1 >>> 0;
  HEAPF64[392590] = $9_1 >>> 0;
  HEAPF64[392587] = $8_1 >>> 0;
  HEAPF64[392583] = $7 >>> 0;
  HEAPF64[392582] = $6_1 >>> 0;
  HEAPF64[392576] = $5_1 >>> 0;
  HEAPF64[392574] = $2_1 >>> 0;
  HEAPF64[392602] = +($1_1 >>> 0) * 10.0 + +($0_1 >>> 0);
  $0_1 = -1536;
  while (1) {
   HEAPF64[$0_1 + 3142424 >> 3] = HEAPF64[$0_1 + 1055640 >> 3];
   HEAPF64[$0_1 + 3142432 >> 3] = HEAPF64[$0_1 + 1055648 >> 3];
   HEAPF64[$0_1 + 3142440 >> 3] = HEAPF64[$0_1 + 1055656 >> 3];
   HEAPF64[$0_1 + 3142448 >> 3] = HEAPF64[$0_1 + 1055664 >> 3];
   HEAPF64[$0_1 + 3142456 >> 3] = HEAPF64[$0_1 + 1055672 >> 3];
   HEAPF64[$0_1 + 3142464 >> 3] = HEAPF64[$0_1 + 1055680 >> 3];
   HEAPF64[$0_1 + 3142416 >> 3] = HEAPU8[$0_1 + 1055696 | 0];
   HEAPF64[$0_1 + 3142472 >> 3] = HEAPU8[$0_1 + 1055699 | 0];
   $0_1 = $0_1 - -64 | 0;
   if ($0_1) {
    continue
   }
   break;
  };
 }
 
 function $5($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0.0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0.0, $13 = 0.0, $14_1 = 0.0, $15_1 = 0, $16 = 0, $17_1 = 0.0, $18_1 = 0.0;
  $6_1 = global$0 - 80 | 0;
  global$0 = $6_1;
  $4_1 = Math_imul($0_1, 448);
  HEAP32[$4_1 + 1053576 >> 2] = 0;
  HEAP32[$4_1 + 1053580 >> 2] = 0;
  $2_1 = $4_1 + 1053208 | 0;
  block1 : {
   if (HEAPU8[$4_1 + 1053631 | 0] == 1) {
    HEAP8[$2_1 + 415 | 0] = 0;
    HEAP32[$2_1 + 72 >> 2] = 0;
    HEAP32[$2_1 + 76 >> 2] = -1074790400;
    HEAP32[$2_1 + 64 >> 2] = 0;
    HEAP32[$2_1 + 68 >> 2] = 0;
    HEAP8[$2_1 + 408 | 0] = 20;
    HEAP32[$2_1 + 248 >> 2] = 0;
    HEAP32[$2_1 + 252 >> 2] = 0;
    break block1;
   }
   block3 : {
    if ($1_1) {
     HEAP8[$2_1 + 415 | 0] = 0;
     HEAP32[$2_1 + 72 >> 2] = 0;
     HEAP32[$2_1 + 76 >> 2] = -1074790400;
     HEAP32[$2_1 + 64 >> 2] = 0;
     HEAP32[$2_1 + 68 >> 2] = 0;
     HEAP8[$2_1 + 408 | 0] = 15;
     HEAP32[$2_1 + 248 >> 2] = 0;
     HEAP32[$2_1 + 252 >> 2] = 0;
     $15_1 = HEAPU8[$2_1 + 426 | 0];
     break block3;
    }
    $3_1 = HEAPF64[$2_1 + 24 >> 3];
    $11_1 = HEAPF64[$2_1 + 32 >> 3];
    $7 = HEAPF64[$2_1 + 40 >> 3];
    $5_1 = Math_sqrt($3_1 * $3_1 + $11_1 * $11_1 + $7 * $7);
    $15_1 = HEAPU8[$2_1 + 426 | 0];
    $9_1 = ($15_1 | 0) == 1 ? 0.0 : 16.0;
    if ($5_1 > $9_1) {
     $5_1 = $9_1 / $5_1;
     HEAPF64[$2_1 + 40 >> 3] = $7 * $5_1;
     HEAPF64[$2_1 + 32 >> 3] = $11_1 * $5_1;
     HEAPF64[$2_1 + 24 >> 3] = $3_1 * $5_1;
    }
    HEAP8[$2_1 + 415 | 0] = 0;
    HEAP32[$2_1 + 72 >> 2] = 0;
    HEAP32[$2_1 + 76 >> 2] = -1074790400;
    HEAP32[$2_1 + 64 >> 2] = 0;
    HEAP32[$2_1 + 68 >> 2] = 0;
    HEAP8[$2_1 + 408 | 0] = 16;
    HEAP32[$2_1 + 248 >> 2] = 0;
    HEAP32[$2_1 + 252 >> 2] = 0;
    $1_1 = HEAP32[264566];
    if ($1_1 >>> 0 < 64) {
     $4_1 = Math_imul($1_1, 80);
     HEAP32[$4_1 + 1058280 >> 2] = $0_1 ^ 1;
     HEAP32[$4_1 + 1058276 >> 2] = $0_1;
     HEAP32[$4_1 + 1058272 >> 2] = 26;
     $10_1 = HEAP32[$2_1 + 4 >> 2];
     HEAP32[$4_1 + 1058288 >> 2] = HEAP32[$2_1 >> 2];
     HEAP32[$4_1 + 1058292 >> 2] = $10_1;
     $10_1 = HEAP32[$2_1 + 12 >> 2];
     HEAP32[$4_1 + 1058296 >> 2] = HEAP32[$2_1 + 8 >> 2];
     HEAP32[$4_1 + 1058300 >> 2] = $10_1;
     $10_1 = HEAP32[$2_1 + 20 >> 2];
     HEAP32[$4_1 + 1058304 >> 2] = HEAP32[$2_1 + 16 >> 2];
     HEAP32[$4_1 + 1058308 >> 2] = $10_1;
     HEAP32[$4_1 + 1058312 >> 2] = 0;
     HEAP32[$4_1 + 1058316 >> 2] = 0;
     HEAP32[$4_1 + 1058320 >> 2] = 0;
     HEAP32[$4_1 + 1058324 >> 2] = 0;
     HEAP32[$4_1 + 1058328 >> 2] = 0;
     HEAP32[$4_1 + 1058332 >> 2] = 0;
     HEAP32[$4_1 + 1058344 >> 2] = 0;
     HEAP32[$4_1 + 1058348 >> 2] = 1072693248;
     HEAP32[$4_1 + 1058336 >> 2] = 858993459;
     HEAP32[$4_1 + 1058340 >> 2] = 1071854387;
     HEAP32[264566] = $1_1 + 1;
     $1_1 = HEAP32[263955] + 1 | 0;
     HEAP32[$4_1 + 1058284 >> 2] = $1_1;
     HEAP32[263955] = $1_1;
    }
    if (HEAPU8[$2_1 + 430 | 0] != 1) {
     break block3
    }
    HEAP32[$2_1 + 64 >> 2] = 0;
    HEAP32[$2_1 + 68 >> 2] = 1076363264;
   }
   HEAP8[$2_1 + 430 | 0] = 0;
   HEAP8[$2_1 + 426 | 0] = 0;
   $3_1 = HEAPF64[$2_1 + 312 >> 3];
   $3_1 = $3_1 != $3_1 ? 14.0 : $3_1;
   HEAPF64[$2_1 + 312 >> 3] = $3_1 > 14.0 ? $3_1 : 14.0;
   $16 = $0_1 ^ 1;
   $4_1 = Math_imul($16, 448);
   $1_1 = $4_1 + 1053208 | 0;
   $10_1 = HEAPU8[$4_1 + 1053616 | 0];
   $3_1 = HEAPF64[$4_1 + 1053224 >> 3];
   $11_1 = HEAPF64[$4_1 + 1053208 >> 3];
   block7 : {
    if (($15_1 | 0) != 1) {
     $9_1 = HEAPF64[$2_1 >> 3];
     $7 = $11_1 - $9_1;
     $11_1 = HEAPF64[$2_1 + 8 >> 3];
     $5_1 = HEAPF64[$1_1 + 8 >> 3] - $11_1;
     $8_1 = $7 * $7 + $5_1 * $5_1;
     $5_1 = HEAPF64[$2_1 + 16 >> 3];
     $3_1 = $3_1 - $5_1;
     if (Math_sqrt($8_1 + $3_1 * $3_1) < 420.0) {
      break block1
     }
     if ($10_1 >>> 0 > 23) {
      break block7
     }
     if (1 << $10_1 & 11812864) {
      break block1
     }
     break block7;
    }
    HEAP32[263986] = 0;
    HEAP32[263987] = 0;
    if (1 << $10_1 & 11812864 ? $10_1 >>> 0 <= 23 : 0) {
     break block1
    }
    $5_1 = HEAPF64[$2_1 + 16 >> 3];
    $3_1 = $3_1 - $5_1;
    $9_1 = HEAPF64[$2_1 >> 3];
    $7 = $11_1 - $9_1;
    $11_1 = HEAPF64[$2_1 + 8 >> 3];
   }
   $12_1 = 1.0;
   $8_1 = HEAPF64[$2_1 + 152 >> 3];
   $14_1 = -$8_1;
   $18_1 = $8_1 * $8_1;
   $8_1 = HEAPF64[$2_1 + 168 >> 3];
   $10_1 = Math_sqrt($18_1 + $8_1 * $8_1) < .2;
   $7 = $10_1 ? $7 : $14_1;
   $3_1 = $10_1 ? $3_1 : -$8_1;
   $10_1 = Math_sqrt($7 * $7 + $3_1 * $3_1) < .2;
   $7 = $10_1 ? 0.0 : $7;
   $3_1 = $10_1 ? 1.0 : $3_1;
   $8_1 = Math_sqrt($7 * $7 + $3_1 * $3_1);
   if ($8_1 > 1.0e-09) {
    $8_1 = 1.0 / $8_1;
    $12_1 = $3_1 * $8_1;
    $17_1 = $8_1 * 0.0;
    $13 = $7 * $8_1;
   }
   $10_1 = $4_1 + 1053336 | 0;
   $4_1 = $4_1 + 1053232 | 0;
   $7 = $9_1 + $13 * 12.5;
   $8_1 = $5_1 + $12_1 * 12.5;
   block10 : {
    if ($11_1 > 1500.0) {
     break block10
    }
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    HEAPF64[$6_1 + 56 >> 3] = $7;
    HEAPF64[$6_1 + 64 >> 3] = $11_1 + $17_1 * 12.5;
    $6($6_1 + 48 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 48 >> 2] != 1) {
     break block10
    }
    $3_1 = $11_1 + 0.0;
    HEAPF64[$6_1 + 64 >> 3] = $3_1;
    $8_1 = $5_1 + ($13 * .867423225594017 + $12_1 * .49757104789172696) * 12.5;
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    $7 = $9_1 + ($13 * .49757104789172696 - $12_1 * .867423225594017) * 12.5;
    HEAPF64[$6_1 + 56 >> 3] = $7;
    $6($6_1 + 40 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 40 >> 2] != 1) {
     break block10
    }
    HEAPF64[$6_1 + 64 >> 3] = $3_1;
    $8_1 = $5_1 + ($13 * .8632093666488737 + $12_1 * -.5048461045998576) * 12.5;
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    $7 = $9_1 + ($13 * -.5048461045998576 - $12_1 * .8632093666488737) * 12.5;
    HEAPF64[$6_1 + 56 >> 3] = $7;
    $6($6_1 + 32 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 32 >> 2] != 1) {
     break block10
    }
    HEAPF64[$6_1 + 64 >> 3] = $3_1;
    $8_1 = $5_1 + ($13 * -.008407247367149063 + $12_1 * -.999964658471342) * 12.5;
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    $7 = $9_1 + ($13 * -.999964658471342 + $12_1 * .008407247367149063) * 12.5;
    HEAPF64[$6_1 + 56 >> 3] = $7;
    $6($6_1 + 24 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 24 >> 2] != 1) {
     break block10
    }
    HEAPF64[$6_1 + 64 >> 3] = $3_1;
    $8_1 = $5_1 + ($13 * -.8715757724135882 + $12_1 * -.4902608213406994) * 12.5;
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    $7 = $9_1 + ($13 * -.4902608213406994 + $12_1 * .8715757724135882) * 12.5;
    HEAPF64[$6_1 + 56 >> 3] = $7;
    $6($6_1 + 16 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 16 >> 2] != 1) {
     break block10
    }
    HEAPF64[$6_1 + 64 >> 3] = $3_1;
    $8_1 = $5_1 + ($12_1 * .5120854772418407 - $13 * .858934493426592) * 12.5;
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    $7 = $9_1 + ($13 * .5120854772418407 + $12_1 * .858934493426592) * 12.5;
    HEAPF64[$6_1 + 56 >> 3] = $7;
    $6($6_1 + 8 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 8 >> 2] != 1) {
     break block10
    }
    $7 = $9_1 + ($13 * .9998586363834151 - $12_1 * .0168139004843506) * 12.5;
    $8_1 = $5_1 + ($13 * .0168139004843506 + $12_1 * .9998586363834151) * 12.5;
   }
   $3_1 = $2($7, $8_1);
   $9_1 = $2($9_1, $5_1);
   HEAPF64[$1_1 + 16 >> 3] = $8_1;
   HEAPF64[$1_1 >> 3] = $7;
   HEAP32[$4_1 >> 2] = 0;
   HEAP32[$4_1 + 4 >> 2] = 0;
   HEAP32[$4_1 + 8 >> 2] = 0;
   HEAP32[$4_1 + 12 >> 2] = 0;
   HEAP32[$4_1 + 16 >> 2] = 0;
   HEAP32[$4_1 + 20 >> 2] = 0;
   HEAP32[$10_1 >> 2] = 0;
   HEAP32[$10_1 + 4 >> 2] = 0;
   HEAP32[$10_1 + 8 >> 2] = 0;
   HEAP32[$10_1 + 12 >> 2] = 0;
   $5_1 = $11_1 != $11_1 ? $3_1 : $11_1;
   $14_1 = $3_1 != $3_1 ? $5_1 : $3_1;
   $11_1 = $11_1 - $9_1 < 3.0 ? $3_1 : $5_1 > $14_1 ? $5_1 : $14_1;
   HEAPF64[$1_1 + 8 >> 3] = $11_1;
   if ($11_1 - $2($7, $8_1) > 4.0) {
    HEAP8[$1_1 + 428 | 0] = 1
   }
   HEAP8[$1_1 + 415 | 0] = 0;
   HEAP32[$1_1 + 72 >> 2] = 0;
   HEAP32[$1_1 + 76 >> 2] = -1074790400;
   HEAP32[$1_1 + 64 >> 2] = 0;
   HEAP32[$1_1 + 68 >> 2] = 0;
   HEAP8[$1_1 + 408 | 0] = 1;
   HEAP32[$1_1 + 248 >> 2] = 0;
   HEAP32[$1_1 + 252 >> 2] = 0;
   HEAP32[$1_1 + 312 >> 2] = 0;
   HEAP32[$1_1 + 316 >> 2] = 1078460416;
   HEAP32[$1_1 + 112 >> 2] = 0;
   HEAP32[$1_1 + 116 >> 2] = 1076363264;
   $4_1 = HEAPF64[($0_1 << 3) + 1055824 >> 3] > 0.0 ? Math_imul($0_1, 24) + 1055840 | 0 : $2_1;
   $3_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$1_1 >> 3];
   $5_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$1_1 + 8 >> 3];
   $9_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$1_1 + 16 >> 3];
   $14_1 = Math_sqrt($3_1 * $3_1 + $5_1 * $5_1 + $9_1 * $9_1);
   if (!($14_1 < .4)) {
    $3_1 = $98($3_1, $9_1);
    $9_1 = HEAPF64[$1_1 + 48 >> 3];
    $3_1 = $3_1 - $9_1;
    if ($3_1 > 3.14159265) {
     while (1) {
      $3_1 = $3_1 + -6.2831853;
      if ($3_1 > 3.14159265) {
       continue
      }
      break;
     }
    }
    if ($3_1 < -3.14159265) {
     while (1) {
      $3_1 = $3_1 + 6.2831853;
      if ($3_1 < -3.14159265) {
       continue
      }
      break;
     }
    }
    HEAPF64[$1_1 + 48 >> 3] = $9_1 + $3_1;
    $3_1 = $96($5_1 / $14_1);
    $5_1 = HEAPF64[$1_1 + 56 >> 3];
    HEAPF64[$1_1 + 56 >> 3] = $5_1 + ($3_1 - $5_1);
   }
   $4_1 = HEAPF64[($16 << 3) + 1055824 >> 3] > 0.0 ? Math_imul($16, 24) + 1055840 | 0 : $1_1;
   $3_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$2_1 >> 3];
   $5_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$2_1 + 8 >> 3];
   $9_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$2_1 + 16 >> 3];
   $14_1 = Math_sqrt($3_1 * $3_1 + $5_1 * $5_1 + $9_1 * $9_1);
   if (!($14_1 < .4)) {
    $3_1 = $98($3_1, $9_1);
    $9_1 = HEAPF64[$2_1 + 48 >> 3];
    $3_1 = $3_1 - $9_1;
    if ($3_1 > 3.14159265) {
     while (1) {
      $3_1 = $3_1 + -6.2831853;
      if ($3_1 > 3.14159265) {
       continue
      }
      break;
     }
    }
    if ($3_1 < -3.14159265) {
     while (1) {
      $3_1 = $3_1 + 6.2831853;
      if ($3_1 < -3.14159265) {
       continue
      }
      break;
     }
    }
    HEAPF64[$2_1 + 48 >> 3] = $9_1 + $3_1;
    $3_1 = $96($5_1 / $14_1);
    $5_1 = HEAPF64[$2_1 + 56 >> 3];
    HEAPF64[$2_1 + 56 >> 3] = $5_1 + ($3_1 - $5_1);
   }
   $4_1 = HEAP32[264566];
   if ($4_1 >>> 0 >= 64) {
    break block1
   }
   $2_1 = Math_imul($4_1, 80);
   HEAP32[$2_1 + 1058344 >> 2] = 0;
   HEAP32[$2_1 + 1058348 >> 2] = 0;
   HEAPF64[$2_1 + 1058328 >> 3] = $12_1;
   HEAPF64[$2_1 + 1058320 >> 3] = $17_1;
   HEAPF64[$2_1 + 1058312 >> 3] = $13;
   HEAPF64[$2_1 + 1058304 >> 3] = $8_1;
   HEAPF64[$2_1 + 1058296 >> 3] = $11_1;
   HEAPF64[$2_1 + 1058288 >> 3] = $7;
   HEAP32[$2_1 + 1058280 >> 2] = $0_1;
   HEAP32[$2_1 + 1058276 >> 2] = $16;
   HEAP32[$2_1 + 1058272 >> 2] = 40;
   HEAP32[264566] = $4_1 + 1;
   $4_1 = HEAP32[263955] + 1 | 0;
   HEAP32[$2_1 + 1058284 >> 2] = $4_1;
   HEAP32[263955] = $4_1;
   HEAPF64[$2_1 + 1058336 >> 3] = ($15_1 | 0) == 1 ? 1.0 : 0.0;
  }
  global$0 = $6_1 + 80 | 0;
 }
 
 function $6($0_1, $1_1, $2_1) {
  var $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0.0, $6_1 = 0.0, $7 = 0, $8_1 = 0.0, $9_1 = 0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16 = 0.0, $17_1 = 0;
  block : {
   $9_1 = HEAP32[740984];
   if (!$9_1) {
    break block
   }
   $13 = HEAPF64[$1_1 + 16 >> 3];
   $14_1 = HEAPF64[$1_1 >> 3];
   $10_1 = HEAPF64[$1_1 + 8 >> 3];
   $1_1 = -2304;
   block1 : {
    while (1) {
     if (!$1_1) {
      break block1
     }
     block2 : {
      if (!HEAPU8[$7 + 1055700 | 0]) {
       break block2
      }
      if (HEAPF64[$1_1 + 1058328 >> 3] < .5) {
       break block2
      }
      $6_1 = HEAPF64[$1_1 + 1058320 >> 3];
      if ($6_1 < $10_1) {
       break block2
      }
      $11_1 = HEAPF64[$1_1 + 1058312 >> 3];
      if ($11_1 + -30.0 > $10_1) {
       break block2
      }
      $5_1 = $14_1 - HEAPF64[$1_1 + 1058264 >> 3];
      $15_1 = $5_1;
      $8_1 = HEAPF64[$1_1 + 1058280 >> 3];
      $16 = $8_1;
      $4_1 = HEAPF64[$1_1 + 1058296 >> 3];
      $3_1 = -$4_1;
      $5_1 = $5_1 * $8_1;
      $8_1 = $13 - HEAPF64[$1_1 + 1058272 >> 3];
      $12_1 = HEAPF64[$1_1 + 1058288 >> 3];
      $5_1 = $5_1 + $8_1 * $12_1;
      $5_1 = $5_1 != $5_1 ? $3_1 : $5_1;
      $3_1 = $3_1 != $3_1 ? $5_1 : $3_1;
      $3_1 = $3_1 < $5_1 ? $5_1 : $3_1;
      $3_1 = $3_1 != $3_1 ? $4_1 : $3_1;
      $4_1 = $4_1 != $4_1 ? $3_1 : $4_1;
      $4_1 = $3_1 < $4_1 ? $3_1 : $4_1;
      $3_1 = $15_1 - $16 * $4_1;
      $4_1 = $8_1 - $12_1 * $4_1;
      $6_1 = ($10_1 - $11_1) / ($6_1 - $11_1);
      $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
      if (!(Math_sqrt($3_1 * $3_1 + $4_1 * $4_1) < $2_1 + (Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0) * -.45 + 1.25) * HEAPF64[$1_1 + 1058304 >> 3])) {
       break block2
      }
      $17_1 = 1;
      break block;
     }
     $1_1 = $1_1 + 72 | 0;
     $7 = $7 + 1 | 0;
     if (($7 | 0) != ($9_1 | 0)) {
      continue
     }
     break;
    };
    $7 = $9_1;
    break block;
   }
   $1(32, 32, 1048856);
   wasm2js_trap();
  }
  HEAP32[$0_1 + 4 >> 2] = $7;
  HEAP32[$0_1 >> 2] = $17_1;
 }
 
 function $8($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7 = 0.0, $8_1 = 0.0, $9_1 = 0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16 = 0, $17_1 = 0.0, $18_1 = 0.0, $19_1 = 0.0, $20_1 = 0, $21_1 = 0, $22 = 0, $23_1 = 0, $24_1 = 0.0, $25_1 = 0;
  block20 : {
   block34 : {
    block33 : {
     block32 : {
      $2_1 = Math_imul($0_1, 448);
      $21_1 = HEAPU8[$2_1 + 1053622 | 0];
      $4_1 = $21_1 & $1_1;
      block : {
       if (!$4_1) {
        break block
       }
       $5_1 = HEAP32[$2_1 + 1053648 >> 2];
       $25_1 = HEAPU8[$2_1 + 1053628 | 0];
       $23_1 = HEAPU8[$2_1 + 1053627 | 0];
       $10_1 = HEAPF64[$2_1 + 1053312 >> 3];
       $8_1 = HEAPF64[$2_1 + 1053304 >> 3];
       $20_1 = $0_1 ^ 1;
       $9_1 = Math_imul($20_1, 448);
       $16 = $9_1 + 1053208 | 0;
       $22 = HEAPF64[($20_1 << 3) + 1055824 >> 3] > 0.0 ? Math_imul($20_1, 24) + 1055840 | 0 : $16;
       $1_1 = $2_1 + 1053208 | 0;
       $11_1 = HEAPF64[$22 >> 3] - HEAPF64[$1_1 >> 3];
       $17_1 = $11_1 * $11_1;
       $12_1 = HEAPF64[$22 + 8 >> 3] - HEAPF64[$1_1 + 8 >> 3];
       $18_1 = HEAPF64[$1_1 + 16 >> 3];
       $13 = HEAPF64[$22 + 16 >> 3] - $18_1;
       $19_1 = $13 * $13;
       $7 = Math_sqrt($17_1 + $12_1 * $12_1 + $19_1);
       $15_1 = HEAPF64[$1_1 + 384 >> 3];
       $14_1 = HEAPF64[$1_1 + 392 >> 3];
       $3_1 = HEAPU8[$9_1 + 1053616 | 0];
       block4 : {
        block6 : {
         block11 : {
          block30 : {
           block3 : {
            block8 : {
             block12 : {
              block5 : {
               block9 : {
                block7 : {
                 block2 : {
                  $6_1 = HEAPF64[$2_1 + 1053296 >> 3];
                  block1 : {
                   if (!($6_1 > 90.0)) {
                    break block1
                   }
                   if (!(HEAPF64[$9_1 + 1053272 >> 3] > 3.0)) {
                    break block1
                   }
                   if (($3_1 | 0) != 14) {
                    break block1
                   }
                   if (!(HEAPU8[$9_1 + 1053634 | 0] | HEAPU8[$9_1 + 1053631 | 0])) {
                    break block2
                   }
                  }
                  if ($4_1 - 1 & $4_1) {
                   break block3
                  }
                  switch (__wasm_ctz_i32($4_1) - 1 | 0) {
                  case 0:
                   break block4;
                  case 1:
                   break block5;
                  case 2:
                   break block6;
                  case 3:
                   break block7;
                  default:
                   break block3;
                  };
                 }
                 $24_1 = HEAPF64[$16 + 264 >> 3];
                 if ($4_1 - 1 & $4_1) {
                  break block8
                 }
                 switch (__wasm_ctz_i32($4_1) - 1 | 0) {
                 case 0:
                  break block4;
                 case 2:
                  break block6;
                 case 3:
                  break block7;
                 case 1:
                  break block9;
                 default:
                  break block8;
                 };
                }
                block10 : {
                 if (!($8_1 >= 1.0e3)) {
                  break block10
                 }
                 if (HEAP32[263920] != 1) {
                  break block10
                 }
                 if (HEAPU8[1055768]) {
                  break block10
                 }
                 if ($3_1 >>> 0 > 23) {
                  break block11
                 }
                 if (!(1 << $3_1 & 11943937)) {
                  break block11
                 }
                }
                if (!($8_1 < 1.0e3)) {
                 break block
                }
                HEAP8[$1_1 + 414 | 0] = 0;
                $4_1 = HEAP32[264566];
                if ($4_1 >>> 0 > 63) {
                 break block
                }
                $2_1 = Math_imul($4_1, 80);
                HEAP32[$2_1 + 1058280 >> 2] = $0_1;
                HEAP32[$2_1 + 1058276 >> 2] = $0_1;
                HEAP32[$2_1 + 1058272 >> 2] = 42;
                $5_1 = HEAP32[$1_1 + 4 >> 2];
                HEAP32[$2_1 + 1058288 >> 2] = HEAP32[$1_1 >> 2];
                HEAP32[$2_1 + 1058292 >> 2] = $5_1;
                $3_1 = HEAP32[$1_1 + 12 >> 2];
                HEAP32[$2_1 + 1058296 >> 2] = HEAP32[$1_1 + 8 >> 2];
                HEAP32[$2_1 + 1058300 >> 2] = $3_1;
                $5_1 = HEAP32[$1_1 + 20 >> 2];
                HEAP32[$2_1 + 1058304 >> 2] = HEAP32[$1_1 + 16 >> 2];
                HEAP32[$2_1 + 1058308 >> 2] = $5_1;
                HEAP32[$2_1 + 1058312 >> 2] = 0;
                HEAP32[$2_1 + 1058316 >> 2] = 0;
                HEAP32[$2_1 + 1058320 >> 2] = 0;
                HEAP32[$2_1 + 1058324 >> 2] = 0;
                HEAP32[$2_1 + 1058328 >> 2] = 0;
                HEAP32[$2_1 + 1058332 >> 2] = 0;
                HEAP32[$2_1 + 1058344 >> 2] = 0;
                HEAP32[$2_1 + 1058348 >> 2] = 0;
                HEAPF64[$2_1 + 1058336 >> 3] = $21_1 >>> 0;
                HEAP32[264566] = $4_1 + 1;
                $1_1 = HEAP32[263955] + 1 | 0;
                HEAP32[$2_1 + 1058284 >> 2] = $1_1;
                HEAP32[263955] = $1_1;
                return 0;
               }
               if ($24_1 < 2.5) {
                break block12
               }
              }
              $8_1 = +($5_1 << 8 >> 24) / 127.0;
              $10_1 = +($5_1 >> 24) / 127.0;
              $2_1 = $8_1 * $8_1 + $10_1 * $10_1 < .05;
              $8_1 = $2_1 ? $15_1 : $8_1;
              $10_1 = $2_1 ? $14_1 : $10_1;
              $15_1 = 0.0;
              block13 : {
               if ($23_1) {
                break block13
               }
               $15_1 = 1.0;
               if ($5_1 & 32) {
                break block13
               }
               $15_1 = $5_1 & 64 ? -1.0 : 0.0;
              }
              $4_1 = $10_1 * $10_1 + $8_1 * $8_1 < .1;
              $2_1 = 0;
              block14 : {
               block15 : {
                switch ($3_1 - 14 | 0) {
                case 0:
                case 4:
                 break block14;
                default:
                 break block15;
                };
               }
               $2_1 = ($3_1 | 0) != 20 & $15_1 == 0.0;
               if ($4_1) {
                break block14
               }
               if (!$2_1) {
                break block14
               }
               $2_1 = 0;
               if (!($10_1 > .35)) {
                break block14
               }
               $2_1 = Math_abs($8_1) * .7 < $10_1;
              }
              HEAP8[$1_1 + 429 | 0] = 0;
              if (!($6_1 < 55.0)) {
               HEAPF64[$1_1 + 88 >> 3] = $6_1 + -55.0
              }
              block18 : {
               block19 : {
                switch (HEAPU8[$1_1 + 409 | 0]) {
                case 0:
                 if ($6_1 < 55.0) {
                  break block18
                 }
                 if (!($2_1 & $7 < 70.0)) {
                  break block18
                 }
                 $9($0_1);
                 break block20;
                case 3:
                 break block19;
                default:
                 break block18;
                };
               }
               $3_1 = HEAP32[$1_1 + 20 >> 2];
               $9_1 = Math_imul($0_1, 24);
               $5_1 = $9_1;
               HEAP32[$5_1 + 1055856 >> 2] = HEAP32[$1_1 + 16 >> 2];
               HEAP32[$5_1 + 1055860 >> 2] = $3_1;
               $5_1 = HEAP32[$1_1 + 12 >> 2];
               $3_1 = $9_1;
               HEAP32[$3_1 + 1055848 >> 2] = HEAP32[$1_1 + 8 >> 2];
               HEAP32[$3_1 + 1055852 >> 2] = $5_1;
               $5_1 = $3_1;
               $3_1 = HEAP32[$1_1 + 4 >> 2];
               HEAP32[$5_1 + 1055840 >> 2] = HEAP32[$1_1 >> 2];
               HEAP32[$5_1 + 1055844 >> 2] = $3_1;
               $5_1 = $0_1 << 3;
               HEAP32[$5_1 + 1055824 >> 2] = 0;
               HEAP32[$5_1 + 1055828 >> 2] = 1078263808;
              }
              if (!(($6_1 < 55.0 ^ -1) & $7 < 3.9 & $2_1 & Math_abs($12_1) < 2.5)) {
               $4_1 = $15_1 == 0.0 & $4_1;
               $7 = HEAPF64[$22 + 16 >> 3] - $18_1;
               $14_1 = Math_sqrt($17_1 + $7 * $7);
               block24 : {
                if ($14_1 > .5) {
                 $7 = $7 / $14_1;
                 $14_1 = $11_1 / $14_1;
                 break block24;
                }
                $14_1 = HEAPF64[$1_1 + 48 >> 3];
                $7 = $91($14_1);
                $14_1 = $95($14_1);
               }
               $17_1 = 1.0;
               $18_1 = 0.0;
               $19_1 = 0.0;
               $8_1 = $4_1 ? 0.0 : $8_1;
               $10_1 = $4_1 ? 1.0 : $10_1;
               $13 = $2_1 ? $13 : $8_1 * $14_1 + $10_1 * $7;
               $12_1 = $2_1 ? $12_1 : $15_1;
               $11_1 = $2_1 ? $11_1 : $10_1 * $14_1 - $8_1 * $7;
               $7 = Math_sqrt($13 * $13 + ($12_1 * $12_1 + $11_1 * $11_1));
               if ($7 > 1.0e-09) {
                $7 = 1.0 / $7;
                $17_1 = $13 * $7;
                $19_1 = $12_1 * $7;
                $18_1 = $11_1 * $7;
               }
               HEAP8[$1_1 + 415 | 0] = 0;
               HEAP32[$1_1 + 72 >> 2] = 0;
               HEAP32[$1_1 + 76 >> 2] = -1074790400;
               HEAP32[$1_1 + 64 >> 2] = 0;
               HEAP32[$1_1 + 68 >> 2] = 0;
               HEAP8[$1_1 + 408 | 0] = 10;
               HEAP32[$1_1 + 248 >> 2] = 0;
               HEAP32[$1_1 + 252 >> 2] = 0;
               HEAPF64[$1_1 + 168 >> 3] = $17_1;
               HEAPF64[$1_1 + 160 >> 3] = $19_1;
               HEAPF64[$1_1 + 152 >> 3] = $18_1;
               $4_1 = $6_1 < 55.0;
               HEAPF64[$1_1 + 176 >> 3] = $4_1 ? 38.0 : 62.0;
               HEAPF64[$1_1 + 112 >> 3] = $4_1 ? 0.0 : $2_1 ? 6.0 : 9.0;
               HEAP8[$1_1 + 429 | 0] = $2_1 & ($4_1 ^ 1);
               if ($15_1 > 0.0) {
                HEAP8[$1_1 + 428 | 0] = 1
               }
               $9_1 = HEAP32[264566];
               if ($9_1 >>> 0 > 63) {
                break block20
               }
               $4_1 = Math_imul($9_1, 80);
               HEAP32[$4_1 + 1058280 >> 2] = $0_1;
               HEAP32[$4_1 + 1058276 >> 2] = $0_1;
               HEAP32[$4_1 + 1058272 >> 2] = 19;
               $5_1 = HEAP32[$1_1 + 4 >> 2];
               $3_1 = $4_1;
               HEAP32[$3_1 + 1058288 >> 2] = HEAP32[$1_1 >> 2];
               HEAP32[$3_1 + 1058292 >> 2] = $5_1;
               $3_1 = HEAP32[$1_1 + 12 >> 2];
               HEAP32[$4_1 + 1058296 >> 2] = HEAP32[$1_1 + 8 >> 2];
               HEAP32[$4_1 + 1058300 >> 2] = $3_1;
               $5_1 = HEAP32[$1_1 + 20 >> 2];
               $3_1 = $4_1;
               HEAP32[$3_1 + 1058304 >> 2] = HEAP32[$1_1 + 16 >> 2];
               HEAP32[$3_1 + 1058308 >> 2] = $5_1;
               HEAP32[$3_1 + 1058344 >> 2] = 0;
               HEAP32[$3_1 + 1058348 >> 2] = 0;
               HEAPF64[$3_1 + 1058328 >> 3] = $17_1;
               HEAPF64[$3_1 + 1058320 >> 3] = $19_1;
               HEAPF64[$3_1 + 1058312 >> 3] = $18_1;
               HEAP32[264566] = $9_1 + 1;
               $0_1 = HEAP32[263955] + 1 | 0;
               HEAP32[$3_1 + 1058284 >> 2] = $0_1;
               HEAP32[263955] = $0_1;
               HEAPF64[$3_1 + 1058336 >> 3] = $6_1 < 55.0 ? .5 : $2_1 ? 2.0 : 1.0;
               break block20;
              }
              HEAP8[$1_1 + 415 | 0] = 0;
              HEAP32[$1_1 + 72 >> 2] = 0;
              HEAP32[$1_1 + 76 >> 2] = -1074790400;
              HEAP32[$1_1 + 64 >> 2] = 0;
              HEAP32[$1_1 + 68 >> 2] = 0;
              HEAP8[$1_1 + 408 | 0] = 10;
              HEAP32[$1_1 + 248 >> 2] = 0;
              HEAP32[$1_1 + 252 >> 2] = 0;
              HEAP32[$1_1 + 160 >> 2] = 0;
              HEAP32[$1_1 + 164 >> 2] = 0;
              HEAP8[$1_1 + 429 | 0] = 2;
              HEAP32[$1_1 + 112 >> 2] = 0;
              HEAP32[$1_1 + 116 >> 2] = 1076101120;
              $3_1 = HEAP32[$1_1 + 4 >> 2];
              HEAP32[$1_1 + 184 >> 2] = HEAP32[$1_1 >> 2];
              HEAP32[$1_1 + 188 >> 2] = $3_1;
              $5_1 = HEAP32[$1_1 + 12 >> 2];
              HEAP32[$1_1 + 192 >> 2] = HEAP32[$1_1 + 8 >> 2];
              HEAP32[$1_1 + 196 >> 2] = $5_1;
              $3_1 = HEAP32[$1_1 + 20 >> 2];
              HEAP32[$1_1 + 200 >> 2] = HEAP32[$1_1 + 16 >> 2];
              HEAP32[$1_1 + 204 >> 2] = $3_1;
              $6_1 = Math_sqrt($17_1 + $19_1);
              $6_1 = $6_1 != $6_1 ? .01 : $6_1;
              $6_1 = $6_1 > .01 ? $6_1 : .01;
              HEAPF64[$1_1 + 176 >> 3] = $6_1;
              HEAPF64[$1_1 + 168 >> 3] = -$13 / $6_1;
              HEAPF64[$1_1 + 152 >> 3] = -$11_1 / $6_1;
              $3_1 = 1;
              block27 : {
               if ($8_1 > .2) {
                break block27
               }
               $3_1 = 0;
               if ($8_1 < -.2) {
                break block27
               }
               $3_1 = HEAPU8[$1_1 + 422 | 0] ^ 1;
              }
              HEAP8[$1_1 + 422 | 0] = $3_1;
              block29 : {
               if (!($7 > 1.0e-09)) {
                $12_1 = 0.0;
                $13 = 1.0;
                $11_1 = 0.0;
                break block29;
               }
               $6_1 = 1.0 / $7;
               $13 = $13 * $6_1;
               $12_1 = $12_1 * $6_1;
               $11_1 = $11_1 * $6_1;
              }
              $4_1 = HEAP32[264566];
              if ($4_1 >>> 0 > 63) {
               break block20
              }
              $2_1 = Math_imul($4_1, 80);
              HEAP32[$2_1 + 1058280 >> 2] = $0_1;
              HEAP32[$2_1 + 1058276 >> 2] = $0_1;
              HEAP32[$2_1 + 1058272 >> 2] = 19;
              $5_1 = HEAP32[$1_1 + 4 >> 2];
              HEAP32[$2_1 + 1058288 >> 2] = HEAP32[$1_1 >> 2];
              HEAP32[$2_1 + 1058292 >> 2] = $5_1;
              $3_1 = HEAP32[$1_1 + 12 >> 2];
              HEAP32[$2_1 + 1058296 >> 2] = HEAP32[$1_1 + 8 >> 2];
              HEAP32[$2_1 + 1058300 >> 2] = $3_1;
              $5_1 = HEAP32[$1_1 + 20 >> 2];
              HEAP32[$2_1 + 1058304 >> 2] = HEAP32[$1_1 + 16 >> 2];
              HEAP32[$2_1 + 1058308 >> 2] = $5_1;
              HEAP32[$2_1 + 1058344 >> 2] = 0;
              HEAP32[$2_1 + 1058348 >> 2] = 0;
              HEAP32[$2_1 + 1058336 >> 2] = 0;
              HEAP32[$2_1 + 1058340 >> 2] = 1074266112;
              HEAPF64[$2_1 + 1058328 >> 3] = $13;
              HEAPF64[$2_1 + 1058320 >> 3] = $12_1;
              HEAPF64[$2_1 + 1058312 >> 3] = $11_1;
              HEAP32[264566] = $4_1 + 1;
              $0_1 = HEAP32[263955] + 1 | 0;
              HEAP32[$2_1 + 1058284 >> 2] = $0_1;
              HEAP32[263955] = $0_1;
              break block20;
             }
             HEAPF64[$1_1 + 88 >> 3] = $6_1 + -90.0;
             $3_1 = Math_imul($0_1, 448);
             HEAP8[$3_1 + 1053623 | 0] = 0;
             HEAP32[$3_1 + 1053280 >> 2] = 0;
             HEAP32[$3_1 + 1053284 >> 2] = -1074790400;
             HEAP32[$3_1 + 1053272 >> 2] = 0;
             HEAP32[$3_1 + 1053276 >> 2] = 0;
             HEAP8[$3_1 + 1053616 | 0] = 17;
             HEAP32[$3_1 + 1053456 >> 2] = 0;
             HEAP32[$3_1 + 1053460 >> 2] = 0;
             HEAP8[$3_1 + 1053619 | 0] = 0;
             $5_1 = HEAP32[$3_1 + 1053212 >> 2];
             HEAP32[$3_1 + 1053392 >> 2] = HEAP32[$3_1 + 1053208 >> 2];
             HEAP32[$3_1 + 1053396 >> 2] = $5_1;
             $5_1 = HEAP32[$3_1 + 1053220 >> 2];
             HEAP32[$3_1 + 1053400 >> 2] = HEAP32[$3_1 + 1053216 >> 2];
             HEAP32[$3_1 + 1053404 >> 2] = $5_1;
             $5_1 = HEAP32[$3_1 + 1053228 >> 2];
             HEAP32[$3_1 + 1053408 >> 2] = HEAP32[$3_1 + 1053224 >> 2];
             HEAP32[$3_1 + 1053412 >> 2] = $5_1;
             $16 = HEAP32[264566];
             if ($16 >>> 0 < 64) {
              $4_1 = Math_imul($16, 80);
              $9_1 = $0_1 ^ 1;
              HEAP32[$4_1 + 1058280 >> 2] = $9_1;
              HEAP32[$4_1 + 1058276 >> 2] = $0_1;
              HEAP32[$4_1 + 1058272 >> 2] = 20;
              $3_1 = $3_1 + 1053208 | 0;
              $0_1 = HEAP32[$3_1 >> 2];
              $5_1 = HEAP32[$3_1 + 4 >> 2];
              HEAP32[$4_1 + 1058288 >> 2] = $0_1;
              HEAP32[$4_1 + 1058292 >> 2] = $5_1;
              $5_1 = HEAP32[$3_1 + 12 >> 2];
              HEAP32[$4_1 + 1058296 >> 2] = HEAP32[$3_1 + 8 >> 2];
              HEAP32[$4_1 + 1058300 >> 2] = $5_1;
              $5_1 = HEAP32[$3_1 + 20 >> 2];
              HEAP32[$4_1 + 1058304 >> 2] = HEAP32[$3_1 + 16 >> 2];
              HEAP32[$4_1 + 1058308 >> 2] = $5_1;
              $3_1 = HEAP32[263955] + 1 | 0;
              HEAP32[$4_1 + 1058284 >> 2] = $3_1;
              HEAP32[263955] = $3_1;
              $3_1 = Math_imul($9_1, 448);
              $0_1 = HEAP32[$3_1 + 1053360 >> 2];
              $5_1 = HEAP32[$3_1 + 1053364 >> 2];
              HEAP32[$4_1 + 1058312 >> 2] = $0_1;
              HEAP32[$4_1 + 1058316 >> 2] = $5_1;
              $5_1 = HEAP32[$3_1 + 1053372 >> 2];
              HEAP32[$4_1 + 1058320 >> 2] = HEAP32[$3_1 + 1053368 >> 2];
              HEAP32[$4_1 + 1058324 >> 2] = $5_1;
              $5_1 = HEAP32[$3_1 + 1053380 >> 2];
              HEAP32[$4_1 + 1058328 >> 2] = HEAP32[$3_1 + 1053376 >> 2];
              HEAP32[$4_1 + 1058332 >> 2] = $5_1;
              HEAP32[$4_1 + 1058344 >> 2] = 0;
              HEAP32[$4_1 + 1058348 >> 2] = 0;
              HEAP32[$4_1 + 1058336 >> 2] = 0;
              HEAP32[$4_1 + 1058340 >> 2] = 1072693248;
              HEAP32[264566] = $16 + 1;
             }
             break block20;
            }
            if ($24_1 < 2.5) {
             break block30
            }
           }
           if (($25_1 | 0) == 3 & ($23_1 | 0) != 0) {
            break block32
           }
           if ($7 < 4.6) {
            break block33
           }
           HEAP8[$1_1 + 415 | 0] = 0;
           HEAP32[$1_1 + 72 >> 2] = 0;
           HEAP32[$1_1 + 76 >> 2] = -1074790400;
           HEAP32[$1_1 + 64 >> 2] = 0;
           HEAP32[$1_1 + 68 >> 2] = 0;
           HEAP8[$1_1 + 408 | 0] = 2;
           HEAP32[$1_1 + 248 >> 2] = 0;
           HEAP32[$1_1 + 252 >> 2] = 0;
           $4_1 = HEAP32[264566];
           if ($4_1 >>> 0 >= 64) {
            break block20
           }
           $2_1 = Math_imul($4_1, 80);
           HEAP32[$2_1 + 1058280 >> 2] = $20_1;
           HEAP32[$2_1 + 1058276 >> 2] = $0_1;
           HEAP32[$2_1 + 1058272 >> 2] = 28;
           $3_1 = HEAP32[$1_1 + 4 >> 2];
           HEAP32[$2_1 + 1058288 >> 2] = HEAP32[$1_1 >> 2];
           HEAP32[$2_1 + 1058292 >> 2] = $3_1;
           $5_1 = HEAP32[$1_1 + 12 >> 2];
           HEAP32[$2_1 + 1058296 >> 2] = HEAP32[$1_1 + 8 >> 2];
           HEAP32[$2_1 + 1058300 >> 2] = $5_1;
           $3_1 = HEAP32[$1_1 + 20 >> 2];
           HEAP32[$2_1 + 1058304 >> 2] = HEAP32[$1_1 + 16 >> 2];
           HEAP32[$2_1 + 1058308 >> 2] = $3_1;
           HEAP32[$2_1 + 1058312 >> 2] = 0;
           HEAP32[$2_1 + 1058316 >> 2] = 0;
           HEAP32[$2_1 + 1058320 >> 2] = 0;
           HEAP32[$2_1 + 1058324 >> 2] = 0;
           HEAP32[$2_1 + 1058328 >> 2] = 0;
           HEAP32[$2_1 + 1058332 >> 2] = 0;
           HEAP32[$2_1 + 1058344 >> 2] = 0;
           HEAP32[$2_1 + 1058348 >> 2] = 0;
           HEAPF64[$2_1 + 1058336 >> 3] = $7;
           HEAP32[264566] = $4_1 + 1;
           $0_1 = HEAP32[263955] + 1 | 0;
           HEAP32[$2_1 + 1058284 >> 2] = $0_1;
           HEAP32[263955] = $0_1;
           break block20;
          }
          HEAP8[$1_1 + 408 | 0] = 17;
          HEAP8[$1_1 + 415 | 0] = 0;
          HEAP32[$1_1 + 72 >> 2] = 0;
          HEAP32[$1_1 + 76 >> 2] = -1074790400;
          HEAP32[$1_1 + 64 >> 2] = 0;
          HEAP32[$1_1 + 68 >> 2] = 0;
          HEAP32[$1_1 + 248 >> 2] = 0;
          HEAP32[$1_1 + 252 >> 2] = 0;
          HEAP8[$1_1 + 411 | 0] = 0;
          HEAPF64[$1_1 + 88 >> 3] = $6_1 + -90.0;
          $5_1 = HEAP32[$1_1 + 4 >> 2];
          HEAP32[$1_1 + 184 >> 2] = HEAP32[$1_1 >> 2];
          HEAP32[$1_1 + 188 >> 2] = $5_1;
          $3_1 = HEAP32[$1_1 + 12 >> 2];
          HEAP32[$1_1 + 192 >> 2] = HEAP32[$1_1 + 8 >> 2];
          HEAP32[$1_1 + 196 >> 2] = $3_1;
          $5_1 = HEAP32[$1_1 + 20 >> 2];
          HEAP32[$1_1 + 200 >> 2] = HEAP32[$1_1 + 16 >> 2];
          HEAP32[$1_1 + 204 >> 2] = $5_1;
          $4_1 = HEAP32[264566];
          if ($4_1 >>> 0 > 63) {
           break block20
          }
          $2_1 = Math_imul($4_1, 80);
          HEAP32[$2_1 + 1058280 >> 2] = $20_1;
          HEAP32[$2_1 + 1058276 >> 2] = $0_1;
          HEAP32[$2_1 + 1058272 >> 2] = 20;
          $3_1 = HEAP32[$1_1 + 4 >> 2];
          HEAP32[$2_1 + 1058288 >> 2] = HEAP32[$1_1 >> 2];
          HEAP32[$2_1 + 1058292 >> 2] = $3_1;
          $5_1 = HEAP32[$1_1 + 12 >> 2];
          HEAP32[$2_1 + 1058296 >> 2] = HEAP32[$1_1 + 8 >> 2];
          HEAP32[$2_1 + 1058300 >> 2] = $5_1;
          $3_1 = HEAP32[$1_1 + 20 >> 2];
          HEAP32[$2_1 + 1058304 >> 2] = HEAP32[$1_1 + 16 >> 2];
          HEAP32[$2_1 + 1058308 >> 2] = $3_1;
          $0_1 = $16;
          $3_1 = HEAP32[$0_1 + 152 >> 2];
          $5_1 = HEAP32[$0_1 + 156 >> 2];
          HEAP32[$2_1 + 1058312 >> 2] = $3_1;
          HEAP32[$2_1 + 1058316 >> 2] = $5_1;
          $3_1 = HEAP32[$0_1 + 164 >> 2];
          HEAP32[$2_1 + 1058320 >> 2] = HEAP32[$0_1 + 160 >> 2];
          HEAP32[$2_1 + 1058324 >> 2] = $3_1;
          $5_1 = HEAP32[$0_1 + 172 >> 2];
          HEAP32[$2_1 + 1058328 >> 2] = HEAP32[$0_1 + 168 >> 2];
          HEAP32[$2_1 + 1058332 >> 2] = $5_1;
          $0_1 = HEAP32[263955] + 1 | 0;
          HEAP32[$2_1 + 1058284 >> 2] = $0_1;
          HEAP32[263955] = $0_1;
          HEAP32[$2_1 + 1058344 >> 2] = 0;
          HEAP32[$2_1 + 1058348 >> 2] = 0;
          HEAP32[$2_1 + 1058336 >> 2] = 0;
          HEAP32[$2_1 + 1058340 >> 2] = 1072693248;
          HEAP32[264566] = $4_1 + 1;
          break block20;
         }
         $10($0_1);
         break block20;
        }
        if ($10_1 <= 60.0) {
         break block
        }
        HEAP8[$1_1 + 415 | 0] = 0;
        HEAP32[$1_1 + 72 >> 2] = 0;
        HEAP32[$1_1 + 76 >> 2] = -1074790400;
        HEAP32[$1_1 + 64 >> 2] = 0;
        HEAP32[$1_1 + 68 >> 2] = 0;
        HEAP8[$1_1 + 408 | 0] = 11;
        HEAP32[$1_1 + 248 >> 2] = 0;
        HEAP32[$1_1 + 252 >> 2] = 0;
        HEAP32[$1_1 + 144 >> 2] = 0;
        HEAP32[$1_1 + 148 >> 2] = 1075052544;
        if (($21_1 | 0) != 8) {
         break block20
        }
        HEAP8[$1_1 + 414 | 0] = 0;
        break block20;
       }
       if (!($6_1 <= 45.0)) {
        break block34
       }
       HEAP8[$1_1 + 414 | 0] = 0;
       $4_1 = HEAP32[264566];
       if ($4_1 >>> 0 > 63) {
        break block
       }
       $2_1 = Math_imul($4_1, 80);
       HEAP32[$2_1 + 1058280 >> 2] = $0_1;
       HEAP32[$2_1 + 1058276 >> 2] = $0_1;
       HEAP32[$2_1 + 1058272 >> 2] = 42;
       $3_1 = HEAP32[$1_1 + 4 >> 2];
       HEAP32[$2_1 + 1058288 >> 2] = HEAP32[$1_1 >> 2];
       HEAP32[$2_1 + 1058292 >> 2] = $3_1;
       $5_1 = HEAP32[$1_1 + 12 >> 2];
       HEAP32[$2_1 + 1058296 >> 2] = HEAP32[$1_1 + 8 >> 2];
       HEAP32[$2_1 + 1058300 >> 2] = $5_1;
       $3_1 = HEAP32[$1_1 + 20 >> 2];
       HEAP32[$2_1 + 1058304 >> 2] = HEAP32[$1_1 + 16 >> 2];
       HEAP32[$2_1 + 1058308 >> 2] = $3_1;
       HEAP32[$2_1 + 1058312 >> 2] = 0;
       HEAP32[$2_1 + 1058316 >> 2] = 0;
       HEAP32[$2_1 + 1058320 >> 2] = 0;
       HEAP32[$2_1 + 1058324 >> 2] = 0;
       HEAP32[$2_1 + 1058328 >> 2] = 0;
       HEAP32[$2_1 + 1058332 >> 2] = 0;
       HEAP32[$2_1 + 1058344 >> 2] = 0;
       HEAP32[$2_1 + 1058348 >> 2] = 0;
       HEAPF64[$2_1 + 1058336 >> 3] = $21_1 >>> 0;
       HEAP32[264566] = $4_1 + 1;
       $1_1 = HEAP32[263955] + 1 | 0;
       HEAP32[$2_1 + 1058284 >> 2] = $1_1;
       HEAP32[263955] = $1_1;
      }
      return 0;
     }
     HEAP8[$1_1 + 415 | 0] = 0;
     HEAP32[$1_1 + 72 >> 2] = 0;
     HEAP32[$1_1 + 76 >> 2] = -1074790400;
     HEAP32[$1_1 + 64 >> 2] = 0;
     HEAP32[$1_1 + 68 >> 2] = 0;
     HEAP8[$1_1 + 408 | 0] = 4;
     HEAP32[$1_1 + 248 >> 2] = 0;
     HEAP32[$1_1 + 252 >> 2] = 0;
     HEAP32[$1_1 + 120 >> 2] = 0;
     HEAP32[$1_1 + 124 >> 2] = 0;
     HEAP8[$1_1 + 413 | 0] = 0;
     HEAP8[$1_1 + 414 | 0] = 0;
     HEAP8[$1_1 + 411 | 0] = 0;
     break block20;
    }
    HEAP8[$1_1 + 415 | 0] = 0;
    HEAP32[$1_1 + 72 >> 2] = 0;
    HEAP32[$1_1 + 76 >> 2] = -1074790400;
    HEAP32[$1_1 + 64 >> 2] = 0;
    HEAP32[$1_1 + 68 >> 2] = 0;
    HEAP8[$1_1 + 408 | 0] = 3;
    HEAP8[$1_1 + 410 | 0] = 0;
    break block20;
   }
   HEAP8[$1_1 + 415 | 0] = 0;
   HEAP32[$1_1 + 72 >> 2] = 0;
   HEAP32[$1_1 + 76 >> 2] = -1074790400;
   HEAP32[$1_1 + 64 >> 2] = 0;
   HEAP32[$1_1 + 68 >> 2] = 0;
   HEAP8[$1_1 + 408 | 0] = 7;
   HEAP32[$1_1 + 248 >> 2] = 0;
   HEAP32[$1_1 + 252 >> 2] = 0;
   HEAPF64[$1_1 + 88 >> 3] = $6_1 + -45.0;
   HEAP8[$1_1 + 422 | 0] = HEAPU8[$1_1 + 422 | 0] ^ 1;
  }
  HEAP8[$1_1 + 414 | 0] = 0;
  return 1;
 }
 
 function $9($0_1) {
  var $1_1 = 0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7 = 0, $8_1 = 0.0, $9_1 = 0.0, $10_1 = 0.0, $11_1 = 0, $12_1 = 0.0, $13 = 0.0, $14_1 = 0.0, $15_1 = 0, $16 = 0, $17_1 = 0, $18_1 = 0.0;
  $5_1 = Math_imul($0_1, 448);
  $1_1 = $5_1 + 1053208 | 0;
  $11_1 = $0_1 ^ 1;
  $16 = Math_imul($11_1, 24) + 1055840 | 0;
  $4_1 = Math_imul($11_1, 448) + 1053208 | 0;
  $17_1 = $11_1 << 3;
  $7 = HEAPF64[$17_1 + 1055824 >> 3] > 0.0 ? $16 : $4_1;
  $2_1 = HEAPF64[$7 >> 3] - HEAPF64[$5_1 + 1053208 >> 3];
  $8_1 = HEAPF64[$7 + 16 >> 3] - HEAPF64[$5_1 + 1053224 >> 3];
  $9_1 = Math_sqrt($2_1 * $2_1 + $8_1 * $8_1);
  block1 : {
   if ($9_1 > .5) {
    $12_1 = $8_1 / $9_1;
    $13 = $2_1 / $9_1;
    break block1;
   }
   $2_1 = HEAPF64[$1_1 + 48 >> 3];
   $12_1 = $91($2_1);
   $13 = $95($2_1);
  }
  $9_1 = $12_1 * 2.4 + HEAPF64[$4_1 + 16 >> 3];
  $8_1 = HEAPF64[$4_1 + 8 >> 3] + 0.0;
  $14_1 = $13 * 2.4 + HEAPF64[$4_1 >> 3];
  $7 = HEAP32[264566];
  if ($7 >>> 0 <= 63) {
   $5_1 = Math_imul($7, 80);
   HEAP32[$5_1 + 1058280 >> 2] = $11_1;
   HEAP32[$5_1 + 1058276 >> 2] = $0_1;
   HEAP32[$5_1 + 1058272 >> 2] = 20;
   $15_1 = HEAP32[$1_1 + 4 >> 2];
   $3_1 = $5_1;
   HEAP32[$3_1 + 1058288 >> 2] = HEAP32[$1_1 >> 2];
   HEAP32[$3_1 + 1058292 >> 2] = $15_1;
   $3_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$5_1 + 1058296 >> 2] = HEAP32[$1_1 + 8 >> 2];
   HEAP32[$5_1 + 1058300 >> 2] = $3_1;
   $15_1 = HEAP32[$1_1 + 20 >> 2];
   $3_1 = $5_1;
   HEAP32[$3_1 + 1058304 >> 2] = HEAP32[$1_1 + 16 >> 2];
   HEAP32[$3_1 + 1058308 >> 2] = $15_1;
   HEAP32[$3_1 + 1058336 >> 2] = 0;
   HEAP32[$3_1 + 1058340 >> 2] = 0;
   HEAPF64[$3_1 + 1058328 >> 3] = $12_1;
   HEAP32[$3_1 + 1058320 >> 2] = 0;
   HEAP32[$3_1 + 1058324 >> 2] = 0;
   HEAPF64[$3_1 + 1058312 >> 3] = $13;
   HEAP32[$3_1 + 1058344 >> 2] = 0;
   HEAP32[$3_1 + 1058348 >> 2] = 0;
   HEAP32[264566] = $7 + 1;
   $7 = HEAP32[263955] + 1 | 0;
   HEAP32[$3_1 + 1058284 >> 2] = $7;
   HEAP32[263955] = $7;
  }
  $5_1 = $17_1 + 1055824 | 0;
  HEAPF64[$1_1 + 16 >> 3] = $9_1;
  HEAPF64[$1_1 + 8 >> 3] = $8_1;
  HEAPF64[$1_1 >> 3] = $14_1;
  $2_1 = $2($14_1, $9_1);
  HEAP32[$1_1 + 24 >> 2] = 0;
  HEAP32[$1_1 + 28 >> 2] = 0;
  HEAP32[$1_1 + 32 >> 2] = 0;
  HEAP32[$1_1 + 36 >> 2] = 0;
  HEAP32[$1_1 + 40 >> 2] = 0;
  HEAP32[$1_1 + 44 >> 2] = 0;
  $6_1 = $8_1 != $8_1 ? $2_1 : $8_1;
  $2_1 = $2_1 != $2_1 ? $6_1 : $2_1;
  $2_1 = $2_1 < $6_1 ? $6_1 : $2_1;
  HEAPF64[$1_1 + 8 >> 3] = $2_1;
  if ($2_1 - $2(HEAPF64[$1_1 >> 3], HEAPF64[$1_1 + 16 >> 3]) > 4.0) {
   HEAP8[$1_1 + 428 | 0] = 1
  }
  HEAP8[$1_1 + 415 | 0] = 0;
  HEAP32[$1_1 + 72 >> 2] = 0;
  HEAP32[$1_1 + 76 >> 2] = -1074790400;
  HEAP32[$1_1 + 64 >> 2] = 0;
  HEAP32[$1_1 + 68 >> 2] = 0;
  HEAP8[$1_1 + 408 | 0] = 1;
  HEAP32[$1_1 + 248 >> 2] = 0;
  HEAP32[$1_1 + 252 >> 2] = 0;
  $3_1 = $4_1;
  HEAP32[$3_1 + 400 >> 2] = 0;
  HEAP32[$3_1 + 404 >> 2] = 1077805056;
  HEAP32[$1_1 + 264 >> 2] = 0;
  HEAP32[$1_1 + 268 >> 2] = 0;
  HEAP32[$1_1 + 112 >> 2] = 0;
  HEAP32[$1_1 + 116 >> 2] = 1076625408;
  $4_1 = HEAPF64[$5_1 >> 3] > 0.0 ? $16 : $3_1;
  $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$1_1 >> 3];
  $6_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$1_1 + 8 >> 3];
  $10_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$1_1 + 16 >> 3];
  $18_1 = Math_sqrt($2_1 * $2_1 + $6_1 * $6_1 + $10_1 * $10_1);
  if (!($18_1 < .4)) {
   $2_1 = $98($2_1, $10_1);
   $10_1 = HEAPF64[$1_1 + 48 >> 3];
   $2_1 = $2_1 - $10_1;
   if ($2_1 > 3.14159265) {
    while (1) {
     $2_1 = $2_1 + -6.2831853;
     if ($2_1 > 3.14159265) {
      continue
     }
     break;
    }
   }
   if ($2_1 < -3.14159265) {
    while (1) {
     $2_1 = $2_1 + 6.2831853;
     if ($2_1 < -3.14159265) {
      continue
     }
     break;
    }
   }
   HEAPF64[$1_1 + 48 >> 3] = $10_1 + $2_1;
   $2_1 = $96($6_1 / $18_1);
   $6_1 = HEAPF64[$1_1 + 56 >> 3];
   HEAPF64[$1_1 + 56 >> 3] = $6_1 + ($2_1 - $6_1);
  }
  $4_1 = HEAP32[264566];
  if ($4_1 >>> 0 < 64) {
   $1_1 = Math_imul($4_1, 80);
   HEAP32[$1_1 + 1058344 >> 2] = 0;
   HEAP32[$1_1 + 1058348 >> 2] = 0;
   HEAP32[$1_1 + 1058336 >> 2] = 0;
   HEAP32[$1_1 + 1058340 >> 2] = 1073741824;
   HEAPF64[$1_1 + 1058328 >> 3] = $12_1;
   HEAP32[$1_1 + 1058320 >> 2] = 0;
   HEAP32[$1_1 + 1058324 >> 2] = 0;
   HEAPF64[$1_1 + 1058312 >> 3] = $13;
   HEAPF64[$1_1 + 1058304 >> 3] = $9_1;
   HEAPF64[$1_1 + 1058296 >> 3] = $8_1;
   HEAPF64[$1_1 + 1058288 >> 3] = $14_1;
   HEAP32[$1_1 + 1058280 >> 2] = $11_1;
   HEAP32[$1_1 + 1058276 >> 2] = $0_1;
   HEAP32[$1_1 + 1058272 >> 2] = 20;
   HEAP32[264566] = $4_1 + 1;
   $4_1 = HEAP32[263955] + 1 | 0;
   HEAP32[$1_1 + 1058284 >> 2] = $4_1;
   HEAP32[263955] = $4_1;
  }
 }
 
 function $10($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7 = 0.0, $8_1 = 0, $9_1 = 0.0;
  HEAP32[263958] = 0;
  HEAP32[263959] = 0;
  HEAP32[263956] = 0;
  HEAP32[263957] = 0;
  HEAP8[1055816] = 0;
  HEAP8[1055632] = 0;
  HEAP8[1055568] = 0;
  HEAP8[1055504] = 0;
  HEAP8[1055440] = 0;
  HEAP8[1055376] = 0;
  HEAP8[1055312] = 0;
  HEAP8[1055248] = 0;
  HEAP8[1055184] = 0;
  HEAP8[1055120] = 0;
  HEAP8[1055056] = 0;
  HEAP8[1054992] = 0;
  HEAP8[1054928] = 0;
  HEAP8[1054864] = 0;
  HEAP8[1054800] = 0;
  HEAP8[1054736] = 0;
  HEAP8[1054672] = 0;
  HEAP8[1054608] = 0;
  HEAP8[1054544] = 0;
  HEAP8[1054480] = 0;
  HEAP8[1054416] = 0;
  HEAP8[1054352] = 0;
  HEAP8[1054288] = 0;
  HEAP8[1054224] = 0;
  HEAP8[1054160] = 0;
  $6_1 = Math_imul($0_1, 448);
  $2_1 = $6_1 + 1053208 | 0;
  $8_1 = $0_1 ^ 1;
  $3_1 = Math_imul($8_1, 448) + 1053208 | 0;
  $1_1 = HEAPF64[($8_1 << 3) + 1055824 >> 3] > 0.0 ? Math_imul($8_1, 24) + 1055840 | 0 : $3_1;
  $5_1 = HEAPF64[$1_1 >> 3] - HEAPF64[$6_1 + 1053208 >> 3];
  $7 = HEAPF64[$1_1 + 16 >> 3] - HEAPF64[$6_1 + 1053224 >> 3];
  $9_1 = Math_sqrt($5_1 * $5_1 + $7 * $7);
  block1 : {
   if ($9_1 > .5) {
    $7 = $7 / $9_1;
    $5_1 = $5_1 / $9_1;
    break block1;
   }
   $5_1 = HEAPF64[$2_1 + 48 >> 3];
   $7 = $91($5_1);
   $5_1 = $95($5_1);
  }
  HEAPF64[131988] = $7;
  HEAP32[263974] = 0;
  HEAP32[263975] = 0;
  HEAPF64[131986] = $5_1;
  $1_1 = $2_1;
  HEAP32[$1_1 + 128 >> 2] = 0;
  HEAP32[$1_1 + 132 >> 2] = 0;
  HEAP32[$1_1 + 96 >> 2] = 0;
  HEAP32[$1_1 + 100 >> 2] = 0;
  HEAP32[$1_1 + 136 >> 2] = 0;
  HEAP32[$1_1 + 140 >> 2] = 0;
  $1_1 = $3_1;
  HEAP32[$1_1 + 128 >> 2] = 0;
  HEAP32[$1_1 + 132 >> 2] = 0;
  HEAP32[$1_1 + 136 >> 2] = 0;
  HEAP32[$1_1 + 140 >> 2] = 0;
  HEAP8[$2_1 + 408 | 0] = 18;
  HEAP8[$2_1 + 415 | 0] = 0;
  $1_1 = $2_1;
  HEAP32[$1_1 + 72 >> 2] = 0;
  HEAP32[$1_1 + 76 >> 2] = -1074790400;
  HEAP32[$1_1 + 64 >> 2] = 0;
  HEAP32[$1_1 + 68 >> 2] = 0;
  HEAP32[$1_1 + 248 >> 2] = 0;
  HEAP32[$1_1 + 252 >> 2] = 0;
  HEAP8[$3_1 + 408 | 0] = 23;
  HEAP8[$3_1 + 415 | 0] = 0;
  $1_1 = $3_1;
  HEAP32[$1_1 + 72 >> 2] = 0;
  HEAP32[$1_1 + 76 >> 2] = -1074790400;
  HEAP32[$1_1 + 64 >> 2] = 0;
  HEAP32[$1_1 + 68 >> 2] = 0;
  HEAP32[$1_1 + 248 >> 2] = 0;
  HEAP32[$1_1 + 252 >> 2] = 0;
  $1_1 = $2_1;
  HEAP32[$1_1 + 40 >> 2] = 0;
  HEAP32[$1_1 + 44 >> 2] = 0;
  HEAP32[$1_1 + 32 >> 2] = 0;
  HEAP32[$1_1 + 36 >> 2] = 0;
  HEAP32[$1_1 + 24 >> 2] = 0;
  HEAP32[$1_1 + 28 >> 2] = 0;
  $1_1 = $3_1;
  HEAP32[$1_1 + 24 >> 2] = 0;
  HEAP32[$1_1 + 28 >> 2] = 0;
  HEAP32[$1_1 + 32 >> 2] = 0;
  HEAP32[$1_1 + 36 >> 2] = 0;
  HEAP32[$1_1 + 40 >> 2] = 0;
  HEAP32[$1_1 + 44 >> 2] = 0;
  HEAP8[1055769] = $0_1;
  HEAP8[1055768] = 1;
  HEAP32[263940] = 0;
  HEAP32[263941] = 0;
  $1_1 = HEAP32[$2_1 + 4 >> 2];
  HEAP32[263934] = HEAP32[$2_1 >> 2];
  HEAP32[263935] = $1_1;
  $4_1 = HEAP32[$2_1 + 12 >> 2];
  HEAP32[263936] = HEAP32[$2_1 + 8 >> 2];
  HEAP32[263937] = $4_1;
  $1_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[263938] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[263939] = $1_1;
  $4_1 = HEAP32[$3_1 + 4 >> 2];
  HEAP32[263946] = HEAP32[$3_1 >> 2];
  HEAP32[263947] = $4_1;
  $1_1 = HEAP32[$3_1 + 12 >> 2];
  HEAP32[263948] = HEAP32[$3_1 + 8 >> 2];
  HEAP32[263949] = $1_1;
  $4_1 = HEAP32[$3_1 + 20 >> 2];
  HEAP32[263950] = HEAP32[$3_1 + 16 >> 2];
  HEAP32[263951] = $4_1;
  HEAP32[263944] = 0;
  HEAP32[263945] = 0;
  HEAP32[263914] = 0;
  HEAP32[263915] = 0;
  HEAP32[263912] = 0;
  HEAP32[263913] = 1072693248;
  $1_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[263982] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[263983] = $1_1;
  $4_1 = HEAP32[$2_1 + 12 >> 2];
  HEAP32[263980] = HEAP32[$2_1 + 8 >> 2];
  HEAP32[263981] = $4_1;
  $1_1 = HEAP32[$2_1 + 4 >> 2];
  HEAP32[263978] = HEAP32[$2_1 >> 2];
  HEAP32[263979] = $1_1;
  HEAP8[1055936] = 0;
  $6_1 = HEAP32[264566];
  if ($6_1 >>> 0 < 64) {
   $3_1 = Math_imul($6_1, 80);
   HEAP32[$3_1 + 1058280 >> 2] = $8_1;
   HEAP32[$3_1 + 1058276 >> 2] = $0_1;
   HEAP32[$3_1 + 1058272 >> 2] = 22;
   $4_1 = HEAP32[$2_1 + 4 >> 2];
   $1_1 = $3_1;
   HEAP32[$1_1 + 1058288 >> 2] = HEAP32[$2_1 >> 2];
   HEAP32[$1_1 + 1058292 >> 2] = $4_1;
   $1_1 = HEAP32[$2_1 + 12 >> 2];
   HEAP32[$3_1 + 1058296 >> 2] = HEAP32[$2_1 + 8 >> 2];
   HEAP32[$3_1 + 1058300 >> 2] = $1_1;
   $4_1 = HEAP32[$2_1 + 20 >> 2];
   $1_1 = $3_1;
   HEAP32[$1_1 + 1058304 >> 2] = HEAP32[$2_1 + 16 >> 2];
   HEAP32[$1_1 + 1058308 >> 2] = $4_1;
   HEAP32[$1_1 + 1058336 >> 2] = 0;
   HEAP32[$1_1 + 1058340 >> 2] = 1072693248;
   HEAPF64[$1_1 + 1058328 >> 3] = $7;
   HEAP32[$1_1 + 1058320 >> 2] = 0;
   HEAP32[$1_1 + 1058324 >> 2] = 0;
   HEAPF64[$1_1 + 1058312 >> 3] = $5_1;
   $0_1 = HEAP32[263955] + 1 | 0;
   HEAP32[263955] = $0_1;
   HEAP32[$1_1 + 1058284 >> 2] = $0_1;
   HEAPF64[$1_1 + 1058344 >> 3] = HEAPU8[$2_1 + 409 | 0];
   HEAP32[264566] = $6_1 + 1;
  }
 }
 
 function $11($0_1) {
  var $1_1 = 0.0, $2_1 = 0.0, $3_1 = 0;
  $1_1 = +($0_1 << 8 >> 24) / 127.0;
  $2_1 = +($0_1 >> 24) / 127.0;
  if (!($1_1 * $1_1 + $2_1 * $2_1 < .16)) {
   if (!(Math_abs($2_1) >= Math_abs($1_1))) {
    return $1_1 < 0.0 ? 3 : 4
   }
   $3_1 = $2_1 > 0.0 ? 1 : 2;
  }
  return $3_1;
 }
 
 function $12($0_1) {
  var $1_1 = 0;
  $1_1 = Math_imul($0_1, 448);
  $0_1 = $1_1 + 1053208 | 0;
  if (HEAPF64[$1_1 + 1053216 >> 3] - $2(HEAPF64[$1_1 + 1053208 >> 3], HEAPF64[$1_1 + 1053224 >> 3]) > 4.0) {
   HEAP8[$0_1 + 428 | 0] = 1
  }
  HEAP8[$0_1 + 415 | 0] = 0;
  HEAP32[$0_1 + 72 >> 2] = 0;
  HEAP32[$0_1 + 76 >> 2] = -1074790400;
  HEAP32[$0_1 + 64 >> 2] = 0;
  HEAP32[$0_1 + 68 >> 2] = 0;
  HEAP8[$0_1 + 408 | 0] = 1;
  HEAP32[$0_1 + 248 >> 2] = 0;
  HEAP32[$0_1 + 252 >> 2] = 0;
 }
 
 function $14($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0, $4_1 = 0.0, $5_1 = 0.0, $6_1 = 0.0;
  $3_1 = $0_1 ^ 1;
  $3_1 = HEAPF64[($3_1 << 3) + 1055824 >> 3] > 0.0 ? Math_imul($3_1, 24) + 1055840 | 0 : Math_imul($3_1, 448) + 1053208 | 0;
  $0_1 = Math_imul($0_1, 448);
  $2_1 = HEAPF64[$3_1 >> 3] - HEAPF64[$0_1 + 1053208 >> 3];
  $4_1 = HEAPF64[$3_1 + 8 >> 3] - HEAPF64[$0_1 + 1053216 >> 3];
  $5_1 = HEAPF64[$3_1 + 16 >> 3] - HEAPF64[$0_1 + 1053224 >> 3];
  $6_1 = Math_sqrt($2_1 * $2_1 + $4_1 * $4_1 + $5_1 * $5_1);
  if (!($6_1 < .4)) {
   $2_1 = $98($2_1, $5_1);
   $0_1 = $0_1 + 1053208 | 0;
   $5_1 = HEAPF64[$0_1 + 48 >> 3];
   $2_1 = $2_1 - $5_1;
   if ($2_1 > 3.14159265) {
    while (1) {
     $2_1 = $2_1 + -6.2831853;
     if ($2_1 > 3.14159265) {
      continue
     }
     break;
    }
   }
   if ($2_1 < -3.14159265) {
    while (1) {
     $2_1 = $2_1 + 6.2831853;
     if ($2_1 < -3.14159265) {
      continue
     }
     break;
    }
   }
   HEAPF64[$0_1 + 48 >> 3] = $5_1 + $1_1 * $2_1;
   $2_1 = $96($4_1 / $6_1);
   $4_1 = HEAPF64[$0_1 + 56 >> 3];
   HEAPF64[$0_1 + 56 >> 3] = $4_1 + $1_1 * ($2_1 - $4_1);
  }
 }
 
 function $15($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0, $7 = 0.0, $8_1 = 0.0, $9_1 = 0.0;
  $3_1 = global$0 - 96 | 0;
  global$0 = $3_1;
  $5_1 = Math_imul($1_1, 448);
  $4_1 = HEAPF64[$5_1 + 1053472 >> 3];
  HEAP32[$3_1 + 24 >> 2] = -343597384;
  HEAP32[$3_1 + 28 >> 2] = 1073133649;
  HEAP32[$3_1 + 16 >> 2] = 1202590843;
  HEAP32[$3_1 + 20 >> 2] = 1072986849;
  HEAP32[$3_1 + 8 >> 2] = 0;
  HEAP32[$3_1 + 12 >> 2] = 1072693248;
  HEAP32[$3_1 >> 2] = -1546188227;
  HEAP32[$3_1 + 4 >> 2] = 1072315760;
  block2 : {
   block1 : {
    if ($0_1 >>> 0 <= 1) {
     $1_1 = Math_imul($0_1, 448);
     $6_1 = HEAPU8[$1_1 + 1053627 | 0];
     $7 = HEAPF64[(($6_1 >>> 0 >= 3 ? 3 : $6_1) << 3) + $3_1 >> 3];
     HEAP32[$3_1 + 64 >> 2] = -343597384;
     HEAP32[$3_1 + 68 >> 2] = 1072871505;
     HEAP32[$3_1 + 56 >> 2] = -343597384;
     HEAP32[$3_1 + 60 >> 2] = 1072609361;
     HEAP32[$3_1 + 48 >> 2] = 687194767;
     HEAP32[$3_1 + 52 >> 2] = 1073123164;
     HEAP32[$3_1 + 40 >> 2] = -858993459;
     HEAP32[$3_1 + 44 >> 2] = 1071959244;
     HEAP32[$3_1 + 32 >> 2] = 1717986918;
     HEAP32[$3_1 + 36 >> 2] = 1073112678;
     $8_1 = HEAPF64[($3_1 + 32 | 0) + (HEAPU8[$1_1 + 1053617 | 0] % 5 << 3) >> 3];
     HEAP32[$3_1 + 88 >> 2] = 515396076;
     HEAP32[$3_1 + 92 >> 2] = 1072819077;
     HEAP32[$3_1 + 80 >> 2] = 0;
     HEAP32[$3_1 + 84 >> 2] = 1072955392;
     HEAP32[$3_1 + 72 >> 2] = 0;
     HEAP32[$3_1 + 76 >> 2] = 1072693248;
     $0_1 = HEAPU8[$1_1 + 1053632 | 0];
     if ($0_1 >>> 0 >= 3) {
      break block1
     }
     $9_1 = HEAPF64[($3_1 + 72 | 0) + ($0_1 << 3) >> 3];
     HEAP32[$3_1 + 48 >> 2] = 1546188227;
     HEAP32[$3_1 + 52 >> 2] = 1072546447;
     HEAP32[$3_1 + 40 >> 2] = -1202590843;
     HEAP32[$3_1 + 44 >> 2] = 1072399646;
     HEAP32[$3_1 + 32 >> 2] = 0;
     HEAP32[$3_1 + 36 >> 2] = 1072693248;
     $0_1 = $5_1 + 1053208 | 0;
     $5_1 = HEAPU8[$0_1 + 424 | 0];
     if ($5_1 >>> 0 < 3) {
      break block2
     }
     $1($5_1, 3, 1048904);
     wasm2js_trap();
    }
    $1($0_1, 2, 1048872);
    wasm2js_trap();
   }
   $1($0_1, 3, 1048888);
   wasm2js_trap();
  }
  $2_1 = $2_1 * (1.0 / ($4_1 * .35 + 1.0)) * ($7 * .56 * $8_1 * $9_1) * HEAPF64[($3_1 + 32 | 0) + ($5_1 << 3) >> 3];
  $1_1 = $1_1 + 1053208 | 0;
  $4_1 = ($6_1 ? 1.2 : 1.05) * $2_1 + HEAPF64[$1_1 + 96 >> 3];
  $4_1 = $4_1 != $4_1 ? 1.0e3 : $4_1;
  HEAPF64[$1_1 + 96 >> 3] = $4_1 < 1.0e3 ? $4_1 : 1.0e3;
  HEAPF64[$0_1 + 80 >> 3] = HEAPF64[$0_1 + 80 >> 3] - $2_1;
  $4_1 = $2_1 * .5 + HEAPF64[$1_1 + 88 >> 3];
  $4_1 = $4_1 != $4_1 ? 1.0e3 : $4_1;
  HEAPF64[$1_1 + 88 >> 3] = $4_1 < 1.0e3 ? $4_1 : 1.0e3;
  $2_1 = $2_1 + HEAPF64[$0_1 + 96 >> 3];
  $2_1 = $2_1 != $2_1 ? 1.0e3 : $2_1;
  HEAPF64[$0_1 + 96 >> 3] = $2_1 < 1.0e3 ? $2_1 : 1.0e3;
  global$0 = $3_1 + 96 | 0;
 }
 
 function $17($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0.0, $4_1 = 0, $5_1 = 0.0;
  $4_1 = $1_1 ^ 1;
  $4_1 = HEAPF64[($4_1 << 3) + 1055824 >> 3] > 0.0 ? Math_imul($4_1, 24) + 1055840 | 0 : Math_imul($4_1, 448) + 1053208 | 0;
  $1_1 = Math_imul($1_1, 448);
  $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$1_1 + 1053208 >> 3];
  $3_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$1_1 + 1053224 >> 3];
  $5_1 = Math_sqrt($2_1 * $2_1 + $3_1 * $3_1);
  block1 : {
   if ($5_1 > .5) {
    $3_1 = $3_1 / $5_1;
    $2_1 = $2_1 / $5_1;
    break block1;
   }
   $2_1 = HEAPF64[($1_1 + 1053208 | 0) + 48 >> 3];
   $3_1 = $91($2_1);
   $2_1 = $95($2_1);
  }
  HEAPF64[$0_1 + 40 >> 3] = $2_1;
  HEAP32[$0_1 + 32 >> 2] = 0;
  HEAP32[$0_1 + 36 >> 2] = 0;
  HEAPF64[$0_1 + 16 >> 3] = $3_1;
  HEAP32[$0_1 + 8 >> 2] = 0;
  HEAP32[$0_1 + 12 >> 2] = 0;
  HEAPF64[$0_1 >> 3] = $2_1;
  HEAPF64[$0_1 + 24 >> 3] = -$3_1;
 }
 
 function $18($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0.0, $7 = 0.0, $8_1 = 0;
  $2_1 = Math_imul($0_1, 448);
  $5_1 = HEAPF64[$2_1 + 1053208 >> 3];
  $6_1 = HEAPF64[$2_1 + 1053224 >> 3];
  $7 = $2($5_1, $6_1);
  HEAP32[$2_1 + 1053232 >> 2] = 0;
  HEAP32[$2_1 + 1053236 >> 2] = 0;
  HEAPF64[$2_1 + 1053216 >> 3] = $7;
  HEAP32[$2_1 + 1053240 >> 2] = 0;
  HEAP32[$2_1 + 1053244 >> 2] = 0;
  HEAP32[$2_1 + 1053248 >> 2] = 0;
  HEAP32[$2_1 + 1053252 >> 2] = 0;
  HEAP8[$2_1 + 1053636 | 0] = 0;
  HEAP8[$2_1 + 1053625 | 0] = 1;
  HEAP8[$2_1 + 1053626 | 0] = 0;
  $3_1 = $2_1 + 1053208 | 0;
  $2_1 = $3($5_1, $6_1) & 255;
  if ($2_1) {
   HEAP32[$3_1 + 280 >> 2] = 0;
   HEAP32[$3_1 + 284 >> 2] = 1072693248;
   $8_1 = ($2_1 | 0) == 1 ? 6 : ($2_1 | 0) == 2 ? 8 : 5;
  } else {
   $8_1 = 5
  }
  $4_1 = HEAP32[264566];
  if ($4_1 >>> 0 < 64) {
   $2_1 = Math_imul($4_1, 80);
   HEAP32[$2_1 + 1058344 >> 2] = 0;
   HEAP32[$2_1 + 1058348 >> 2] = 1072693248;
   HEAPF64[$2_1 + 1058336 >> 3] = $1_1;
   HEAP32[$2_1 + 1058328 >> 2] = 0;
   HEAP32[$2_1 + 1058332 >> 2] = 0;
   HEAP32[$2_1 + 1058320 >> 2] = 0;
   HEAP32[$2_1 + 1058324 >> 2] = -1074790400;
   HEAP32[$2_1 + 1058312 >> 2] = 0;
   HEAP32[$2_1 + 1058316 >> 2] = 0;
   HEAPF64[$2_1 + 1058304 >> 3] = $6_1;
   HEAPF64[$2_1 + 1058296 >> 3] = $7;
   HEAPF64[$2_1 + 1058288 >> 3] = $5_1;
   HEAP32[$2_1 + 1058280 >> 2] = $0_1;
   HEAP32[$2_1 + 1058276 >> 2] = $0_1 ^ 1;
   HEAP32[$2_1 + 1058272 >> 2] = $8_1;
   HEAP32[264566] = $4_1 + 1;
   $4_1 = HEAP32[263955] + 1 | 0;
   HEAP32[$2_1 + 1058284 >> 2] = $4_1;
   HEAP32[263955] = $4_1;
  }
  $2_1 = HEAPU8[$3_1 + 430 | 0];
  block3 : {
   if (!($1_1 > 1.6)) {
    break block3
   }
   if ($2_1 & 255) {
    break block3
   }
   $2_1 = 0;
   $3_1 = 0;
   HEAP32[$3_1 + 1055664 >> 2] = -1717986918;
   HEAP32[$3_1 + 1055668 >> 2] = 1069128089;
   HEAP32[0 + 1055656 >> 2] = 0;
   HEAP32[$3_1 + 1055660 >> 2] = 1075838976;
   HEAP32[0 + 1055672 >> 2] = 1889785610;
   HEAP32[$3_1 + 1055676 >> 2] = 1070008893;
   HEAP32[0 + 1055648 >> 2] = -1717986918;
   HEAP32[$3_1 + 1055652 >> 2] = 1069128089;
  }
  $5($0_1, ($2_1 & 255) != 1);
 }
 
 function $19($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = Math_imul($0_1, 448);
  HEAP8[$3_1 + 1053623 | 0] = 0;
  HEAP32[$3_1 + 1053280 >> 2] = 0;
  HEAP32[$3_1 + 1053284 >> 2] = -1074790400;
  HEAP32[$3_1 + 1053272 >> 2] = 0;
  HEAP32[$3_1 + 1053276 >> 2] = 0;
  HEAP8[$3_1 + 1053616 | 0] = 22;
  HEAP32[$3_1 + 1053456 >> 2] = 0;
  HEAP32[$3_1 + 1053460 >> 2] = 0;
  HEAP32[$3_1 + 1053352 >> 2] = 0;
  HEAP32[$3_1 + 1053356 >> 2] = 0;
  HEAP32[$3_1 + 1053312 >> 2] = 0;
  HEAP32[$3_1 + 1053316 >> 2] = 1082081280;
  HEAPF64[$3_1 + 1053248 >> 3] = HEAPF64[$2_1 + 16 >> 3] * 9.0;
  HEAPF64[$3_1 + 1053240 >> 3] = HEAPF64[$2_1 + 8 >> 3] * 9.0;
  HEAPF64[$3_1 + 1053232 >> 3] = HEAPF64[$2_1 >> 3] * 9.0;
  $4_1 = HEAP32[264566];
  if ($4_1 >>> 0 < 64) {
   $3_1 = Math_imul($4_1, 80);
   HEAP32[$3_1 + 1058280 >> 2] = $0_1;
   HEAP32[$3_1 + 1058276 >> 2] = $0_1 ^ 1;
   HEAP32[$3_1 + 1058272 >> 2] = 18;
   $0_1 = HEAP32[$1_1 + 4 >> 2];
   HEAP32[$3_1 + 1058288 >> 2] = HEAP32[$1_1 >> 2];
   HEAP32[$3_1 + 1058292 >> 2] = $0_1;
   $0_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$3_1 + 1058296 >> 2] = HEAP32[$1_1 + 8 >> 2];
   HEAP32[$3_1 + 1058300 >> 2] = $0_1;
   $0_1 = HEAP32[$1_1 + 20 >> 2];
   HEAP32[$3_1 + 1058304 >> 2] = HEAP32[$1_1 + 16 >> 2];
   HEAP32[$3_1 + 1058308 >> 2] = $0_1;
   $1_1 = $2_1;
   $2_1 = HEAP32[$1_1 >> 2];
   $0_1 = HEAP32[$1_1 + 4 >> 2];
   HEAP32[$3_1 + 1058312 >> 2] = $2_1;
   HEAP32[$3_1 + 1058316 >> 2] = $0_1;
   $0_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$3_1 + 1058320 >> 2] = HEAP32[$1_1 + 8 >> 2];
   HEAP32[$3_1 + 1058324 >> 2] = $0_1;
   $0_1 = HEAP32[$1_1 + 20 >> 2];
   HEAP32[$3_1 + 1058328 >> 2] = HEAP32[$1_1 + 16 >> 2];
   HEAP32[$3_1 + 1058332 >> 2] = $0_1;
   $2_1 = HEAP32[263955] + 1 | 0;
   HEAP32[$3_1 + 1058284 >> 2] = $2_1;
   HEAP32[263955] = $2_1;
   HEAP32[$3_1 + 1058344 >> 2] = 0;
   HEAP32[$3_1 + 1058348 >> 2] = 0;
   HEAP32[$3_1 + 1058336 >> 2] = 0;
   HEAP32[$3_1 + 1058340 >> 2] = 1072693248;
   HEAP32[264566] = $4_1 + 1;
  }
 }
 
 function $20($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7 = 0, $8_1 = 0, $9_1 = 0.0;
  $7 = Math_imul($0_1, 448);
  $4_1 = $7;
  HEAP32[$4_1 + 1053456 >> 2] = 0;
  HEAP32[$4_1 + 1053460 >> 2] = 0;
  HEAP32[$4_1 + 1053280 >> 2] = 0;
  HEAP32[$4_1 + 1053284 >> 2] = -1074790400;
  HEAP32[$4_1 + 1053272 >> 2] = 0;
  HEAP32[$4_1 + 1053276 >> 2] = 0;
  HEAP8[$4_1 + 1053623 | 0] = 0;
  $5_1 = Math_imul($1_1, 448);
  $8_1 = HEAPU8[$5_1 + 1053616 | 0];
  HEAP8[$4_1 + 1053616 | 0] = 12;
  HEAP32[$4_1 + 1053464 >> 2] = 0;
  HEAP32[$4_1 + 1053468 >> 2] = 1079558144;
  $4_1 = $5_1;
  HEAP32[$4_1 + 1053456 >> 2] = 0;
  HEAP32[$4_1 + 1053460 >> 2] = 0;
  HEAP32[$4_1 + 1053280 >> 2] = 0;
  HEAP32[$4_1 + 1053284 >> 2] = -1074790400;
  HEAP32[$4_1 + 1053272 >> 2] = 0;
  HEAP32[$4_1 + 1053276 >> 2] = 0;
  HEAP8[$4_1 + 1053623 | 0] = 0;
  HEAP8[$4_1 + 1053616 | 0] = 22;
  HEAPF64[$4_1 + 1053352 >> 3] = ($8_1 | 0) == 3 ? 16.0 : 0.0;
  $6_1 = HEAPF64[$7 + 1053304 >> 3] + 120.0;
  $6_1 = $6_1 != $6_1 ? 1.0e3 : $6_1;
  HEAPF64[$7 + 1053304 >> 3] = $6_1 < 1.0e3 ? $6_1 : 1.0e3;
  $6_1 = HEAPF64[$3_1 >> 3];
  $9_1 = HEAPF64[$3_1 + 8 >> 3];
  HEAPF64[$4_1 + 1053248 >> 3] = HEAPF64[$3_1 + 16 >> 3] * -6.0;
  HEAPF64[$4_1 + 1053240 >> 3] = $9_1 * -6.0;
  HEAPF64[$4_1 + 1053232 >> 3] = $6_1 * -6.0;
  $7 = HEAP32[264566];
  if ($7 >>> 0 < 64) {
   $5_1 = Math_imul($7, 80);
   HEAP32[$5_1 + 1058280 >> 2] = $1_1;
   HEAP32[$5_1 + 1058276 >> 2] = $0_1;
   HEAP32[$5_1 + 1058272 >> 2] = 17;
   $4_1 = HEAP32[$2_1 + 4 >> 2];
   HEAP32[$5_1 + 1058288 >> 2] = HEAP32[$2_1 >> 2];
   HEAP32[$5_1 + 1058292 >> 2] = $4_1;
   $0_1 = HEAP32[$2_1 + 12 >> 2];
   $4_1 = $5_1;
   HEAP32[$4_1 + 1058296 >> 2] = HEAP32[$2_1 + 8 >> 2];
   HEAP32[$4_1 + 1058300 >> 2] = $0_1;
   $4_1 = HEAP32[$2_1 + 20 >> 2];
   HEAP32[$5_1 + 1058304 >> 2] = HEAP32[$2_1 + 16 >> 2];
   HEAP32[$5_1 + 1058308 >> 2] = $4_1;
   $2_1 = $3_1;
   $1_1 = HEAP32[$2_1 >> 2];
   $0_1 = HEAP32[$2_1 + 4 >> 2];
   $4_1 = $5_1;
   HEAP32[$4_1 + 1058312 >> 2] = $1_1;
   HEAP32[$4_1 + 1058316 >> 2] = $0_1;
   $4_1 = HEAP32[$2_1 + 12 >> 2];
   HEAP32[$5_1 + 1058320 >> 2] = HEAP32[$2_1 + 8 >> 2];
   HEAP32[$5_1 + 1058324 >> 2] = $4_1;
   $0_1 = HEAP32[$2_1 + 20 >> 2];
   $4_1 = $5_1;
   HEAP32[$4_1 + 1058328 >> 2] = HEAP32[$2_1 + 16 >> 2];
   HEAP32[$4_1 + 1058332 >> 2] = $0_1;
   $3_1 = HEAP32[263955] + 1 | 0;
   HEAP32[$4_1 + 1058284 >> 2] = $3_1;
   HEAP32[263955] = $3_1;
   HEAP32[$4_1 + 1058344 >> 2] = 0;
   HEAP32[$4_1 + 1058348 >> 2] = 0;
   HEAP32[$4_1 + 1058336 >> 2] = 0;
   HEAP32[$4_1 + 1058340 >> 2] = 1072693248;
   HEAP32[264566] = $7 + 1;
  }
  $4_1 = 0;
  HEAP32[$4_1 + 1055664 >> 2] = -343597384;
  HEAP32[$4_1 + 1055668 >> 2] = 1068415057;
  HEAP32[0 + 1055656 >> 2] = 0;
  HEAP32[$4_1 + 1055660 >> 2] = 1076887552;
  HEAP32[0 + 1055672 >> 2] = 1889785610;
  HEAP32[$4_1 + 1055676 >> 2] = 1070008893;
  HEAP32[0 + 1055648 >> 2] = -343597384;
  HEAP32[$4_1 + 1055652 >> 2] = 1068415057;
 }
 
 function $21($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0.0, $6_1 = 0, $7 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10_1 = 0.0, $11_1 = 0, $12_1 = 0.0, $13 = 0.0, $14_1 = 0, $15_1 = 0.0, $16 = 0.0, $17_1 = 0.0, $18_1 = 0.0, $19_1 = 0.0, $20_1 = 0.0, $21_1 = 0.0, $22 = 0, $23_1 = 0, $24_1 = 0.0, $25_1 = 0, $26_1 = 0, $27 = 0, $28_1 = 0.0;
  $23_1 = global$0 - 32 | 0;
  global$0 = $23_1;
  block47 : {
   block43 : {
    block21 : {
     block34 : {
      block27 : {
       block37 : {
        block39 : {
         block1 : {
          $6_1 = 1 - $0_1 | 0;
          if ($6_1 >>> 0 <= 1) {
           if ($0_1 >>> 0 >= 2) {
            break block1
           }
           $11_1 = Math_imul($0_1, 448);
           $14_1 = $11_1 + 1053208 | 0;
           $6_1 = HEAPF64[($6_1 << 3) + 1055824 >> 3] > 0.0 ? Math_imul($6_1, 24) + 1055840 | 0 : Math_imul($6_1, 448) + 1053208 | 0;
           $10_1 = HEAPF64[$6_1 >> 3] - HEAPF64[$11_1 + 1053208 >> 3];
           $5_1 = HEAPF64[$6_1 + 16 >> 3] - HEAPF64[$11_1 + 1053224 >> 3];
           $7 = Math_sqrt($10_1 * $10_1 + $5_1 * $5_1);
           block3 : {
            if ($7 > .5) {
             $5_1 = $5_1 / $7;
             $7 = $10_1 / $7;
             break block3;
            }
            $10_1 = HEAPF64[$14_1 + 48 >> 3];
            $5_1 = $91($10_1);
            $7 = $95($10_1);
           }
           $10_1 = HEAPF64[$14_1 + 112 >> 3];
           $11_1 = Math_imul($1_1, 448);
           $24_1 = HEAPF64[$11_1 + 1053288 >> 3];
           block5 : {
            if ($24_1 <= 0.0) {
             $25_1 = $10_1 >= 29.0;
             $14_1 = 3;
             $3_1 = 1;
             break block5;
            }
            $6_1 = $3_1 & 255;
            $14_1 = $6_1 >>> 0 >= 3 ? 3 : $6_1;
            $3_1 = $10_1 >= 29.0;
            if ($3_1) {
             $25_1 = 1;
             $3_1 = 1;
             break block5;
            }
            $25_1 = $3_1 | $6_1 >>> 0 < 4;
            $10_1 = HEAPF64[131993];
            $3_1 = 1;
            block8 : {
             if ($10_1 >= 1716.0000000000002) {
              break block8
             }
             $3_1 = 2;
             if ($10_1 >= 1248.0) {
              break block8
             }
             $3_1 = $10_1 >= 780.0 ? 3 : 9;
            }
            $3_1 = $3_1 >>> 0 <= $14_1 >>> 0;
           }
           $10_1 = HEAPF64[$11_1 + 1053216 >> 3];
           $8_1 = HEAPF64[$4_1 >> 3];
           $9_1 = HEAPF64[$4_1 + 8 >> 3];
           $12_1 = HEAPF64[$4_1 + 16 >> 3];
           $17_1 = Math_sqrt($8_1 * $8_1 + $9_1 * $9_1 + $12_1 * $12_1);
           block14 : {
            block13 : {
             switch (($2_1 & 255) - 1 | 0) {
             case 0:
              $5_1 = $5_1 * .02;
              $7 = $7 * .02;
              $18_1 = 1.0;
              break block14;
             case 1:
              $5_1 = $5_1 * .1;
              $7 = $7 * .1;
              $18_1 = -1.0;
              break block14;
             case 2:
              $13 = $5_1 * .25 - $7;
              $7 = $7 * .25 + $5_1;
              $5_1 = $13;
              break block14;
             case 3:
              break block13;
             default:
              break block14;
             };
            }
            $13 = $7 + $5_1 * .25;
            $7 = $7 * .25 - $5_1;
            $5_1 = $13;
           }
           $6_1 = $11_1 + 1053208 | 0;
           $16 = HEAPF64[$11_1 + 1053224 >> 3];
           $13 = HEAPF64[$11_1 + 1053208 >> 3];
           $19_1 = 1.0;
           $11_1 = $17_1 > .5;
           $5_1 = $11_1 ? $12_1 : $5_1;
           $9_1 = $11_1 ? $9_1 : $18_1;
           $7 = $11_1 ? $8_1 : $7;
           $8_1 = Math_sqrt($5_1 * $5_1 + ($9_1 * $9_1 + $7 * $7));
           if ($8_1 > 1.0e-09) {
            $15_1 = 1.0 / $8_1;
            $19_1 = $5_1 * $15_1;
            $21_1 = $9_1 * $15_1;
            $15_1 = $7 * $15_1;
           }
           $26_1 = $10_1 > 1500.0;
           $27 = !$26_1;
           HEAP8[$6_1 + 413 | 0] = $14_1;
           HEAPF64[$6_1 + 168 >> 3] = $19_1;
           HEAPF64[$6_1 + 160 >> 3] = $21_1;
           HEAPF64[$6_1 + 152 >> 3] = $15_1;
           $4_1 = 0;
           HEAP8[$6_1 + 416 | 0] = 0;
           HEAPF64[$6_1 + 200 >> 3] = $16;
           HEAPF64[$6_1 + 192 >> 3] = $10_1;
           HEAPF64[$6_1 + 184 >> 3] = $13;
           HEAP32[$6_1 + 288 >> 2] = 0;
           HEAP32[$6_1 + 292 >> 2] = 0;
           HEAP32[$6_1 + 120 >> 2] = 0;
           HEAP32[$6_1 + 124 >> 2] = -1070333952;
           HEAP32[$6_1 + 272 >> 2] = 0;
           HEAP32[$6_1 + 276 >> 2] = 0;
           HEAP8[$6_1 + 423 | 0] = $24_1 <= 0.0;
           $22 = $6_1 + 152 | 0;
           block31 : {
            block30 : {
             block32 : {
              block20 : {
               block28 : {
                block24 : {
                 block17 : {
                  block23 : {
                   block19 : {
                    block18 : {
                     if (!$11_1) {
                      switch (($2_1 & 255) - 1 | 0) {
                      case 0:
                       break block17;
                      case 1:
                       break block18;
                      default:
                       break block19;
                      }
                     }
                     HEAP8[$6_1 + 412 | 0] = 0;
                     if ($3_1 & $27) {
                      break block20
                     }
                     break block21;
                    }
                    $11_1 = $10_1 > 1500.0;
                    if (!($11_1 | $3_1 ^ 1)) {
                     break block23
                    }
                    HEAP8[$6_1 + 412 | 0] = 2;
                    if (!($3_1 & $11_1)) {
                     break block24
                    }
                    $4_1 = 1;
                    $12_1 = 4.0;
                    $5_1 = Math_sqrt($13 * $13 + $16 * $16);
                    block26 : {
                     if (!($5_1 > 480.0)) {
                      $7 = $16;
                      $8_1 = $13;
                      if (!($5_1 < 140.0)) {
                       break block26
                      }
                     }
                     $7 = -300.0;
                     $8_1 = 0.0;
                     if ($5_1 < 1.0) {
                      break block26
                     }
                     $8_1 = $13 / $5_1 * 260.0;
                    }
                    $5_1 = $2($8_1, $7);
                    break block27;
                   }
                   $7 = 1500.0;
                   if ($3_1 & $10_1 > 1500.0) {
                    break block28
                   }
                  }
                  HEAP8[$6_1 + 412 | 0] = 0;
                  if (!($3_1 & $27)) {
                   break block21
                  }
                  $5_1 = 1.0;
                  $9_1 = 0.0;
                  $8_1 = 0.0;
                  $7 = $13 * -.0012;
                  $12_1 = Math_sqrt($7 * $7 + 1.0);
                  if ($12_1 > 1.0e-09) {
                   $5_1 = 1.0 / $12_1;
                   $9_1 = $5_1 * 0.0;
                   $8_1 = $7 * $5_1;
                  }
                  $7 = .86;
                  switch ($2_1 & 255) {
                  case 0:
                   break block30;
                  case 2:
                   break block32;
                  default:
                   break block31;
                  };
                 }
                 HEAP8[$6_1 + 412 | 0] = 1;
                 if ($10_1 > 4.0e4) {
                  $5_1 = $10_1 + 46.0 + +((Math_imul($14_1, 28) & 252) >>> 0);
                  $12_1 = 0.0;
                  break block34;
                 }
                 $11_1 = $26_1 & ($10_1 > 4.0e4 ^ -1);
                 if (!$3_1) {
                  $12_1 = 0.0;
                  $5_1 = ($11_1 ? 36.0 : 0.0) + ($10_1 + 26.0 + +(($14_1 << 4 & 240) >>> 0));
                  break block34;
                 }
                 $4_1 = 1;
                 $11_1 = $25_1 ^ 1 | $11_1;
                 $12_1 = $11_1 ? 2.0 : 1.0;
                 $5_1 = $11_1 ? 74.0e3 : 3100.0;
                 break block34;
                }
                if (!($10_1 > 1500.0)) {
                 $12_1 = 0.0;
                 $8_1 = $13 + $15_1 * 10.0;
                 $7 = $16 + $19_1 * 10.0;
                 $5_1 = $2($8_1, $7);
                 break block27;
                }
                $5_1 = $10_1 + -70.0 - +((Math_imul($14_1, 40) & 248) >>> 0);
                $7 = $16 + $19_1 * 60.0;
                $8_1 = $13 + $15_1 * 60.0;
                $12_1 = 0.0;
                break block27;
               }
               HEAP8[$6_1 + 412 | 0] = 2;
               $4_1 = 1;
               $12_1 = 3.0;
               $5_1 = $13 + $15_1 * 700.0;
               $5_1 = $5_1 != $5_1 ? -900.0 : $5_1;
               $8_1 = Math_min($5_1 > -900.0 ? $5_1 : -900.0, 900.0);
               $5_1 = $2($8_1, 1500.0);
               break block27;
              }
              $5_1 = $16 + $19_1 * 900.0;
              $8_1 = $5_1;
              $7 = $5_1 * $5_1;
              $5_1 = $13 + $15_1 * 900.0;
              $7 = Math_sqrt($7 + $5_1 * $5_1);
              $7 = $7 != $7 ? 1.0 : $7;
              $7 = 2.0e3 / ($7 > 1.0 ? $7 : 1.0);
              $7 = $7 != $7 ? 1.0 : $7;
              $7 = $7 < 1.0 ? $7 : 1.0;
              $9_1 = $8_1 * $7;
              $8_1 = ($10_1 + $21_1 * 900.0) * $7;
              $20_1 = $5_1 * $7;
              $12_1 = 3.0;
              $17_1 = $21_1;
              break block37;
             }
             $17_1 = 0.0;
             $7 = 0.0;
             $8_1 = $15_1 * .3 + $13 * -.0009;
             $9_1 = Math_sqrt($8_1 * $8_1 + 2.5000000000000005e-03 + 1.0);
             if ($9_1 > 1.0e-09) {
              $5_1 = 1.0 / $9_1;
              $17_1 = $5_1 * .05;
              $7 = $8_1 * $5_1;
              $5_1 = -$5_1;
             } else {
              $5_1 = 1.0
             }
             HEAPF64[$6_1 + 168 >> 3] = $5_1;
             HEAPF64[$6_1 + 160 >> 3] = $17_1;
             HEAPF64[$6_1 + 152 >> 3] = $7;
             break block39;
            }
            $17_1 = $21_1;
            $7 = $15_1;
            if (!($19_1 * $5_1 + ($21_1 * $9_1 + $7 * $8_1) > -.4)) {
             break block39
            }
            $7 = .6;
           }
           $12_1 = 0.0;
           $17_1 = 0.0;
           $5_1 = $19_1 + ($5_1 - $19_1) * $7;
           $9_1 = $5_1 * $5_1;
           $5_1 = $15_1 + ($8_1 - $15_1) * $7;
           $7 = Math_sqrt($9_1 + ($21_1 * $21_1 + $5_1 * $5_1));
           if ($7 > 1.0e-09) {
            $7 = 1.0 / $7;
            $17_1 = $21_1 * $7;
            $12_1 = $5_1 * $7;
           }
           HEAPF64[$22 >> 3] = $12_1;
           $5_1 = $16 + 700.0;
           $5_1 = $5_1 != $5_1 ? 1080.0 : $5_1;
           $9_1 = Math_min($5_1 > 1080.0 ? $5_1 : 1080.0, 1750.0);
           $5_1 = $13 + $12_1 * 760.0;
           $5_1 = $5_1 != $5_1 ? -900.0 : $5_1;
           $20_1 = Math_min($5_1 > -900.0 ? $5_1 : -900.0, 900.0);
           $12_1 = 3.0;
           $8_1 = -120.0;
           break block37;
          }
          $1($6_1, 2, 1049072);
          wasm2js_trap();
         }
         $1($0_1, 2, 1049088);
         wasm2js_trap();
        }
        $5_1 = $13 * .55 + $7 * 240.0;
        $5_1 = $5_1 != $5_1 ? -420.0 : $5_1;
        $20_1 = Math_min($5_1 > -420.0 ? $5_1 : -420.0, 420.0);
        $12_1 = 4.0;
        $9_1 = 330.0;
        $8_1 = 0.0;
        if ($16 > 420.0) {
         break block37
        }
        $5_1 = $16 + -620.0;
        $5_1 = $5_1 != $5_1 ? -760.0 : $5_1;
        $9_1 = Math_min($5_1 > -760.0 ? $5_1 : -760.0, -230.0);
       }
       HEAPF64[$6_1 + 224 >> 3] = $9_1;
       HEAPF64[$6_1 + 216 >> 3] = $8_1;
       HEAPF64[$6_1 + 208 >> 3] = $20_1;
       $7 = 1.0;
       $8_1 = 0.0;
       $5_1 = 0.0;
       $18_1 = 1.0;
       $20_1 = $20_1 - $13;
       $9_1 = $9_1 - $16;
       $28_1 = Math_sqrt($20_1 * $20_1 + $9_1 * $9_1);
       if ($28_1 > 1.0e-09) {
        $5_1 = 1.0 / $28_1;
        $18_1 = $9_1 * $5_1;
        $5_1 = $20_1 * $5_1;
       }
       $9_1 = 0.0;
       $20_1 = Math_sqrt($17_1 * $17_1 + $5_1 * $5_1 + $18_1 * $18_1);
       if ($20_1 > 1.0e-09) {
        $8_1 = 1.0 / $20_1;
        $7 = $18_1 * $8_1;
        $9_1 = $17_1 * $8_1;
        $8_1 = $5_1 * $8_1;
       }
       HEAPF64[$6_1 + 168 >> 3] = $7;
       HEAPF64[$6_1 + 160 >> 3] = $9_1;
       HEAPF64[$6_1 + 152 >> 3] = $8_1;
       $4_1 = 1;
       break block43;
      }
      HEAPF64[$6_1 + 224 >> 3] = $7;
      HEAPF64[$6_1 + 216 >> 3] = $5_1;
      HEAPF64[$6_1 + 208 >> 3] = $8_1;
      $5_1 = $10_1 - $5_1;
      $7 = 122.0;
      block45 : {
       if ($5_1 > 3.0e4) {
        break block45
       }
       $7 = 80.0;
       if ($5_1 > 1.0e3) {
        break block45
       }
       $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
       $7 = Math_min($5_1 > 0.0 ? $5_1 : 0.0, 260.0) * .26 + 10.0;
      }
      HEAPF64[$6_1 + 232 >> 3] = $7;
      $5_1 = +HEAPU8[$6_1 + 412 | 0];
      break block47;
     }
     HEAPF64[$6_1 + 216 >> 3] = $5_1;
     HEAPF64[$6_1 + 224 >> 3] = $16 + $19_1 * 60.0;
     HEAPF64[$6_1 + 208 >> 3] = $13 + $15_1 * 60.0;
     $5_1 = $5_1 - $10_1;
     $7 = 120.0;
     block49 : {
      if ($5_1 > 3.0e4) {
       break block49
      }
      $7 = 84.0;
      if ($5_1 > 1.0e3) {
       break block49
      }
      $7 = $5_1 * .08 + 34.0;
     }
     HEAPF64[$6_1 + 232 >> 3] = $7;
     $5_1 = 1.0;
     break block47;
    }
    $12_1 = 0.0;
    $7 = $19_1;
    $8_1 = $15_1;
    $9_1 = $21_1;
   }
   $5_1 = 430.0;
   if (!$3_1) {
    $2_1 = $23_1;
    HEAP32[$2_1 + 24 >> 2] = 0;
    HEAP32[$2_1 + 28 >> 2] = 1080033280;
    HEAP32[$2_1 + 16 >> 2] = 0;
    HEAP32[$2_1 + 20 >> 2] = 1079443456;
    HEAP32[$2_1 + 8 >> 2] = 0;
    HEAP32[$2_1 + 12 >> 2] = 1078657024;
    $5_1 = HEAPF64[($14_1 << 3) + $2_1 >> 3];
   }
   HEAPF64[$6_1 + 176 >> 3] = $5_1;
   block52 : {
    if ($10_1 > 1500.0) {
     break block52
    }
    if (!($9_1 < .1)) {
     break block52
    }
    $9_1 = Math_sqrt(($3_1 ? 2.5000000000000005e-03 : .028900000000000006) + $8_1 * $8_1 + $7 * $7);
    block54 : {
     if (!($9_1 > 1.0e-09)) {
      $8_1 = 0.0;
      $9_1 = 0.0;
      $7 = 1.0;
      break block54;
     }
     $18_1 = 1.0 / $9_1;
     $9_1 = ($3_1 ? .05 : .17) * $18_1;
     $8_1 = $8_1 * $18_1;
     $7 = $7 * $18_1;
    }
    HEAPF64[$6_1 + 168 >> 3] = $7;
    HEAPF64[$6_1 + 160 >> 3] = $9_1;
    HEAPF64[$6_1 + 152 >> 3] = $8_1;
   }
   HEAPF64[$6_1 + 40 >> 3] = $7 * $5_1;
   HEAPF64[$6_1 + 32 >> 3] = $9_1 * $5_1;
   HEAPF64[$6_1 + 24 >> 3] = $8_1 * $5_1;
   block56 : {
    if (!$3_1) {
     $2_1 = $23_1;
     HEAP32[$2_1 + 24 >> 2] = 0;
     HEAP32[$2_1 + 28 >> 2] = 1079050240;
     HEAP32[$2_1 + 16 >> 2] = 0;
     HEAP32[$2_1 + 20 >> 2] = 1078788096;
     HEAP32[$2_1 + 8 >> 2] = 0;
     HEAP32[$2_1 + 12 >> 2] = 1078460416;
     $5_1 = HEAPF64[($14_1 << 3) + $2_1 >> 3];
     HEAP8[$6_1 + 413 | 0] = $14_1 >>> 0 >= 2 ? 2 : $14_1;
     HEAPF64[$6_1 + 232 >> 3] = $5_1;
     break block56;
    }
    HEAP8[$6_1 + 413 | 0] = 3;
    HEAPF64[$6_1 + 232 >> 3] = $10_1 > 1500.0 ? 100.0 : 134.0;
   }
   $5_1 = 0.0;
  }
  HEAP8[$6_1 + 430 | 0] = 0;
  HEAP8[$6_1 + 426 | 0] = $4_1;
  HEAP8[$6_1 + 408 | 0] = 14;
  HEAP8[$6_1 + 415 | 0] = 0;
  HEAP32[$6_1 + 72 >> 2] = 0;
  HEAP32[$6_1 + 76 >> 2] = -1074790400;
  HEAP32[$6_1 + 64 >> 2] = 0;
  HEAP32[$6_1 + 68 >> 2] = 0;
  HEAP32[$6_1 + 248 >> 2] = 0;
  HEAP32[$6_1 + 252 >> 2] = 0;
  block58 : {
   if ($4_1) {
    $7 = $12_1 * .1 + 3.0;
    break block58;
   }
   $7 = Math_min(+($14_1 >>> 0), 1.9);
  }
  block60 : {
   block62 : {
    block61 : {
     $11_1 = HEAP32[264566];
     if ($11_1 >>> 0 <= 63) {
      $6_1 = Math_imul($11_1, 80);
      HEAPF64[$6_1 + 1058304 >> 3] = $16;
      HEAPF64[$6_1 + 1058296 >> 3] = $10_1;
      HEAPF64[$6_1 + 1058288 >> 3] = $13;
      HEAP32[$6_1 + 1058280 >> 2] = $1_1;
      HEAP32[$6_1 + 1058276 >> 2] = $0_1;
      HEAP32[$6_1 + 1058272 >> 2] = 4;
      $2_1 = HEAP32[$22 + 4 >> 2];
      HEAP32[$6_1 + 1058312 >> 2] = HEAP32[$22 >> 2];
      HEAP32[$6_1 + 1058316 >> 2] = $2_1;
      $2_1 = HEAP32[$22 + 12 >> 2];
      HEAP32[$6_1 + 1058320 >> 2] = HEAP32[$22 + 8 >> 2];
      HEAP32[$6_1 + 1058324 >> 2] = $2_1;
      $2_1 = HEAP32[$22 + 20 >> 2];
      HEAP32[$6_1 + 1058328 >> 2] = HEAP32[$22 + 16 >> 2];
      HEAP32[$6_1 + 1058332 >> 2] = $2_1;
      HEAPF64[$6_1 + 1058344 >> 3] = $5_1;
      HEAPF64[$6_1 + 1058336 >> 3] = $7;
      $3_1 = $11_1 + 1 | 0;
      HEAP32[264566] = $3_1;
      $2_1 = HEAP32[263955];
      $4_1 = $2_1 + 1 | 0;
      HEAP32[$6_1 + 1058284 >> 2] = $4_1;
      HEAP32[263955] = $4_1;
      if (!($24_1 <= 0.0)) {
       break block60
      }
      if (($11_1 | 0) != 63) {
       break block61
      }
      break block62;
     }
     if ($24_1 <= 0.0) {
      break block62
     }
     break block60;
    }
    $6_1 = Math_imul($3_1, 80);
    HEAPF64[$6_1 + 1058344 >> 3] = $5_1;
    HEAPF64[$6_1 + 1058336 >> 3] = $14_1 >>> 0;
    HEAPF64[$6_1 + 1058328 >> 3] = $19_1;
    HEAPF64[$6_1 + 1058320 >> 3] = $21_1;
    HEAPF64[$6_1 + 1058312 >> 3] = $15_1;
    HEAPF64[$6_1 + 1058304 >> 3] = $16;
    HEAPF64[$6_1 + 1058296 >> 3] = $10_1;
    HEAPF64[$6_1 + 1058288 >> 3] = $13;
    $14_1 = $2_1 + 2 | 0;
    HEAP32[$6_1 + 1058284 >> 2] = $14_1;
    HEAP32[$6_1 + 1058280 >> 2] = $1_1;
    HEAP32[$6_1 + 1058276 >> 2] = $0_1;
    HEAP32[$6_1 + 1058272 >> 2] = 25;
    HEAP32[263955] = $14_1;
    HEAP32[264566] = $11_1 + 2;
   }
   HEAP32[263924] = $0_1;
   HEAP32[263922] = 0;
   HEAP32[263923] = 0;
   HEAP32[263920] = 2;
  }
  global$0 = $23_1 + 32 | 0;
 }
 
 function $23($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0.0, $6_1 = 0, $7 = 0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0.0, $13 = 0.0, $14_1 = 0.0, $15_1 = 0.0;
  $10_1 = global$0 - 32 | 0;
  global$0 = $10_1;
  $2_1 = Math_imul($0_1, 448);
  $3_1 = HEAPF64[$2_1 + 1053224 >> 3];
  $4_1 = HEAPF64[$2_1 + 1053216 >> 3];
  $5_1 = HEAPF64[$2_1 + 1053208 >> 3];
  block1 : {
   block4 : {
    block3 : {
     $8_1 = $0_1 ^ 1;
     $7 = $8_1 << 3;
     block2 : {
      if (!(HEAPF64[$7 + 1055824 >> 3] > 0.0)) {
       $2_1 = 0;
       $0_1 = Math_imul($8_1, 448);
       $5_1 = HEAPF64[$0_1 + 1053208 >> 3] - $5_1;
       $4_1 = HEAPF64[$0_1 + 1053216 >> 3] - $4_1;
       $3_1 = HEAPF64[$0_1 + 1053224 >> 3] - $3_1;
       if ($1_1 < Math_sqrt($5_1 * $5_1 + $4_1 * $4_1 + $3_1 * $3_1)) {
        break block1
       }
       $0_1 = $0_1 + 1053208 | 0;
       if (HEAPF64[$0_1 + 112 >> 3] > 0.0) {
        break block1
       }
       $2_1 = 1;
       $8_1 = HEAPU8[$0_1 + 408 | 0];
       if ($8_1 >>> 0 > 23) {
        break block1
       }
       if (1 << $8_1 & 9699329) {
        break block2
       }
       if (($8_1 | 0) != 11) {
        break block1
       }
       if (HEAPF64[$0_1 + 400 >> 3] <= 0.0) {
        break block3
       }
       break block1;
      }
      $6_1 = Math_imul($8_1, 24);
      $13 = HEAPF64[$6_1 + 1055840 >> 3];
      $5_1 = $13 - $5_1;
      $9_1 = $5_1 * $5_1;
      $5_1 = HEAPF64[$6_1 + 1055848 >> 3];
      $4_1 = $5_1 - $4_1;
      $9_1 = $9_1 + $4_1 * $4_1;
      $4_1 = HEAPF64[$6_1 + 1055856 >> 3];
      $3_1 = $4_1 - $3_1;
      if (Math_sqrt($9_1 + $3_1 * $3_1) <= $1_1 + .6) {
       break block4
      }
     }
     $2_1 = 0;
     break block1;
    }
    if (HEAPF64[$0_1 + 256 >> 3] < 10.0) {
     $2_1 = 3;
     break block1;
    }
    HEAP8[$0_1 + 431 | 0] = HEAPU8[$0_1 + 431 | 0] + 1;
    $2_1 = 2;
    if (!HEAPU8[$0_1 + 419 | 0]) {
     break block1
    }
    $1_1 = HEAPF64[$0_1 + 360 >> 3];
    $1_1 = $1_1 != $1_1 ? 15.0 : $1_1;
    HEAPF64[$0_1 + 360 >> 3] = $1_1 > 15.0 ? $1_1 : 15.0;
    break block1;
   }
   $7 = $7 + 1055824 | 0;
   HEAP32[$7 >> 2] = 0;
   HEAP32[$7 + 4 >> 2] = 0;
   $15($8_1, $0_1, 44.0);
   $1_1 = 1.0;
   $3_1 = 0.0;
   $2_1 = $2_1 + 1053208 | 0;
   $6_1 = $6_1 + 1055840 | 0;
   $9_1 = HEAPF64[$2_1 >> 3] - HEAPF64[$6_1 >> 3];
   $11_1 = HEAPF64[$2_1 + 8 >> 3] - HEAPF64[$6_1 + 8 >> 3];
   $12_1 = HEAPF64[$2_1 + 16 >> 3] - HEAPF64[$6_1 + 16 >> 3];
   $14_1 = Math_sqrt($9_1 * $9_1 + $11_1 * $11_1 + $12_1 * $12_1);
   if ($14_1 > 1.0e-09) {
    $3_1 = 1.0 / $14_1;
    $1_1 = $12_1 * $3_1;
    $15_1 = $11_1 * $3_1;
    $3_1 = $9_1 * $3_1;
   }
   $6_1 = HEAP32[264566];
   if ($6_1 >>> 0 < 64) {
    $2_1 = Math_imul($6_1, 80);
    HEAP32[$2_1 + 1058344 >> 2] = 0;
    HEAP32[$2_1 + 1058348 >> 2] = 0;
    HEAP32[$2_1 + 1058336 >> 2] = 0;
    HEAP32[$2_1 + 1058340 >> 2] = 1072693248;
    HEAPF64[$2_1 + 1058328 >> 3] = $1_1;
    HEAPF64[$2_1 + 1058320 >> 3] = $15_1;
    HEAPF64[$2_1 + 1058312 >> 3] = $3_1;
    HEAPF64[$2_1 + 1058304 >> 3] = $4_1 + 0.0;
    HEAPF64[$2_1 + 1058296 >> 3] = $5_1 + 1.1;
    HEAPF64[$2_1 + 1058288 >> 3] = $13 + 0.0;
    HEAP32[$2_1 + 1058280 >> 2] = $0_1;
    HEAP32[$2_1 + 1058276 >> 2] = $8_1;
    HEAP32[$2_1 + 1058272 >> 2] = 33;
    HEAP32[264566] = $6_1 + 1;
    $6_1 = HEAP32[263955] + 1 | 0;
    HEAP32[$2_1 + 1058284 >> 2] = $6_1;
    HEAP32[263955] = $6_1;
   }
   $7 = 0;
   HEAP32[$7 + 1055664 >> 2] = -343597384;
   HEAP32[$7 + 1055668 >> 2] = 1068415057;
   HEAP32[0 + 1055656 >> 2] = 0;
   HEAP32[$7 + 1055660 >> 2] = 1075970048;
   HEAP32[0 + 1055672 >> 2] = 1889785610;
   HEAP32[$7 + 1055676 >> 2] = 1070008893;
   HEAP32[0 + 1055648 >> 2] = -343597384;
   HEAP32[$7 + 1055652 >> 2] = 1068415057;
   $4_1 = Math_sqrt($3_1 * $3_1 + .0324 + $1_1 * $1_1);
   block9 : {
    if (!($4_1 > 1.0e-09)) {
     $1_1 = 1.0;
     $3_1 = 0.0;
     $4_1 = 0.0;
     break block9;
    }
    $5_1 = 1.0 / $4_1;
    $1_1 = $1_1 * $5_1;
    $3_1 = $3_1 * $5_1;
    $4_1 = $5_1 * .18;
   }
   HEAPF64[$10_1 + 24 >> 3] = $1_1;
   HEAPF64[$10_1 + 16 >> 3] = $4_1;
   HEAPF64[$10_1 + 8 >> 3] = $3_1;
   $2_1 = 0;
   $21($8_1, $0_1, 0, 1, $10_1 + 8 | 0);
  }
  global$0 = $10_1 + 32 | 0;
  return $2_1;
 }
 
 function $24($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0.0, $7 = 0.0, $8_1 = 0.0, $9_1 = 0, $10_1 = 0.0, $11_1 = 0, $12_1 = 0, $13 = 0, $14_1 = 0.0, $15_1 = 0.0, $16 = 0, $17_1 = 0, $18_1 = 0.0, $19_1 = 0.0, $20_1 = 0, $21_1 = 0.0, $22 = 0, $23_1 = 0.0, $24_1 = 0.0, $25_1 = 0, $26_1 = 0.0, $27 = 0, $28_1 = 0.0, $29_1 = 0.0, $30_1 = 0, $31_1 = 0.0, $32_1 = 0, $33_1 = 0, $34_1 = 0.0, $35_1 = 0.0, $36_1 = 0.0, $37_1 = 0.0, wasm2js_i32$0 = 0, wasm2js_f64$0 = 0.0;
  $9_1 = global$0 - 304 | 0;
  global$0 = $9_1;
  $22 = $0_1 ^ 1;
  $32_1 = Math_imul($22, 24) + 1055840 | 0;
  $13 = Math_imul($22, 448) + 1053208 | 0;
  $20_1 = $22 << 3;
  $27 = HEAPF64[$20_1 + 1055824 >> 3] > 0.0 ? $32_1 : $13;
  $15_1 = HEAPF64[$27 + 16 >> 3];
  $18_1 = HEAPF64[$27 + 8 >> 3];
  $4_1 = Math_imul($0_1, 448);
  $5_1 = HEAPF64[$4_1 + 1053272 >> 3];
  HEAPF64[$4_1 + 1053280 >> 3] = $5_1;
  HEAPF64[$4_1 + 1053272 >> 3] = $2_1 + $5_1;
  $10_1 = HEAPF64[$4_1 + 1053216 >> 3];
  $25_1 = HEAP32[$4_1 + 1053644 >> 2] ^ -1;
  $11_1 = HEAP32[$4_1 + 1053648 >> 2];
  $3_1 = $4_1 + 1053208 | 0;
  $12_1 = HEAPU8[$4_1 + 1053616 | 0];
  $5_1 = HEAPF64[$4_1 + 1053320 >> 3];
  if ($5_1 > 0.0) {
   HEAPF64[$3_1 + 112 >> 3] = $5_1 - $2_1
  }
  $19_1 = HEAPF64[$27 >> 3];
  $6_1 = HEAPF64[$4_1 + 1053208 >> 3];
  $8_1 = HEAPF64[$4_1 + 1053224 >> 3];
  $4_1 = $11_1 & $25_1;
  HEAPF64[$3_1 + 272 >> 3] = $2_1 + HEAPF64[$3_1 + 272 >> 3];
  $5_1 = HEAPF64[$3_1 + 280 >> 3] + $2_1 * -.0016;
  $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
  HEAPF64[$3_1 + 280 >> 3] = $5_1 > 0.0 ? $5_1 : 0.0;
  $5_1 = $2_1 * (($12_1 | 0) == 11 ? 0.0 : 2.0) + HEAPF64[$3_1 + 104 >> 3];
  $5_1 = $5_1 != $5_1 ? 1.0e3 : $5_1;
  HEAPF64[$3_1 + 104 >> 3] = $5_1 < 1.0e3 ? $5_1 : 1.0e3;
  $5_1 = HEAPF64[$3_1 + 88 >> 3] + $2_1 * (($12_1 | 0) == 1 ? 2.6 : 1.2) * (HEAPU8[$3_1 + 424 | 0] ? 1.5 : 1.0);
  $5_1 = $5_1 != $5_1 ? 1.0e3 : $5_1;
  HEAPF64[$3_1 + 88 >> 3] = $5_1 < 1.0e3 ? $5_1 : 1.0e3;
  block1 : {
   if (!($10_1 < 1.0)) {
    break block1
   }
   if (!($10_1 > -2.0)) {
    break block1
   }
   if (!($6_1 * $6_1 + $8_1 * $8_1 < 1.0e4)) {
    break block1
   }
   $5_1 = Math_abs($8_1);
   $7 = Math_abs($6_1);
   $7 = $7 != $7 ? $5_1 : $7;
   $5_1 = $5_1 != $5_1 ? $7 : $5_1;
   block3 : {
    if (!(($5_1 < $7 ? $7 : $5_1) < 1150.0)) {
     $7 = $0(1063392, 65536, 256, 14.0e3, $6_1, $8_1);
     break block3;
    }
    $7 = $0(1325536, 409600, 640, 1200.0, $6_1, $8_1);
   }
   if (!($7 < 0.0)) {
    break block1
   }
   $5_1 = HEAPF64[$3_1 + 280 >> 3];
   $5_1 = $5_1 != $5_1 ? .35 : $5_1;
   HEAPF64[$3_1 + 280 >> 3] = $5_1 > .35 ? $5_1 : .35;
  }
  $30_1 = $4_1 & 8;
  if ($30_1) {
   HEAP32[$3_1 + 400 >> 2] = 0;
   HEAP32[$3_1 + 404 >> 2] = 0;
  }
  $33_1 = $11_1 & 8;
  HEAPF64[$3_1 + 256 >> 3] = $33_1 ? $2_1 + HEAPF64[$3_1 + 256 >> 3] : 0.0;
  HEAPF64[$3_1 + 328 >> 3] = $11_1 & 4 ? HEAPF64[$3_1 + 328 >> 3] + 1.0 : 0.0;
  $5_1 = HEAPF64[$3_1 + 400 >> 3];
  if ($5_1 > 0.0) {
   HEAPF64[$3_1 + 400 >> 3] = $5_1 - $2_1
  }
  block8 : {
   block10 : {
    switch ($12_1 - 13 | 0) {
    default:
     HEAP8[$3_1 + 432 | 0] = 0;
     break;
    case 9:
     break block10;
    case 0:
    case 1:
     break block8;
    };
   }
   if (!(HEAPF64[$3_1 + 272 >> 3] > 90.0)) {
    break block8
   }
   HEAP32[$3_1 + 264 >> 2] = 0;
   HEAP32[$3_1 + 268 >> 2] = 0;
  }
  $27 = $11_1 << 8;
  $17_1 = HEAPU8[$3_1 + 409 | 0];
  if (!$17_1) {
   $5_1 = HEAPF64[$3_1 + 80 >> 3];
   $5_1 = $5_1 != $5_1 ? 1.0e3 : $5_1;
   HEAPF64[$3_1 + 80 >> 3] = $5_1 < 1.0e3 ? $5_1 : 1.0e3;
  }
  $25_1 = $11_1 >> 24;
  $27 = $27 >> 24;
  $16 = $4_1 & 1;
  block14 : {
   if (!$16) {
    if (!($11_1 & 1)) {
     HEAP32[$3_1 + 128 >> 2] = 0;
     HEAP32[$3_1 + 132 >> 2] = 0;
     break block14;
    }
    $14_1 = HEAPF64[$3_1 + 128 >> 3];
    if (!($14_1 > 0.0)) {
     break block14
    }
    $14_1 = $14_1 + 1.0;
    HEAPF64[$3_1 + 128 >> 3] = $14_1;
    break block14;
   }
   HEAP32[$3_1 + 128 >> 2] = -755914244;
   HEAP32[$3_1 + 132 >> 2] = 1062232653;
   $14_1 = .001;
  }
  $5_1 = +($25_1 | 0);
  $7 = +($27 | 0);
  block17 : {
   if (!($4_1 & 2)) {
    if (!($11_1 & 2)) {
     HEAP32[$3_1 + 136 >> 2] = 0;
     HEAP32[$3_1 + 140 >> 2] = 0;
     break block17;
    }
    $24_1 = HEAPF64[$3_1 + 136 >> 3];
    if (!($24_1 > 0.0)) {
     break block17
    }
    HEAPF64[$3_1 + 136 >> 3] = $24_1 + 1.0;
    break block17;
   }
   HEAP32[$3_1 + 136 >> 2] = -755914244;
   HEAP32[$3_1 + 140 >> 2] = 1062232653;
  }
  $5_1 = $5_1 / 127.0;
  $7 = $7 / 127.0;
  block19 : {
   if (!($4_1 & 31)) {
    $24_1 = ($2_1 < .4 ? .2 : 1.0) + HEAPF64[$3_1 + 376 >> 3];
    HEAPF64[$3_1 + 376 >> 3] = $24_1;
    if (!($24_1 > 15.0)) {
     break block19
    }
    HEAP8[$3_1 + 414 | 0] = 0;
    break block19;
   }
   HEAPF64[$3_1 + 392 >> 3] = $5_1;
   HEAPF64[$3_1 + 384 >> 3] = $7;
   HEAP32[$3_1 + 376 >> 2] = 0;
   HEAP32[$3_1 + 380 >> 2] = 0;
   $25_1 = 16;
   block20 : {
    if ($4_1 & 16) {
     break block20
    }
    $25_1 = 4;
    if ($4_1 & 4) {
     break block20
    }
    $25_1 = $30_1 ? 8 : $16 ? 1 : 2;
   }
   HEAP8[$3_1 + 414 | 0] = $25_1;
  }
  $27 = $20_1 + 1055824 | 0;
  block55 : {
   block39 : {
    block50 : {
     block82 : {
      block89 : {
       block91 : {
        block94 : {
         block102 : {
          block99 : {
           block98 : {
            block356 : {
             block111 : {
              block113 : {
               block115 : {
                block129 : {
                 block135 : {
                  block137 : {
                   block139 : {
                    block143 : {
                     block144 : {
                      block149 : {
                       block148 : {
                        block175 : {
                         block152 : {
                          block204 : {
                           block205 : {
                            block211 : {
                             block216 : {
                              block221 : {
                               block219 : {
                                block220 : {
                                 block230 : {
                                  block235 : {
                                   block240 : {
                                    block236 : {
                                     block231 : {
                                      block201 : {
                                       block138 : {
                                        block134 : {
                                         block112 : {
                                          block88 : {
                                           block41 : {
                                            block40 : {
                                             block42 : {
                                              block36 : {
                                               block35 : {
                                                block80 : {
                                                 block81 : {
                                                  block33 : {
                                                   block32 : {
                                                    block30 : {
                                                     block29 : {
                                                      block71 : {
                                                       block65 : {
                                                        block64 : {
                                                         block26 : {
                                                          block60 : {
                                                           block59 : {
                                                            block24 : {
                                                             block54 : {
                                                              block49 : {
                                                               block38 : {
                                                                switch ($12_1 | 0) {
                                                                case 0:
                                                                 $4_1 = HEAPF64[$27 >> 3] > 0.0 ? $32_1 : $13;
                                                                 $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                                 $5_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                                 $10_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                                 $6_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $10_1 * $10_1);
                                                                 if (!($6_1 < .4)) {
                                                                  $2_1 = $98($2_1, $10_1);
                                                                  $10_1 = HEAPF64[$3_1 + 48 >> 3];
                                                                  $2_1 = $2_1 - $10_1;
                                                                  if ($2_1 > 3.14159265) {
                                                                   while (1) {
                                                                    $2_1 = $2_1 + -6.2831853;
                                                                    if ($2_1 > 3.14159265) {
                                                                     continue
                                                                    }
                                                                    break;
                                                                   }
                                                                  }
                                                                  if ($2_1 < -3.14159265) {
                                                                   while (1) {
                                                                    $2_1 = $2_1 + 6.2831853;
                                                                    if ($2_1 < -3.14159265) {
                                                                     continue
                                                                    }
                                                                    break;
                                                                   }
                                                                  }
                                                                  HEAPF64[$3_1 + 48 >> 3] = $10_1 + $2_1 * .2;
                                                                  $2_1 = $96($5_1 / $6_1);
                                                                  $5_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                  HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .2;
                                                                 }
                                                                 HEAP32[$3_1 + 40 >> 2] = 0;
                                                                 HEAP32[$3_1 + 44 >> 2] = 0;
                                                                 HEAP32[$3_1 + 32 >> 2] = 0;
                                                                 HEAP32[$3_1 + 36 >> 2] = 0;
                                                                 HEAP32[$3_1 + 24 >> 2] = 0;
                                                                 HEAP32[$3_1 + 28 >> 2] = 0;
                                                                 break block39;
                                                                case 1:
                                                                 $4_1 = HEAPF64[$27 >> 3] > 0.0 ? $32_1 : $13;
                                                                 $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                                 $10_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                                 $6_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                                 $8_1 = Math_sqrt($2_1 * $2_1 + $10_1 * $10_1 + $6_1 * $6_1);
                                                                 if (!($8_1 < .4)) {
                                                                  $2_1 = $98($2_1, $6_1);
                                                                  $6_1 = HEAPF64[$3_1 + 48 >> 3];
                                                                  $2_1 = $2_1 - $6_1;
                                                                  if ($2_1 > 3.14159265) {
                                                                   while (1) {
                                                                    $2_1 = $2_1 + -6.2831853;
                                                                    if ($2_1 > 3.14159265) {
                                                                     continue
                                                                    }
                                                                    break;
                                                                   }
                                                                  }
                                                                  if ($2_1 < -3.14159265) {
                                                                   while (1) {
                                                                    $2_1 = $2_1 + 6.2831853;
                                                                    if ($2_1 < -3.14159265) {
                                                                     continue
                                                                    }
                                                                    break;
                                                                   }
                                                                  }
                                                                  HEAPF64[$3_1 + 48 >> 3] = $6_1 + $2_1 * .3;
                                                                  $2_1 = $96($10_1 / $8_1);
                                                                  $10_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                  HEAPF64[$3_1 + 56 >> 3] = $10_1 + ($2_1 - $10_1) * .3;
                                                                 }
                                                                 $25($0_1, $7, $5_1, $1_1);
                                                                 if (HEAPF64[$3_1 + 368 >> 3] > 118.0) {
                                                                  break block49
                                                                 }
                                                                 break block50;
                                                                case 2:
                                                                case 5:
                                                                 $4_1 = HEAPF64[$27 >> 3] > 0.0 ? $32_1 : $13;
                                                                 $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                                 $5_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                                 $10_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                                 $6_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $10_1 * $10_1);
                                                                 if (!($6_1 < .4)) {
                                                                  $2_1 = $98($2_1, $10_1);
                                                                  $10_1 = HEAPF64[$3_1 + 48 >> 3];
                                                                  $2_1 = $2_1 - $10_1;
                                                                  if ($2_1 > 3.14159265) {
                                                                   while (1) {
                                                                    $2_1 = $2_1 + -6.2831853;
                                                                    if ($2_1 > 3.14159265) {
                                                                     continue
                                                                    }
                                                                    break;
                                                                   }
                                                                  }
                                                                  if ($2_1 < -3.14159265) {
                                                                   while (1) {
                                                                    $2_1 = $2_1 + 6.2831853;
                                                                    if ($2_1 < -3.14159265) {
                                                                     continue
                                                                    }
                                                                    break;
                                                                   }
                                                                  }
                                                                  HEAPF64[$3_1 + 48 >> 3] = $10_1 + $2_1 * .6;
                                                                  $2_1 = $96($5_1 / $6_1);
                                                                  $5_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                  HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .6;
                                                                 }
                                                                 if (($12_1 | 0) == 5) {
                                                                  break block54
                                                                 }
                                                                 if (!($14_1 > 10.0)) {
                                                                  break block54
                                                                 }
                                                                 HEAP8[$3_1 + 408 | 0] = 4;
                                                                 HEAP8[$3_1 + 415 | 0] = 0;
                                                                 HEAP32[$3_1 + 72 >> 2] = 0;
                                                                 HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                                 HEAP32[$3_1 + 64 >> 2] = 0;
                                                                 HEAP32[$3_1 + 68 >> 2] = 0;
                                                                 HEAP32[$3_1 + 248 >> 2] = 0;
                                                                 HEAP32[$3_1 + 252 >> 2] = 0;
                                                                 HEAP8[$3_1 + 413 | 0] = 0;
                                                                 HEAP8[$3_1 + 414 | 0] = 0;
                                                                 HEAP8[$3_1 + 411 | 0] = 0;
                                                                 HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .5;
                                                                 HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .5;
                                                                 HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .5;
                                                                 HEAPF64[$3_1 + 120 >> 3] = HEAPU8[$3_1 + 419 | 0] ? 0.0 : $14_1;
                                                                 break block55;
                                                                case 4:
                                                                 $4_1 = HEAPF64[$27 >> 3] > 0.0 ? $32_1 : $13;
                                                                 $14_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                                 $24_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                                 $23_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                                 $28_1 = Math_sqrt($14_1 * $14_1 + $24_1 * $24_1 + $23_1 * $23_1);
                                                                 if (!($28_1 < .4)) {
                                                                  $21_1 = $98($14_1, $23_1);
                                                                  $23_1 = HEAPF64[$3_1 + 48 >> 3];
                                                                  $14_1 = $21_1 - $23_1;
                                                                  if ($14_1 > 3.14159265) {
                                                                   while (1) {
                                                                    $14_1 = $14_1 + -6.2831853;
                                                                    if ($14_1 > 3.14159265) {
                                                                     continue
                                                                    }
                                                                    break;
                                                                   }
                                                                  }
                                                                  if ($14_1 < -3.14159265) {
                                                                   while (1) {
                                                                    $14_1 = $14_1 + 6.2831853;
                                                                    if ($14_1 < -3.14159265) {
                                                                     continue
                                                                    }
                                                                    break;
                                                                   }
                                                                  }
                                                                  HEAPF64[$3_1 + 48 >> 3] = $23_1 + $14_1 * .4;
                                                                  $14_1 = $96($24_1 / $28_1);
                                                                  $24_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                  HEAPF64[$3_1 + 56 >> 3] = $24_1 + ($14_1 - $24_1) * .4;
                                                                 }
                                                                 HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .86;
                                                                 HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .86;
                                                                 HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .86;
                                                                 $14_1 = $2_1 + HEAPF64[$3_1 + 120 >> 3];
                                                                 HEAPF64[$3_1 + 120 >> 3] = $14_1;
                                                                 if ($7 * $7 + $5_1 * $5_1 < .16) {
                                                                  break block59
                                                                 }
                                                                 HEAP32[$3_1 + 336 >> 2] = 0;
                                                                 HEAP32[$3_1 + 340 >> 2] = 0;
                                                                 HEAP8[$3_1 + 411 | 0] = Math_abs($5_1) >= Math_abs($7) ? ($5_1 > 0.0 ? 1 : 2) : $7 < 0.0 ? 3 : 4;
                                                                 break block60;
                                                                case 7:
                                                                 $4_1 = HEAPF64[$27 >> 3] > 0.0 ? $32_1 : $13;
                                                                 $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                                 $10_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                                 $6_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                                 $8_1 = Math_sqrt($2_1 * $2_1 + $10_1 * $10_1 + $6_1 * $6_1);
                                                                 if (!($8_1 < .4)) {
                                                                  $2_1 = $98($2_1, $6_1);
                                                                  $6_1 = HEAPF64[$3_1 + 48 >> 3];
                                                                  $2_1 = $2_1 - $6_1;
                                                                  if ($2_1 > 3.14159265) {
                                                                   while (1) {
                                                                    $2_1 = $2_1 + -6.2831853;
                                                                    if ($2_1 > 3.14159265) {
                                                                     continue
                                                                    }
                                                                    break;
                                                                   }
                                                                  }
                                                                  if ($2_1 < -3.14159265) {
                                                                   while (1) {
                                                                    $2_1 = $2_1 + 6.2831853;
                                                                    if ($2_1 < -3.14159265) {
                                                                     continue
                                                                    }
                                                                    break;
                                                                   }
                                                                  }
                                                                  HEAPF64[$3_1 + 48 >> 3] = $6_1 + $2_1 * .5;
                                                                  $2_1 = $96($10_1 / $8_1);
                                                                  $10_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                  HEAPF64[$3_1 + 56 >> 3] = $10_1 + ($2_1 - $10_1) * .5;
                                                                 }
                                                                 if (HEAPU8[$3_1 + 419 | 0]) {
                                                                  break block64
                                                                 }
                                                                 $25($0_1, $7 * .5, $5_1 * .5, $1_1);
                                                                 break block65;
                                                                case 8:
                                                                 $4_1 = HEAPF64[$27 >> 3] > 0.0 ? $32_1 : $13;
                                                                 $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                                 $5_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                                 $10_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                                 $6_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $10_1 * $10_1);
                                                                 if (!($6_1 < .4)) {
                                                                  $2_1 = $98($2_1, $10_1);
                                                                  $10_1 = HEAPF64[$3_1 + 48 >> 3];
                                                                  $2_1 = $2_1 - $10_1;
                                                                  if ($2_1 > 3.14159265) {
                                                                   while (1) {
                                                                    $2_1 = $2_1 + -6.2831853;
                                                                    if ($2_1 > 3.14159265) {
                                                                     continue
                                                                    }
                                                                    break;
                                                                   }
                                                                  }
                                                                  if ($2_1 < -3.14159265) {
                                                                   while (1) {
                                                                    $2_1 = $2_1 + 6.2831853;
                                                                    if ($2_1 < -3.14159265) {
                                                                     continue
                                                                    }
                                                                    break;
                                                                   }
                                                                  }
                                                                  HEAPF64[$3_1 + 48 >> 3] = $10_1 + $2_1 * .35;
                                                                  $2_1 = $96($5_1 / $6_1);
                                                                  $5_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                  HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .35;
                                                                 }
                                                                 HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .86;
                                                                 HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .86;
                                                                 HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .86;
                                                                 $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                                 block69 : {
                                                                  if (!(HEAPF64[$3_1 + 72 >> 3] < 1.0)) {
                                                                   break block69
                                                                  }
                                                                  if (!($2_1 >= 1.0)) {
                                                                   break block69
                                                                  }
                                                                  $12_1 = HEAP32[264566];
                                                                  if ($12_1 >>> 0 > 63) {
                                                                   break block69
                                                                  }
                                                                  $4_1 = Math_imul($12_1, 80);
                                                                  HEAP32[$4_1 + 1058280 >> 2] = $22;
                                                                  HEAP32[$4_1 + 1058276 >> 2] = $0_1;
                                                                  HEAP32[$4_1 + 1058272 >> 2] = 21;
                                                                  $16 = HEAP32[$3_1 + 4 >> 2];
                                                                  HEAP32[$4_1 + 1058288 >> 2] = HEAP32[$3_1 >> 2];
                                                                  HEAP32[$4_1 + 1058292 >> 2] = $16;
                                                                  $17_1 = HEAP32[$3_1 + 12 >> 2];
                                                                  HEAP32[$4_1 + 1058296 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                                  HEAP32[$4_1 + 1058300 >> 2] = $17_1;
                                                                  $16 = HEAP32[$3_1 + 20 >> 2];
                                                                  HEAP32[$4_1 + 1058304 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                                  HEAP32[$4_1 + 1058308 >> 2] = $16;
                                                                  HEAP32[$4_1 + 1058312 >> 2] = 0;
                                                                  HEAP32[$4_1 + 1058316 >> 2] = 0;
                                                                  HEAP32[$4_1 + 1058320 >> 2] = 0;
                                                                  HEAP32[$4_1 + 1058324 >> 2] = 0;
                                                                  HEAP32[$4_1 + 1058328 >> 2] = 0;
                                                                  HEAP32[$4_1 + 1058332 >> 2] = 0;
                                                                  HEAP32[$4_1 + 1058344 >> 2] = 0;
                                                                  HEAP32[$4_1 + 1058348 >> 2] = 0;
                                                                  HEAP32[$4_1 + 1058336 >> 2] = 0;
                                                                  HEAP32[$4_1 + 1058340 >> 2] = 1074790400;
                                                                  HEAP32[264566] = $12_1 + 1;
                                                                  $12_1 = HEAP32[263955] + 1 | 0;
                                                                  HEAP32[$4_1 + 1058284 >> 2] = $12_1;
                                                                  HEAP32[263955] = $12_1;
                                                                 }
                                                                 if ($2_1 > 32.0) {
                                                                  if (!($11_1 & 2)) {
                                                                   break block71
                                                                  }
                                                                  if ($2_1 > 60.0) {
                                                                   break block71
                                                                  }
                                                                 }
                                                                 if (!($2_1 > 3.0)) {
                                                                  break block39
                                                                 }
                                                                 if (!$8($0_1, 13)) {
                                                                  break block39
                                                                 }
                                                                 HEAP32[$3_1 + 136 >> 2] = 0;
                                                                 HEAP32[$3_1 + 140 >> 2] = 0;
                                                                 break block39;
                                                                case 11:
                                                                 $4_1 = HEAPF64[$27 >> 3] > 0.0 ? $32_1 : $13;
                                                                 $10_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                                 $14_1 = $10_1 * $10_1;
                                                                 $15_1 = HEAPF64[$3_1 + 8 >> 3];
                                                                 $8_1 = HEAPF64[$4_1 + 8 >> 3] - $15_1;
                                                                 $18_1 = HEAPF64[$3_1 + 16 >> 3];
                                                                 $2_1 = HEAPF64[$4_1 + 16 >> 3] - $18_1;
                                                                 $6_1 = $2_1 * $2_1;
                                                                 $19_1 = Math_sqrt($14_1 + $8_1 * $8_1 + $6_1);
                                                                 if (!($19_1 < .4)) {
                                                                  $2_1 = $98($10_1, $2_1);
                                                                  $6_1 = HEAPF64[$3_1 + 48 >> 3];
                                                                  $2_1 = $2_1 - $6_1;
                                                                  if ($2_1 > 3.14159265) {
                                                                   while (1) {
                                                                    $2_1 = $2_1 + -6.2831853;
                                                                    if ($2_1 > 3.14159265) {
                                                                     continue
                                                                    }
                                                                    break;
                                                                   }
                                                                  }
                                                                  if ($2_1 < -3.14159265) {
                                                                   while (1) {
                                                                    $2_1 = $2_1 + 6.2831853;
                                                                    if ($2_1 < -3.14159265) {
                                                                     continue
                                                                    }
                                                                    break;
                                                                   }
                                                                  }
                                                                  HEAPF64[$3_1 + 48 >> 3] = $6_1 + $2_1 * .4;
                                                                  $2_1 = $96($8_1 / $19_1);
                                                                  $6_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                  HEAPF64[$3_1 + 56 >> 3] = $6_1 + ($2_1 - $6_1) * .4;
                                                                  $2_1 = HEAPF64[$4_1 + 16 >> 3] - $18_1;
                                                                  $6_1 = $2_1 * $2_1;
                                                                 }
                                                                 $6_1 = Math_sqrt($14_1 + $6_1);
                                                                 block76 : {
                                                                  if ($6_1 > .5) {
                                                                   $2_1 = $2_1 / $6_1;
                                                                   $10_1 = $10_1 / $6_1;
                                                                   break block76;
                                                                  }
                                                                  $10_1 = HEAPF64[$3_1 + 48 >> 3];
                                                                  $2_1 = $91($10_1);
                                                                  $10_1 = $95($10_1);
                                                                 }
                                                                 $8_1 = HEAPF64[$3_1 + 40 >> 3] * .9;
                                                                 HEAPF64[$3_1 + 40 >> 3] = $8_1;
                                                                 $6_1 = HEAPF64[$3_1 + 32 >> 3] * .9;
                                                                 HEAPF64[$3_1 + 32 >> 3] = $6_1;
                                                                 $14_1 = HEAPF64[$3_1 + 24 >> 3] * .9;
                                                                 HEAPF64[$3_1 + 24 >> 3] = $14_1;
                                                                 if (!HEAPU8[$3_1 + 419 | 0]) {
                                                                  $7 = $7 * 5.0;
                                                                  $5_1 = $5_1 * 5.0;
                                                                  HEAPF64[$3_1 + 40 >> 3] = ($7 * $10_1 + $5_1 * $2_1) * .1 + $8_1;
                                                                  HEAPF64[$3_1 + 24 >> 3] = $14_1 + ($5_1 * $10_1 - $7 * $2_1) * .1;
                                                                 }
                                                                 block78 : {
                                                                  if (HEAPU8[$3_1 + 417 | 0]) {
                                                                   break block78
                                                                  }
                                                                  if ($15_1 > 1500.0) {
                                                                   break block78
                                                                  }
                                                                  HEAPF64[$3_1 + 32 >> 3] = $6_1 * .9;
                                                                 }
                                                                 if (HEAPF64[$3_1 + 64 >> 3] > 2.0) {
                                                                  if ($8($0_1, 23)) {
                                                                   break block55
                                                                  }
                                                                 }
                                                                 if ($33_1) {
                                                                  break block39
                                                                 }
                                                                 if (!(HEAPF64[$3_1 + 64 >> 3] > HEAPF64[$3_1 + 144 >> 3])) {
                                                                  break block39
                                                                 }
                                                                 $12($0_1);
                                                                 break block39;
                                                                case 14:
                                                                 $11_1 = HEAPU8[$3_1 + 423 | 0];
                                                                 $12_1 = HEAPU8[$3_1 + 430 | 0];
                                                                 $19_1 = HEAPF64[$3_1 + 64 >> 3];
                                                                 $4_1 = HEAPU8[$3_1 + 426 | 0];
                                                                 $20_1 = ($4_1 | 0) == 1;
                                                                 if (!($19_1 > ($20_1 ? 12.0 : 10.0))) {
                                                                  break block80
                                                                 }
                                                                 if (($11_1 | $12_1) & 255) {
                                                                  break block80
                                                                 }
                                                                 $2_1 = HEAPF64[$3_1 + 88 >> 3];
                                                                 $5_1 = $20_1 ? 280.0 : 110.0;
                                                                 if (!($2_1 > $5_1)) {
                                                                  break block80
                                                                 }
                                                                 $20_1 = HEAPU8[$3_1 + 414 | 0];
                                                                 if (($4_1 | 0) == 1) {
                                                                  break block81
                                                                 }
                                                                 if (!($20_1 & 12)) {
                                                                  break block80
                                                                 }
                                                                 break block82;
                                                                case 17:
                                                                 $5_1 = HEAPF64[$3_1 + 64 >> 3];
                                                                 $17_1 = HEAP32[$13 + 28 >> 2];
                                                                 HEAP32[$9_1 + 280 >> 2] = HEAP32[$13 + 24 >> 2];
                                                                 HEAP32[$9_1 + 284 >> 2] = $17_1;
                                                                 $16 = HEAP32[$13 + 36 >> 2];
                                                                 HEAP32[$9_1 + 288 >> 2] = HEAP32[$13 + 32 >> 2];
                                                                 HEAP32[$9_1 + 292 >> 2] = $16;
                                                                 $17_1 = HEAP32[$13 + 44 >> 2];
                                                                 HEAP32[$9_1 + 296 >> 2] = HEAP32[$13 + 40 >> 2];
                                                                 HEAP32[$9_1 + 300 >> 2] = $17_1;
                                                                 if (HEAPU8[$13 + 426 | 0] == 1) {
                                                                  if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                                                                   HEAP8[$3_1 + 428 | 0] = 1
                                                                  }
                                                                  HEAP8[$3_1 + 415 | 0] = 0;
                                                                  HEAP32[$3_1 + 72 >> 2] = 0;
                                                                  HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                                  HEAP32[$3_1 + 64 >> 2] = 0;
                                                                  HEAP32[$3_1 + 68 >> 2] = 0;
                                                                  HEAP8[$3_1 + 408 | 0] = 1;
                                                                  HEAP32[$3_1 + 248 >> 2] = 0;
                                                                  HEAP32[$3_1 + 252 >> 2] = 0;
                                                                  break block55;
                                                                 }
                                                                 $25_1 = HEAPU8[$13 + 423 | 0];
                                                                 $12_1 = HEAPU8[$13 + 412 | 0];
                                                                 $2_1 = HEAPF64[$13 + 168 >> 3];
                                                                 $6_1 = HEAPF64[$13 + 160 >> 3];
                                                                 $8_1 = HEAPF64[$13 + 152 >> 3];
                                                                 $14_1 = HEAPF64[$13 + 16 >> 3];
                                                                 $15_1 = HEAPF64[$13 + 8 >> 3];
                                                                 $18_1 = HEAPF64[$13 >> 3];
                                                                 $4_1 = HEAPU8[$13 + 408 | 0];
                                                                 block87 : {
                                                                  block86 : {
                                                                   if ($5_1 < 14.0) {
                                                                    if (($4_1 - 14 & 255) >>> 0 > 2) {
                                                                     break block86
                                                                    }
                                                                   }
                                                                   switch ($12_1 - 1 | 0) {
                                                                   case 0:
                                                                    break block87;
                                                                   case 1:
                                                                    break block88;
                                                                   default:
                                                                    break block89;
                                                                   };
                                                                  }
                                                                  if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                                                                   HEAP8[$3_1 + 428 | 0] = 1
                                                                  }
                                                                  HEAP8[$3_1 + 415 | 0] = 0;
                                                                  HEAP32[$3_1 + 72 >> 2] = 0;
                                                                  HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                                  HEAP32[$3_1 + 64 >> 2] = 0;
                                                                  HEAP32[$3_1 + 68 >> 2] = 0;
                                                                  HEAP8[$3_1 + 408 | 0] = 1;
                                                                  HEAP32[$3_1 + 248 >> 2] = 0;
                                                                  HEAP32[$3_1 + 252 >> 2] = 0;
                                                                  break block55;
                                                                 }
                                                                 $6_1 = 1.0;
                                                                 break block91;
                                                                case 3:
                                                                 break block24;
                                                                case 6:
                                                                 break block26;
                                                                case 9:
                                                                 break block29;
                                                                case 10:
                                                                 break block30;
                                                                case 12:
                                                                 break block32;
                                                                case 13:
                                                                case 22:
                                                                 break block33;
                                                                case 15:
                                                                 break block35;
                                                                case 16:
                                                                 break block36;
                                                                case 18:
                                                                 break block38;
                                                                case 20:
                                                                 break block40;
                                                                case 21:
                                                                 break block41;
                                                                case 23:
                                                                 break block42;
                                                                default:
                                                                 break block39;
                                                                };
                                                               }
                                                               HEAP32[$3_1 + 24 >> 2] = 0;
                                                               HEAP32[$3_1 + 28 >> 2] = 0;
                                                               HEAP32[$3_1 + 32 >> 2] = 0;
                                                               HEAP32[$3_1 + 36 >> 2] = 0;
                                                               HEAP32[$3_1 + 40 >> 2] = 0;
                                                               HEAP32[$3_1 + 44 >> 2] = 0;
                                                               HEAP32[$13 + 24 >> 2] = 0;
                                                               HEAP32[$13 + 28 >> 2] = 0;
                                                               HEAP32[$13 + 32 >> 2] = 0;
                                                               HEAP32[$13 + 36 >> 2] = 0;
                                                               HEAP32[$13 + 40 >> 2] = 0;
                                                               HEAP32[$13 + 44 >> 2] = 0;
                                                               HEAP32[$3_1 + 112 >> 2] = 0;
                                                               HEAP32[$3_1 + 116 >> 2] = 1074266112;
                                                               HEAP32[$13 + 112 >> 2] = 0;
                                                               HEAP32[$13 + 116 >> 2] = 1074266112;
                                                               $1_1 = HEAPF64[$3_1 + 64 >> 3];
                                                               HEAPF64[131972] = $1_1;
                                                               $27 = ($17_1 >>> 0) % 5 | 0;
                                                               if ($1_1 < 52.0) {
                                                                break block55
                                                               }
                                                               $24_1 = HEAPF64[($27 << 3) + 1048952 >> 3];
                                                               $28_1 = HEAPF64[$3_1 + 72 >> 3];
                                                               if (!($28_1 < 52.0 & $1_1 >= 52.0)) {
                                                                $5_1 = HEAPF64[131991];
                                                                $14_1 = HEAPF64[131990];
                                                                $10_1 = HEAPF64[131989];
                                                                $8_1 = HEAPF64[131975];
                                                                $6_1 = HEAPF64[131974];
                                                                $7 = HEAPF64[131973];
                                                                break block94;
                                                               }
                                                               $8_1 = HEAPF64[$13 + 16 >> 3];
                                                               $7 = HEAPF64[$13 >> 3];
                                                               $6_1 = HEAPF64[$13 + 8 >> 3];
                                                               block97 : {
                                                                if (!($6_1 > 4.0e4)) {
                                                                 $4_1 = $6_1 > 1500.0;
                                                                 if (($27 | 0) != 1) {
                                                                  $11_1 = $4_1 ^ 1;
                                                                  break block97;
                                                                 }
                                                                 if ($4_1) {
                                                                  break block98
                                                                 }
                                                                 if ($3($7, $8_1) & 255) {
                                                                  break block98
                                                                 }
                                                                 break block99;
                                                                }
                                                                $11_1 = 0;
                                                                if (($27 | 0) == 1) {
                                                                 break block98
                                                                }
                                                               }
                                                               $4_1 = ($27 | 0) == 3;
                                                               block100 : {
                                                                switch ($27 - 2 | 0) {
                                                                case 1:
                                                                 HEAP32[263974] = 0;
                                                                 HEAP32[263975] = 0;
                                                                 HEAP32[263972] = 0;
                                                                 HEAP32[263973] = 1072693248;
                                                                 HEAP32[263976] = 0;
                                                                 HEAP32[263977] = 0;
                                                                 $7 = -820.0;
                                                                 $6_1 = -120.0;
                                                                 $8_1 = 1340.0;
                                                                 $4_1 = 1;
                                                                 break block102;
                                                                case 0:
                                                                 break block100;
                                                                default:
                                                                 break block102;
                                                                };
                                                               }
                                                               $4_1 = 0;
                                                               if (!$11_1) {
                                                                break block102
                                                               }
                                                               if (!(Math_sqrt($7 * $7 + $8_1 * $8_1) > 700.0)) {
                                                                break block102
                                                               }
                                                               $6_1 = 0.0;
                                                               $8_1 = -20.0;
                                                               $2_1 = (+HEAPF32[532658] * .8249999999999886 + +HEAPF32[532659] * .17500000000001137) * .8249999999999886 + (+HEAPF32[533298] * .8249999999999886 + +HEAPF32[533299] * .17500000000001137) * .17500000000001137;
                                                               if (!($2_1 < 0.0)) {
                                                                $2_1 = $2_1 != $2_1 ? -120.0 : $2_1;
                                                                $6_1 = $2_1 > -120.0 ? $2_1 : -120.0;
                                                               }
                                                               $7 = -20.0;
                                                               break block102;
                                                              }
                                                              $2_1 = $11_1 & 32 ? 1.0 : $11_1 & 64 ? -1.0 : 0.0;
                                                              block106 : {
                                                               block107 : {
                                                                $5_1 = HEAPF64[$3_1 + 8 >> 3];
                                                                block105 : {
                                                                 if ($5_1 > 4.0e4) {
                                                                  if ($2_1 > 0.0) {
                                                                   break block50
                                                                  }
                                                                  $12_1 = HEAPU8[$13 + 408 | 0];
                                                                  $22 = 0;
                                                                  $20_1 = 0;
                                                                  if (!($2_1 < 0.0)) {
                                                                   break block105
                                                                  }
                                                                  break block106;
                                                                 }
                                                                 $22 = $2_1 > 0.0;
                                                                 $4_1 = $5_1 > 1500.0;
                                                                 $12_1 = HEAPU8[$13 + 408 | 0];
                                                                 if ($2_1 < 0.0) {
                                                                  break block107
                                                                 }
                                                                 $20_1 = $4_1 ^ 1;
                                                                }
                                                                if ($2_1 == 0.0) {
                                                                 break block50
                                                                }
                                                                break block106;
                                                               }
                                                               $20_1 = 0;
                                                               if (!$4_1) {
                                                                break block50
                                                               }
                                                              }
                                                              if (HEAPF64[131993] < 300.0) {
                                                               break block50
                                                              }
                                                              $10_1 = HEAPF64[$3_1 + 88 >> 3];
                                                              if ($10_1 < 200.0) {
                                                               break block50
                                                              }
                                                              if (HEAP32[263920] != 1) {
                                                               break block50
                                                              }
                                                              if (HEAPU8[1055768] == 1) {
                                                               break block50
                                                              }
                                                              $4_1 = $12_1 & 255;
                                                              if (1 << $4_1 & 1196140 ? $4_1 >>> 0 <= 20 : 0) {
                                                               break block50
                                                              }
                                                              $6_1 = HEAPF64[$3_1 + 16 >> 3];
                                                              $8_1 = HEAPF64[$3_1 >> 3];
                                                              block110 : {
                                                               if (!$22) {
                                                                $14_1 = 3100.0;
                                                                $4_1 = 2;
                                                                if (!($5_1 > 4.0e4)) {
                                                                 break block110
                                                                }
                                                                break block111;
                                                               }
                                                               $14_1 = $20_1 ? 3100.0 : 74.0e3;
                                                               $4_1 = 1;
                                                               break block111;
                                                              }
                                                              $7 = $6_1;
                                                              $1_1 = $8_1;
                                                              $10_1 = Math_sqrt($8_1 * $8_1 + $6_1 * $6_1);
                                                              if ($10_1 > 900.0) {
                                                               break block112
                                                              }
                                                              break block113;
                                                             }
                                                             if (HEAPF64[$3_1 + 64 >> 3] > 2.0) {
                                                              if ($8($0_1, ($12_1 | 0) != 5 ? 30 : 28)) {
                                                               break block55
                                                              }
                                                             }
                                                             $11_1 = ($12_1 | 0) != 5;
                                                             if (!$11_1) {
                                                              break block115
                                                             }
                                                             if (HEAPU8[$13 + 408 | 0] != 14) {
                                                              break block115
                                                             }
                                                             if (HEAPU8[$13 + 426 | 0]) {
                                                              break block115
                                                             }
                                                             if (!(HEAPF64[$13 + 64 >> 3] > 3.0)) {
                                                              break block115
                                                             }
                                                             if (!(HEAPF64[$13 + 264 >> 3] < 2.5)) {
                                                              break block115
                                                             }
                                                             if (!(HEAPF64[$3_1 + 88 >> 3] > 90.0)) {
                                                              break block115
                                                             }
                                                             if (!$8($0_1, 1)) {
                                                              break block115
                                                             }
                                                             break block55;
                                                            }
                                                            $6_1 = HEAPF64[$3_1 + 16 >> 3];
                                                            $7 = HEAPF64[$3_1 + 8 >> 3];
                                                            $8_1 = HEAPF64[$3_1 >> 3];
                                                            $14_1 = HEAPF64[$27 >> 3];
                                                            $10_1 = HEAPF64[$3_1 + 64 >> 3];
                                                            $4_1 = HEAPU8[$3_1 + 410 | 0];
                                                            block117 : {
                                                             if ($4_1 >>> 0 > 3) {
                                                              $23_1 = 1.6;
                                                              $21_1 = 56.0;
                                                              $28_1 = 25.0;
                                                              $5_1 = 8.5;
                                                              break block117;
                                                             }
                                                             $12_1 = $4_1 << 3;
                                                             $23_1 = HEAPF64[$12_1 + 1052624 >> 3];
                                                             $21_1 = HEAPF64[$12_1 + 1052592 >> 3];
                                                             $28_1 = HEAPF64[$12_1 + 1052528 >> 3];
                                                             $5_1 = HEAPF64[$12_1 + 1052560 >> 3];
                                                            }
                                                            block118 : {
                                                             if (!($10_1 < $5_1)) {
                                                              break block118
                                                             }
                                                             $12_1 = $14_1 > 0.0 ? $32_1 : $13;
                                                             $2_1 = HEAPF64[$12_1 >> 3] - $8_1;
                                                             $15_1 = HEAPF64[$12_1 + 8 >> 3] - $7;
                                                             $18_1 = HEAPF64[$12_1 + 16 >> 3] - $6_1;
                                                             $19_1 = Math_sqrt($2_1 * $2_1 + $15_1 * $15_1 + $18_1 * $18_1);
                                                             if ($19_1 < .4) {
                                                              break block118
                                                             }
                                                             $2_1 = $98($2_1, $18_1);
                                                             $18_1 = HEAPF64[$3_1 + 48 >> 3];
                                                             $2_1 = $2_1 - $18_1;
                                                             if ($2_1 > 3.14159265) {
                                                              while (1) {
                                                               $2_1 = $2_1 + -6.2831853;
                                                               if ($2_1 > 3.14159265) {
                                                                continue
                                                               }
                                                               break;
                                                              }
                                                             }
                                                             if ($2_1 < -3.14159265) {
                                                              while (1) {
                                                               $2_1 = $2_1 + 6.2831853;
                                                               if ($2_1 < -3.14159265) {
                                                                continue
                                                               }
                                                               break;
                                                              }
                                                             }
                                                             HEAPF64[$3_1 + 48 >> 3] = $18_1 + $2_1 * .5;
                                                             $2_1 = $96($15_1 / $19_1);
                                                             $15_1 = HEAPF64[$3_1 + 56 >> 3];
                                                             HEAPF64[$3_1 + 56 >> 3] = $15_1 + ($2_1 - $15_1) * .5;
                                                            }
                                                            $2_1 = 0.0;
                                                            $15_1 = 1.0;
                                                            $18_1 = 0.0;
                                                            $19_1 = 0.0;
                                                            $12_1 = $14_1 > 0.0 ? $32_1 : $13;
                                                            $8_1 = HEAPF64[$12_1 >> 3] - $8_1;
                                                            $7 = HEAPF64[$12_1 + 8 >> 3] - $7;
                                                            $14_1 = HEAPF64[$12_1 + 16 >> 3] - $6_1;
                                                            $6_1 = Math_sqrt($8_1 * $8_1 + $7 * $7 + $14_1 * $14_1);
                                                            if ($6_1 > 1.0e-09) {
                                                             $19_1 = 1.0 / $6_1;
                                                             $15_1 = $14_1 * $19_1;
                                                             $18_1 = $7 * $19_1;
                                                             $19_1 = $8_1 * $19_1;
                                                            }
                                                            if ($10_1 < $5_1 + 1.0) {
                                                             $2_1 = ($6_1 + -1.75) * 15.0;
                                                             $2_1 = $2_1 != $2_1 ? -2.0 : $2_1;
                                                             $2_1 = Math_min($2_1 > -2.0 ? $2_1 : -2.0, 36.0);
                                                            }
                                                            $24_1 = HEAPF64[$3_1 + 40 >> 3];
                                                            HEAPF64[$3_1 + 40 >> 3] = $24_1 + ($15_1 * $2_1 - $24_1) * .5;
                                                            $15_1 = HEAPF64[$3_1 + 32 >> 3];
                                                            HEAPF64[$3_1 + 32 >> 3] = $15_1 + ($18_1 * $2_1 - $15_1) * .5;
                                                            $15_1 = HEAPF64[$3_1 + 24 >> 3];
                                                            HEAPF64[$3_1 + 24 >> 3] = $15_1 + ($19_1 * $2_1 - $15_1) * .5;
                                                            if (HEAPU8[$3_1 + 417 | 0] == 1) {
                                                             HEAP32[$3_1 + 32 >> 2] = 0;
                                                             HEAP32[$3_1 + 36 >> 2] = 0;
                                                            }
                                                            $2_1 = HEAPF64[$3_1 + 72 >> 3];
                                                            $15_1 = $5_1 + -3.0;
                                                            block124 : {
                                                             if (!($2_1 < $15_1)) {
                                                              break block124
                                                             }
                                                             if (!($10_1 >= $15_1)) {
                                                              break block124
                                                             }
                                                             block126 : {
                                                              if (!($6_1 > 1.0e-09)) {
                                                               $15_1 = 0.0;
                                                               $18_1 = 1.0;
                                                               $19_1 = 0.0;
                                                               break block126;
                                                              }
                                                              $19_1 = 1.0 / $6_1;
                                                              $18_1 = $14_1 * $19_1;
                                                              $15_1 = $7 * $19_1;
                                                              $19_1 = $8_1 * $19_1;
                                                             }
                                                             $20_1 = HEAP32[264566];
                                                             if ($20_1 >>> 0 > 63) {
                                                              break block124
                                                             }
                                                             $12_1 = Math_imul($20_1, 80);
                                                             HEAP32[$12_1 + 1058280 >> 2] = $22;
                                                             HEAP32[$12_1 + 1058276 >> 2] = $0_1;
                                                             HEAP32[$12_1 + 1058272 >> 2] = 1;
                                                             $16 = HEAP32[$3_1 + 4 >> 2];
                                                             HEAP32[$12_1 + 1058288 >> 2] = HEAP32[$3_1 >> 2];
                                                             HEAP32[$12_1 + 1058292 >> 2] = $16;
                                                             $17_1 = HEAP32[$3_1 + 12 >> 2];
                                                             HEAP32[$12_1 + 1058296 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                             HEAP32[$12_1 + 1058300 >> 2] = $17_1;
                                                             $16 = HEAP32[$3_1 + 20 >> 2];
                                                             HEAP32[$12_1 + 1058304 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                             HEAP32[$12_1 + 1058308 >> 2] = $16;
                                                             HEAPF64[$12_1 + 1058344 >> 3] = $4_1 >>> 0;
                                                             HEAPF64[$12_1 + 1058336 >> 3] = $23_1;
                                                             HEAPF64[$12_1 + 1058328 >> 3] = $18_1;
                                                             HEAPF64[$12_1 + 1058320 >> 3] = $15_1;
                                                             HEAPF64[$12_1 + 1058312 >> 3] = $19_1;
                                                             HEAP32[264566] = $20_1 + 1;
                                                             $20_1 = HEAP32[263955] + 1 | 0;
                                                             HEAP32[$12_1 + 1058284 >> 2] = $20_1;
                                                             HEAP32[263955] = $20_1;
                                                            }
                                                            if (!($2_1 < $5_1 & $5_1 <= $10_1)) {
                                                             if (!($5_1 < $10_1)) {
                                                              break block129
                                                             }
                                                             if (!($5_1 + 3.0 > $10_1)) {
                                                              break block129
                                                             }
                                                             if (HEAPU8[$3_1 + 415 | 0]) {
                                                              break block129
                                                             }
                                                            }
                                                            $12_1 = $23($0_1, 3.5) & 255;
                                                            if (!$12_1) {
                                                             break block129
                                                            }
                                                            HEAP8[$3_1 + 415 | 0] = 1;
                                                            $2_1 = 1.0;
                                                            $10_1 = 0.0;
                                                            $15_1 = 0.0;
                                                            if ($6_1 > 1.0e-09) {
                                                             $10_1 = 1.0 / $6_1;
                                                             $2_1 = $14_1 * $10_1;
                                                             $15_1 = $7 * $10_1;
                                                             $10_1 = $8_1 * $10_1;
                                                            }
                                                            HEAPF64[$9_1 + 104 >> 3] = $2_1;
                                                            HEAPF64[$9_1 + 96 >> 3] = $15_1;
                                                            HEAPF64[$9_1 + 88 >> 3] = $10_1;
                                                            $6_1 = HEAPF64[$3_1 + 16 >> 3];
                                                            HEAPF64[$9_1 + 128 >> 3] = $6_1 + (HEAPF64[$13 + 16 >> 3] - $6_1) * .62 + 0.0;
                                                            $6_1 = HEAPF64[$3_1 + 8 >> 3];
                                                            HEAPF64[$9_1 + 120 >> 3] = (($4_1 | 0) == 3 ? .95 : 1.45) + ($6_1 + (HEAPF64[$13 + 8 >> 3] - $6_1) * .62);
                                                            $6_1 = HEAPF64[$3_1 >> 3];
                                                            HEAPF64[$9_1 + 112 >> 3] = $6_1 + (HEAPF64[$13 >> 3] - $6_1) * .62 + 0.0;
                                                            block133 : {
                                                             switch ($12_1 - 2 | 0) {
                                                             case 1:
                                                              $20($22, $0_1, $9_1 + 112 | 0, $9_1 + 88 | 0);
                                                              break block129;
                                                             case 0:
                                                              HEAPF64[$13 + 40 >> 3] = $2_1 * 7.0;
                                                              HEAPF64[$13 + 32 >> 3] = $15_1 * 7.0;
                                                              HEAPF64[$13 + 24 >> 3] = $10_1 * 7.0;
                                                              $12_1 = ($4_1 | 0) == 4;
                                                              $6_1 = HEAPF64[$13 + 104 >> 3] - ($12_1 ? 150.0 : 72.0);
                                                              HEAPF64[$13 + 104 >> 3] = $6_1;
                                                              $20_1 = HEAP32[264566];
                                                              if ($20_1 >>> 0 < 64) {
                                                               break block134
                                                              }
                                                              break block135;
                                                             default:
                                                              break block133;
                                                             };
                                                            }
                                                            block136 : {
                                                             if (HEAPU8[$13 + 409 | 0] != 1) {
                                                              break block136
                                                             }
                                                             if ((HEAPU8[$13 + 408 | 0] - 4 & 255) >>> 0 > 2) {
                                                              break block136
                                                             }
                                                             if (!($21_1 < HEAPF64[$13 + 80 >> 3])) {
                                                              break block136
                                                             }
                                                             $15($0_1, $22, $21_1 * .8);
                                                             $12_1 = HEAP32[264566];
                                                             if ($12_1 >>> 0 >= 64) {
                                                              break block137
                                                             }
                                                             $11_1 = Math_imul($12_1, 80);
                                                             HEAP32[$11_1 + 1058280 >> 2] = $22;
                                                             HEAP32[$11_1 + 1058276 >> 2] = $0_1;
                                                             HEAP32[$11_1 + 1058272 >> 2] = 34;
                                                             $17_1 = HEAP32[$9_1 + 116 >> 2];
                                                             HEAP32[$11_1 + 1058288 >> 2] = HEAP32[$9_1 + 112 >> 2];
                                                             HEAP32[$11_1 + 1058292 >> 2] = $17_1;
                                                             $16 = HEAP32[$9_1 + 124 >> 2];
                                                             HEAP32[$11_1 + 1058296 >> 2] = HEAP32[$9_1 + 120 >> 2];
                                                             HEAP32[$11_1 + 1058300 >> 2] = $16;
                                                             $17_1 = HEAP32[$9_1 + 132 >> 2];
                                                             HEAP32[$11_1 + 1058304 >> 2] = HEAP32[$9_1 + 128 >> 2];
                                                             HEAP32[$11_1 + 1058308 >> 2] = $17_1;
                                                             $16 = HEAP32[$9_1 + 92 >> 2];
                                                             HEAP32[$11_1 + 1058312 >> 2] = HEAP32[$9_1 + 88 >> 2];
                                                             HEAP32[$11_1 + 1058316 >> 2] = $16;
                                                             $17_1 = HEAP32[$9_1 + 100 >> 2];
                                                             HEAP32[$11_1 + 1058320 >> 2] = HEAP32[$9_1 + 96 >> 2];
                                                             HEAP32[$11_1 + 1058324 >> 2] = $17_1;
                                                             $16 = HEAP32[$9_1 + 108 >> 2];
                                                             HEAP32[$11_1 + 1058328 >> 2] = HEAP32[$9_1 + 104 >> 2];
                                                             HEAP32[$11_1 + 1058332 >> 2] = $16;
                                                             $22 = HEAP32[263955] + 1 | 0;
                                                             HEAP32[$11_1 + 1058284 >> 2] = $22;
                                                             HEAP32[263955] = $22;
                                                             HEAPF64[$11_1 + 1058344 >> 3] = $4_1 >>> 0;
                                                             HEAPF64[$11_1 + 1058336 >> 3] = $23_1;
                                                             HEAP32[264566] = $12_1 + 1;
                                                             break block137;
                                                            }
                                                            HEAP32[$13 + 264 >> 2] = 0;
                                                            HEAP32[$13 + 268 >> 2] = 0;
                                                            $15($0_1, $22, $21_1);
                                                            $25_1 = HEAPU8[$13 + 432 | 0] + 1 | 0;
                                                            HEAP8[$13 + 432 | 0] = $25_1;
                                                            $6_1 = +($4_1 >>> 0);
                                                            $8_1 = HEAPF64[$13 + 80 >> 3];
                                                            $20_1 = HEAP32[264566];
                                                            if ($20_1 >>> 0 < 64) {
                                                             break block138
                                                            }
                                                            break block139;
                                                           }
                                                           $2_1 = $2_1 + HEAPF64[$3_1 + 336 >> 3];
                                                           HEAPF64[$3_1 + 336 >> 3] = $2_1;
                                                           if (!($2_1 > 13.0)) {
                                                            break block60
                                                           }
                                                           HEAP8[$3_1 + 411 | 0] = 0;
                                                          }
                                                          $20_1 = $14_1 > 88.0 & HEAPF64[131993] >= 780.0;
                                                          $12_1 = 4;
                                                          block141 : {
                                                           if ($20_1) {
                                                            break block141
                                                           }
                                                           $12_1 = 3;
                                                           if ($14_1 > 54.0) {
                                                            break block141
                                                           }
                                                           $12_1 = $14_1 > 24.0 ? 2 : 1;
                                                          }
                                                          if (($12_1 | 0) == HEAPU8[$3_1 + 413 | 0]) {
                                                           break block143
                                                          }
                                                          HEAP8[$3_1 + 413 | 0] = $12_1;
                                                          $25_1 = HEAP32[264566];
                                                          if ($25_1 >>> 0 > 63) {
                                                           break block143
                                                          }
                                                          $4_1 = Math_imul($25_1, 80);
                                                          HEAP32[$4_1 + 1058280 >> 2] = $22;
                                                          HEAP32[$4_1 + 1058276 >> 2] = $0_1;
                                                          HEAP32[$4_1 + 1058272 >> 2] = 21;
                                                          $17_1 = HEAP32[$3_1 + 4 >> 2];
                                                          HEAP32[$4_1 + 1058288 >> 2] = HEAP32[$3_1 >> 2];
                                                          HEAP32[$4_1 + 1058292 >> 2] = $17_1;
                                                          $16 = HEAP32[$3_1 + 12 >> 2];
                                                          HEAP32[$4_1 + 1058296 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                          HEAP32[$4_1 + 1058300 >> 2] = $16;
                                                          $17_1 = HEAP32[$3_1 + 20 >> 2];
                                                          HEAP32[$4_1 + 1058304 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                          HEAP32[$4_1 + 1058308 >> 2] = $17_1;
                                                          HEAP32[$4_1 + 1058312 >> 2] = 0;
                                                          HEAP32[$4_1 + 1058316 >> 2] = 0;
                                                          HEAP32[$4_1 + 1058320 >> 2] = 0;
                                                          HEAP32[$4_1 + 1058324 >> 2] = 0;
                                                          HEAP32[$4_1 + 1058328 >> 2] = 0;
                                                          HEAP32[$4_1 + 1058332 >> 2] = 0;
                                                          HEAP32[$4_1 + 1058344 >> 2] = 0;
                                                          HEAP32[$4_1 + 1058348 >> 2] = 0;
                                                          HEAP32[264566] = $25_1 + 1;
                                                          $25_1 = HEAP32[263955] + 1 | 0;
                                                          HEAP32[$4_1 + 1058284 >> 2] = $25_1;
                                                          HEAP32[263955] = $25_1;
                                                          HEAPF64[$4_1 + 1058336 >> 3] = $20_1 ? 5.0 : +($12_1 >>> 0);
                                                          break block143;
                                                         }
                                                         HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .75;
                                                         HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .75;
                                                         HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .75;
                                                         $8_1 = HEAPF64[$3_1 + 16 >> 3];
                                                         $7 = HEAPF64[$3_1 + 8 >> 3];
                                                         $14_1 = HEAPF64[$3_1 >> 3];
                                                         $15_1 = HEAPF64[$27 >> 3];
                                                         $5_1 = HEAPF64[$3_1 + 64 >> 3];
                                                         if (!($5_1 < 7.0)) {
                                                          break block144
                                                         }
                                                         $4_1 = $15_1 > 0.0 ? $32_1 : $13;
                                                         $2_1 = HEAPF64[$4_1 >> 3] - $14_1;
                                                         $10_1 = HEAPF64[$4_1 + 8 >> 3] - $7;
                                                         $6_1 = HEAPF64[$4_1 + 16 >> 3] - $8_1;
                                                         $18_1 = Math_sqrt($2_1 * $2_1 + $10_1 * $10_1 + $6_1 * $6_1);
                                                         if (!($18_1 < .4)) {
                                                          $2_1 = $98($2_1, $6_1);
                                                          $6_1 = HEAPF64[$3_1 + 48 >> 3];
                                                          $2_1 = $2_1 - $6_1;
                                                          if ($2_1 > 3.14159265) {
                                                           while (1) {
                                                            $2_1 = $2_1 + -6.2831853;
                                                            if ($2_1 > 3.14159265) {
                                                             continue
                                                            }
                                                            break;
                                                           }
                                                          }
                                                          if ($2_1 < -3.14159265) {
                                                           while (1) {
                                                            $2_1 = $2_1 + 6.2831853;
                                                            if ($2_1 < -3.14159265) {
                                                             continue
                                                            }
                                                            break;
                                                           }
                                                          }
                                                          HEAPF64[$3_1 + 48 >> 3] = $6_1 + $2_1 * .6;
                                                          $2_1 = $96($10_1 / $18_1);
                                                          $10_1 = HEAPF64[$3_1 + 56 >> 3];
                                                          HEAPF64[$3_1 + 56 >> 3] = $10_1 + ($2_1 - $10_1) * .6;
                                                         }
                                                         if ($11_1 >>> 0 <= 65535) {
                                                          break block144
                                                         }
                                                         $4_1 = $11($11_1) & 255;
                                                         if (!$4_1) {
                                                          break block144
                                                         }
                                                         HEAP8[$3_1 + 411 | 0] = $4_1;
                                                         break block144;
                                                        }
                                                        HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .9;
                                                        HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .9;
                                                        HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .9;
                                                       }
                                                       if (!(HEAPF64[$3_1 + 72 >> 3] < 5.0)) {
                                                        break block148
                                                       }
                                                       $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                       if (!($2_1 >= 5.0)) {
                                                        break block149
                                                       }
                                                       $26($9_1 + 232 | 0, $0_1);
                                                       $2_1 = 0.0;
                                                       $5_1 = 0.0;
                                                       $10_1 = 1.0;
                                                       $6_1 = HEAPF64[$9_1 + 232 >> 3];
                                                       $8_1 = HEAPF64[$9_1 + 240 >> 3];
                                                       $7 = HEAPF64[$9_1 + 248 >> 3];
                                                       $14_1 = Math_sqrt($6_1 * $6_1 + $8_1 * $8_1 + $7 * $7);
                                                       if ($14_1 > 1.0e-09) {
                                                        $2_1 = 1.0 / $14_1;
                                                        $10_1 = $7 * $2_1;
                                                        $5_1 = $8_1 * $2_1;
                                                        $2_1 = $6_1 * $2_1;
                                                       }
                                                       $8_1 = HEAPF64[$9_1 + 256 >> 3];
                                                       $4_1 = HEAPU8[$3_1 + 422 | 0];
                                                       $17($9_1 + 232 | 0, $0_1);
                                                       $11_1 = HEAP32[263911];
                                                       $11_1 = $11_1 << 13 ^ $11_1;
                                                       $11_1 = $11_1 >>> 17 ^ $11_1;
                                                       $11_1 = $11_1 << 5 ^ $11_1;
                                                       $12_1 = $11_1 << 13 ^ $11_1;
                                                       $12_1 = $12_1 >>> 17 ^ $12_1;
                                                       $12_1 = $12_1 << 5 ^ $12_1;
                                                       HEAP32[263911] = $12_1;
                                                       $7 = $4_1 ? -1.0 : 1.0;
                                                       $6_1 = $7 * .25;
                                                       $19_1 = HEAPF64[$9_1 + 272 >> 3];
                                                       $14_1 = $10_1 * 1.1 + $6_1 * $19_1 + (HEAPF64[$3_1 + 16 >> 3] + 0.0);
                                                       $24_1 = HEAPF64[$9_1 + 264 >> 3];
                                                       $15_1 = $5_1 * 1.1 + $6_1 * $24_1 + (HEAPF64[$3_1 + 8 >> 3] + 1.45);
                                                       $23_1 = HEAPF64[$9_1 + 256 >> 3];
                                                       $18_1 = $2_1 * 1.1 + $23_1 * $6_1 + (HEAPF64[$3_1 >> 3] + 0.0);
                                                       $20_1 = HEAPU8[$3_1 + 409 | 0];
                                                       if (!HEAPU8[1054160]) {
                                                        $4_1 = 1054104;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1054224]) {
                                                        $4_1 = 1054168;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1054288]) {
                                                        $4_1 = 1054232;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1054352]) {
                                                        $4_1 = 1054296;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1054416]) {
                                                        $4_1 = 1054360;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1054480]) {
                                                        $4_1 = 1054424;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1054544]) {
                                                        $4_1 = 1054488;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1054608]) {
                                                        $4_1 = 1054552;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1054672]) {
                                                        $4_1 = 1054616;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1054736]) {
                                                        $4_1 = 1054680;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1054800]) {
                                                        $4_1 = 1054744;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1054864]) {
                                                        $4_1 = 1054808;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1054928]) {
                                                        $4_1 = 1054872;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1054992]) {
                                                        $4_1 = 1054936;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1055056]) {
                                                        $4_1 = 1055e3;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1055120]) {
                                                        $4_1 = 1055064;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1055184]) {
                                                        $4_1 = 1055128;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1055248]) {
                                                        $4_1 = 1055192;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1055312]) {
                                                        $4_1 = 1055256;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1055376]) {
                                                        $4_1 = 1055320;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1055440]) {
                                                        $4_1 = 1055384;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1055504]) {
                                                        $4_1 = 1055448;
                                                        break block152;
                                                       }
                                                       if (!HEAPU8[1055568]) {
                                                        $4_1 = 1055512;
                                                        break block152;
                                                       }
                                                       if (HEAPU8[1055632]) {
                                                        break block175
                                                       }
                                                       $4_1 = 1055576;
                                                       break block152;
                                                      }
                                                      HEAP8[$3_1 + 408 | 0] = 9;
                                                      HEAP32[$3_1 + 136 >> 2] = 0;
                                                      HEAP32[$3_1 + 140 >> 2] = 0;
                                                      HEAP8[$3_1 + 415 | 0] = 0;
                                                      HEAP32[$3_1 + 72 >> 2] = 0;
                                                      HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                      HEAP32[$3_1 + 64 >> 2] = 0;
                                                      HEAP32[$3_1 + 68 >> 2] = 0;
                                                      HEAP32[$3_1 + 248 >> 2] = 0;
                                                      HEAP32[$3_1 + 252 >> 2] = 0;
                                                      HEAPF64[$3_1 + 88 >> 3] = HEAPF64[$3_1 + 88 >> 3] + -260.0;
                                                      $26($9_1 + 232 | 0, $0_1);
                                                      $2_1 = HEAPF64[$9_1 + 232 >> 3];
                                                      $5_1 = HEAPF64[$9_1 + 240 >> 3];
                                                      $10_1 = HEAPF64[$9_1 + 248 >> 3];
                                                      $6_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $10_1 * $10_1);
                                                      block177 : {
                                                       if ($6_1 > 1.0e-09) {
                                                        HEAP32[$3_1 + 176 >> 2] = 0;
                                                        HEAP32[$3_1 + 180 >> 2] = 0;
                                                        $6_1 = 1.0 / $6_1;
                                                        $10_1 = $10_1 * $6_1;
                                                        HEAPF64[$3_1 + 168 >> 3] = $10_1;
                                                        $5_1 = $5_1 * $6_1;
                                                        HEAPF64[$3_1 + 160 >> 3] = $5_1;
                                                        $2_1 = $2_1 * $6_1;
                                                        HEAPF64[$3_1 + 152 >> 3] = $2_1;
                                                        if (HEAPU8[$3_1 + 409 | 0] != 2) {
                                                         break block177
                                                        }
                                                        break block39;
                                                       }
                                                       HEAP32[$3_1 + 160 >> 2] = 0;
                                                       HEAP32[$3_1 + 164 >> 2] = 0;
                                                       HEAP32[$3_1 + 152 >> 2] = 0;
                                                       HEAP32[$3_1 + 156 >> 2] = 0;
                                                       HEAP32[$3_1 + 176 >> 2] = 0;
                                                       HEAP32[$3_1 + 180 >> 2] = 0;
                                                       HEAP32[$3_1 + 168 >> 2] = 0;
                                                       HEAP32[$3_1 + 172 >> 2] = 1072693248;
                                                       if (HEAPU8[$3_1 + 409 | 0] == 2) {
                                                        break block39
                                                       }
                                                       $10_1 = 1.0;
                                                       $2_1 = 0.0;
                                                       $5_1 = 0.0;
                                                      }
                                                      $11_1 = HEAP32[264566];
                                                      if ($11_1 >>> 0 > 63) {
                                                       break block39
                                                      }
                                                      $4_1 = Math_imul($11_1, 80);
                                                      HEAP32[$4_1 + 1058280 >> 2] = $22;
                                                      HEAP32[$4_1 + 1058276 >> 2] = $0_1;
                                                      HEAP32[$4_1 + 1058272 >> 2] = 14;
                                                      $16 = HEAP32[$3_1 + 4 >> 2];
                                                      HEAP32[$4_1 + 1058288 >> 2] = HEAP32[$3_1 >> 2];
                                                      HEAP32[$4_1 + 1058292 >> 2] = $16;
                                                      $17_1 = HEAP32[$3_1 + 12 >> 2];
                                                      HEAP32[$4_1 + 1058296 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                      HEAP32[$4_1 + 1058300 >> 2] = $17_1;
                                                      $16 = HEAP32[$3_1 + 20 >> 2];
                                                      HEAP32[$4_1 + 1058304 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                      HEAP32[$4_1 + 1058308 >> 2] = $16;
                                                      HEAP32[$4_1 + 1058344 >> 2] = 0;
                                                      HEAP32[$4_1 + 1058348 >> 2] = 0;
                                                      HEAP32[$4_1 + 1058336 >> 2] = 0;
                                                      HEAP32[$4_1 + 1058340 >> 2] = 1072693248;
                                                      HEAPF64[$4_1 + 1058328 >> 3] = $10_1;
                                                      HEAPF64[$4_1 + 1058320 >> 3] = $5_1;
                                                      HEAPF64[$4_1 + 1058312 >> 3] = $2_1;
                                                      HEAP32[264566] = $11_1 + 1;
                                                      $11_1 = HEAP32[263955] + 1 | 0;
                                                      HEAP32[$4_1 + 1058284 >> 2] = $11_1;
                                                      HEAP32[263955] = $11_1;
                                                      break block39;
                                                     }
                                                     block178 : {
                                                      if (!(HEAPF64[$3_1 + 64 >> 3] > 22.0)) {
                                                       break block178
                                                      }
                                                      if (HEAPU8[1055816]) {
                                                       break block178
                                                      }
                                                      if (!(HEAPU8[$3_1 + 414 | 0] & 12)) {
                                                       break block178
                                                      }
                                                      if ($8($0_1, 12)) {
                                                       break block55
                                                      }
                                                      $17_1 = HEAPU8[$3_1 + 409 | 0];
                                                     }
                                                     HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .8;
                                                     HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .8;
                                                     HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .8;
                                                     if (($17_1 & 255) == 2) {
                                                      $17_1 = $11_1;
                                                      $16 = $0_1;
                                                      $11_1 = Math_imul($0_1, 448);
                                                      $20_1 = $11_1 + 1053208 | 0;
                                                      $33_1 = $0_1 ^ 1;
                                                      $30_1 = Math_imul($33_1, 448);
                                                      $12_1 = HEAPU8[$30_1 + 1053616 | 0];
                                                      $8_1 = HEAPF64[$30_1 + 1053320 >> 3];
                                                      $25_1 = $30_1 + 1053208 | 0;
                                                      $30_1 = HEAPF64[($33_1 << 3) + 1055824 >> 3] > 0.0 ? Math_imul($33_1, 24) + 1055840 | 0 : $25_1;
                                                      $5_1 = HEAPF64[$30_1 >> 3] - HEAPF64[$11_1 + 1053208 >> 3];
                                                      $7 = HEAPF64[$30_1 + 8 >> 3] - HEAPF64[$11_1 + 1053216 >> 3];
                                                      $2_1 = HEAPF64[$30_1 + 16 >> 3] - HEAPF64[$11_1 + 1053224 >> 3];
                                                      $18_1 = Math_sqrt($5_1 * $5_1 + $7 * $7 + $2_1 * $2_1);
                                                      if (!($18_1 < .4)) {
                                                       $21_1 = $98($5_1, $2_1);
                                                       $10_1 = HEAPF64[$20_1 + 48 >> 3];
                                                       $26_1 = $21_1 - $10_1;
                                                       if ($26_1 > 3.14159265) {
                                                        while (1) {
                                                         $26_1 = $26_1 + -6.2831853;
                                                         if ($26_1 > 3.14159265) {
                                                          continue
                                                         }
                                                         break;
                                                        }
                                                       }
                                                       if ($26_1 < -3.14159265) {
                                                        while (1) {
                                                         $26_1 = $26_1 + 6.2831853;
                                                         if ($26_1 < -3.14159265) {
                                                          continue
                                                         }
                                                         break;
                                                        }
                                                       }
                                                       HEAPF64[$20_1 + 48 >> 3] = $10_1 + $26_1 * .4;
                                                       $26_1 = $96($7 / $18_1);
                                                       $10_1 = HEAPF64[$20_1 + 56 >> 3];
                                                       HEAPF64[$20_1 + 56 >> 3] = $10_1 + ($26_1 - $10_1) * .4;
                                                      }
                                                      $26_1 = HEAPF64[$20_1 + 64 >> 3];
                                                      block310 : {
                                                       if (!($26_1 < 2.0)) {
                                                        break block310
                                                       }
                                                       block5 : {
                                                        if (!($18_1 > 1.0e-09)) {
                                                         $10_1 = 0.0;
                                                         $21_1 = 1.0;
                                                         $6_1 = 0.0;
                                                         break block5;
                                                        }
                                                        $6_1 = 1.0 / $18_1;
                                                        $21_1 = $2_1 * $6_1;
                                                        $10_1 = $7 * $6_1;
                                                        $6_1 = $5_1 * $6_1;
                                                       }
                                                       $30_1 = HEAP32[264566];
                                                       if ($30_1 >>> 0 > 63) {
                                                        break block310
                                                       }
                                                       $11_1 = Math_imul($30_1, 80);
                                                       HEAP32[$11_1 + 1058280 >> 2] = $33_1;
                                                       HEAP32[$11_1 + 1058276 >> 2] = $16;
                                                       HEAP32[$11_1 + 1058272 >> 2] = 32;
                                                       $33_1 = HEAP32[$20_1 + 4 >> 2];
                                                       HEAP32[$11_1 + 1058288 >> 2] = HEAP32[$20_1 >> 2];
                                                       HEAP32[$11_1 + 1058292 >> 2] = $33_1;
                                                       $16 = HEAP32[$20_1 + 12 >> 2];
                                                       HEAP32[$11_1 + 1058296 >> 2] = HEAP32[$20_1 + 8 >> 2];
                                                       HEAP32[$11_1 + 1058300 >> 2] = $16;
                                                       $33_1 = HEAP32[$20_1 + 20 >> 2];
                                                       HEAP32[$11_1 + 1058304 >> 2] = HEAP32[$20_1 + 16 >> 2];
                                                       HEAP32[$11_1 + 1058308 >> 2] = $33_1;
                                                       HEAP32[$11_1 + 1058344 >> 2] = 0;
                                                       HEAP32[$11_1 + 1058348 >> 2] = 0;
                                                       HEAP32[$11_1 + 1058336 >> 2] = 0;
                                                       HEAP32[$11_1 + 1058340 >> 2] = 1072693248;
                                                       HEAPF64[$11_1 + 1058328 >> 3] = $21_1;
                                                       HEAPF64[$11_1 + 1058320 >> 3] = $10_1;
                                                       HEAPF64[$11_1 + 1058312 >> 3] = $6_1;
                                                       HEAP32[264566] = $30_1 + 1;
                                                       $16 = HEAP32[263955] + 1 | 0;
                                                       HEAP32[$11_1 + 1058284 >> 2] = $16;
                                                       HEAP32[263955] = $16;
                                                      }
                                                      block12 : {
                                                       block11 : {
                                                        block7 : {
                                                         if (1 << $12_1 & 1852416 ? $12_1 >>> 0 <= 20 : 0) {
                                                          break block7
                                                         }
                                                         if (!($8_1 <= 0.0)) {
                                                          break block7
                                                         }
                                                         if (!($18_1 < 75.0)) {
                                                          break block7
                                                         }
                                                         $8_1 = 1.0;
                                                         $26_1 = $26_1 / 14.0;
                                                         $26_1 = $26_1 != $26_1 ? 0.0 : $26_1;
                                                         $26_1 = Math_min($26_1 > 0.0 ? $26_1 : 0.0, 1.0);
                                                         $6_1 = (($12_1 | 0) == 11 ? .25 : 1.0) * (($18_1 * .85 + 12.0) * ($26_1 * $26_1 * (3.0 - ($26_1 + $26_1))));
                                                         $10_1 = 0.0;
                                                         $21_1 = 0.0;
                                                         if ($18_1 > 1.0e-09) {
                                                          $26_1 = 1.0 / $18_1;
                                                          $8_1 = $2_1 * $26_1;
                                                          $10_1 = $5_1 * $26_1;
                                                          $21_1 = $7 * $26_1;
                                                         }
                                                         $26_1 = $18_1 + -2.2;
                                                         $26_1 = $26_1 != $26_1 ? 0.0 : $26_1;
                                                         $26_1 = $26_1 > 0.0 ? $26_1 : 0.0;
                                                         $5_1 = $1_1 * $6_1;
                                                         $5_1 = $5_1 != $5_1 ? $26_1 : $5_1;
                                                         $26_1 = $5_1 < $26_1 ? $5_1 : $26_1;
                                                         $5_1 = HEAPF64[$25_1 + 16 >> 3] - $26_1 * $8_1;
                                                         HEAPF64[$25_1 + 16 >> 3] = $5_1;
                                                         HEAPF64[$25_1 + 8 >> 3] = HEAPF64[$25_1 + 8 >> 3] - $26_1 * $21_1;
                                                         $7 = HEAPF64[$25_1 >> 3] - $26_1 * $10_1;
                                                         HEAPF64[$25_1 >> 3] = $7;
                                                         $5_1 = $2($7, $5_1);
                                                         if ($5_1 > HEAPF64[$25_1 + 8 >> 3]) {
                                                          HEAPF64[$25_1 + 8 >> 3] = $5_1
                                                         }
                                                         if ($26_1 > .02) {
                                                          HEAPF64[$25_1 + 40 >> 3] = $8_1 * -8.0;
                                                          HEAPF64[$25_1 + 32 >> 3] = $21_1 * -8.0;
                                                          HEAPF64[$25_1 + 24 >> 3] = $10_1 * -8.0;
                                                         }
                                                         $26_1 = HEAPF64[$20_1 + 64 >> 3];
                                                         if (!($18_1 < 3.4)) {
                                                          break block7
                                                         }
                                                         if (($12_1 | 0) == 11) {
                                                          break block7
                                                         }
                                                         if ($26_1 > 8.0) {
                                                          break block11
                                                         }
                                                        }
                                                        if (!($26_1 > 66.0)) {
                                                         break block12
                                                        }
                                                        if (HEAPF64[$20_1 + 8 >> 3] - $2(HEAPF64[$20_1 >> 3], HEAPF64[$20_1 + 16 >> 3]) > 4.0) {
                                                         HEAP8[$20_1 + 428 | 0] = 1
                                                        }
                                                        HEAP8[$20_1 + 415 | 0] = 0;
                                                        HEAP32[$20_1 + 72 >> 2] = 0;
                                                        HEAP32[$20_1 + 76 >> 2] = -1074790400;
                                                        HEAP32[$20_1 + 64 >> 2] = 0;
                                                        HEAP32[$20_1 + 68 >> 2] = 0;
                                                        HEAP8[$20_1 + 408 | 0] = 1;
                                                        HEAP32[$20_1 + 248 >> 2] = 0;
                                                        HEAP32[$20_1 + 252 >> 2] = 0;
                                                        break block39;
                                                       }
                                                       HEAP8[$20_1 + 413 | 0] = 2;
                                                       HEAP8[$20_1 + 408 | 0] = 6;
                                                       HEAP32[$20_1 + 136 >> 2] = 0;
                                                       HEAP32[$20_1 + 140 >> 2] = 0;
                                                       $26_1 = +($17_1 << 8 >> 24) / 127.0;
                                                       $5_1 = +($17_1 >> 24) / 127.0;
                                                       $17_1 = 0;
                                                       block1411 : {
                                                        if ($26_1 * $26_1 + $5_1 * $5_1 < .16) {
                                                         break block1411
                                                        }
                                                        if (!(Math_abs($5_1) >= Math_abs($26_1))) {
                                                         $17_1 = $26_1 < 0.0 ? 3 : 4;
                                                         break block1411;
                                                        }
                                                        $17_1 = $5_1 > 0.0 ? 1 : 2;
                                                       }
                                                       HEAP8[$20_1 + 411 | 0] = $17_1;
                                                       HEAP8[$20_1 + 415 | 0] = 0;
                                                       HEAP32[$20_1 + 72 >> 2] = 0;
                                                       HEAP32[$20_1 + 76 >> 2] = -1074790400;
                                                       HEAP32[$20_1 + 248 >> 2] = 0;
                                                       HEAP32[$20_1 + 252 >> 2] = 0;
                                                       HEAP32[$20_1 + 64 >> 2] = 0;
                                                       HEAP32[$20_1 + 68 >> 2] = 1073741824;
                                                       $20_1 = HEAPU8[$25_1 + 408 | 0];
                                                       if ($20_1 >>> 0 > 8) {
                                                        break block12
                                                       }
                                                       if (!(1 << $20_1 & 274)) {
                                                        break block12
                                                       }
                                                       HEAP8[$25_1 + 415 | 0] = 0;
                                                       HEAP32[$25_1 + 72 >> 2] = 0;
                                                       HEAP32[$25_1 + 76 >> 2] = -1074790400;
                                                       HEAP32[$25_1 + 64 >> 2] = 0;
                                                       HEAP32[$25_1 + 68 >> 2] = 0;
                                                       HEAP8[$25_1 + 408 | 0] = 13;
                                                       HEAP32[$25_1 + 248 >> 2] = 0;
                                                       HEAP32[$25_1 + 252 >> 2] = 0;
                                                       HEAP8[$25_1 + 410 | 0] = 3;
                                                       HEAP32[$25_1 + 144 >> 2] = 0;
                                                       HEAP32[$25_1 + 148 >> 2] = 1077542912;
                                                      }
                                                      break block39;
                                                     }
                                                     $10_1 = HEAPF64[$3_1 + 8 >> 3];
                                                     $6_1 = HEAPF64[$13 + 8 >> 3] + 1.1;
                                                     HEAPF64[$9_1 + 192 >> 3] = $6_1;
                                                     $5_1 = HEAPF64[$3_1 >> 3];
                                                     $8_1 = HEAPF64[$13 >> 3] + 0.0;
                                                     HEAPF64[$9_1 + 184 >> 3] = $8_1;
                                                     $24_1 = HEAPF64[$3_1 + 16 >> 3];
                                                     $23_1 = HEAPF64[$13 + 16 >> 3] + 0.0;
                                                     HEAPF64[$9_1 + 200 >> 3] = $23_1;
                                                     $18_1 = 1.0;
                                                     $7 = 0.0;
                                                     $14_1 = 0.0;
                                                     $19_1 = 1.0;
                                                     $28_1 = $5_1 + 0.0;
                                                     $5_1 = $8_1 - $28_1;
                                                     $21_1 = $10_1 + 1.35;
                                                     $10_1 = $6_1 - $21_1;
                                                     $35_1 = $24_1 + 0.0;
                                                     $6_1 = $23_1 - $35_1;
                                                     $8_1 = Math_sqrt($5_1 * $5_1 + $10_1 * $10_1 + $6_1 * $6_1);
                                                     if ($8_1 > 1.0e-09) {
                                                      $8_1 = 1.0 / $8_1;
                                                      $19_1 = $6_1 * $8_1;
                                                      $14_1 = $10_1 * $8_1;
                                                      $7 = $5_1 * $8_1;
                                                     }
                                                     $11_1 = $3_1 + 152 | 0;
                                                     $24_1 = 0.0;
                                                     $23_1 = HEAPF64[$3_1 + 152 >> 3];
                                                     $8_1 = $2_1 != $2_1 ? 1.0 : $2_1;
                                                     $8_1 = ($8_1 < 1.0 ? $8_1 : 1.0) * .05;
                                                     $7 = $23_1 + $8_1 * ($7 - $23_1);
                                                     $23_1 = HEAPF64[$3_1 + 160 >> 3];
                                                     $14_1 = $23_1 + $8_1 * ($14_1 - $23_1);
                                                     $23_1 = HEAPF64[$3_1 + 168 >> 3];
                                                     $8_1 = $23_1 + $8_1 * ($19_1 - $23_1);
                                                     $19_1 = Math_sqrt($7 * $7 + $14_1 * $14_1 + $8_1 * $8_1);
                                                     if ($19_1 > 1.0e-09) {
                                                      $15_1 = 1.0 / $19_1;
                                                      $18_1 = $8_1 * $15_1;
                                                      $24_1 = $14_1 * $15_1;
                                                      $7 = $7 * $15_1;
                                                     } else {
                                                      $7 = 0.0
                                                     }
                                                     HEAPF64[$3_1 + 152 >> 3] = $7;
                                                     HEAPF64[$3_1 + 168 >> 3] = $18_1;
                                                     HEAPF64[$3_1 + 160 >> 3] = $24_1;
                                                     $18_1 = HEAPF64[$3_1 + 64 >> 3];
                                                     $8_1 = HEAPF64[$3_1 + 176 >> 3] + $1_1 * 900.0 * ($18_1 * .12 + 1.0);
                                                     $8_1 = $8_1 != $8_1 ? 6.0e3 : $8_1;
                                                     $24_1 = $8_1 < 6.0e3 ? $8_1 : 6.0e3;
                                                     HEAPF64[$3_1 + 176 >> 3] = $24_1;
                                                     $17_1 = HEAP32[$11_1 + 4 >> 2];
                                                     HEAP32[$9_1 + 208 >> 2] = HEAP32[$11_1 >> 2];
                                                     HEAP32[$9_1 + 212 >> 2] = $17_1;
                                                     $16 = HEAP32[$11_1 + 20 >> 2];
                                                     HEAP32[$9_1 + 224 >> 2] = HEAP32[$11_1 + 16 >> 2];
                                                     HEAP32[$9_1 + 228 >> 2] = $16;
                                                     $17_1 = HEAP32[$11_1 + 12 >> 2];
                                                     HEAP32[$9_1 + 216 >> 2] = HEAP32[$11_1 + 8 >> 2];
                                                     HEAP32[$9_1 + 220 >> 2] = $17_1;
                                                     $7 = HEAPF64[$9_1 + 208 >> 3];
                                                     $14_1 = HEAPF64[$9_1 + 224 >> 3];
                                                     (wasm2js_i32$0 = $3_1, wasm2js_f64$0 = $98($7, $14_1)), HEAPF64[wasm2js_i32$0 + 48 >> 3] = wasm2js_f64$0;
                                                     $15_1 = HEAPF64[$9_1 + 216 >> 3];
                                                     (wasm2js_i32$0 = $3_1, wasm2js_f64$0 = $96($15_1)), HEAPF64[wasm2js_i32$0 + 56 >> 3] = wasm2js_f64$0;
                                                     $8_1 = $6_1 * $14_1 + ($5_1 * $7 + $10_1 * $15_1);
                                                     $19_1 = $6_1 - $14_1 * $8_1;
                                                     $23_1 = $19_1 * $19_1;
                                                     $19_1 = $5_1 - $7 * $8_1;
                                                     $29_1 = $19_1 * $19_1;
                                                     $19_1 = $10_1 - $15_1 * $8_1;
                                                     $19_1 = Math_sqrt($23_1 + ($29_1 + $19_1 * $19_1));
                                                     $12_1 = HEAPU8[1055816];
                                                     $20_1 = HEAPU8[$13 + 409 | 0];
                                                     $31_1 = HEAPF64[$13 + 400 >> 3];
                                                     $23_1 = HEAPF64[$13 + 112 >> 3];
                                                     block186 : {
                                                      block184 : {
                                                       block185 : {
                                                        block183 : {
                                                         $25_1 = HEAPU8[$13 + 408 | 0];
                                                         block182 : {
                                                          if (($25_1 | 0) != 9) {
                                                           break block182
                                                          }
                                                          if (($20_1 & 255) == 2) {
                                                           break block182
                                                          }
                                                          if (!($12_1 & 255)) {
                                                           break block183
                                                          }
                                                         }
                                                         if (($12_1 & 255) != 1) {
                                                          break block184
                                                         }
                                                         $8_1 = HEAPF64[131976];
                                                         break block185;
                                                        }
                                                        if (!($8_1 < $24_1)) {
                                                         break block184
                                                        }
                                                        if (!($19_1 < 3.0)) {
                                                         break block184
                                                        }
                                                        HEAP32[263988] = 0;
                                                        HEAP32[263989] = 0;
                                                        HEAP8[1055816] = 1;
                                                        $8_1 = 0.0;
                                                        $20_1 = HEAP32[264566];
                                                        if ($20_1 >>> 0 > 63) {
                                                         break block185
                                                        }
                                                        $12_1 = Math_imul($20_1, 80);
                                                        HEAP32[$12_1 + 1058280 >> 2] = $22;
                                                        HEAP32[$12_1 + 1058276 >> 2] = $0_1;
                                                        HEAP32[$12_1 + 1058272 >> 2] = 29;
                                                        $16 = HEAP32[$11_1 + 4 >> 2];
                                                        HEAP32[$12_1 + 1058312 >> 2] = HEAP32[$11_1 >> 2];
                                                        HEAP32[$12_1 + 1058316 >> 2] = $16;
                                                        $17_1 = HEAP32[$11_1 + 12 >> 2];
                                                        HEAP32[$12_1 + 1058320 >> 2] = HEAP32[$11_1 + 8 >> 2];
                                                        HEAP32[$12_1 + 1058324 >> 2] = $17_1;
                                                        $16 = HEAP32[$11_1 + 20 >> 2];
                                                        HEAP32[$12_1 + 1058328 >> 2] = HEAP32[$11_1 + 16 >> 2];
                                                        HEAP32[$12_1 + 1058332 >> 2] = $16;
                                                        HEAP32[$12_1 + 1058344 >> 2] = 0;
                                                        HEAP32[$12_1 + 1058348 >> 2] = 0;
                                                        HEAP32[$12_1 + 1058336 >> 2] = 0;
                                                        HEAP32[$12_1 + 1058340 >> 2] = 1072693248;
                                                        HEAP32[264566] = $20_1 + 1;
                                                        HEAPF64[$12_1 + 1058304 >> 3] = $35_1 + $6_1 * .5;
                                                        HEAPF64[$12_1 + 1058296 >> 3] = $21_1 + $10_1 * .5;
                                                        HEAPF64[$12_1 + 1058288 >> 3] = $28_1 + $5_1 * .5;
                                                        $11_1 = HEAP32[263955] + 1 | 0;
                                                        HEAP32[$12_1 + 1058284 >> 2] = $11_1;
                                                        HEAP32[263955] = $11_1;
                                                       }
                                                       $2_1 = $18_1 != $18_1 ? 20.0 : $18_1;
                                                       $2_1 = $2_1 < 20.0 ? $2_1 : 20.0;
                                                       HEAPF64[$3_1 + 64 >> 3] = $2_1;
                                                       $5_1 = $4_1 & 3 ? .075 : 0.0;
                                                       HEAPF64[131976] = ($0_1 ? -$5_1 : $5_1) + $8_1;
                                                       break block186;
                                                      }
                                                      block187 : {
                                                       if (!($23_1 <= 0.0)) {
                                                        break block187
                                                       }
                                                       if (!($8_1 > 0.0) | (!($8_1 < $24_1) | !($19_1 < 2.6))) {
                                                        break block187
                                                       }
                                                       if (1 << $25_1 & 1327104 ? $25_1 >>> 0 <= 20 : 0) {
                                                        break block187
                                                       }
                                                       if (!(($25_1 | 0) == 11 & $31_1 <= 0.0)) {
                                                        $15($0_1, $22, $2_1 * 2.9);
                                                        block191 : {
                                                         if (($25_1 | 0) == 13) {
                                                          break block191
                                                         }
                                                         HEAP8[$13 + 415 | 0] = 0;
                                                         HEAP32[$13 + 72 >> 2] = 0;
                                                         HEAP32[$13 + 76 >> 2] = -1074790400;
                                                         HEAP8[$13 + 408 | 0] = 13;
                                                         HEAP8[$13 + 410 | 0] = 3;
                                                         HEAP32[$13 + 248 >> 2] = 0;
                                                         HEAP32[$13 + 252 >> 2] = 0;
                                                         $11_1 = HEAP32[264566];
                                                         if ($11_1 >>> 0 > 63) {
                                                          break block191
                                                         }
                                                         $4_1 = Math_imul($11_1, 80);
                                                         HEAP32[$4_1 + 1058280 >> 2] = $22;
                                                         HEAP32[$4_1 + 1058276 >> 2] = $0_1;
                                                         HEAP32[$4_1 + 1058272 >> 2] = 30;
                                                         $17_1 = HEAP32[$9_1 + 188 >> 2];
                                                         HEAP32[$4_1 + 1058288 >> 2] = HEAP32[$9_1 + 184 >> 2];
                                                         HEAP32[$4_1 + 1058292 >> 2] = $17_1;
                                                         $16 = HEAP32[$9_1 + 196 >> 2];
                                                         HEAP32[$4_1 + 1058296 >> 2] = HEAP32[$9_1 + 192 >> 2];
                                                         HEAP32[$4_1 + 1058300 >> 2] = $16;
                                                         $17_1 = HEAP32[$9_1 + 204 >> 2];
                                                         HEAP32[$4_1 + 1058304 >> 2] = HEAP32[$9_1 + 200 >> 2];
                                                         HEAP32[$4_1 + 1058308 >> 2] = $17_1;
                                                         $16 = HEAP32[$9_1 + 212 >> 2];
                                                         HEAP32[$4_1 + 1058312 >> 2] = HEAP32[$9_1 + 208 >> 2];
                                                         HEAP32[$4_1 + 1058316 >> 2] = $16;
                                                         $17_1 = HEAP32[$9_1 + 220 >> 2];
                                                         HEAP32[$4_1 + 1058320 >> 2] = HEAP32[$9_1 + 216 >> 2];
                                                         HEAP32[$4_1 + 1058324 >> 2] = $17_1;
                                                         $16 = HEAP32[$9_1 + 228 >> 2];
                                                         HEAP32[$4_1 + 1058328 >> 2] = HEAP32[$9_1 + 224 >> 2];
                                                         HEAP32[$4_1 + 1058332 >> 2] = $16;
                                                         $12_1 = HEAP32[263955] + 1 | 0;
                                                         HEAP32[$4_1 + 1058284 >> 2] = $12_1;
                                                         HEAP32[263955] = $12_1;
                                                         HEAP32[$4_1 + 1058344 >> 2] = 0;
                                                         HEAP32[$4_1 + 1058348 >> 2] = 0;
                                                         HEAP32[$4_1 + 1058336 >> 2] = 0;
                                                         HEAP32[$4_1 + 1058340 >> 2] = 1072693248;
                                                         HEAP32[264566] = $11_1 + 1;
                                                        }
                                                        HEAP32[$13 + 272 >> 2] = 0;
                                                        HEAP32[$13 + 276 >> 2] = 0;
                                                        HEAP32[$13 + 64 >> 2] = 0;
                                                        HEAP32[$13 + 68 >> 2] = 1073741824;
                                                        HEAP32[$13 + 144 >> 2] = 0;
                                                        HEAP32[$13 + 148 >> 2] = 1077149696;
                                                        HEAP8[$3_1 + 415 | 0] = 1;
                                                        HEAPF64[$13 + 40 >> 3] = $14_1 * 22.0;
                                                        HEAPF64[$13 + 32 >> 3] = $15_1 * 22.0;
                                                        HEAPF64[$13 + 24 >> 3] = $7 * 22.0;
                                                        if (!(HEAPF64[$13 + 80 >> 3] <= 0.0)) {
                                                         break block187
                                                        }
                                                        $21($0_1, $22, 0, 3, $9_1 + 208 | 0);
                                                        break block187;
                                                       }
                                                       block193 : {
                                                        if (($20_1 & 255) != 4) {
                                                         $11_1 = HEAP32[263910];
                                                         $5_1 = 9.0;
                                                         break block193;
                                                        }
                                                        $15($22, $0_1, $2_1 * 2.2);
                                                        $5_1 = 3.0;
                                                        $11_1 = HEAP32[263910];
                                                        if (($11_1 >>> 0) % 6 | 0) {
                                                         break block193
                                                        }
                                                        $12_1 = HEAP32[264566];
                                                        if ($12_1 >>> 0 > 63) {
                                                         break block193
                                                        }
                                                        $4_1 = Math_imul($12_1, 80);
                                                        HEAP32[$4_1 + 1058280 >> 2] = $0_1;
                                                        HEAP32[$4_1 + 1058276 >> 2] = $22;
                                                        HEAP32[$4_1 + 1058272 >> 2] = 35;
                                                        $17_1 = HEAP32[$9_1 + 188 >> 2];
                                                        HEAP32[$4_1 + 1058288 >> 2] = HEAP32[$9_1 + 184 >> 2];
                                                        HEAP32[$4_1 + 1058292 >> 2] = $17_1;
                                                        $16 = HEAP32[$9_1 + 196 >> 2];
                                                        HEAP32[$4_1 + 1058296 >> 2] = HEAP32[$9_1 + 192 >> 2];
                                                        HEAP32[$4_1 + 1058300 >> 2] = $16;
                                                        $17_1 = HEAP32[$9_1 + 204 >> 2];
                                                        HEAP32[$4_1 + 1058304 >> 2] = HEAP32[$9_1 + 200 >> 2];
                                                        HEAP32[$4_1 + 1058308 >> 2] = $17_1;
                                                        $16 = HEAP32[$9_1 + 212 >> 2];
                                                        HEAP32[$4_1 + 1058312 >> 2] = HEAP32[$9_1 + 208 >> 2];
                                                        HEAP32[$4_1 + 1058316 >> 2] = $16;
                                                        $17_1 = HEAP32[$9_1 + 220 >> 2];
                                                        HEAP32[$4_1 + 1058320 >> 2] = HEAP32[$9_1 + 216 >> 2];
                                                        HEAP32[$4_1 + 1058324 >> 2] = $17_1;
                                                        $16 = HEAP32[$9_1 + 228 >> 2];
                                                        HEAP32[$4_1 + 1058328 >> 2] = HEAP32[$9_1 + 224 >> 2];
                                                        HEAP32[$4_1 + 1058332 >> 2] = $16;
                                                        $20_1 = HEAP32[263955] + 1 | 0;
                                                        HEAP32[$4_1 + 1058284 >> 2] = $20_1;
                                                        HEAP32[263955] = $20_1;
                                                        HEAP32[$4_1 + 1058344 >> 2] = 0;
                                                        HEAP32[$4_1 + 1058348 >> 2] = 1072693248;
                                                        HEAP32[$4_1 + 1058336 >> 2] = 858993459;
                                                        HEAP32[$4_1 + 1058340 >> 2] = 1071854387;
                                                        HEAP32[264566] = $12_1 + 1;
                                                       }
                                                       HEAPF64[$13 + 40 >> 3] = $14_1 * 15.0;
                                                       HEAPF64[$13 + 32 >> 3] = $15_1 * 15.0;
                                                       HEAPF64[$13 + 24 >> 3] = $7 * 15.0;
                                                       $2_1 = HEAPF64[$13 + 104 >> 3] - $2_1 * $5_1;
                                                       HEAPF64[$13 + 104 >> 3] = $2_1;
                                                       if (!($11_1 & 3)) {
                                                        $15($0_1, $22, 1.6);
                                                        $2_1 = HEAPF64[$13 + 104 >> 3];
                                                       }
                                                       if (!($2_1 <= 0.0)) {
                                                        break block187
                                                       }
                                                       $19($22, $9_1 + 184 | 0, $9_1 + 208 | 0);
                                                      }
                                                      $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                     }
                                                     if (!($2_1 > 62.0)) {
                                                      break block39
                                                     }
                                                     block195 : {
                                                      if (HEAPU8[$3_1 + 415 | 0] != 1) {
                                                       break block195
                                                      }
                                                      if (HEAPU8[$13 + 408 | 0] != 13) {
                                                       break block195
                                                      }
                                                      HEAP32[263916] = -343597384;
                                                      HEAP32[263917] = 1068415057;
                                                      HEAP32[263914] = 0;
                                                      HEAP32[263915] = 1075838976;
                                                      HEAP32[263918] = 1889785610;
                                                      HEAP32[263919] = 1070008893;
                                                      HEAP32[263912] = -343597384;
                                                      HEAP32[263913] = 1068415057;
                                                      $11_1 = HEAP32[264566];
                                                      if ($11_1 >>> 0 <= 63) {
                                                       $4_1 = Math_imul($11_1, 80);
                                                       HEAP32[$4_1 + 1058280 >> 2] = $22;
                                                       HEAP32[$4_1 + 1058276 >> 2] = $0_1;
                                                       HEAP32[$4_1 + 1058272 >> 2] = 3;
                                                       $17_1 = HEAP32[$9_1 + 212 >> 2];
                                                       HEAP32[$4_1 + 1058312 >> 2] = HEAP32[$9_1 + 208 >> 2];
                                                       HEAP32[$4_1 + 1058316 >> 2] = $17_1;
                                                       $16 = HEAP32[$9_1 + 220 >> 2];
                                                       HEAP32[$4_1 + 1058320 >> 2] = HEAP32[$9_1 + 216 >> 2];
                                                       HEAP32[$4_1 + 1058324 >> 2] = $16;
                                                       $17_1 = HEAP32[$9_1 + 228 >> 2];
                                                       HEAP32[$4_1 + 1058328 >> 2] = HEAP32[$9_1 + 224 >> 2];
                                                       HEAP32[$4_1 + 1058332 >> 2] = $17_1;
                                                       $12_1 = HEAP32[263955] + 1 | 0;
                                                       HEAP32[263955] = $12_1;
                                                       HEAPF64[$4_1 + 1058304 >> 3] = HEAPF64[$13 + 16 >> 3] + 0.0;
                                                       HEAPF64[$4_1 + 1058296 >> 3] = HEAPF64[$13 + 8 >> 3] + 1.2;
                                                       HEAPF64[$4_1 + 1058288 >> 3] = HEAPF64[$13 >> 3] + 0.0;
                                                       HEAP32[$4_1 + 1058284 >> 2] = $12_1;
                                                       HEAP32[$4_1 + 1058344 >> 2] = 0;
                                                       HEAP32[$4_1 + 1058348 >> 2] = 0;
                                                       HEAP32[$4_1 + 1058336 >> 2] = 0;
                                                       HEAP32[$4_1 + 1058340 >> 2] = 1073741824;
                                                       HEAP32[264566] = $11_1 + 1;
                                                      }
                                                      HEAPF64[$13 + 264 >> 3] = HEAPF64[$13 + 264 >> 3] + 1.0;
                                                      $21($0_1, $22, 0, 2, $9_1 + 208 | 0);
                                                     }
                                                     $12($0_1);
                                                     break block39;
                                                    }
                                                    block199 : {
                                                     switch (HEAPU8[$3_1 + 429 | 0] - 1 | 0) {
                                                     case 1:
                                                      $10_1 = HEAPF64[$3_1 + 168 >> 3];
                                                      $14_1 = HEAPF64[$3_1 + 64 >> 3];
                                                      $2_1 = $14_1 / 9.0;
                                                      $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                                      $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                                                      $6_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
                                                      $2_1 = $6_1 * 3.14159265;
                                                      $5_1 = HEAPU8[$3_1 + 422 | 0] == 1 ? $2_1 : -$2_1;
                                                      $2_1 = $91($5_1);
                                                      $8_1 = HEAPF64[$3_1 + 152 >> 3];
                                                      $7 = $95($5_1);
                                                      $15_1 = HEAPF64[$3_1 + 8 >> 3];
                                                      $18_1 = HEAPF64[$13 + 8 >> 3];
                                                      $1_1 = HEAPF64[$3_1 + 192 >> 3];
                                                      $19_1 = HEAPF64[$3_1 >> 3];
                                                      $24_1 = HEAPF64[$3_1 + 16 >> 3];
                                                      $5_1 = HEAPF64[$3_1 + 176 >> 3];
                                                      $23_1 = $5_1 + (2.2 - $5_1) * $6_1;
                                                      $5_1 = HEAPF64[$13 >> 3] + $23_1 * ($8_1 * $2_1 - $10_1 * $7);
                                                      $10_1 = HEAPF64[$13 + 16 >> 3] + $23_1 * ($8_1 * $7 + $10_1 * $2_1);
                                                      $2_1 = $2($5_1, $10_1);
                                                      HEAP32[$3_1 + 112 >> 2] = 0;
                                                      HEAP32[$3_1 + 116 >> 2] = 1073741824;
                                                      HEAPF64[$3_1 + 16 >> 3] = $10_1;
                                                      HEAPF64[$3_1 >> 3] = $5_1;
                                                      HEAPF64[$3_1 + 40 >> 3] = ($10_1 - $24_1) * 60.0;
                                                      HEAPF64[$3_1 + 24 >> 3] = ($5_1 - $19_1) * 60.0;
                                                      $6_1 = $1_1 + $6_1 * ($18_1 - $1_1);
                                                      $6_1 = $6_1 != $6_1 ? $2_1 : $6_1;
                                                      $2_1 = $2_1 != $2_1 ? $6_1 : $2_1;
                                                      $2_1 = $2_1 < $6_1 ? $6_1 : $2_1;
                                                      HEAPF64[$3_1 + 8 >> 3] = $2_1;
                                                      HEAPF64[$3_1 + 32 >> 3] = ($2_1 - $15_1) * 60.0;
                                                      $4_1 = $2($5_1, $10_1) + .05 > $2_1;
                                                      HEAP8[$3_1 + 417 | 0] = $4_1;
                                                      HEAP8[$3_1 + 418 | 0] = $4_1 ^ 1;
                                                      $14($0_1, .9);
                                                      if (!($14_1 >= 9.0)) {
                                                       break block55
                                                      }
                                                      $4_1 = $3_1 + 24 | 0;
                                                      HEAP32[$4_1 + 16 >> 2] = 0;
                                                      HEAP32[$4_1 + 20 >> 2] = 0;
                                                      HEAP32[$4_1 + 8 >> 2] = 0;
                                                      HEAP32[$4_1 + 12 >> 2] = 0;
                                                      HEAP32[$4_1 >> 2] = 0;
                                                      HEAP32[$4_1 + 4 >> 2] = 0;
                                                      HEAP8[$3_1 + 429 | 0] = 0;
                                                      $12($0_1);
                                                      HEAP32[$13 + 400 >> 2] = 0;
                                                      HEAP32[$13 + 404 >> 2] = 1077805056;
                                                      $14($0_1, 1.0);
                                                      $8($0_1, 31);
                                                      break block55;
                                                     case 0:
                                                      $14($0_1, .7);
                                                      $26($9_1 + 232 | 0, $0_1);
                                                      $5_1 = HEAPF64[$9_1 + 256 >> 3];
                                                      $10_1 = 0.0;
                                                      $6_1 = 0.0;
                                                      $8_1 = 1.0;
                                                      $2_1 = HEAPF64[$9_1 + 232 >> 3];
                                                      $7 = HEAPF64[$9_1 + 240 >> 3];
                                                      $14_1 = HEAPF64[$9_1 + 248 >> 3];
                                                      $15_1 = Math_sqrt($2_1 * $2_1 + $7 * $7 + $14_1 * $14_1);
                                                      if ($15_1 > 1.0e-09) {
                                                       $10_1 = 1.0 / $15_1;
                                                       $8_1 = $14_1 * $10_1;
                                                       $6_1 = $7 * $10_1;
                                                       $10_1 = $2_1 * $10_1;
                                                      }
                                                      $2_1 = $5_1 * 8.5;
                                                      $2_1 = $2_1 != $2_1 ? 78.0 : $2_1;
                                                      $21_1 = $2_1 > 78.0 ? $2_1 : 78.0;
                                                      $7 = HEAPF64[$3_1 + 64 >> 3];
                                                      $2_1 = ($7 + 1.5) / 4.5;
                                                      $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                                      $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                                                      $2_1 = $21_1 * ($2_1 * $2_1 * (3.0 - ($2_1 + $2_1)));
                                                      if ($5_1 - $1_1 * $2_1 <= 2.15) {
                                                       break block201
                                                      }
                                                      block202 : {
                                                       if ($7 > 40.0) {
                                                        break block202
                                                       }
                                                       $4_1 = HEAPU8[$13 + 408 | 0];
                                                       if (1 << $4_1 & 1327104 ? $4_1 >>> 0 <= 20 : 0) {
                                                        break block202
                                                       }
                                                       if (!($7 > 4.0)) {
                                                        break block204
                                                       }
                                                       if (!(HEAPU8[$3_1 + 414 | 0] & 26)) {
                                                        break block204
                                                       }
                                                       HEAP8[$3_1 + 429 | 0] = 0;
                                                       if ($8($0_1, 26)) {
                                                        break block55
                                                       }
                                                       HEAP8[$3_1 + 429 | 0] = 1;
                                                       break block204;
                                                      }
                                                      HEAPF64[$3_1 + 40 >> 3] = $8_1 * 18.0;
                                                      HEAPF64[$3_1 + 32 >> 3] = $6_1 * 18.0;
                                                      HEAPF64[$3_1 + 24 >> 3] = $10_1 * 18.0;
                                                      $2_1 = HEAPF64[$3_1 + 16 >> 3];
                                                      $5_1 = HEAPF64[$3_1 >> 3];
                                                      break block205;
                                                     default:
                                                      break block199;
                                                     };
                                                    }
                                                    $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                    $10_1 = ($2_1 + -8.0) / 7.0;
                                                    $10_1 = $10_1 != $10_1 ? 0.0 : $10_1;
                                                    $10_1 = Math_min($10_1 > 0.0 ? $10_1 : 0.0, 1.0);
                                                    $10_1 = $10_1 * $10_1 * (3.0 - ($10_1 + $10_1));
                                                    $8_1 = $11_1 & 32 ? 1.0 : $11_1 & 64 ? -1.0 : 0.0;
                                                    $4_1 = 0;
                                                    block207 : {
                                                     if (HEAPU8[$3_1 + 419 | 0]) {
                                                      break block207
                                                     }
                                                     $4_1 = 1;
                                                     if ($7 * $7 + $5_1 * $5_1 > .05) {
                                                      break block207
                                                     }
                                                     $4_1 = $8_1 != 0.0;
                                                    }
                                                    $10_1 = 1.0 - $10_1;
                                                    $17($9_1 + 232 | 0, $0_1);
                                                    if (!($4_1 ? $2_1 < 10.0 : 0)) {
                                                     $6_1 = HEAPF64[$3_1 + 168 >> 3];
                                                     $8_1 = HEAPF64[$3_1 + 160 >> 3];
                                                     $14_1 = HEAPF64[$3_1 + 152 >> 3];
                                                     break block211;
                                                    }
                                                    $15_1 = HEAPF64[$3_1 + 168 >> 3];
                                                    $18_1 = HEAPF64[$3_1 + 160 >> 3];
                                                    $19_1 = HEAPF64[$3_1 + 152 >> 3];
                                                    $6_1 = 1.0;
                                                    $14_1 = 0.0;
                                                    $24_1 = 0.0;
                                                    $28_1 = 1.0;
                                                    $21_1 = $5_1 * HEAPF64[$9_1 + 232 >> 3] + $7 * HEAPF64[$9_1 + 256 >> 3];
                                                    $5_1 = $5_1 * HEAPF64[$9_1 + 248 >> 3] + $7 * HEAPF64[$9_1 + 272 >> 3];
                                                    $7 = Math_sqrt($8_1 * $8_1 + $21_1 * $21_1 + $5_1 * $5_1);
                                                    if ($7 > 1.0e-09) {
                                                     $7 = 1.0 / $7;
                                                     $28_1 = $5_1 * $7;
                                                     $24_1 = $21_1 * $7;
                                                     $23_1 = $8_1 * $7;
                                                    }
                                                    $8_1 = 0.0;
                                                    $5_1 = $19_1 + ($24_1 - $19_1) * .1;
                                                    $7 = $18_1 + ($23_1 - $18_1) * .1;
                                                    $15_1 = $15_1 + ($28_1 - $15_1) * .1;
                                                    $18_1 = Math_sqrt($5_1 * $5_1 + $7 * $7 + $15_1 * $15_1);
                                                    if ($18_1 > 1.0e-09) {
                                                     $14_1 = 1.0 / $18_1;
                                                     $6_1 = $15_1 * $14_1;
                                                     $8_1 = $7 * $14_1;
                                                     $14_1 = $5_1 * $14_1;
                                                    }
                                                    HEAPF64[$3_1 + 168 >> 3] = $6_1;
                                                    HEAPF64[$3_1 + 160 >> 3] = $8_1;
                                                    HEAPF64[$3_1 + 152 >> 3] = $14_1;
                                                    break block211;
                                                   }
                                                   HEAP32[$3_1 + 40 >> 2] = 0;
                                                   HEAP32[$3_1 + 44 >> 2] = 0;
                                                   HEAP32[$3_1 + 32 >> 2] = 0;
                                                   HEAP32[$3_1 + 36 >> 2] = 0;
                                                   HEAP32[$3_1 + 24 >> 2] = 0;
                                                   HEAP32[$3_1 + 28 >> 2] = 0;
                                                   HEAP32[$3_1 + 112 >> 2] = 0;
                                                   HEAP32[$3_1 + 116 >> 2] = 1073741824;
                                                   $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                   if ($2_1 > 12.0) {
                                                    if ($8($0_1, 31)) {
                                                     break block55
                                                    }
                                                    $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                   }
                                                   if (!($2_1 > 26.0)) {
                                                    break block39
                                                   }
                                                   $12($0_1);
                                                   break block39;
                                                  }
                                                  $2_1 = HEAPU8[$3_1 + 417 | 0] == 1 ? .86 : .92;
                                                  HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * $2_1;
                                                  HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * $2_1;
                                                  HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * $2_1;
                                                  $2_1 = HEAPF64[$3_1 + 144 >> 3];
                                                  if (($12_1 | 0) == 22) {
                                                   $2_1 = 46.0 - $2_1;
                                                   break block216;
                                                  }
                                                  if (($12_1 | 0) != 13) {
                                                   break block216
                                                  }
                                                  block218 : {
                                                   switch (HEAPU8[$3_1 + 414 | 0] - 4 | 0) {
                                                   case 0:
                                                    $5_1 = HEAPF64[$3_1 + 88 >> 3];
                                                    if (!($5_1 > 360.0)) {
                                                     break block220
                                                    }
                                                    if (!(HEAPF64[$3_1 + 64 >> 3] > 2.0)) {
                                                     break block220
                                                    }
                                                    HEAP8[$3_1 + 414 | 0] = 0;
                                                    HEAPF64[$3_1 + 88 >> 3] = $5_1 + -360.0;
                                                    $9($0_1);
                                                    break block39;
                                                   case 4:
                                                    break block219;
                                                   default:
                                                    break block218;
                                                   };
                                                  }
                                                  if ($33_1) {
                                                   break block219
                                                  }
                                                  break block221;
                                                 }
                                                 if (!($19_1 < 54.0)) {
                                                  break block80
                                                 }
                                                 if ($20_1 & 12) {
                                                  break block82
                                                 }
                                                }
                                                $35_1 = HEAPF64[$3_1 + 232 >> 3];
                                                $2_1 = $19_1 / $35_1;
                                                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                                $24_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                                                $7 = HEAPF64[$3_1 + 224 >> 3];
                                                $8_1 = HEAPF64[$3_1 + 216 >> 3];
                                                $14_1 = HEAPF64[$3_1 + 208 >> 3];
                                                $23_1 = HEAPF64[$3_1 + 200 >> 3];
                                                $6_1 = HEAPF64[$3_1 + 192 >> 3];
                                                $28_1 = HEAPF64[$3_1 + 184 >> 3];
                                                $2_1 = HEAPF64[$3_1 + 16 >> 3];
                                                $5_1 = HEAPF64[$3_1 >> 3];
                                                $10_1 = HEAPF64[$3_1 + 8 >> 3];
                                                block225 : {
                                                 block227 : {
                                                  block226 : {
                                                   block223 : {
                                                    switch (HEAPU8[$3_1 + 412 | 0] - 1 | 0) {
                                                    default:
                                                     $20_1 = HEAPU8[$3_1 + 413 | 0];
                                                     $8_1 = HEAPF64[$3_1 + 40 >> 3];
                                                     $6_1 = HEAPF64[$3_1 + 32 >> 3];
                                                     $15_1 = HEAPF64[$3_1 + 24 >> 3];
                                                     if (!($19_1 > 6.0)) {
                                                      break block225
                                                     }
                                                     if (($4_1 | $11_1) & 255) {
                                                      break block225
                                                     }
                                                     $11_1 = HEAP32[$3_1 + 440 >> 2];
                                                     $18_1 = +($11_1 >> 24) / 127.0;
                                                     $21_1 = +($11_1 << 8 >> 24) / 127.0;
                                                     $11_1 = HEAPF64[$27 >> 3] > 0.0 ? $32_1 : $13;
                                                     $29_1 = HEAPF64[$11_1 >> 3] - $5_1;
                                                     $31_1 = HEAPF64[$11_1 + 16 >> 3] - $2_1;
                                                     $34_1 = Math_sqrt($29_1 * $29_1 + $31_1 * $31_1);
                                                     if (!($34_1 > .5)) {
                                                      break block226
                                                     }
                                                     $31_1 = $31_1 / $34_1;
                                                     $29_1 = $29_1 / $34_1;
                                                     break block227;
                                                    case 0:
                                                     $18_1 = 1.0 - $24_1;
                                                     $15_1 = 1.0 - $94($18_1, 1.7);
                                                     $8_1 = $8_1 - $6_1;
                                                     block229 : {
                                                      if (!($8_1 > 300.0)) {
                                                       $8_1 = $8_1 * (1.0 - $18_1 * ($18_1 * $18_1));
                                                       break block229;
                                                      }
                                                      $18_1 = $92(($99($8_1) + -2.1972245773362196) * $15_1 + 2.1972245773362196) + (1.0 - $15_1) * -9.0;
                                                      $18_1 = $18_1 != $18_1 ? $8_1 : $18_1;
                                                      $8_1 = $8_1 != $8_1 ? $18_1 : $8_1;
                                                      $8_1 = $8_1 > $18_1 ? $18_1 : $8_1;
                                                     }
                                                     HEAP8[$3_1 + 417 | 0] = 0;
                                                     HEAP8[$3_1 + 418 | 0] = 1;
                                                     $8_1 = $6_1 + $8_1;
                                                     HEAPF64[$3_1 + 8 >> 3] = $8_1;
                                                     HEAPF64[$3_1 + 288 >> 3] = $8_1 - $6_1;
                                                     $6_1 = $23_1 + ($7 - $23_1) * $15_1;
                                                     HEAPF64[$3_1 + 16 >> 3] = $6_1;
                                                     $7 = $28_1 + ($14_1 - $28_1) * $15_1;
                                                     HEAPF64[$3_1 >> 3] = $7;
                                                     $1_1 = $1_1 != $1_1 ? 1.0e-05 : $1_1;
                                                     $1_1 = 1.0 / ($1_1 > 1.0e-05 ? $1_1 : 1.0e-05);
                                                     HEAPF64[$3_1 + 40 >> 3] = $1_1 * ($6_1 - $2_1);
                                                     HEAPF64[$3_1 + 32 >> 3] = $1_1 * ($8_1 - $10_1);
                                                     HEAPF64[$3_1 + 24 >> 3] = $1_1 * ($7 - $5_1);
                                                     $4_1 = HEAP32[264566];
                                                     if (!($10_1 < 1230.0)) {
                                                      break block230
                                                     }
                                                     if (!($8_1 >= 1230.0)) {
                                                      break block230
                                                     }
                                                     if ($4_1 >>> 0 < 64) {
                                                      break block231
                                                     }
                                                     break block230;
                                                    case 1:
                                                     break block223;
                                                    };
                                                   }
                                                   $15_1 = $6_1 - $8_1;
                                                   $15_1 = $15_1 != $15_1 ? .01 : $15_1;
                                                   $21_1 = $15_1 > .01 ? $15_1 : .01;
                                                   block233 : {
                                                    if (!($21_1 > 300.0)) {
                                                     $15_1 = $21_1 * (1.0 - $24_1 * $24_1);
                                                     break block233;
                                                    }
                                                    if (!($24_1 < .86)) {
                                                     $15_1 = (($24_1 + -.86) / -.14 + 1.0) * 165.0;
                                                     break block233;
                                                    }
                                                    $15_1 = $99($21_1);
                                                    $15_1 = $92($15_1 + (5.10594547390058 - $15_1) * $94($24_1 / .86, 1.12));
                                                   }
                                                   HEAP8[$3_1 + 417 | 0] = 0;
                                                   HEAP8[$3_1 + 418 | 0] = 1;
                                                   $15_1 = $8_1 + $15_1;
                                                   HEAPF64[$3_1 + 8 >> 3] = $15_1;
                                                   HEAPF64[$3_1 + 288 >> 3] = $6_1 - $15_1;
                                                   $18_1 = $23_1 + ($7 - $23_1) * $24_1;
                                                   HEAPF64[$3_1 + 16 >> 3] = $18_1;
                                                   $19_1 = $28_1 + ($14_1 - $28_1) * $24_1;
                                                   HEAPF64[$3_1 >> 3] = $19_1;
                                                   $6_1 = $1_1 != $1_1 ? 1.0e-05 : $1_1;
                                                   $6_1 = 1.0 / ($6_1 > 1.0e-05 ? $6_1 : 1.0e-05);
                                                   HEAPF64[$3_1 + 40 >> 3] = $6_1 * ($18_1 - $2_1);
                                                   HEAPF64[$3_1 + 32 >> 3] = $6_1 * ($15_1 - $10_1);
                                                   HEAPF64[$3_1 + 24 >> 3] = $6_1 * ($19_1 - $5_1);
                                                   if (!($10_1 > 1880.0)) {
                                                    break block235
                                                   }
                                                   if (!($15_1 <= 1880.0)) {
                                                    break block235
                                                   }
                                                   $4_1 = HEAP32[264566];
                                                   if ($4_1 >>> 0 < 64) {
                                                    break block236
                                                   }
                                                   break block235;
                                                  }
                                                  $29_1 = HEAPF64[$3_1 + 48 >> 3];
                                                  $31_1 = $91($29_1);
                                                  $29_1 = $95($29_1);
                                                 }
                                                 $34_1 = $1_1 * 46.0;
                                                 $8_1 = $8_1 + $34_1 * ($21_1 * $29_1 + $18_1 * $31_1);
                                                 $6_1 = $6_1 + $34_1 * ($18_1 * 0.0 + $21_1 * 0.0);
                                                 $15_1 = $15_1 + $34_1 * ($18_1 * $29_1 - $21_1 * $31_1);
                                                }
                                                block239 : {
                                                 block238 : {
                                                  $17_1 = ($4_1 | 0) == 1;
                                                  $4_1 = $10_1 > 1500.0;
                                                  $25_1 = $17_1 & !$4_1;
                                                  if (!$25_1) {
                                                   if ($4_1) {
                                                    break block238
                                                   }
                                                   if (($20_1 & 255) >>> 0 > 2) {
                                                    break block239
                                                   }
                                                   $7 = $92(($24_1 * ($24_1 * 1.15) + .16) * -$1_1);
                                                   $6_1 = $7 * ($6_1 - $1_1 * ($24_1 * 10.0 + 16.0));
                                                   $14_1 = $7 * $8_1;
                                                   $15_1 = $7 * $15_1;
                                                   break block240;
                                                  }
                                                  $18_1 = 1.0 - $92($1_1 * -9.0);
                                                  $29_1 = $7 - $2_1;
                                                  $7 = ($35_1 - $19_1) / 60.0;
                                                  $7 = $7 != $7 ? .1 : $7;
                                                  $21_1 = $7 > .1 ? $7 : .1;
                                                  $7 = $29_1 / $21_1 * 1.22;
                                                  $29_1 = $7;
                                                  $14_1 = ($14_1 - $5_1) / $21_1 * 1.22;
                                                  $7 = Math_sqrt($14_1 * $14_1 + $7 * $7);
                                                  $7 = $7 != $7 ? 1.0 : $7;
                                                  $7 = 560.0 / ($7 > 1.0 ? $7 : 1.0);
                                                  $7 = $7 != $7 ? 1.0 : $7;
                                                  $7 = $7 < 1.0 ? $7 : 1.0;
                                                  $21_1 = $18_1 * ($29_1 * $7 - $8_1);
                                                  $18_1 = $18_1 * ($14_1 * $7 - $15_1);
                                                  $14_1 = $8_1 + $21_1;
                                                  $15_1 = $15_1 + $18_1;
                                                  if ($35_1 + -14.0 < $19_1) {
                                                   $7 = 420.0
                                                  } else {
                                                   $7 = ($3($5_1, $2_1) & 255) == 2 ? 120.0 : 42.0
                                                  }
                                                  $6_1 = $6_1 - $1_1 * $7;
                                                  $6_1 = $6_1 != $6_1 ? 62.0 : $6_1;
                                                  $6_1 = $6_1 < 62.0 ? $6_1 : 62.0;
                                                  break block240;
                                                 }
                                                 $7 = $92(($24_1 * ($24_1 * 2.6) + .4) * -$1_1);
                                                 $14_1 = $7 * $8_1;
                                                 $6_1 = $7 * $6_1;
                                                 $15_1 = $7 * $15_1;
                                                 break block240;
                                                }
                                                $6_1 = $6_1 - $1_1 * (($3($5_1, $2_1) & 255) == 2 ? 130.0 : $19_1 > 110.0 ? 60.0 : 16.0);
                                                $7 = $92($1_1 * -.2);
                                                $14_1 = $7 * $8_1;
                                                $15_1 = $7 * $15_1;
                                                break block240;
                                               }
                                               HEAP32[$3_1 + 40 >> 2] = 0;
                                               HEAP32[$3_1 + 44 >> 2] = 0;
                                               HEAP32[$3_1 + 32 >> 2] = 0;
                                               HEAP32[$3_1 + 36 >> 2] = 0;
                                               HEAP32[$3_1 + 24 >> 2] = 0;
                                               HEAP32[$3_1 + 28 >> 2] = 0;
                                               HEAP32[$3_1 + 112 >> 2] = 0;
                                               HEAP32[$3_1 + 116 >> 2] = 1073741824;
                                               $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                               if (!($2_1 > 34.0)) {
                                                if (!($2_1 > 10.0)) {
                                                 break block39
                                                }
                                                if (!HEAPU8[$3_1 + 414 | 0]) {
                                                 break block39
                                                }
                                               }
                                               HEAP8[$3_1 + 414 | 0] = 0;
                                               $4_1 = HEAPF64[$27 >> 3] > 0.0 ? $32_1 : $13;
                                               $10_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                               $2_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                               $6_1 = Math_sqrt($10_1 * $10_1 + $2_1 * $2_1);
                                               block244 : {
                                                if ($6_1 > .5) {
                                                 $2_1 = $2_1 / $6_1;
                                                 $10_1 = $10_1 / $6_1;
                                                 break block244;
                                                }
                                                $10_1 = HEAPF64[$3_1 + 48 >> 3];
                                                $2_1 = $91($10_1);
                                                $10_1 = $95($10_1);
                                               }
                                               HEAP8[$3_1 + 415 | 0] = 0;
                                               HEAP32[$3_1 + 72 >> 2] = 0;
                                               HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                               HEAP32[$3_1 + 64 >> 2] = 0;
                                               HEAP32[$3_1 + 68 >> 2] = 0;
                                               HEAP8[$3_1 + 408 | 0] = 16;
                                               HEAP32[$3_1 + 248 >> 2] = 0;
                                               HEAP32[$3_1 + 252 >> 2] = 0;
                                               $6_1 = $7 * 19.0;
                                               $5_1 = $5_1 * 19.0;
                                               HEAPF64[$3_1 + 40 >> 3] = $6_1 * $10_1 + $5_1 * $2_1;
                                               HEAPF64[$3_1 + 32 >> 3] = $5_1 * 0.0 + $6_1 * 0.0;
                                               HEAPF64[$3_1 + 24 >> 3] = $5_1 * $10_1 - $6_1 * $2_1;
                                               $11_1 = HEAP32[264566];
                                               if ($11_1 >>> 0 > 63) {
                                                break block39
                                               }
                                               $4_1 = Math_imul($11_1, 80);
                                               HEAP32[$4_1 + 1058280 >> 2] = $22;
                                               HEAP32[$4_1 + 1058276 >> 2] = $0_1;
                                               HEAP32[$4_1 + 1058272 >> 2] = 26;
                                               $16 = HEAP32[$3_1 + 4 >> 2];
                                               HEAP32[$4_1 + 1058288 >> 2] = HEAP32[$3_1 >> 2];
                                               HEAP32[$4_1 + 1058292 >> 2] = $16;
                                               $17_1 = HEAP32[$3_1 + 12 >> 2];
                                               HEAP32[$4_1 + 1058296 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                               HEAP32[$4_1 + 1058300 >> 2] = $17_1;
                                               $16 = HEAP32[$3_1 + 20 >> 2];
                                               HEAP32[$4_1 + 1058304 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                               HEAP32[$4_1 + 1058308 >> 2] = $16;
                                               HEAP32[$4_1 + 1058312 >> 2] = 0;
                                               HEAP32[$4_1 + 1058316 >> 2] = 0;
                                               HEAP32[$4_1 + 1058320 >> 2] = 0;
                                               HEAP32[$4_1 + 1058324 >> 2] = 0;
                                               HEAP32[$4_1 + 1058328 >> 2] = 0;
                                               HEAP32[$4_1 + 1058332 >> 2] = 0;
                                               HEAP32[$4_1 + 1058344 >> 2] = 0;
                                               HEAP32[$4_1 + 1058348 >> 2] = 0;
                                               HEAP32[$4_1 + 1058336 >> 2] = 0;
                                               HEAP32[$4_1 + 1058340 >> 2] = 1072693248;
                                               HEAP32[264566] = $11_1 + 1;
                                               $11_1 = HEAP32[263955] + 1 | 0;
                                               HEAP32[$4_1 + 1058284 >> 2] = $11_1;
                                               HEAP32[263955] = $11_1;
                                               break block39;
                                              }
                                              HEAP32[$3_1 + 112 >> 2] = 0;
                                              HEAP32[$3_1 + 116 >> 2] = 1074266112;
                                              HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .9;
                                              HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .9;
                                              HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .9;
                                              $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                              if (!($2_1 > 14.0)) {
                                               if (!($2_1 > 7.0)) {
                                                break block39
                                               }
                                               if (!HEAPU8[$3_1 + 414 | 0]) {
                                                break block39
                                               }
                                              }
                                              if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                                               HEAP8[$3_1 + 428 | 0] = 1
                                              }
                                              HEAP8[$3_1 + 415 | 0] = 0;
                                              HEAP32[$3_1 + 72 >> 2] = 0;
                                              HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                              HEAP32[$3_1 + 64 >> 2] = 0;
                                              HEAP32[$3_1 + 68 >> 2] = 0;
                                              HEAP8[$3_1 + 408 | 0] = 1;
                                              HEAP32[$3_1 + 248 >> 2] = 0;
                                              HEAP32[$3_1 + 252 >> 2] = 0;
                                              HEAP32[$3_1 + 112 >> 2] = 0;
                                              HEAP32[$3_1 + 116 >> 2] = 1077280768;
                                              $2_1 = HEAPF64[$13 + 312 >> 3];
                                              $2_1 = $2_1 != $2_1 ? 20.0 : $2_1;
                                              HEAPF64[$13 + 312 >> 3] = $2_1 > 20.0 ? $2_1 : 20.0;
                                              $8($0_1, 31);
                                              break block39;
                                             }
                                             if (HEAPU8[$13 + 408 | 0] == 18) {
                                              break block55
                                             }
                                             if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                                              HEAP8[$3_1 + 428 | 0] = 1
                                             }
                                             HEAP8[$3_1 + 415 | 0] = 0;
                                             HEAP32[$3_1 + 72 >> 2] = 0;
                                             HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                             HEAP32[$3_1 + 64 >> 2] = 0;
                                             HEAP32[$3_1 + 68 >> 2] = 0;
                                             HEAP8[$3_1 + 408 | 0] = 1;
                                             HEAP32[$3_1 + 248 >> 2] = 0;
                                             HEAP32[$3_1 + 252 >> 2] = 0;
                                             break block55;
                                            }
                                            HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .9;
                                            HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .9;
                                            HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .9;
                                            break block39;
                                           }
                                           HEAP32[$3_1 + 40 >> 2] = 0;
                                           HEAP32[$3_1 + 44 >> 2] = 0;
                                           HEAP32[$3_1 + 32 >> 2] = 0;
                                           HEAP32[$3_1 + 36 >> 2] = 0;
                                           HEAP32[$3_1 + 24 >> 2] = 0;
                                           HEAP32[$3_1 + 28 >> 2] = 0;
                                           break block39;
                                          }
                                          $6_1 = -1.0;
                                          break block91;
                                         }
                                         $10_1 = 900.0 / $10_1;
                                         $7 = $6_1 * $10_1;
                                         $1_1 = $8_1 * $10_1;
                                         break block113;
                                        }
                                        $11_1 = Math_imul($20_1, 80);
                                        HEAP32[$11_1 + 1058280 >> 2] = $22;
                                        HEAP32[$11_1 + 1058276 >> 2] = $0_1;
                                        HEAP32[$11_1 + 1058272 >> 2] = 16;
                                        $17_1 = HEAP32[$9_1 + 116 >> 2];
                                        HEAP32[$11_1 + 1058288 >> 2] = HEAP32[$9_1 + 112 >> 2];
                                        HEAP32[$11_1 + 1058292 >> 2] = $17_1;
                                        $16 = HEAP32[$9_1 + 124 >> 2];
                                        HEAP32[$11_1 + 1058296 >> 2] = HEAP32[$9_1 + 120 >> 2];
                                        HEAP32[$11_1 + 1058300 >> 2] = $16;
                                        $17_1 = HEAP32[$9_1 + 132 >> 2];
                                        HEAP32[$11_1 + 1058304 >> 2] = HEAP32[$9_1 + 128 >> 2];
                                        HEAP32[$11_1 + 1058308 >> 2] = $17_1;
                                        $16 = HEAP32[$9_1 + 92 >> 2];
                                        HEAP32[$11_1 + 1058312 >> 2] = HEAP32[$9_1 + 88 >> 2];
                                        HEAP32[$11_1 + 1058316 >> 2] = $16;
                                        $17_1 = HEAP32[$9_1 + 100 >> 2];
                                        HEAP32[$11_1 + 1058320 >> 2] = HEAP32[$9_1 + 96 >> 2];
                                        HEAP32[$11_1 + 1058324 >> 2] = $17_1;
                                        $16 = HEAP32[$9_1 + 108 >> 2];
                                        HEAP32[$11_1 + 1058328 >> 2] = HEAP32[$9_1 + 104 >> 2];
                                        HEAP32[$11_1 + 1058332 >> 2] = $16;
                                        $25_1 = HEAP32[263955] + 1 | 0;
                                        HEAP32[$11_1 + 1058284 >> 2] = $25_1;
                                        HEAP32[263955] = $25_1;
                                        HEAP32[$11_1 + 1058344 >> 2] = 0;
                                        HEAP32[$11_1 + 1058348 >> 2] = 0;
                                        HEAPF64[$11_1 + 1058336 >> 3] = $23_1 * .6;
                                        HEAP32[264566] = $20_1 + 1;
                                        break block135;
                                       }
                                       $12_1 = Math_imul($20_1, 80);
                                       HEAP32[$12_1 + 1058280 >> 2] = $22;
                                       HEAP32[$12_1 + 1058276 >> 2] = $0_1;
                                       HEAP32[$12_1 + 1058272 >> 2] = 2;
                                       $17_1 = HEAP32[$9_1 + 116 >> 2];
                                       HEAP32[$12_1 + 1058288 >> 2] = HEAP32[$9_1 + 112 >> 2];
                                       HEAP32[$12_1 + 1058292 >> 2] = $17_1;
                                       $16 = HEAP32[$9_1 + 124 >> 2];
                                       HEAP32[$12_1 + 1058296 >> 2] = HEAP32[$9_1 + 120 >> 2];
                                       HEAP32[$12_1 + 1058300 >> 2] = $16;
                                       $17_1 = HEAP32[$9_1 + 132 >> 2];
                                       HEAP32[$12_1 + 1058304 >> 2] = HEAP32[$9_1 + 128 >> 2];
                                       HEAP32[$12_1 + 1058308 >> 2] = $17_1;
                                       $16 = HEAP32[$9_1 + 92 >> 2];
                                       HEAP32[$12_1 + 1058312 >> 2] = HEAP32[$9_1 + 88 >> 2];
                                       HEAP32[$12_1 + 1058316 >> 2] = $16;
                                       $17_1 = HEAP32[$9_1 + 100 >> 2];
                                       HEAP32[$12_1 + 1058320 >> 2] = HEAP32[$9_1 + 96 >> 2];
                                       HEAP32[$12_1 + 1058324 >> 2] = $17_1;
                                       $16 = HEAP32[$9_1 + 108 >> 2];
                                       HEAP32[$12_1 + 1058328 >> 2] = HEAP32[$9_1 + 104 >> 2];
                                       HEAP32[$12_1 + 1058332 >> 2] = $16;
                                       $30_1 = HEAP32[263955] + 1 | 0;
                                       HEAP32[$12_1 + 1058284 >> 2] = $30_1;
                                       HEAP32[263955] = $30_1;
                                       HEAPF64[$12_1 + 1058344 >> 3] = $6_1;
                                       HEAPF64[$12_1 + 1058336 >> 3] = $23_1;
                                       HEAP32[264566] = $20_1 + 1;
                                       break block139;
                                      }
                                      HEAPF64[$3_1 + 40 >> 3] = $8_1 * 3.0;
                                      HEAPF64[$3_1 + 32 >> 3] = $6_1 * 3.0;
                                      HEAPF64[$3_1 + 24 >> 3] = $10_1 * 3.0;
                                      $2_1 = $5_1 + -2.15;
                                      $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                      $5_1 = $2_1 > 0.0 ? $2_1 : 0.0;
                                      $2_1 = $5_1 * $8_1 + HEAPF64[$3_1 + 16 >> 3];
                                      HEAPF64[$3_1 + 16 >> 3] = $2_1;
                                      HEAPF64[$3_1 + 8 >> 3] = $5_1 * $6_1 + HEAPF64[$3_1 + 8 >> 3];
                                      $5_1 = $5_1 * $10_1 + HEAPF64[$3_1 >> 3];
                                      HEAPF64[$3_1 >> 3] = $5_1;
                                      break block205;
                                     }
                                     $3_1 = Math_imul($4_1, 80);
                                     HEAP32[$3_1 + 1058344 >> 2] = 0;
                                     HEAP32[$3_1 + 1058348 >> 2] = 0;
                                     HEAP32[$3_1 + 1058336 >> 2] = 0;
                                     HEAP32[$3_1 + 1058340 >> 2] = 1072693248;
                                     HEAP32[$3_1 + 1058328 >> 2] = 0;
                                     HEAP32[$3_1 + 1058332 >> 2] = 0;
                                     HEAP32[$3_1 + 1058320 >> 2] = 0;
                                     HEAP32[$3_1 + 1058324 >> 2] = 1072693248;
                                     HEAP32[$3_1 + 1058312 >> 2] = 0;
                                     HEAP32[$3_1 + 1058316 >> 2] = 0;
                                     HEAPF64[$3_1 + 1058304 >> 3] = $6_1;
                                     HEAP32[$3_1 + 1058296 >> 2] = 0;
                                     HEAP32[$3_1 + 1058300 >> 2] = 1084106752;
                                     HEAPF64[$3_1 + 1058288 >> 3] = $7;
                                     HEAP32[$3_1 + 1058280 >> 2] = $0_1;
                                     HEAP32[$3_1 + 1058276 >> 2] = $22;
                                     HEAP32[$3_1 + 1058272 >> 2] = 10;
                                     $4_1 = $4_1 + 1 | 0;
                                     HEAP32[264566] = $4_1;
                                     $11_1 = HEAP32[263955] + 1 | 0;
                                     HEAP32[$3_1 + 1058284 >> 2] = $11_1;
                                     HEAP32[263955] = $11_1;
                                     break block230;
                                    }
                                    $3_1 = Math_imul($4_1, 80);
                                    HEAP32[$3_1 + 1058344 >> 2] = 0;
                                    HEAP32[$3_1 + 1058348 >> 2] = 0;
                                    HEAP32[$3_1 + 1058336 >> 2] = 0;
                                    HEAP32[$3_1 + 1058340 >> 2] = 1072693248;
                                    HEAP32[$3_1 + 1058328 >> 2] = 0;
                                    HEAP32[$3_1 + 1058332 >> 2] = 0;
                                    HEAP32[$3_1 + 1058320 >> 2] = 0;
                                    HEAP32[$3_1 + 1058324 >> 2] = -1074790400;
                                    HEAP32[$3_1 + 1058312 >> 2] = 0;
                                    HEAP32[$3_1 + 1058316 >> 2] = 0;
                                    HEAPF64[$3_1 + 1058304 >> 3] = $18_1;
                                    HEAP32[$3_1 + 1058296 >> 2] = 0;
                                    HEAP32[$3_1 + 1058300 >> 2] = 1084055552;
                                    HEAPF64[$3_1 + 1058288 >> 3] = $19_1;
                                    HEAP32[$3_1 + 1058280 >> 2] = $0_1;
                                    HEAP32[$3_1 + 1058276 >> 2] = $22;
                                    HEAP32[$3_1 + 1058272 >> 2] = 10;
                                    HEAP32[264566] = $4_1 + 1;
                                    $4_1 = HEAP32[263955] + 1 | 0;
                                    HEAP32[$3_1 + 1058284 >> 2] = $4_1;
                                    HEAP32[263955] = $4_1;
                                    break block235;
                                   }
                                   $8_1 = Math_ceil($1_1 * Math_sqrt($15_1 * $15_1 + $6_1 * $6_1 + $14_1 * $14_1) / 3.0);
                                   $8_1 = $8_1 != $8_1 ? 1.0 : $8_1;
                                   $8_1 = $8_1 > 1.0 ? $8_1 : 1.0;
                                   $11_1 = $8_1 >= -2147483648.0;
                                   $34_1 = +(($20_1 & 255) >>> 0);
                                   $12_1 = 0;
                                   $11_1 = $8_1 == $8_1 ? ($8_1 > 2147483647.0 ? 2147483647 : $11_1 ? (Math_abs($8_1) < 2147483648.0 ? ~~$8_1 : -2147483648) : -2147483648) : 0;
                                   $18_1 = $1_1 / +($11_1 | 0);
                                   $8_1 = $14_1 * $18_1;
                                   $7 = $6_1 * $18_1;
                                   $1_1 = $15_1 * $18_1;
                                   block251 : {
                                    if (!($10_1 > 1500.0)) {
                                     if (($11_1 | 0) <= 0) {
                                      break block251
                                     }
                                     $32_1 = $20_1 & 255;
                                     $30_1 = $32_1 >>> 0 > 2 & $19_1 < 135.0;
                                     $36_1 = $34_1 * .15 + .55;
                                     $20_1 = $35_1 + -8.0 > $19_1 & $25_1;
                                     while (1) {
                                      $5_1 = $1_1 + $5_1;
                                      $2_1 = $8_1 + $2_1;
                                      $1_1 = $2($5_1, $2_1);
                                      $12_1 = $3($5_1, $2_1);
                                      HEAPF64[$9_1 + 248 >> 3] = $2_1;
                                      $8_1 = $7 + $10_1;
                                      HEAPF64[$9_1 + 240 >> 3] = $8_1;
                                      HEAPF64[$9_1 + 232 >> 3] = $5_1;
                                      $6($9_1 + 72 | 0, $9_1 + 232 | 0, .4);
                                      block252 : {
                                       if (!(HEAP32[$9_1 + 72 >> 2] & 1)) {
                                        break block252
                                       }
                                       $27 = HEAP32[$9_1 + 76 >> 2];
                                       HEAP8[$27 + 1055700 | 0] = 0;
                                       $10_1 = Math_sqrt($14_1 * $14_1 + ($6_1 * $6_1 + $15_1 * $15_1));
                                       block254 : {
                                        if (!($10_1 > 1.0e-09)) {
                                         $10_1 = 1.0;
                                         $21_1 = 0.0;
                                         $7 = 0.0;
                                         break block254;
                                        }
                                        $7 = 1.0 / $10_1;
                                        $10_1 = $14_1 * $7;
                                        $21_1 = $6_1 * $7;
                                        $7 = $15_1 * $7;
                                       }
                                       $13 = HEAP32[264566];
                                       if ($13 >>> 0 < 64) {
                                        $4_1 = Math_imul($13, 80);
                                        HEAP32[$4_1 + 1058344 >> 2] = 0;
                                        HEAP32[$4_1 + 1058348 >> 2] = 0;
                                        HEAPF64[$4_1 + 1058336 >> 3] = $27 >>> 0;
                                        HEAPF64[$4_1 + 1058328 >> 3] = $10_1;
                                        HEAPF64[$4_1 + 1058320 >> 3] = $21_1;
                                        HEAPF64[$4_1 + 1058312 >> 3] = $7;
                                        HEAPF64[$4_1 + 1058304 >> 3] = $2_1;
                                        HEAPF64[$4_1 + 1058296 >> 3] = $8_1;
                                        HEAPF64[$4_1 + 1058288 >> 3] = $5_1;
                                        HEAP32[$4_1 + 1058280 >> 2] = $0_1;
                                        HEAP32[$4_1 + 1058276 >> 2] = $22;
                                        HEAP32[$4_1 + 1058272 >> 2] = 9;
                                        HEAP32[264566] = $13 + 1;
                                        $13 = HEAP32[263955] + 1 | 0;
                                        HEAP32[$4_1 + 1058284 >> 2] = $13;
                                        HEAP32[263955] = $13;
                                       }
                                       $14_1 = $14_1 * .8;
                                       $6_1 = $6_1 * .8;
                                       $15_1 = $15_1 * .8;
                                       if (!(HEAPF64[131956] > .3)) {
                                        break block252
                                       }
                                       HEAP32[263916] = -1030792151;
                                       HEAP32[263917] = 1070344437;
                                       HEAP32[263914] = 0;
                                       HEAP32[263915] = 1075052544;
                                       HEAP32[263918] = 1889785610;
                                       HEAP32[263919] = 1070008893;
                                       HEAP32[263912] = -1030792151;
                                       HEAP32[263913] = 1070344437;
                                      }
                                      block260 : {
                                       block283 : {
                                        block282 : {
                                         block280 : {
                                          block281 : {
                                           block264 : {
                                            block265 : {
                                             block268 : {
                                              block258 : {
                                               block259 : {
                                                $10_1 = $1_1 + .35;
                                                if (!($19_1 < 8.0 & $10_1 > $8_1)) {
                                                 $4_1 = $12_1 & 255;
                                                 $12_1 = $8_1 < $10_1;
                                                 if ($12_1 & $20_1) {
                                                  break block258
                                                 }
                                                 if ($12_1) {
                                                  break block259
                                                 }
                                                 $10_1 = $8_1;
                                                 break block260;
                                                }
                                                $6_1 = $6_1 != $6_1 ? 5.0 : $6_1;
                                                $6_1 = $6_1 > 5.0 ? $6_1 : 5.0;
                                                break block260;
                                               }
                                               $8_1 = Math_sqrt($15_1 * $15_1 + $14_1 * $14_1);
                                               block263 : {
                                                if (!(($4_1 | 0) == 2 & $32_1 >>> 0 >= 3)) {
                                                 if (!$4_1) {
                                                  break block263
                                                 }
                                                 if (!($8_1 > 34.0)) {
                                                  break block263
                                                 }
                                                 $12_1 = HEAPU8[$3_1 + 416 | 0];
                                                 break block264;
                                                }
                                                $12_1 = HEAPU8[$3_1 + 416 | 0];
                                                if (!($8_1 > 60.0)) {
                                                 break block265
                                                }
                                                $13 = $12_1 & 255;
                                                if ($13 >>> 0 > 13) {
                                                 break block265
                                                }
                                                $4_1 = $13 >>> 0 <= 10 ? 10 : $13;
                                                HEAP8[$3_1 + 416 | 0] = $4_1 + 1;
                                                HEAP32[$9_1 + 256 >> 2] = 0;
                                                HEAP32[$9_1 + 260 >> 2] = 1076363264;
                                                HEAP32[$9_1 + 248 >> 2] = 0;
                                                HEAP32[$9_1 + 252 >> 2] = 1077018624;
                                                HEAP32[$9_1 + 240 >> 2] = 0;
                                                HEAP32[$9_1 + 244 >> 2] = 1077411840;
                                                HEAP32[$9_1 + 232 >> 2] = 0;
                                                HEAP32[$9_1 + 236 >> 2] = 1077805056;
                                                $6_1 = HEAPF64[($9_1 + ($4_1 << 3) | 0) + 152 >> 3];
                                                HEAP32[$3_1 + 280 >> 2] = 0;
                                                HEAP32[$3_1 + 284 >> 2] = 1072693248;
                                                $14_1 = $14_1 * .7;
                                                $15_1 = $15_1 * .7;
                                                $7 = Math_sqrt($14_1 * $14_1 + ($15_1 * $15_1 + $6_1 * $6_1));
                                                block267 : {
                                                 if (!($7 > 1.0e-09)) {
                                                  $7 = 1.0;
                                                  $31_1 = 0.0;
                                                  $21_1 = 0.0;
                                                  break block267;
                                                 }
                                                 $21_1 = 1.0 / $7;
                                                 $7 = $14_1 * $21_1;
                                                 $31_1 = $6_1 * $21_1;
                                                 $21_1 = $15_1 * $21_1;
                                                }
                                                $12_1 = HEAP32[264566];
                                                if ($12_1 >>> 0 > 63) {
                                                 break block260
                                                }
                                                $4_1 = Math_imul($12_1, 80);
                                                HEAP32[$4_1 + 1058344 >> 2] = 0;
                                                HEAP32[$4_1 + 1058348 >> 2] = 1073741824;
                                                HEAPF64[$4_1 + 1058328 >> 3] = $7;
                                                HEAPF64[$4_1 + 1058320 >> 3] = $31_1;
                                                HEAPF64[$4_1 + 1058312 >> 3] = $21_1;
                                                HEAPF64[$4_1 + 1058304 >> 3] = $2_1;
                                                HEAPF64[$4_1 + 1058296 >> 3] = $1_1;
                                                HEAPF64[$4_1 + 1058288 >> 3] = $5_1;
                                                HEAP32[$4_1 + 1058280 >> 2] = $0_1;
                                                HEAP32[$4_1 + 1058276 >> 2] = $22;
                                                HEAP32[$4_1 + 1058272 >> 2] = 7;
                                                HEAP32[264566] = $12_1 + 1;
                                                $12_1 = HEAP32[263955] + 1 | 0;
                                                HEAP32[$4_1 + 1058284 >> 2] = $12_1;
                                                HEAP32[263955] = $12_1;
                                                $8_1 = $8_1 / 130.0;
                                                $8_1 = $8_1 != $8_1 ? .8 : $8_1;
                                                HEAPF64[$4_1 + 1058336 >> 3] = Math_min($8_1 > .8 ? $8_1 : .8, 3.0);
                                                break block260;
                                               }
                                               $6_1 = 0.0;
                                               $12_1 = 1;
                                               if ($4_1) {
                                                break block268
                                               }
                                               block273 : {
                                                block272 : {
                                                 block271 : {
                                                  block270 : {
                                                   $4_1 = $8_1 > 40.0;
                                                   if (!($4_1 & $30_1)) {
                                                    if (!$4_1) {
                                                     break block268
                                                    }
                                                    $4_1 = HEAPU8[$3_1 + 416 | 0];
                                                    if ($4_1 >>> 0 > 5) {
                                                     break block268
                                                    }
                                                    HEAP8[$3_1 + 416 | 0] = $4_1 + 1;
                                                    $14_1 = $14_1 * .8;
                                                    $15_1 = $15_1 * .8;
                                                    $6_1 = $8_1 * .06;
                                                    $6_1 = $6_1 != $6_1 ? 11.0 : $6_1;
                                                    $6_1 = $6_1 < 11.0 ? $6_1 : 11.0;
                                                    $8_1 = Math_sqrt($14_1 * $14_1 + ($15_1 * $15_1 + $6_1 * $6_1));
                                                    if ($8_1 > 1.0e-09) {
                                                     break block270
                                                    }
                                                    $8_1 = 1.0;
                                                    $21_1 = 0.0;
                                                    $7 = 0.0;
                                                    break block271;
                                                   }
                                                   $6_1 = $8_1 * .8;
                                                   $8_1 = $2($5_1 + $15_1 * .22, $2_1 + $14_1 * .22) - $1_1;
                                                   $8_1 = $8_1 != $8_1 ? 0.0 : $8_1;
                                                   $8_1 = ($8_1 > 0.0 ? $8_1 : 0.0) / .22 * 1.1 + 12.0;
                                                   $8_1 = $8_1 != $8_1 ? $6_1 : $8_1;
                                                   $6_1 = $6_1 != $6_1 ? $8_1 : $6_1;
                                                   $6_1 = $6_1 > $8_1 ? $8_1 : $6_1;
                                                   $14_1 = $14_1 * .95;
                                                   $15_1 = $15_1 * .95;
                                                   if (!($19_1 - HEAPF64[$3_1 + 120 >> 3] > 9.0)) {
                                                    break block260
                                                   }
                                                   HEAPF64[$3_1 + 120 >> 3] = $19_1;
                                                   $8_1 = Math_sqrt($14_1 * $14_1 + ($15_1 * $15_1 + $6_1 * $6_1));
                                                   if ($8_1 > 1.0e-09) {
                                                    break block272
                                                   }
                                                   $8_1 = 1.0;
                                                   $21_1 = 0.0;
                                                   $7 = 0.0;
                                                   break block273;
                                                  }
                                                  $7 = 1.0 / $8_1;
                                                  $8_1 = $14_1 * $7;
                                                  $21_1 = $6_1 * $7;
                                                  $7 = $15_1 * $7;
                                                 }
                                                 $12_1 = HEAP32[264566];
                                                 if ($12_1 >>> 0 > 63) {
                                                  break block260
                                                 }
                                                 $4_1 = Math_imul($12_1, 80);
                                                 HEAP32[$4_1 + 1058344 >> 2] = 0;
                                                 HEAP32[$4_1 + 1058348 >> 2] = 0;
                                                 HEAPF64[$4_1 + 1058336 >> 3] = $36_1;
                                                 HEAPF64[$4_1 + 1058328 >> 3] = $8_1;
                                                 HEAPF64[$4_1 + 1058320 >> 3] = $21_1;
                                                 HEAPF64[$4_1 + 1058312 >> 3] = $7;
                                                 HEAPF64[$4_1 + 1058304 >> 3] = $2_1;
                                                 HEAPF64[$4_1 + 1058296 >> 3] = $1_1;
                                                 HEAPF64[$4_1 + 1058288 >> 3] = $5_1;
                                                 HEAP32[$4_1 + 1058280 >> 2] = $0_1;
                                                 HEAP32[$4_1 + 1058276 >> 2] = $22;
                                                 HEAP32[$4_1 + 1058272 >> 2] = 5;
                                                 HEAP32[264566] = $12_1 + 1;
                                                 $12_1 = HEAP32[263955] + 1 | 0;
                                                 HEAP32[$4_1 + 1058284 >> 2] = $12_1;
                                                 HEAP32[263955] = $12_1;
                                                 break block260;
                                                }
                                                $7 = 1.0 / $8_1;
                                                $8_1 = $14_1 * $7;
                                                $21_1 = $6_1 * $7;
                                                $7 = $15_1 * $7;
                                               }
                                               $12_1 = HEAP32[264566];
                                               if ($12_1 >>> 0 > 63) {
                                                break block260
                                               }
                                               $4_1 = Math_imul($12_1, 80);
                                               HEAP32[$4_1 + 1058344 >> 2] = 0;
                                               HEAP32[$4_1 + 1058348 >> 2] = 0;
                                               HEAPF64[$4_1 + 1058336 >> 3] = $36_1;
                                               HEAPF64[$4_1 + 1058328 >> 3] = $8_1;
                                               HEAPF64[$4_1 + 1058320 >> 3] = $21_1;
                                               HEAPF64[$4_1 + 1058312 >> 3] = $7;
                                               HEAPF64[$4_1 + 1058304 >> 3] = $2_1;
                                               HEAPF64[$4_1 + 1058296 >> 3] = $1_1;
                                               HEAPF64[$4_1 + 1058288 >> 3] = $5_1;
                                               HEAP32[$4_1 + 1058280 >> 2] = $0_1;
                                               HEAP32[$4_1 + 1058276 >> 2] = $22;
                                               HEAP32[$4_1 + 1058272 >> 2] = 5;
                                               HEAP32[264566] = $12_1 + 1;
                                               $12_1 = HEAP32[263955] + 1 | 0;
                                               HEAP32[$4_1 + 1058284 >> 2] = $12_1;
                                               HEAP32[263955] = $12_1;
                                               break block260;
                                              }
                                              block274 : {
                                               if (!($19_1 - HEAPF64[$3_1 + 120 >> 3] > 9.0)) {
                                                break block274
                                               }
                                               $8_1 = $14_1 * $14_1;
                                               $7 = $15_1 * $15_1;
                                               HEAPF64[$3_1 + 120 >> 3] = $19_1;
                                               block277 : {
                                                if (!$4_1) {
                                                 $37_1 = 1.0;
                                                 $26_1 = 0.0;
                                                 $21_1 = 0.0;
                                                 $31_1 = 0.0;
                                                 $29_1 = 1.0;
                                                 $8_1 = Math_sqrt($7 + $6_1 * $6_1 + $8_1);
                                                 if ($8_1 > 1.0e-09) {
                                                  $8_1 = 1.0 / $8_1;
                                                  $29_1 = $14_1 * $8_1;
                                                  $31_1 = $6_1 * $8_1;
                                                  $21_1 = $15_1 * $8_1;
                                                 }
                                                 $13 = HEAP32[264566];
                                                 $27 = 5;
                                                 if ($13 >>> 0 < 64) {
                                                  break block277
                                                 }
                                                 break block274;
                                                }
                                                HEAP32[$3_1 + 280 >> 2] = 0;
                                                HEAP32[$3_1 + 284 >> 2] = 1072693248;
                                                $21_1 = Math_sqrt($7 + $6_1 * $6_1 + $8_1);
                                                block279 : {
                                                 if (!($21_1 > 1.0e-09)) {
                                                  $29_1 = 1.0;
                                                  $31_1 = 0.0;
                                                  $21_1 = 0.0;
                                                  break block279;
                                                 }
                                                 $21_1 = 1.0 / $21_1;
                                                 $29_1 = $14_1 * $21_1;
                                                 $31_1 = $6_1 * $21_1;
                                                 $21_1 = $15_1 * $21_1;
                                                }
                                                $13 = HEAP32[264566];
                                                if ($13 >>> 0 > 63) {
                                                 break block274
                                                }
                                                $6_1 = Math_sqrt($7 + $8_1) / 130.0;
                                                $6_1 = $6_1 != $6_1 ? .8 : $6_1;
                                                $37_1 = Math_min($6_1 > .8 ? $6_1 : .8, 3.0);
                                                $26_1 = +($4_1 >>> 0);
                                                $27 = 7;
                                               }
                                               $12_1 = Math_imul($13, 80);
                                               HEAPF64[$12_1 + 1058344 >> 3] = $26_1;
                                               HEAPF64[$12_1 + 1058336 >> 3] = $37_1;
                                               HEAPF64[$12_1 + 1058328 >> 3] = $29_1;
                                               HEAPF64[$12_1 + 1058320 >> 3] = $31_1;
                                               HEAPF64[$12_1 + 1058312 >> 3] = $21_1;
                                               HEAPF64[$12_1 + 1058304 >> 3] = $2_1;
                                               HEAPF64[$12_1 + 1058296 >> 3] = $1_1;
                                               HEAPF64[$12_1 + 1058288 >> 3] = $5_1;
                                               HEAP32[$12_1 + 1058280 >> 2] = $0_1;
                                               HEAP32[$12_1 + 1058276 >> 2] = $22;
                                               HEAP32[$12_1 + 1058272 >> 2] = $27;
                                               HEAP32[264566] = $13 + 1;
                                               $13 = HEAP32[263955] + 1 | 0;
                                               HEAP32[$12_1 + 1058284 >> 2] = $13;
                                               HEAP32[263955] = $13;
                                              }
                                              $6_1 = 26.0;
                                              $8_1 = $2($5_1 + $15_1 * .22, $2_1 + $14_1 * .22);
                                              if (($4_1 | 0) == 2) {
                                               break block260
                                              }
                                              $6_1 = $8_1 != $8_1 ? -120.0 : $8_1;
                                              $6_1 = ($6_1 > -120.0 ? $6_1 : -120.0) - $1_1;
                                              $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
                                              $6_1 = ($6_1 > 0.0 ? $6_1 : 0.0) / .22 * 1.05 + 9.0;
                                              $6_1 = $6_1 != $6_1 ? 62.0 : $6_1;
                                              $6_1 = $6_1 < 62.0 ? $6_1 : 62.0;
                                              break block260;
                                             }
                                             $15_1 = 0.0;
                                             break block280;
                                            }
                                            if (!($8_1 > 34.0)) {
                                             break block281
                                            }
                                           }
                                           if (($12_1 & 255) >>> 0 >= 9) {
                                            break block281
                                           }
                                           HEAP32[$3_1 + 280 >> 2] = 0;
                                           HEAP32[$3_1 + 284 >> 2] = 1072693248;
                                           HEAP8[$3_1 + 416 | 0] = $12_1 + 1;
                                           $14_1 = $14_1 * .86;
                                           $15_1 = $15_1 * .86;
                                           $6_1 = $8_1 * .085;
                                           $6_1 = $6_1 != $6_1 ? 15.0 : $6_1;
                                           $6_1 = $6_1 < 15.0 ? $6_1 : 15.0;
                                           $7 = Math_sqrt($14_1 * $14_1 + ($15_1 * $15_1 + $6_1 * $6_1));
                                           if ($7 > 1.0e-09) {
                                            break block282
                                           }
                                           $7 = 1.0;
                                           $31_1 = 0.0;
                                           $21_1 = 0.0;
                                           break block283;
                                          }
                                          $12_1 = 1;
                                          $6_1 = 0.0;
                                          $15_1 = 0.0;
                                         }
                                         $14_1 = 0.0;
                                         break block251;
                                        }
                                        $21_1 = 1.0 / $7;
                                        $7 = $14_1 * $21_1;
                                        $31_1 = $6_1 * $21_1;
                                        $21_1 = $15_1 * $21_1;
                                       }
                                       $13 = HEAP32[264566];
                                       if ($13 >>> 0 > 63) {
                                        break block260
                                       }
                                       $12_1 = Math_imul($13, 80);
                                       HEAPF64[$12_1 + 1058344 >> 3] = $4_1 >>> 0;
                                       HEAPF64[$12_1 + 1058328 >> 3] = $7;
                                       HEAPF64[$12_1 + 1058320 >> 3] = $31_1;
                                       HEAPF64[$12_1 + 1058312 >> 3] = $21_1;
                                       HEAPF64[$12_1 + 1058304 >> 3] = $2_1;
                                       HEAPF64[$12_1 + 1058296 >> 3] = $1_1;
                                       HEAPF64[$12_1 + 1058288 >> 3] = $5_1;
                                       HEAP32[$12_1 + 1058280 >> 2] = $0_1;
                                       HEAP32[$12_1 + 1058276 >> 2] = $22;
                                       HEAP32[$12_1 + 1058272 >> 2] = 7;
                                       HEAP32[264566] = $13 + 1;
                                       $4_1 = HEAP32[263955] + 1 | 0;
                                       HEAP32[$12_1 + 1058284 >> 2] = $4_1;
                                       HEAP32[263955] = $4_1;
                                       $8_1 = $8_1 / 150.0;
                                       $8_1 = $8_1 != $8_1 ? .4 : $8_1;
                                       HEAPF64[$12_1 + 1058336 >> 3] = Math_min($8_1 > .4 ? $8_1 : .4, 2.0);
                                      }
                                      $8_1 = $18_1 * $14_1;
                                      $7 = $18_1 * $6_1;
                                      $1_1 = $18_1 * $15_1;
                                      $11_1 = $11_1 - 1 | 0;
                                      if ($11_1) {
                                       continue
                                      }
                                      break;
                                     };
                                     $12_1 = 0;
                                     break block251;
                                    }
                                    if (($11_1 | 0) <= 0) {
                                     break block251
                                    }
                                    $4_1 = $11_1 & 3;
                                    if ($11_1 >>> 0 >= 4) {
                                     $11_1 = $11_1 & 2147483644;
                                     while (1) {
                                      $2_1 = $8_1 + ($8_1 + ($8_1 + ($8_1 + $2_1)));
                                      $10_1 = $7 + ($7 + ($7 + ($7 + $10_1)));
                                      $5_1 = $1_1 + ($1_1 + ($1_1 + ($1_1 + $5_1)));
                                      $11_1 = $11_1 - 4 | 0;
                                      if ($11_1) {
                                       continue
                                      }
                                      break;
                                     };
                                     if (!$4_1) {
                                      break block251
                                     }
                                    }
                                    while (1) {
                                     $2_1 = $8_1 + $2_1;
                                     $10_1 = $7 + $10_1;
                                     $5_1 = $1_1 + $5_1;
                                     $4_1 = $4_1 - 1 | 0;
                                     if ($4_1) {
                                      continue
                                     }
                                     break;
                                    };
                                   }
                                   HEAPF64[$3_1 + 40 >> 3] = $14_1;
                                   HEAPF64[$3_1 + 32 >> 3] = $6_1;
                                   HEAPF64[$3_1 + 24 >> 3] = $15_1;
                                   HEAP8[$3_1 + 417 | 0] = 0;
                                   HEAP8[$3_1 + 418 | 0] = 1;
                                   HEAPF64[$3_1 + 16 >> 3] = $2_1;
                                   HEAPF64[$3_1 + 8 >> 3] = $10_1;
                                   HEAPF64[$3_1 >> 3] = $5_1;
                                   $5_1 = $5_1 - $28_1;
                                   $2_1 = $2_1 - $23_1;
                                   HEAPF64[$3_1 + 288 >> 3] = Math_sqrt($5_1 * $5_1 + $2_1 * $2_1);
                                   if (!$12_1) {
                                    if (!($24_1 >= 1.0)) {
                                     break block55
                                    }
                                    if (!($35_1 + 45.0 < $19_1) & $25_1) {
                                     break block55
                                    }
                                    $5($0_1, 0);
                                    break block55;
                                   }
                                   $18($0_1, $34_1 * .35 + .7);
                                   break block55;
                                  }
                                  if (!($24_1 >= 1.0)) {
                                   break block55
                                  }
                                  block287 : {
                                   if (!($2($14_1, $7) + 4.0 < $8_1)) {
                                    if (($12_1 & 255) != 1) {
                                     break block287
                                    }
                                    $18($0_1, 1.4);
                                    break block55;
                                   }
                                   $5($0_1, 0);
                                   break block55;
                                  }
                                  if ($21_1 > 3.0e4) {
                                   $18($0_1, 3.0);
                                   break block55;
                                  }
                                  if ($21_1 > 1.0e3) {
                                   $18($0_1, 2.2);
                                   break block55;
                                  }
                                  $18($0_1, $21_1 * .02 + 1.0);
                                  break block55;
                                 }
                                 block290 : {
                                  if (!($10_1 < 3.0e4)) {
                                   break block290
                                  }
                                  if (!($8_1 >= 3.0e4)) {
                                   break block290
                                  }
                                  if ($4_1 >>> 0 >= 64) {
                                   break block290
                                  }
                                  $3_1 = Math_imul($4_1, 80);
                                  HEAP32[$3_1 + 1058344 >> 2] = 0;
                                  HEAP32[$3_1 + 1058348 >> 2] = 0;
                                  HEAP32[$3_1 + 1058336 >> 2] = 0;
                                  HEAP32[$3_1 + 1058340 >> 2] = 1072693248;
                                  HEAP32[$3_1 + 1058328 >> 2] = 0;
                                  HEAP32[$3_1 + 1058332 >> 2] = 0;
                                  HEAP32[$3_1 + 1058320 >> 2] = 0;
                                  HEAP32[$3_1 + 1058324 >> 2] = 1072693248;
                                  HEAP32[$3_1 + 1058312 >> 2] = 0;
                                  HEAP32[$3_1 + 1058316 >> 2] = 0;
                                  HEAPF64[$3_1 + 1058304 >> 3] = $6_1;
                                  HEAPF64[$3_1 + 1058296 >> 3] = $8_1;
                                  HEAPF64[$3_1 + 1058288 >> 3] = $7;
                                  HEAP32[$3_1 + 1058280 >> 2] = $0_1;
                                  HEAP32[$3_1 + 1058276 >> 2] = $22;
                                  HEAP32[$3_1 + 1058272 >> 2] = 11;
                                  HEAP32[264566] = $4_1 + 1;
                                  $4_1 = HEAP32[263955] + 1 | 0;
                                  HEAP32[$3_1 + 1058284 >> 2] = $4_1;
                                  HEAP32[263955] = $4_1;
                                 }
                                 if (!($24_1 >= 1.0)) {
                                  break block55
                                 }
                                 $5($0_1, 0);
                                 break block55;
                                }
                                if (!$33_1) {
                                 break block221
                                }
                               }
                               if (!(HEAPF64[$3_1 + 64 >> 3] > 5.0)) {
                                break block221
                               }
                               $5_1 = HEAPF64[$3_1 + 88 >> 3];
                               if (!($5_1 > 50.0)) {
                                break block221
                               }
                               if (!(HEAPF64[$3_1 + 104 >> 3] > 120.0)) {
                                break block221
                               }
                               HEAP32[$3_1 + 256 >> 2] = 0;
                               HEAP32[$3_1 + 260 >> 2] = 1078198272;
                               HEAP8[$3_1 + 408 | 0] = 11;
                               HEAP16[$3_1 + 414 >> 1] = 0;
                               HEAP32[$3_1 + 72 >> 2] = 0;
                               HEAP32[$3_1 + 76 >> 2] = -1074790400;
                               HEAP32[$3_1 + 64 >> 2] = 0;
                               HEAP32[$3_1 + 68 >> 2] = 0;
                               HEAP32[$3_1 + 248 >> 2] = 0;
                               HEAP32[$3_1 + 252 >> 2] = 0;
                               HEAP32[$3_1 + 144 >> 2] = 0;
                               HEAP32[$3_1 + 148 >> 2] = 1076625408;
                               HEAPF64[$3_1 + 88 >> 3] = $5_1 + -50.0;
                               break block39;
                              }
                              if (!($4_1 & 3)) {
                               break block216
                              }
                              if (HEAPU8[$3_1 + 419 | 0]) {
                               break block216
                              }
                              HEAPF64[$3_1 + 144 >> 3] = $2_1 + -2.0;
                             }
                             if (!($2_1 < HEAPF64[$3_1 + 64 >> 3])) {
                              break block39
                             }
                             if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                              HEAP8[$3_1 + 428 | 0] = 1
                             }
                             HEAP8[$3_1 + 415 | 0] = 0;
                             HEAP32[$3_1 + 72 >> 2] = 0;
                             HEAP32[$3_1 + 76 >> 2] = -1074790400;
                             HEAP32[$3_1 + 64 >> 2] = 0;
                             HEAP32[$3_1 + 68 >> 2] = 0;
                             HEAP8[$3_1 + 408 | 0] = 1;
                             HEAP32[$3_1 + 248 >> 2] = 0;
                             HEAP32[$3_1 + 252 >> 2] = 0;
                             HEAP32[$3_1 + 112 >> 2] = 0;
                             HEAP32[$3_1 + 116 >> 2] = 1075314688;
                             $8($0_1, 31);
                             break block39;
                            }
                            $7 = HEAPF64[$3_1 + 176 >> 3];
                            $5_1 = (1.0 - $10_1) * ($4_1 ? 15.0 : 3.0) + $10_1 * $7;
                            HEAPF64[$3_1 + 40 >> 3] = $6_1 * $5_1;
                            HEAPF64[$3_1 + 32 >> 3] = $8_1 * $5_1;
                            HEAPF64[$3_1 + 24 >> 3] = $14_1 * $5_1;
                            block292 : {
                             if (!($2_1 < 9.0)) {
                              break block292
                             }
                             if (!($7 > 50.0)) {
                              break block292
                             }
                             $5_1 = HEAPF64[$3_1 + 112 >> 3];
                             $5_1 = $5_1 != $5_1 ? 1.0 : $5_1;
                             HEAPF64[$3_1 + 112 >> 3] = $5_1 > 1.0 ? $5_1 : 1.0;
                            }
                            if ($2_1 > 7.0) {
                             if ($8($0_1, 27)) {
                              break block55
                             }
                            }
                            if ($2_1 > 9.0) {
                             if ($8($0_1, 4)) {
                              break block55
                             }
                            }
                            if (!($2_1 > 15.0)) {
                             break block39
                            }
                            $12($0_1);
                            break block39;
                           }
                           $2_1 = $2($5_1, $2_1);
                           if ($2_1 > HEAPF64[$3_1 + 8 >> 3]) {
                            HEAPF64[$3_1 + 8 >> 3] = $2_1
                           }
                           HEAP8[$3_1 + 429 | 0] = 0;
                           $12($0_1);
                           $8($0_1, 31);
                           break block55;
                          }
                          block296 : {
                           if (!($7 > 7.0)) {
                            break block296
                           }
                           if (HEAPU8[$3_1 + 414 | 0] != 4) {
                            break block296
                           }
                           HEAP8[$3_1 + 429 | 0] = 0;
                           $8($0_1, 4);
                           break block55;
                          }
                          $5_1 = $8_1 * $2_1;
                          HEAPF64[$3_1 + 40 >> 3] = $5_1;
                          $6_1 = $6_1 * $2_1;
                          HEAPF64[$3_1 + 32 >> 3] = $6_1;
                          $2_1 = $10_1 * $2_1;
                          HEAPF64[$3_1 + 24 >> 3] = $2_1;
                          $2_1 = $1_1 * $2_1 + HEAPF64[$3_1 >> 3];
                          HEAPF64[$3_1 >> 3] = $2_1;
                          HEAPF64[$3_1 + 8 >> 3] = $1_1 * $6_1 + HEAPF64[$3_1 + 8 >> 3];
                          $5_1 = $1_1 * $5_1 + HEAPF64[$3_1 + 16 >> 3];
                          HEAPF64[$3_1 + 16 >> 3] = $5_1;
                          $2_1 = $2($2_1, $5_1) + .25;
                          if ($2_1 > HEAPF64[$3_1 + 8 >> 3]) {
                           HEAPF64[$3_1 + 8 >> 3] = $2_1
                          }
                          HEAP8[$3_1 + 417 | 0] = 0;
                          HEAP8[$3_1 + 418 | 0] = 1;
                          if (!$33_1) {
                           break block55
                          }
                          if (!($7 > 5.0)) {
                           break block55
                          }
                          HEAP8[$3_1 + 408 | 0] = 11;
                          HEAP8[$3_1 + 429 | 0] = 0;
                          HEAP8[$3_1 + 415 | 0] = 0;
                          HEAP32[$3_1 + 72 >> 2] = 0;
                          HEAP32[$3_1 + 76 >> 2] = -1074790400;
                          HEAP32[$3_1 + 64 >> 2] = 0;
                          HEAP32[$3_1 + 68 >> 2] = 0;
                          HEAP32[$3_1 + 248 >> 2] = 0;
                          HEAP32[$3_1 + 252 >> 2] = 0;
                          HEAP32[$3_1 + 144 >> 2] = 0;
                          HEAP32[$3_1 + 148 >> 2] = 1075052544;
                          if (HEAPU8[$3_1 + 414 | 0] != 8) {
                           break block55
                          }
                          HEAP8[$3_1 + 414 | 0] = 0;
                          break block55;
                         }
                         HEAP8[$4_1 + 59 | 0] = $20_1;
                         HEAP8[$4_1 + 58 | 0] = 0;
                         HEAP8[$4_1 + 57 | 0] = $0_1;
                         HEAP8[$4_1 + 56 | 0] = 1;
                         HEAP32[$4_1 + 48 >> 2] = 0;
                         HEAP32[$4_1 + 52 >> 2] = 1080213504;
                         HEAPF64[$4_1 + 16 >> 3] = $14_1;
                         HEAPF64[$4_1 + 8 >> 3] = $15_1;
                         HEAPF64[$4_1 >> 3] = $18_1;
                         $6_1 = $8_1 * .5 + 120.0;
                         $8_1 = $7 * 10.0 + (+($11_1 >>> 8 >>> 0) * 5.9604644775390625e-08 + -.5) * 26.0;
                         HEAPF64[$4_1 + 40 >> 3] = $6_1 * $10_1 + ($19_1 * $8_1 + 0.0);
                         HEAPF64[$4_1 + 32 >> 3] = $6_1 * $5_1 + ($24_1 * $8_1 + ((+($12_1 >>> 8 >>> 0) * 5.9604644775390625e-08 + -.5) * 16.0 + 4.0));
                         HEAPF64[$4_1 + 24 >> 3] = $6_1 * $2_1 + ($23_1 * $8_1 + 0.0);
                        }
                        $11_1 = HEAP32[264566];
                        if ($11_1 >>> 0 > 63) {
                         break block148
                        }
                        $4_1 = Math_imul($11_1, 80);
                        HEAPF64[$4_1 + 1058344 >> 3] = $7;
                        HEAP32[$4_1 + 1058336 >> 2] = 0;
                        HEAP32[$4_1 + 1058340 >> 2] = 1072693248;
                        HEAPF64[$4_1 + 1058328 >> 3] = $10_1;
                        HEAPF64[$4_1 + 1058320 >> 3] = $5_1;
                        HEAPF64[$4_1 + 1058312 >> 3] = $2_1;
                        HEAPF64[$4_1 + 1058304 >> 3] = $14_1;
                        HEAPF64[$4_1 + 1058296 >> 3] = $15_1;
                        HEAPF64[$4_1 + 1058288 >> 3] = $18_1;
                        HEAP32[$4_1 + 1058280 >> 2] = $22;
                        HEAP32[$4_1 + 1058276 >> 2] = $0_1;
                        HEAP32[$4_1 + 1058272 >> 2] = 12;
                        HEAP32[264566] = $11_1 + 1;
                        $11_1 = HEAP32[263955] + 1 | 0;
                        HEAP32[$4_1 + 1058284 >> 2] = $11_1;
                        HEAP32[263955] = $11_1;
                       }
                       $2_1 = HEAPF64[$3_1 + 64 >> 3];
                      }
                      block298 : {
                       if (!($2_1 > 8.0)) {
                        break block298
                       }
                       if (!(HEAPF64[$3_1 + 136 >> 3] > 18.0 & HEAPF64[$3_1 + 88 >> 3] > 260.0)) {
                        if (!$8($0_1, 2)) {
                         break block298
                        }
                        break block55;
                       }
                       HEAP8[$3_1 + 408 | 0] = 8;
                       HEAP32[$3_1 + 136 >> 2] = 0;
                       HEAP32[$3_1 + 140 >> 2] = 0;
                       HEAP8[$3_1 + 415 | 0] = 0;
                       HEAP32[$3_1 + 72 >> 2] = 0;
                       HEAP32[$3_1 + 76 >> 2] = -1074790400;
                       HEAP32[$3_1 + 64 >> 2] = 0;
                       HEAP32[$3_1 + 68 >> 2] = 0;
                       HEAP32[$3_1 + 248 >> 2] = 0;
                       HEAP32[$3_1 + 252 >> 2] = 0;
                       break block39;
                      }
                      if ($2_1 > 6.5) {
                       if ($8($0_1, 29)) {
                        break block55
                       }
                      }
                      if (!($2_1 > 14.0)) {
                       break block39
                      }
                      $12($0_1);
                      break block39;
                     }
                     $2_1 = 0.0;
                     $10_1 = 1.0;
                     $6_1 = 0.0;
                     $4_1 = $15_1 > 0.0 ? $32_1 : $13;
                     $14_1 = HEAPF64[$4_1 >> 3] - $14_1;
                     $7 = HEAPF64[$4_1 + 8 >> 3] - $7;
                     $8_1 = HEAPF64[$4_1 + 16 >> 3] - $8_1;
                     $15_1 = Math_sqrt($14_1 * $14_1 + $7 * $7 + $8_1 * $8_1);
                     if ($15_1 > 1.0e-09) {
                      $2_1 = 1.0 / $15_1;
                      $10_1 = $8_1 * $2_1;
                      $6_1 = $7 * $2_1;
                      $2_1 = $14_1 * $2_1;
                     }
                     HEAPF64[$9_1 + 152 >> 3] = $10_1;
                     HEAPF64[$9_1 + 144 >> 3] = $6_1;
                     HEAPF64[$9_1 + 136 >> 3] = $2_1;
                     $8_1 = HEAPF64[$3_1 + 72 >> 3];
                     block303 : {
                      if (!($8_1 < 3.0)) {
                       break block303
                      }
                      if (!($5_1 >= 3.0)) {
                       break block303
                      }
                      $11_1 = HEAP32[264566];
                      if ($11_1 >>> 0 > 63) {
                       break block303
                      }
                      $4_1 = Math_imul($11_1, 80);
                      HEAP32[$4_1 + 1058280 >> 2] = $22;
                      HEAP32[$4_1 + 1058276 >> 2] = $0_1;
                      HEAP32[$4_1 + 1058272 >> 2] = 1;
                      $17_1 = HEAP32[$3_1 + 4 >> 2];
                      HEAP32[$4_1 + 1058288 >> 2] = HEAP32[$3_1 >> 2];
                      HEAP32[$4_1 + 1058292 >> 2] = $17_1;
                      $16 = HEAP32[$3_1 + 12 >> 2];
                      HEAP32[$4_1 + 1058296 >> 2] = HEAP32[$3_1 + 8 >> 2];
                      HEAP32[$4_1 + 1058300 >> 2] = $16;
                      $17_1 = HEAP32[$3_1 + 20 >> 2];
                      HEAP32[$4_1 + 1058304 >> 2] = HEAP32[$3_1 + 16 >> 2];
                      HEAP32[$4_1 + 1058308 >> 2] = $17_1;
                      $16 = HEAP32[$9_1 + 140 >> 2];
                      HEAP32[$4_1 + 1058312 >> 2] = HEAP32[$9_1 + 136 >> 2];
                      HEAP32[$4_1 + 1058316 >> 2] = $16;
                      $17_1 = HEAP32[$9_1 + 148 >> 2];
                      HEAP32[$4_1 + 1058320 >> 2] = HEAP32[$9_1 + 144 >> 2];
                      HEAP32[$4_1 + 1058324 >> 2] = $17_1;
                      $16 = HEAP32[$9_1 + 156 >> 2];
                      HEAP32[$4_1 + 1058328 >> 2] = HEAP32[$9_1 + 152 >> 2];
                      HEAP32[$4_1 + 1058332 >> 2] = $16;
                      $12_1 = HEAP32[263955] + 1 | 0;
                      HEAP32[$4_1 + 1058284 >> 2] = $12_1;
                      HEAP32[263955] = $12_1;
                      HEAP32[$4_1 + 1058344 >> 2] = 0;
                      HEAP32[$4_1 + 1058348 >> 2] = 1075970048;
                      HEAP32[$4_1 + 1058336 >> 2] = 0;
                      HEAP32[$4_1 + 1058340 >> 2] = 1073741824;
                      HEAP32[264566] = $11_1 + 1;
                     }
                     block306 : {
                      block307 : {
                       if (!($8_1 < 8.0 & $5_1 >= 8.0)) {
                        if (!($5_1 > 8.0)) {
                         break block306
                        }
                        if (!($5_1 < 12.0)) {
                         break block306
                        }
                        if (HEAPU8[$3_1 + 415 | 0]) {
                         break block307
                        }
                       }
                       $4_1 = HEAPU8[$3_1 + 413 | 0];
                       $12_1 = $23($0_1, 5.0) & 255;
                       if (!$12_1) {
                        break block307
                       }
                       $11_1 = $4_1 >>> 0 <= 1 ? 1 : $4_1;
                       HEAP8[$3_1 + 415 | 0] = 1;
                       $5_1 = HEAPF64[$3_1 + 16 >> 3];
                       HEAPF64[$9_1 + 176 >> 3] = $5_1 + (HEAPF64[$13 + 16 >> 3] - $5_1) * .66 + 0.0;
                       $5_1 = HEAPF64[$3_1 + 8 >> 3];
                       HEAPF64[$9_1 + 168 >> 3] = $5_1 + (HEAPF64[$13 + 8 >> 3] - $5_1) * .66 + 1.35;
                       $5_1 = HEAPF64[$3_1 >> 3];
                       HEAPF64[$9_1 + 160 >> 3] = $5_1 + (HEAPF64[$13 >> 3] - $5_1) * .66 + 0.0;
                       block315 : {
                        block317 : {
                         block318 : {
                          block314 : {
                           block309 : {
                            switch ($12_1 - 2 | 0) {
                            case 0:
                             block316 : {
                              if ($4_1 >>> 0 <= 2) {
                               if (!(!HEAPU8[$3_1 + 419 | 0] & ($4_1 | 0) == 2)) {
                                HEAPF64[$13 + 104 >> 3] = HEAPF64[$13 + 104 >> 3] + +($11_1 >>> 0) * -230.0;
                                $5_1 = +((($11_1 << 4) + 38 & 246) >>> 0);
                                HEAPF64[$13 + 40 >> 3] = $10_1 * $5_1;
                                HEAPF64[$13 + 32 >> 3] = $6_1 * $5_1;
                                HEAPF64[$13 + 24 >> 3] = $2_1 * $5_1;
                                $15($0_1, $22, +((Math_imul($11_1, 18) & 254) >>> 0));
                                $12_1 = HEAP32[264566];
                                if ($12_1 >>> 0 < 64) {
                                 break block314
                                }
                                break block315;
                               }
                               HEAP32[$13 + 128 >> 2] = 0;
                               HEAP32[$13 + 132 >> 2] = 0;
                               HEAP32[$13 + 104 >> 2] = 0;
                               HEAP32[$13 + 108 >> 2] = 0;
                               $15($0_1, $22, 34.0);
                               $19($22, $9_1 + 160 | 0, $9_1 + 136 | 0);
                               if (HEAPF64[$13 + 80 >> 3] <= 0.0) {
                                break block316
                               }
                               HEAP32[263916] = -1717986918;
                               HEAP32[263917] = 1068079513;
                               HEAP32[263914] = 0;
                               HEAP32[263915] = 1075838976;
                               HEAP32[263918] = 1889785610;
                               HEAP32[263919] = 1070008893;
                               HEAP32[263912] = -1717986918;
                               HEAP32[263913] = 1068079513;
                               HEAPF64[$13 + 40 >> 3] = $10_1 * 9.0;
                               HEAPF64[$13 + 32 >> 3] = $6_1 * 9.0;
                               HEAPF64[$13 + 24 >> 3] = $2_1 * 9.0;
                               break block307;
                              }
                              HEAP32[$13 + 128 >> 2] = 0;
                              HEAP32[$13 + 132 >> 2] = 0;
                              HEAP32[$13 + 104 >> 2] = 0;
                              HEAP32[$13 + 108 >> 2] = 0;
                              $15($0_1, $22, 70.0);
                              $19($22, $9_1 + 160 | 0, $9_1 + 136 | 0);
                             }
                             HEAPF64[$13 + 264 >> 3] = HEAPF64[$13 + 264 >> 3] + 1.0;
                             $11_1 = HEAPU8[$3_1 + 411 | 0];
                             $12_1 = HEAP32[264566];
                             if ($12_1 >>> 0 >= 64) {
                              break block317
                             }
                             $4_1 = Math_imul($12_1, 80);
                             HEAP32[$4_1 + 1058280 >> 2] = $22;
                             HEAP32[$4_1 + 1058276 >> 2] = $0_1;
                             HEAP32[$4_1 + 1058272 >> 2] = 3;
                             $17_1 = HEAP32[$9_1 + 164 >> 2];
                             HEAP32[$4_1 + 1058288 >> 2] = HEAP32[$9_1 + 160 >> 2];
                             HEAP32[$4_1 + 1058292 >> 2] = $17_1;
                             $16 = HEAP32[$9_1 + 172 >> 2];
                             HEAP32[$4_1 + 1058296 >> 2] = HEAP32[$9_1 + 168 >> 2];
                             HEAP32[$4_1 + 1058300 >> 2] = $16;
                             $17_1 = HEAP32[$9_1 + 180 >> 2];
                             HEAP32[$4_1 + 1058304 >> 2] = HEAP32[$9_1 + 176 >> 2];
                             HEAP32[$4_1 + 1058308 >> 2] = $17_1;
                             $16 = HEAP32[$9_1 + 140 >> 2];
                             HEAP32[$4_1 + 1058312 >> 2] = HEAP32[$9_1 + 136 >> 2];
                             HEAP32[$4_1 + 1058316 >> 2] = $16;
                             $17_1 = HEAP32[$9_1 + 148 >> 2];
                             HEAP32[$4_1 + 1058320 >> 2] = HEAP32[$9_1 + 144 >> 2];
                             HEAP32[$4_1 + 1058324 >> 2] = $17_1;
                             $16 = HEAP32[$9_1 + 156 >> 2];
                             HEAP32[$4_1 + 1058328 >> 2] = HEAP32[$9_1 + 152 >> 2];
                             HEAP32[$4_1 + 1058332 >> 2] = $16;
                             $20_1 = HEAP32[263955] + 1 | 0;
                             HEAP32[$4_1 + 1058284 >> 2] = $20_1;
                             HEAP32[263955] = $20_1;
                             HEAPF64[$4_1 + 1058344 >> 3] = ($11_1 & 255) >>> 0;
                             HEAP32[$4_1 + 1058336 >> 2] = 0;
                             HEAP32[$4_1 + 1058340 >> 2] = 1073741824;
                             HEAP32[264566] = $12_1 + 1;
                             break block317;
                            default:
                             HEAP32[$9_1 + 264 >> 2] = 0;
                             HEAP32[$9_1 + 268 >> 2] = 1080336384;
                             HEAP32[$9_1 + 256 >> 2] = 0;
                             HEAP32[$9_1 + 260 >> 2] = 1080213504;
                             HEAP32[$9_1 + 248 >> 2] = 0;
                             HEAP32[$9_1 + 252 >> 2] = 1079771136;
                             HEAP32[$9_1 + 240 >> 2] = 0;
                             HEAP32[$9_1 + 244 >> 2] = 1079214080;
                             $15($0_1, $22, HEAPF64[($9_1 + 232 | 0) + (($11_1 >>> 0 >= 4 ? 4 : $11_1) << 3) >> 3]);
                             HEAPF64[$13 + 264 >> 3] = HEAPF64[$13 + 264 >> 3] + 1.0;
                             $12_1 = HEAPU8[$3_1 + 411 | 0];
                             $20_1 = HEAP32[264566];
                             if ($20_1 >>> 0 >= 64) {
                              break block318
                             }
                             $4_1 = Math_imul($20_1, 80);
                             HEAP32[$4_1 + 1058280 >> 2] = $22;
                             HEAP32[$4_1 + 1058276 >> 2] = $0_1;
                             HEAP32[$4_1 + 1058272 >> 2] = 3;
                             $17_1 = HEAP32[$9_1 + 164 >> 2];
                             HEAP32[$4_1 + 1058288 >> 2] = HEAP32[$9_1 + 160 >> 2];
                             HEAP32[$4_1 + 1058292 >> 2] = $17_1;
                             $16 = HEAP32[$9_1 + 172 >> 2];
                             HEAP32[$4_1 + 1058296 >> 2] = HEAP32[$9_1 + 168 >> 2];
                             HEAP32[$4_1 + 1058300 >> 2] = $16;
                             $17_1 = HEAP32[$9_1 + 180 >> 2];
                             HEAP32[$4_1 + 1058304 >> 2] = HEAP32[$9_1 + 176 >> 2];
                             HEAP32[$4_1 + 1058308 >> 2] = $17_1;
                             $16 = HEAP32[$9_1 + 140 >> 2];
                             HEAP32[$4_1 + 1058312 >> 2] = HEAP32[$9_1 + 136 >> 2];
                             HEAP32[$4_1 + 1058316 >> 2] = $16;
                             $17_1 = HEAP32[$9_1 + 148 >> 2];
                             HEAP32[$4_1 + 1058320 >> 2] = HEAP32[$9_1 + 144 >> 2];
                             HEAP32[$4_1 + 1058324 >> 2] = $17_1;
                             $16 = HEAP32[$9_1 + 156 >> 2];
                             HEAP32[$4_1 + 1058328 >> 2] = HEAP32[$9_1 + 152 >> 2];
                             HEAP32[$4_1 + 1058332 >> 2] = $16;
                             $25_1 = HEAP32[263955] + 1 | 0;
                             HEAP32[$4_1 + 1058284 >> 2] = $25_1;
                             HEAP32[263955] = $25_1;
                             HEAPF64[$4_1 + 1058344 >> 3] = ($12_1 & 255) >>> 0;
                             HEAPF64[$4_1 + 1058336 >> 3] = ($11_1 >>> 0 >= 3 ? 3 : $11_1) >>> 0;
                             HEAP32[264566] = $20_1 + 1;
                             break block318;
                            case 1:
                             break block309;
                            };
                           }
                           $20($22, $0_1, $9_1 + 160 | 0, $9_1 + 136 | 0);
                           break block307;
                          }
                          $4_1 = Math_imul($12_1, 80);
                          HEAP32[$4_1 + 1058280 >> 2] = $22;
                          HEAP32[$4_1 + 1058276 >> 2] = $0_1;
                          HEAP32[$4_1 + 1058272 >> 2] = 16;
                          $17_1 = HEAP32[$9_1 + 164 >> 2];
                          HEAP32[$4_1 + 1058288 >> 2] = HEAP32[$9_1 + 160 >> 2];
                          HEAP32[$4_1 + 1058292 >> 2] = $17_1;
                          $16 = HEAP32[$9_1 + 172 >> 2];
                          HEAP32[$4_1 + 1058296 >> 2] = HEAP32[$9_1 + 168 >> 2];
                          HEAP32[$4_1 + 1058300 >> 2] = $16;
                          $17_1 = HEAP32[$9_1 + 180 >> 2];
                          HEAP32[$4_1 + 1058304 >> 2] = HEAP32[$9_1 + 176 >> 2];
                          HEAP32[$4_1 + 1058308 >> 2] = $17_1;
                          $16 = HEAP32[$9_1 + 140 >> 2];
                          HEAP32[$4_1 + 1058312 >> 2] = HEAP32[$9_1 + 136 >> 2];
                          HEAP32[$4_1 + 1058316 >> 2] = $16;
                          $17_1 = HEAP32[$9_1 + 148 >> 2];
                          HEAP32[$4_1 + 1058320 >> 2] = HEAP32[$9_1 + 144 >> 2];
                          HEAP32[$4_1 + 1058324 >> 2] = $17_1;
                          $16 = HEAP32[$9_1 + 156 >> 2];
                          HEAP32[$4_1 + 1058328 >> 2] = HEAP32[$9_1 + 152 >> 2];
                          HEAP32[$4_1 + 1058332 >> 2] = $16;
                          $20_1 = HEAP32[263955] + 1 | 0;
                          HEAP32[$4_1 + 1058284 >> 2] = $20_1;
                          HEAP32[263955] = $20_1;
                          HEAP32[$4_1 + 1058344 >> 2] = 0;
                          HEAP32[$4_1 + 1058348 >> 2] = 1072693248;
                          HEAPF64[$4_1 + 1058336 >> 3] = ($11_1 + 1 & 255) >>> 0;
                          HEAP32[264566] = $12_1 + 1;
                          break block315;
                         }
                         HEAP32[263916] = 515396076;
                         HEAP32[263917] = 1067576197;
                         HEAP32[263918] = 1889785610;
                         HEAP32[263919] = 1070008893;
                         HEAP32[263912] = 515396076;
                         HEAP32[263913] = 1067576197;
                         HEAPF64[131957] = +($11_1 >>> 0) * 3.0 + 7.0;
                         $21($0_1, $22, $12_1, $11_1, 1048832);
                         break block307;
                        }
                        HEAP32[263916] = 515396076;
                        HEAP32[263917] = 1067576197;
                        HEAP32[263914] = 0;
                        HEAP32[263915] = 1076756480;
                        HEAP32[263918] = 1889785610;
                        HEAP32[263919] = 1070008893;
                        HEAP32[263912] = 515396076;
                        HEAP32[263913] = 1067576197;
                        $21($0_1, $22, $11_1, 1, 1048832);
                        break block307;
                       }
                       HEAP32[263916] = 1202590843;
                       HEAP32[263917] = 1067743969;
                       HEAP32[263914] = 0;
                       HEAP32[263915] = 1075970048;
                       HEAP32[263918] = 1889785610;
                       HEAP32[263919] = 1070008893;
                       HEAP32[263912] = 1202590843;
                       HEAP32[263913] = 1067743969;
                       if (!(HEAPF64[$13 + 104 >> 3] <= 0.0)) {
                        break block307
                       }
                       $19($22, $9_1 + 160 | 0, $9_1 + 136 | 0);
                      }
                      $5_1 = HEAPF64[$3_1 + 64 >> 3];
                     }
                     $10_1 = HEAPF64[$3_1 + 104 >> 3];
                     block320 : {
                      if (HEAPU8[$3_1 + 415 | 0] == 1) {
                       $2_1 = 13.0;
                       if (!($5_1 > 9.5)) {
                        break block320
                       }
                       if (!$8($0_1, 30)) {
                        break block320
                       }
                       break block55;
                      }
                      $2_1 = 17.0;
                      if (!($5_1 > 17.0)) {
                       break block320
                      }
                      if ($8($0_1, 30)) {
                       break block55
                      }
                     }
                     if ($2_1 < $5_1) {
                      if ($8($0_1, 1)) {
                       break block55
                      }
                     }
                     block323 : {
                      block322 : {
                       if (!$33_1) {
                        break block322
                       }
                       if (!($5_1 > 17.0)) {
                        break block322
                       }
                       if ($10_1 > 60.0) {
                        break block323
                       }
                      }
                      if (!($5_1 > 27.0)) {
                       break block39
                      }
                      $12($0_1);
                      break block39;
                     }
                     HEAP8[$3_1 + 415 | 0] = 0;
                     HEAP32[$3_1 + 72 >> 2] = 0;
                     HEAP32[$3_1 + 76 >> 2] = -1074790400;
                     HEAP32[$3_1 + 64 >> 2] = 0;
                     HEAP32[$3_1 + 68 >> 2] = 0;
                     HEAP8[$3_1 + 408 | 0] = 11;
                     HEAP32[$3_1 + 248 >> 2] = 0;
                     HEAP32[$3_1 + 252 >> 2] = 0;
                     HEAP32[$3_1 + 144 >> 2] = 0;
                     HEAP32[$3_1 + 148 >> 2] = 1075052544;
                     if (HEAPU8[$3_1 + 414 | 0] != 8) {
                      break block55
                     }
                     HEAP8[$3_1 + 414 | 0] = 0;
                     break block55;
                    }
                    if ($8($0_1, 30)) {
                     HEAP32[$3_1 + 128 >> 2] = 0;
                     HEAP32[$3_1 + 132 >> 2] = 0;
                     break block39;
                    }
                    block327 : {
                     if (!$33_1) {
                      if (!($14_1 > 110.0) & ($11_1 & 1)) {
                       break block39
                      }
                      HEAP32[$3_1 + 128 >> 2] = 0;
                      HEAP32[$3_1 + 132 >> 2] = 0;
                      $2_1 = $19_1 - $6_1;
                      $7 = $2_1 * $2_1;
                      $2_1 = $18_1 - $10_1;
                      $7 = $7 + $2_1 * $2_1;
                      $2_1 = $15_1 - $8_1;
                      $2_1 = Math_sqrt($7 + $2_1 * $2_1);
                      if ($2_1 < 4.0) {
                       break block327
                      }
                      HEAP8[$3_1 + 415 | 0] = 0;
                      HEAP32[$3_1 + 72 >> 2] = 0;
                      HEAP32[$3_1 + 76 >> 2] = -1074790400;
                      HEAP32[$3_1 + 64 >> 2] = 0;
                      HEAP32[$3_1 + 68 >> 2] = 0;
                      HEAP8[$3_1 + 408 | 0] = 5;
                      HEAP32[$3_1 + 248 >> 2] = 0;
                      HEAP32[$3_1 + 252 >> 2] = 0;
                      if (!($2_1 < 900.0)) {
                       break block39
                      }
                      $11_1 = HEAP32[264566];
                      if ($11_1 >>> 0 > 63) {
                       break block39
                      }
                      $4_1 = Math_imul($11_1, 80);
                      HEAP32[$4_1 + 1058280 >> 2] = $22;
                      HEAP32[$4_1 + 1058276 >> 2] = $0_1;
                      HEAP32[$4_1 + 1058272 >> 2] = 28;
                      $17_1 = HEAP32[$3_1 + 4 >> 2];
                      HEAP32[$4_1 + 1058288 >> 2] = HEAP32[$3_1 >> 2];
                      HEAP32[$4_1 + 1058292 >> 2] = $17_1;
                      $16 = HEAP32[$3_1 + 12 >> 2];
                      HEAP32[$4_1 + 1058296 >> 2] = HEAP32[$3_1 + 8 >> 2];
                      HEAP32[$4_1 + 1058300 >> 2] = $16;
                      $17_1 = HEAP32[$3_1 + 20 >> 2];
                      HEAP32[$4_1 + 1058304 >> 2] = HEAP32[$3_1 + 16 >> 2];
                      HEAP32[$4_1 + 1058308 >> 2] = $17_1;
                      HEAP32[$4_1 + 1058312 >> 2] = 0;
                      HEAP32[$4_1 + 1058316 >> 2] = 0;
                      HEAP32[$4_1 + 1058320 >> 2] = 0;
                      HEAP32[$4_1 + 1058324 >> 2] = 0;
                      HEAP32[$4_1 + 1058328 >> 2] = 0;
                      HEAP32[$4_1 + 1058332 >> 2] = 0;
                      HEAP32[$4_1 + 1058344 >> 2] = 0;
                      HEAP32[$4_1 + 1058348 >> 2] = 1072693248;
                      HEAPF64[$4_1 + 1058336 >> 3] = $2_1;
                      HEAP32[264566] = $11_1 + 1;
                      $11_1 = HEAP32[263955] + 1 | 0;
                      HEAP32[$4_1 + 1058284 >> 2] = $11_1;
                      HEAP32[263955] = $11_1;
                      break block39;
                     }
                     HEAP8[$3_1 + 408 | 0] = 11;
                     HEAP32[$3_1 + 128 >> 2] = 0;
                     HEAP32[$3_1 + 132 >> 2] = 0;
                     HEAP8[$3_1 + 415 | 0] = 0;
                     HEAP32[$3_1 + 72 >> 2] = 0;
                     HEAP32[$3_1 + 76 >> 2] = -1074790400;
                     HEAP32[$3_1 + 64 >> 2] = 0;
                     HEAP32[$3_1 + 68 >> 2] = 0;
                     HEAP32[$3_1 + 248 >> 2] = 0;
                     HEAP32[$3_1 + 252 >> 2] = 0;
                     HEAP32[$3_1 + 144 >> 2] = 0;
                     HEAP32[$3_1 + 148 >> 2] = 1075052544;
                     if (HEAPU8[$3_1 + 414 | 0] != 8) {
                      break block39
                     }
                     HEAP8[$3_1 + 414 | 0] = 0;
                     break block39;
                    }
                    HEAP8[$3_1 + 415 | 0] = 0;
                    HEAP32[$3_1 + 72 >> 2] = 0;
                    HEAP32[$3_1 + 76 >> 2] = -1074790400;
                    HEAP32[$3_1 + 64 >> 2] = 0;
                    HEAP32[$3_1 + 68 >> 2] = 0;
                    HEAP8[$3_1 + 408 | 0] = 6;
                    HEAP32[$3_1 + 248 >> 2] = 0;
                    HEAP32[$3_1 + 252 >> 2] = 0;
                    break block39;
                   }
                   block329 : {
                    block328 : {
                     if ($8_1 <= 0.0) {
                      break block328
                     }
                     if (($25_1 & 255) >>> 0 > 7) {
                      break block328
                     }
                     if (($4_1 | 0) != 4) {
                      break block329
                     }
                    }
                    HEAP32[263916] = -1717986918;
                    HEAP32[263917] = 1068079513;
                    HEAP32[263914] = 0;
                    HEAP32[263915] = 1075576832;
                    HEAP32[263918] = 1889785610;
                    HEAP32[263919] = 1070008893;
                    HEAP32[263912] = -1717986918;
                    HEAP32[263913] = 1068079513;
                    $11_1 = $11($11_1) & 255;
                    $21($0_1, $22, $11_1, $11_1 - 1 >>> 0 < 2 ? 2 : 1, 1048832);
                    break block129;
                   }
                   HEAP32[263916] = -343597384;
                   HEAP32[263917] = 1067366481;
                   HEAP32[263918] = -1717986918;
                   HEAP32[263919] = 1071749529;
                   HEAP32[263912] = -343597384;
                   HEAP32[263913] = 1067366481;
                   HEAP8[$13 + 408 | 0] = 13;
                   HEAP8[$13 + 415 | 0] = 0;
                   HEAP32[$13 + 72 >> 2] = 0;
                   HEAP32[$13 + 76 >> 2] = -1074790400;
                   HEAP32[$13 + 64 >> 2] = 0;
                   HEAP32[$13 + 68 >> 2] = 0;
                   HEAP32[$13 + 248 >> 2] = 0;
                   HEAP32[$13 + 252 >> 2] = 0;
                   HEAP8[$13 + 410 | 0] = $4_1;
                   HEAP32[$13 + 144 >> 2] = 0;
                   HEAP32[$13 + 148 >> 2] = 1077411840;
                   HEAP32[$13 + 272 >> 2] = 0;
                   HEAP32[$13 + 276 >> 2] = 0;
                   HEAPF64[131957] = ($4_1 | 0) == 3 ? 4.0 : 3.0;
                   HEAP8[$13 + 422 | 0] = ($4_1 ^ -1) & 1;
                   $6_1 = $6_1 * 1.5 + 5.0;
                   HEAPF64[$13 + 40 >> 3] = $6_1 * $2_1;
                   HEAPF64[$13 + 32 >> 3] = $6_1 * $15_1;
                   HEAPF64[$13 + 24 >> 3] = $6_1 * $10_1;
                   if (HEAPU8[$3_1 + 418 | 0] != 1) {
                    break block129
                   }
                   $2_1 = HEAPF64[$13 + 8 >> 3];
                   HEAPF64[$13 + 8 >> 3] = $2_1 + (HEAPF64[$3_1 + 8 >> 3] - $2_1) * .5;
                   break block129;
                  }
                  HEAP32[263916] = -1717986918;
                  HEAP32[263917] = 1069128089;
                  HEAP32[263914] = 0;
                  HEAP32[263915] = 1074003968;
                  HEAP32[263918] = 1889785610;
                  HEAP32[263919] = 1070008893;
                  HEAP32[263912] = -1717986918;
                  HEAP32[263913] = 1069128089;
                  break block129;
                 }
                 HEAP32[263916] = -343597384;
                 HEAP32[263917] = 1067366481;
                 HEAP32[263914] = 0;
                 HEAP32[263915] = 1074266112;
                 HEAP32[263918] = -1717986918;
                 HEAP32[263919] = 1071749529;
                 HEAP32[263912] = -343597384;
                 HEAP32[263913] = 1067366481;
                 if ($12_1) {
                  HEAPF64[$13 + 40 >> 3] = $2_1 * 15.0;
                  HEAPF64[$13 + 32 >> 3] = $15_1 * 15.0;
                  HEAPF64[$13 + 24 >> 3] = $10_1 * 15.0;
                 }
                 if (!($6_1 <= 0.0)) {
                  break block129
                 }
                 $19($22, $9_1 + 112 | 0, $9_1 + 88 | 0);
                }
                $22 = HEAPU8[$3_1 + 415 | 0];
                $12_1 = HEAPU8[$3_1 + 414 | 0];
                $14_1 = HEAPF64[$3_1 + 248 >> 3];
                $6_1 = HEAPF64[$3_1 + 128 >> 3];
                $7 = HEAPF64[$3_1 + 104 >> 3];
                $15_1 = HEAPF64[$3_1 + 88 >> 3];
                $11_1 = HEAPU8[$3_1 + 419 | 0];
                $2_1 = HEAPF64[$3_1 + 64 >> 3];
                HEAP32[$9_1 + 256 >> 2] = 0;
                HEAP32[$9_1 + 260 >> 2] = 1075314688;
                HEAP32[$9_1 + 248 >> 2] = 0;
                HEAP32[$9_1 + 252 >> 2] = 1076494336;
                HEAP32[$9_1 + 240 >> 2] = 0;
                HEAP32[$9_1 + 244 >> 2] = 1076953088;
                HEAP32[$9_1 + 232 >> 2] = 0;
                HEAP32[$9_1 + 236 >> 2] = 0;
                $10_1 = $5_1 + 1.5;
                $8_1 = HEAPF64[($9_1 + 232 | 0) + (($11_1 >>> 0 >= 3 ? 3 : $11_1) << 3) >> 3];
                block333 : {
                 block334 : {
                  block332 : {
                   if (!($5_1 + -2.0 > $2_1)) {
                    if ($2_1 > $10_1) {
                     break block332
                    }
                    break block333;
                   }
                   if (!($2_1 > $10_1)) {
                    break block334
                   }
                  }
                  if ($8($0_1, 30)) {
                   break block55
                  }
                  if (!$33_1) {
                   break block333
                  }
                  if (!($7 > 60.0)) {
                   break block333
                  }
                  HEAP8[$3_1 + 415 | 0] = 0;
                  HEAP32[$3_1 + 72 >> 2] = 0;
                  HEAP32[$3_1 + 76 >> 2] = -1074790400;
                  HEAP32[$3_1 + 64 >> 2] = 0;
                  HEAP32[$3_1 + 68 >> 2] = 0;
                  HEAP8[$3_1 + 408 | 0] = 11;
                  HEAP32[$3_1 + 248 >> 2] = 0;
                  HEAP32[$3_1 + 252 >> 2] = 0;
                  HEAP32[$3_1 + 144 >> 2] = 0;
                  HEAP32[$3_1 + 148 >> 2] = 1075052544;
                  if (HEAPU8[$3_1 + 414 | 0] != 8) {
                   break block55
                  }
                  HEAP8[$3_1 + 414 | 0] = 0;
                  break block55;
                 }
                 if ($8($0_1, 28)) {
                  break block55
                 }
                }
                block337 : {
                 block342 : {
                  block341 : {
                   block338 : {
                    block339 : {
                     block336 : {
                      block335 : {
                       if ($4_1 >>> 0 > 3) {
                        break block335
                       }
                       if (!($5_1 + 2.5 < $2_1)) {
                        break block335
                       }
                       if ($6_1 > 10.0) {
                        break block336
                       }
                      }
                      if (($12_1 & 255) != 1) {
                       break block337
                      }
                      if (($22 & 255) != 1) {
                       break block338
                      }
                      if ($4_1 >>> 0 >= 4) {
                       break block339
                      }
                      if (!($5_1 + 1.6 + $8_1 < $2_1)) {
                       break block337
                      }
                      HEAP8[$3_1 + 408 | 0] = 3;
                      HEAP16[$3_1 + 414 >> 1] = 0;
                      HEAP32[$3_1 + 72 >> 2] = 0;
                      HEAP32[$3_1 + 76 >> 2] = -1074790400;
                      HEAP32[$3_1 + 64 >> 2] = 0;
                      HEAP32[$3_1 + 68 >> 2] = 0;
                      HEAP8[$3_1 + 410 | 0] = $4_1 + 1;
                      HEAPF64[$3_1 + 248 >> 3] = $14_1 + 1.0;
                      break block55;
                     }
                     $2_1 = HEAPU8[$3_1 + 419 | 0] ? 0.0 : HEAPF64[$3_1 + 128 >> 3];
                     HEAP8[$3_1 + 415 | 0] = 0;
                     HEAP32[$3_1 + 72 >> 2] = 0;
                     HEAP32[$3_1 + 76 >> 2] = -1074790400;
                     HEAP32[$3_1 + 64 >> 2] = 0;
                     HEAP32[$3_1 + 68 >> 2] = 0;
                     HEAP8[$3_1 + 408 | 0] = 4;
                     HEAP32[$3_1 + 248 >> 2] = 0;
                     HEAP32[$3_1 + 252 >> 2] = 0;
                     HEAPF64[$3_1 + 120 >> 3] = $2_1;
                     HEAP8[$3_1 + 413 | 0] = 0;
                     HEAP8[$3_1 + 414 | 0] = 0;
                     HEAP8[$3_1 + 411 | 0] = 0;
                     break block55;
                    }
                    if (HEAPU8[$13 + 408 | 0] != 14) {
                     break block341
                    }
                    if (!($15_1 > 90.0)) {
                     break block337
                    }
                    if (HEAPU8[$13 + 426 | 0]) {
                     break block337
                    }
                    $4_1 = HEAPF64[$13 + 264 >> 3] < 2.5;
                    if (!$4_1) {
                     break block337
                    }
                    if (!($5_1 + ($4_1 ? 5.0 : 9.0) < $2_1)) {
                     break block337
                    }
                    break block342;
                   }
                   if (!($5_1 + 6.0 < $2_1)) {
                    break block337
                   }
                   if ($8($0_1, 1)) {
                    break block55
                   }
                   break block337;
                  }
                  if (!($5_1 + 9.0 < $2_1)) {
                   break block337
                  }
                 }
                 if ($8($0_1, 1)) {
                  break block55
                 }
                }
                if (!($28_1 + $8_1 <= $2_1)) {
                 break block39
                }
                $12($0_1);
                break block39;
               }
               $8_1 = 9.0;
               $4_1 = HEAPF64[$27 >> 3] > 0.0 ? $32_1 : $13;
               $18_1 = HEAPF64[$3_1 >> 3];
               $7 = HEAPF64[$4_1 >> 3] - $18_1;
               $19_1 = HEAPF64[$3_1 + 8 >> 3];
               $14_1 = HEAPF64[$4_1 + 8 >> 3] - $19_1;
               $24_1 = HEAPF64[$3_1 + 16 >> 3];
               $15_1 = HEAPF64[$4_1 + 16 >> 3] - $24_1;
               $2_1 = Math_sqrt($7 * $7 + $14_1 * $14_1 + $15_1 * $15_1);
               $5_1 = ($2_1 + -250.0) / 2250.0;
               $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
               $5_1 = Math_min($5_1 > 0.0 ? $5_1 : 0.0, 1.0);
               $28_1 = $5_1 * $5_1 * (3.0 - ($5_1 + $5_1));
               $5_1 = $2_1 * 9.0 * $28_1;
               $10_1 = 0.0;
               $6_1 = 1.0;
               block344 : {
                if ($11_1) {
                 $8_1 = 7.0;
                 $5_1 = $5_1 != $5_1 ? 60.0 : $5_1;
                 $21_1 = $5_1 > 60.0 ? $5_1 : 60.0;
                 break block344;
                }
                $5_1 = $5_1 != $5_1 ? 98.0 : $5_1;
                $21_1 = $5_1 > 98.0 ? $5_1 : 98.0;
               }
               $5_1 = HEAPF64[$3_1 + 64 >> 3] / $8_1;
               $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
               $5_1 = Math_min($5_1 > 0.0 ? $5_1 : 0.0, 1.0);
               $5_1 = $5_1 * $5_1 * (3.0 - ($5_1 + $5_1));
               $5_1 = $5_1 != $5_1 ? .12 : $5_1;
               $21_1 = $21_1 * ($5_1 > .12 ? $5_1 : .12);
               $8_1 = 1.0;
               block345 : {
                if (($12_1 | 0) == 5) {
                 break block345
                }
                $8_1 = 1.0;
                if (!(HEAPF64[$3_1 + 128 >> 3] > 0.0)) {
                 break block345
                }
                $8_1 = .45;
               }
               $5_1 = $21_1 * $8_1;
               $8_1 = 0.0;
               if ($2_1 > 1.0e-09) {
                $8_1 = 1.0 / $2_1;
                $6_1 = $15_1 * $8_1;
                $10_1 = $14_1 * $8_1;
                $8_1 = $7 * $8_1;
               }
               $7 = $5_1 * $6_1;
               HEAPF64[$3_1 + 40 >> 3] = $7;
               $14_1 = $5_1 * $10_1;
               HEAPF64[$3_1 + 32 >> 3] = $14_1;
               $15_1 = $5_1 * $8_1;
               HEAPF64[$3_1 + 24 >> 3] = $15_1;
               block352 : {
                block353 : {
                 block351 : {
                  block354 : {
                   block350 : {
                    $21_1 = $2_1 - $1_1 * $5_1;
                    $4_1 = ($12_1 | 0) != 5;
                    $5_1 = $4_1 ? 2.5 : 3.0;
                    if (!($21_1 < $5_1)) {
                     $2_1 = $24_1 + $1_1 * $7;
                     HEAPF64[$3_1 + 16 >> 3] = $2_1;
                     HEAPF64[$3_1 + 8 >> 3] = $19_1 + $1_1 * $14_1;
                     $5_1 = $18_1 + $1_1 * $15_1;
                     HEAPF64[$3_1 >> 3] = $5_1;
                     $2_1 = $2($5_1, $2_1) + .3;
                     if ($2_1 > HEAPF64[$3_1 + 8 >> 3]) {
                      HEAPF64[$3_1 + 8 >> 3] = $2_1
                     }
                     HEAP8[$3_1 + 417 | 0] = 0;
                     HEAP8[$3_1 + 418 | 0] = 1;
                     $2_1 = HEAPF64[$3_1 + 64 >> 3];
                     if (!($28_1 > 0.0)) {
                      if (($12_1 | 0) == 5) {
                       break block350
                      }
                      if ($2_1 > 30.0) {
                       break block351
                      }
                      if (!$33_1) {
                       break block55
                      }
                      break block352;
                     }
                     if (!($2_1 > 200.0)) {
                      break block353
                     }
                     break block351;
                    }
                    HEAPF64[$3_1 + 40 >> 3] = $6_1 * 6.0;
                    HEAPF64[$3_1 + 32 >> 3] = $10_1 * 6.0;
                    HEAPF64[$3_1 + 24 >> 3] = $8_1 * 6.0;
                    $2_1 = $2_1 - $5_1;
                    $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                    $2_1 = $2_1 > 0.0 ? $2_1 : 0.0;
                    HEAPF64[$3_1 + 16 >> 3] = $24_1 + $2_1 * $6_1;
                    HEAPF64[$3_1 + 8 >> 3] = $19_1 + $2_1 * $10_1;
                    HEAPF64[$3_1 >> 3] = $18_1 + $2_1 * $8_1;
                    if ($4_1) {
                     break block354
                    }
                    HEAP8[$3_1 + 415 | 0] = 0;
                    HEAP32[$3_1 + 72 >> 2] = 0;
                    HEAP32[$3_1 + 76 >> 2] = -1074790400;
                    HEAP32[$3_1 + 64 >> 2] = 0;
                    HEAP32[$3_1 + 68 >> 2] = 0;
                    HEAP8[$3_1 + 408 | 0] = 6;
                    HEAP32[$3_1 + 248 >> 2] = 0;
                    HEAP32[$3_1 + 252 >> 2] = 0;
                    break block55;
                   }
                   if ($2_1 > 52.0) {
                    break block351
                   }
                   break block55;
                  }
                  HEAP8[$3_1 + 415 | 0] = 0;
                  HEAP32[$3_1 + 72 >> 2] = 0;
                  HEAP32[$3_1 + 76 >> 2] = -1074790400;
                  HEAP32[$3_1 + 64 >> 2] = 0;
                  HEAP32[$3_1 + 68 >> 2] = 0;
                  HEAP8[$3_1 + 408 | 0] = 3;
                  HEAP8[$3_1 + 410 | 0] = 0;
                  break block55;
                 }
                 HEAPF64[$3_1 + 40 >> 3] = $6_1 * 14.0;
                 HEAPF64[$3_1 + 32 >> 3] = $10_1 * 14.0;
                 HEAPF64[$3_1 + 24 >> 3] = $8_1 * 14.0;
                 $12($0_1);
                 break block55;
                }
                if (!$33_1) {
                 break block55
                }
                if (($12_1 | 0) == 5) {
                 break block55
                }
               }
               HEAP8[$3_1 + 415 | 0] = 0;
               HEAP32[$3_1 + 72 >> 2] = 0;
               HEAP32[$3_1 + 76 >> 2] = -1074790400;
               HEAP32[$3_1 + 64 >> 2] = 0;
               HEAP32[$3_1 + 68 >> 2] = 0;
               HEAP8[$3_1 + 408 | 0] = 11;
               HEAP32[$3_1 + 248 >> 2] = 0;
               HEAP32[$3_1 + 252 >> 2] = 0;
               HEAP32[$3_1 + 144 >> 2] = 0;
               HEAP32[$3_1 + 148 >> 2] = 1075052544;
               if (HEAPU8[$3_1 + 414 | 0] != 8) {
                break block55
               }
               HEAP8[$3_1 + 414 | 0] = 0;
               break block55;
              }
              $10_1 = $2($1_1, $7);
              HEAPF64[$9_1 + 248 >> 3] = $7;
              HEAPF64[$9_1 + 232 >> 3] = $1_1;
              HEAPF64[$9_1 + 240 >> 3] = $10_1 + 1.0;
              $6($9_1 - -64 | 0, $9_1 + 232 | 0, 3.0);
              block355 : {
               if (HEAP32[$9_1 + 64 >> 2] != 1) {
                break block355
               }
               $1_1 = $1_1 + 23.0;
               $7 = $7 + -17.0;
               $10_1 = $2($1_1, $7);
               HEAPF64[$9_1 + 248 >> 3] = $7;
               HEAPF64[$9_1 + 232 >> 3] = $1_1;
               HEAPF64[$9_1 + 240 >> 3] = $10_1 + 1.0;
               $6($9_1 + 56 | 0, $9_1 + 232 | 0, 3.0);
               if (HEAP32[$9_1 + 56 >> 2] != 1) {
                break block355
               }
               $1_1 = $1_1 + 23.0;
               $7 = $7 + -17.0;
               $10_1 = $2($1_1, $7);
               HEAPF64[$9_1 + 248 >> 3] = $7;
               HEAPF64[$9_1 + 232 >> 3] = $1_1;
               HEAPF64[$9_1 + 240 >> 3] = $10_1 + 1.0;
               $6($9_1 + 48 | 0, $9_1 + 232 | 0, 3.0);
               if (HEAP32[$9_1 + 48 >> 2] != 1) {
                break block355
               }
               $1_1 = $1_1 + 23.0;
               $7 = $7 + -17.0;
               $10_1 = $2($1_1, $7);
               HEAPF64[$9_1 + 248 >> 3] = $7;
               HEAPF64[$9_1 + 232 >> 3] = $1_1;
               HEAPF64[$9_1 + 240 >> 3] = $10_1 + 1.0;
               $6($9_1 + 40 | 0, $9_1 + 232 | 0, 3.0);
               if (HEAP32[$9_1 + 40 >> 2] != 1) {
                break block355
               }
               $1_1 = $1_1 + 23.0;
               $7 = $7 + -17.0;
               $10_1 = $2($1_1, $7);
               HEAPF64[$9_1 + 248 >> 3] = $7;
               HEAPF64[$9_1 + 232 >> 3] = $1_1;
               HEAPF64[$9_1 + 240 >> 3] = $10_1 + 1.0;
               $6($9_1 + 32 | 0, $9_1 + 232 | 0, 3.0);
               if (HEAP32[$9_1 + 32 >> 2] != 1) {
                break block355
               }
               $1_1 = $1_1 + 23.0;
               $7 = $7 + -17.0;
               $10_1 = $2($1_1, $7);
               HEAPF64[$9_1 + 248 >> 3] = $7;
               HEAPF64[$9_1 + 232 >> 3] = $1_1;
               HEAPF64[$9_1 + 240 >> 3] = $10_1 + 1.0;
               $6($9_1 + 24 | 0, $9_1 + 232 | 0, 3.0);
               if (HEAP32[$9_1 + 24 >> 2] != 1) {
                break block355
               }
               $1_1 = $1_1 + 23.0;
               $7 = $7 + -17.0;
               $10_1 = $2($1_1, $7);
               HEAPF64[$9_1 + 248 >> 3] = $7;
               HEAPF64[$9_1 + 232 >> 3] = $1_1;
               HEAPF64[$9_1 + 240 >> 3] = $10_1 + 1.0;
               $6($9_1 + 16 | 0, $9_1 + 232 | 0, 3.0);
               if (HEAP32[$9_1 + 16 >> 2] != 1) {
                break block355
               }
               $1_1 = $1_1 + 23.0;
               $7 = $7 + -17.0;
               $10_1 = $2($1_1, $7);
               HEAPF64[$9_1 + 248 >> 3] = $7;
               HEAPF64[$9_1 + 232 >> 3] = $1_1;
               HEAPF64[$9_1 + 240 >> 3] = $10_1 + 1.0;
               $6($9_1 + 8 | 0, $9_1 + 232 | 0, 3.0);
               if (HEAP32[$9_1 + 8 >> 2] != 1) {
                break block355
               }
               $7 = $7 + -17.0;
               $1_1 = $1_1 + 23.0;
              }
              $14_1 = $2($1_1, $7);
              $10_1 = HEAPF64[$3_1 + 88 >> 3];
              break block356;
             }
             $7 = $6_1;
             $1_1 = $8_1;
            }
            HEAP8[$3_1 + 412 | 0] = $4_1;
            HEAPF64[$3_1 + 224 >> 3] = $7;
            HEAPF64[$3_1 + 216 >> 3] = $14_1;
            HEAPF64[$3_1 + 208 >> 3] = $1_1;
            HEAPF64[$3_1 + 200 >> 3] = $6_1;
            HEAPF64[$3_1 + 192 >> 3] = $5_1;
            HEAPF64[$3_1 + 184 >> 3] = $8_1;
            HEAP8[$3_1 + 430 | 0] = 1;
            HEAP8[$3_1 + 426 | 0] = 1;
            HEAP32[$3_1 + 168 >> 2] = 0;
            HEAP32[$3_1 + 172 >> 2] = 0;
            HEAPF64[$3_1 + 160 >> 3] = $2_1;
            HEAP32[$3_1 + 152 >> 2] = 0;
            HEAP32[$3_1 + 156 >> 2] = 0;
            HEAP8[$3_1 + 423 | 0] = 0;
            HEAP8[$3_1 + 416 | 0] = 0;
            HEAP32[$3_1 + 288 >> 2] = 0;
            HEAP32[$3_1 + 292 >> 2] = 0;
            HEAP8[$3_1 + 413 | 0] = 2;
            HEAP8[$3_1 + 414 | 0] = 0;
            HEAP32[$3_1 + 368 >> 2] = 0;
            HEAP32[$3_1 + 372 >> 2] = 0;
            HEAPF64[$3_1 + 88 >> 3] = $10_1 + -200.0;
            HEAP32[$3_1 + 136 >> 2] = 0;
            HEAP32[$3_1 + 140 >> 2] = 0;
            HEAP32[$3_1 + 128 >> 2] = 0;
            HEAP32[$3_1 + 132 >> 2] = 0;
            HEAP8[$3_1 + 408 | 0] = 14;
            HEAP8[$3_1 + 415 | 0] = 0;
            HEAP32[$3_1 + 72 >> 2] = 0;
            HEAP32[$3_1 + 76 >> 2] = -1074790400;
            HEAP32[$3_1 + 64 >> 2] = 0;
            HEAP32[$3_1 + 68 >> 2] = 0;
            HEAP32[$3_1 + 248 >> 2] = 0;
            HEAP32[$3_1 + 252 >> 2] = 0;
            HEAPF64[$3_1 + 232 >> 3] = Math_abs($14_1 - $5_1) > 3.0e4 ? 112.0 : 78.0;
            $4_1 = HEAP32[264566];
            if ($4_1 >>> 0 > 63) {
             break block55
            }
            $3_1 = Math_imul($4_1, 80);
            HEAPF64[$3_1 + 1058344 >> 3] = $22 ? 1.0 : 2.0;
            HEAP32[$3_1 + 1058328 >> 2] = 0;
            HEAP32[$3_1 + 1058332 >> 2] = 0;
            HEAPF64[$3_1 + 1058320 >> 3] = $2_1;
            HEAP32[$3_1 + 1058312 >> 2] = 0;
            HEAP32[$3_1 + 1058316 >> 2] = 0;
            HEAPF64[$3_1 + 1058304 >> 3] = $6_1;
            HEAPF64[$3_1 + 1058296 >> 3] = $5_1;
            HEAPF64[$3_1 + 1058288 >> 3] = $8_1;
            HEAP32[$3_1 + 1058280 >> 2] = $0_1;
            HEAP32[$3_1 + 1058276 >> 2] = $0_1;
            HEAP32[$3_1 + 1058272 >> 2] = 4;
            HEAP32[264566] = $4_1 + 1;
            $4_1 = HEAP32[263955] + 1 | 0;
            HEAP32[$3_1 + 1058284 >> 2] = $4_1;
            HEAP32[263955] = $4_1;
            HEAPF64[$3_1 + 1058336 >> 3] = $22 ? ($20_1 ? 3.1 : 3.2) : $5_1 > 4.0e4 ? 3.1 : 3.4;
            break block55;
           }
           HEAP32[263976] = 1888796506;
           HEAP32[263977] = -1074908138;
           HEAP32[263974] = 0;
           HEAP32[263975] = 0;
           HEAP32[263972] = 463164095;
           HEAP32[263973] = 1070933110;
           $7 = 44.0;
           $8_1 = -126.0;
          }
          $4_1 = 0;
          $6_1 = $2($7, $8_1);
         }
         $15_1 = HEAPF64[131986];
         $18_1 = HEAPF64[131987];
         $19_1 = HEAPF64[131988];
         HEAP32[$9_1 + 264 >> 2] = 0;
         HEAP32[$9_1 + 268 >> 2] = 1077542912;
         HEAP32[$9_1 + 256 >> 2] = 0;
         HEAP32[$9_1 + 260 >> 2] = 1078984704;
         HEAP32[$9_1 + 248 >> 2] = 0;
         HEAP32[$9_1 + 252 >> 2] = 1076887552;
         HEAP32[$9_1 + 240 >> 2] = 0;
         HEAP32[$9_1 + 244 >> 2] = 1077805056;
         HEAP32[$9_1 + 232 >> 2] = 0;
         HEAP32[$9_1 + 236 >> 2] = 1076363264;
         $2_1 = HEAPF64[($9_1 + 232 | 0) + ($27 << 3) >> 3];
         $5_1 = $8_1 - $19_1 * $2_1;
         $14_1 = $6_1 - $18_1 * $2_1;
         $10_1 = $7 - $15_1 * $2_1;
         block359 : {
          block358 : {
           block357 : {
            $11_1 = $6_1 > 1500.0;
            if ($11_1) {
             break block357
            }
            if (!($2_1 > 9.0)) {
             break block357
            }
            while (1) {
             HEAPF64[$9_1 + 248 >> 3] = $5_1;
             HEAPF64[$9_1 + 240 >> 3] = $14_1;
             HEAPF64[$9_1 + 232 >> 3] = $10_1;
             $6($9_1 + 80 | 0, $9_1 + 232 | 0, 1.5);
             if (HEAP32[$9_1 + 80 >> 2] != 1) {
              break block358
             }
             $2_1 = $2_1 + -3.0;
             $5_1 = $8_1 - $19_1 * $2_1;
             $14_1 = $6_1 - $18_1 * $2_1;
             $10_1 = $7 - $15_1 * $2_1;
             if ($2_1 > 9.0) {
              continue
             }
             break;
            };
            break block358;
           }
           if ($11_1) {
            break block359
           }
          }
          $23_1 = $2($10_1, $5_1);
          $21_1 = $23_1;
          $14_1 = $14_1 != $14_1 ? $23_1 : $14_1;
          $23_1 = $23_1 != $23_1 ? $14_1 : $23_1;
          $14_1 = $6_1 - $2($7, $8_1) < 2.5 ? $21_1 : $14_1 > $23_1 ? $14_1 : $23_1;
         }
         HEAPF64[131975] = $8_1;
         HEAPF64[131974] = $6_1;
         HEAPF64[131973] = $7;
         HEAPF64[$13 + 16 >> 3] = $8_1;
         HEAPF64[$13 + 8 >> 3] = $6_1;
         HEAPF64[$13 >> 3] = $7;
         HEAPF64[$3_1 + 16 >> 3] = $5_1;
         HEAPF64[$3_1 >> 3] = $10_1;
         HEAPF64[131991] = $5_1;
         HEAPF64[131989] = $10_1;
         $14_1 = $4_1 ? -84.0 : $14_1;
         HEAPF64[$3_1 + 8 >> 3] = $14_1;
         HEAPF64[131990] = $14_1;
         $11_1 = HEAP32[264566];
         if ($11_1 >>> 0 > 63) {
          break block94
         }
         $4_1 = Math_imul($11_1, 80);
         HEAPF64[$4_1 + 1058344 >> 3] = $27 >>> 0;
         HEAPF64[$4_1 + 1058336 >> 3] = $2_1;
         HEAPF64[$4_1 + 1058328 >> 3] = $19_1;
         HEAPF64[$4_1 + 1058320 >> 3] = $18_1;
         HEAPF64[$4_1 + 1058312 >> 3] = $15_1;
         HEAPF64[$4_1 + 1058304 >> 3] = $8_1;
         HEAPF64[$4_1 + 1058296 >> 3] = $6_1;
         HEAPF64[$4_1 + 1058288 >> 3] = $7;
         HEAP32[$4_1 + 1058280 >> 2] = $22;
         HEAP32[$4_1 + 1058276 >> 2] = $0_1;
         HEAP32[$4_1 + 1058272 >> 2] = 36;
         HEAP32[264566] = $11_1 + 1;
         $11_1 = HEAP32[263955] + 1 | 0;
         HEAP32[$4_1 + 1058284 >> 2] = $11_1;
         HEAP32[263955] = $11_1;
        }
        $19_1 = HEAPF64[131988];
        $15_1 = HEAPF64[131987];
        $23_1 = HEAPF64[131986];
        block366 : {
         block365 : {
          block372 : {
           block369 : {
            block368 : {
             block367 : {
              block360 : {
               switch ($27 | 0) {
               default:
                $18_1 = $8_1 + 0.0;
                HEAPF64[131969] = $18_1;
                HEAPF64[131968] = $6_1 + 2.6;
                $21_1 = $7 + 0.0;
                HEAPF64[131967] = $21_1;
                $2_1 = ($1_1 + -92.0) / 18.0;
                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                $35_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
                HEAPF64[131970] = $35_1 * 4.6;
                $2_1 = ($1_1 + -148.0) * .0625;
                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
                $31_1 = $6_1 - $15_1 * 4.7;
                $14_1 = ($2_1 * -.5 + 1.0) * ($95($2_1 * 3.14159265) * 5.0) + ($14_1 + $2_1 * ($31_1 - $14_1));
                $6_1 = $35_1 * 1.25 + $6_1;
                $8_1 = $8_1 - $19_1 * 4.7;
                $5_1 = $5_1 + $2_1 * ($8_1 - $5_1);
                $7 = $7 - $23_1 * 4.7;
                $10_1 = $10_1 + $2_1 * ($7 - $10_1);
                if (!($1_1 > 170.0)) {
                 break block365
                }
                if (!($1_1 < 232.0)) {
                 break block365
                }
                if (Math_floor($28_1 / 7.0) == Math_floor($1_1 / 7.0)) {
                 break block365
                }
                $4_1 = HEAP32[263911];
                $4_1 = $4_1 << 13 ^ $4_1;
                $4_1 = $4_1 >>> 17 ^ $4_1;
                $11_1 = $4_1 << 5 ^ $4_1;
                $4_1 = $11_1 << 13 ^ $11_1;
                $4_1 = $4_1 >>> 17 ^ $4_1;
                $20_1 = $4_1 << 5 ^ $4_1;
                HEAP32[263911] = $20_1;
                $12_1 = HEAP32[264566];
                if ($12_1 >>> 0 > 63) {
                 break block365
                }
                $4_1 = Math_imul($12_1, 80);
                HEAP32[$4_1 + 1058344 >> 2] = 0;
                HEAP32[$4_1 + 1058348 >> 2] = 1074790400;
                HEAPF64[$4_1 + 1058328 >> 3] = $19_1;
                HEAPF64[$4_1 + 1058320 >> 3] = $15_1;
                HEAPF64[$4_1 + 1058312 >> 3] = $23_1;
                HEAP32[$4_1 + 1058280 >> 2] = $22;
                HEAP32[$4_1 + 1058276 >> 2] = $0_1;
                HEAP32[$4_1 + 1058272 >> 2] = 37;
                HEAP32[264566] = $12_1 + 1;
                HEAPF64[$4_1 + 1058336 >> 3] = ($1_1 + -170.0) / 62.0;
                $12_1 = HEAP32[263955] + 1 | 0;
                HEAP32[$4_1 + 1058284 >> 2] = $12_1;
                HEAP32[263955] = $12_1;
                $2_1 = +($20_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
                HEAPF64[$4_1 + 1058296 >> 3] = $15_1 * 1.6 + $31_1 + ($2_1 + $2_1 + 1.2);
                $2_1 = +($11_1 >>> 8 >>> 0) * 5.9604644775390625e-08 + -.5;
                HEAPF64[$4_1 + 1058304 >> 3] = $19_1 * 1.6 + $8_1 - $2_1 * $23_1 * 2.4;
                HEAPF64[$4_1 + 1058288 >> 3] = $23_1 * 1.6 + $7 + $19_1 * $2_1 * 2.4;
                break block365;
               case 1:
                $2_1 = ($1_1 + -118.0) / 76.0;
                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                $18_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 21.0;
                HEAPF64[131970] = $18_1;
                $21_1 = $5_1 + 0.0;
                $2_1 = ($1_1 + -208.0) / ($24_1 + -208.0);
                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                $28_1 = $2_1 * $2_1 * ($2_1 * -.5 + 1.5);
                HEAPF64[131969] = $21_1 + $28_1 * ($8_1 + 0.0 - $21_1);
                $21_1 = $10_1 + 0.0;
                HEAPF64[131967] = $21_1 + $28_1 * ($7 + 0.0 - $21_1);
                $21_1 = (1.0 - $2_1) * ($95($2_1 * 3.14159265) * 18.0);
                $2_1 = $18_1 * 1.12 + 3.6 + $14_1;
                HEAPF64[131968] = $21_1 + ($2_1 + $28_1 * ($18_1 * .62 + $6_1 - $2_1));
                break block366;
               case 2:
                $28_1 = $5_1 + 0.0;
                $2_1 = ($1_1 + -80.0) * .03125;
                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                $18_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
                $21_1 = $8_1 + $19_1 * 46.0;
                HEAPF64[131969] = $28_1 + $18_1 * ($21_1 - $28_1);
                $2_1 = $10_1 + 0.0;
                $28_1 = $7 + $23_1 * 46.0;
                HEAPF64[131967] = $2_1 + $18_1 * ($28_1 - $2_1);
                $2_1 = ($1_1 + -86.0) / 56.0;
                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                $29_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 26.0;
                $35_1 = $1_1 + -56.0;
                $2_1 = $35_1 / 22.0;
                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                HEAPF64[131970] = $29_1 + ($2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 1.5 + .35);
                $2_1 = ($1_1 + -54.0) / 24.0;
                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 5.2 + 1.6 + $14_1;
                $31_1 = $6_1 + 118.0;
                HEAPF64[131968] = $2_1 + $18_1 * ($31_1 - $2_1);
                $2_1 = ($1_1 + -126.0) / 78.0;
                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                $29_1 = $95($2_1 * 3.14159265);
                $18_1 = $2_1 * 9.0;
                $34_1 = $95($18_1);
                $18_1 = $91($18_1);
                if ($1_1 >= 206.0) {
                 break block367
                }
                $29_1 = $29_1 * 9.0;
                $34_1 = $34_1 * $29_1;
                $2_1 = $2_1 * $2_1 * ($2_1 * .75 + .25);
                $8_1 = $34_1 + ($8_1 + $2_1 * ($21_1 - $8_1));
                $6_1 = $34_1 * .5 + ($6_1 + $2_1 * ($31_1 - $6_1));
                $7 = $18_1 * $29_1 + ($7 + $2_1 * ($28_1 - $7));
                $2_1 = $35_1 * .015625;
                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 9.0;
                $14_1 = $2_1 + $14_1;
                $2_1 = $2_1 * 0.0;
                $5_1 = $2_1 + $5_1;
                $10_1 = $2_1 + $10_1;
                break block366;
               case 3:
                HEAPF64[131969] = $8_1;
                HEAP32[263936] = 0;
                HEAP32[263937] = -1067581440;
                $2_1 = ($1_1 + -100.0) / 100.0;
                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                HEAPF64[131970] = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 132.0;
                $2_1 = ($1_1 + -128.0) / ($24_1 + -128.0);
                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                HEAPF64[131967] = $2_1 * ($2_1 * 640.0) * ($2_1 * -.35 + 1.35) + ($7 + -640.0);
                $2_1 = ($1_1 + -52.0) / 158.0;
                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                $28_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 26.0;
                $2_1 = ($1_1 + -214.0) / ($24_1 + -214.0);
                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                $18_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0) * 40.0;
                $14_1 = $28_1 + $14_1 + $18_1 * $15_1;
                $2_1 = ($1_1 + -150.0) / ($24_1 + -150.0);
                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 16.0;
                $8_1 = $8_1 - $2_1 * $19_1;
                $6_1 = $6_1 - $2_1 * $15_1;
                $7 = $7 - $2_1 * $23_1;
                $2_1 = $28_1 * 0.0;
                $5_1 = $2_1 + $5_1 + $18_1 * $19_1;
                $10_1 = $2_1 + $10_1 + $18_1 * $23_1;
                break block366;
               case 0:
                break block360;
               };
              }
              if ($1_1 < 76.0) {
               break block368
              }
              $2_1 = $6_1 + 9.0e3;
              $2_1 = $2_1 != $2_1 ? 74.0e3 : $2_1;
              $14_1 = $2_1 > 74.0e3 ? $2_1 : 74.0e3;
              if ($1_1 < 186.0) {
               break block369
              }
              $5_1 = $14_1 - $6_1;
              $2_1 = ($1_1 + -186.0) / ($24_1 + -186.0);
              $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
              $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
              block371 : {
               if (!($2_1 < .8)) {
                $2_1 = (($2_1 + -.8) / -.19999999999999996 + 1.0) * 420.0;
                break block371;
               }
               $10_1 = $99($5_1);
               $2_1 = $92($10_1 + $94($2_1 / .8, 1.15) * (6.040254711277414 - $10_1));
              }
              $21_1 = $2_1 / $5_1 * 60.0;
              $5_1 = $2_1 != $2_1 ? 3.0e3 : $2_1;
              $10_1 = $21_1 + ($5_1 < 3.0e3 ? $5_1 : 3.0e3) * .8;
              $5_1 = $8_1 - $19_1 * $10_1;
              $10_1 = $7 - $23_1 * $10_1;
              $14_1 = $6_1 + ($2_1 + 1.0);
              break block372;
             }
             HEAPF64[131969] = $8_1 - $19_1 * 1.5;
             HEAPF64[131967] = $7 - $23_1 * 1.5;
             $2_1 = $6_1 + 9.0e3;
             $2_1 = $2_1 != $2_1 ? 74.0e3 : $2_1;
             $6_1 = $2_1 > 74.0e3 ? $2_1 : 74.0e3;
             HEAPF64[131968] = $6_1 - $15_1 * 1.5;
             $2_1 = ($1_1 + -206.0) / ($24_1 + -206.0);
             $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
             $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
             HEAPF64[131970] = (1.0 - $2_1 * $2_1 * (3.0 - ($2_1 + $2_1))) * 5.0 + .4;
             $2_1 = ($1_1 + -219.0) / ($24_1 + -1.0 + -219.0);
             $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
             $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
             $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
             $14_1 = (1.0 - $2_1) * 3.4 + $6_1;
             $2_1 = $2_1 * -6.8 + 9.0;
             $5_1 = $8_1 - $2_1 * $19_1;
             $10_1 = $7 - $2_1 * $23_1;
             break block366;
            }
            $2_1 = ($1_1 + -52.0) / 24.0;
            $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
            $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
            $14_1 = $2_1 * ($2_1 * ($2_1 * 2600.0)) + $14_1;
            break block372;
           }
           $5_1 = $8_1 - $19_1 * 60.0;
           $10_1 = $7 - $23_1 * 60.0;
          }
          HEAPF64[131969] = $5_1;
          HEAPF64[131968] = $14_1;
          HEAPF64[131967] = $10_1;
          $2_1 = ($1_1 + -96.0) / 54.0;
          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
          $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
          HEAPF64[131970] = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
          break block366;
         }
         $7 = $21_1;
         $8_1 = $18_1;
        }
        if (!($14_1 > 1500.0)) {
         $2_1 = $2($10_1, $5_1);
         $14_1 = $14_1 != $14_1 ? $2_1 : $14_1;
         $2_1 = $2_1 != $2_1 ? $14_1 : $2_1;
         $14_1 = $2_1 < $14_1 ? $14_1 : $2_1;
        }
        $2_1 = $98($23_1, $19_1);
        HEAP32[$3_1 + 56 >> 2] = 0;
        HEAP32[$3_1 + 60 >> 2] = 0;
        HEAPF64[$3_1 + 48 >> 3] = $2_1;
        HEAPF64[$3_1 + 16 >> 3] = $5_1;
        HEAPF64[$3_1 + 8 >> 3] = $14_1;
        HEAPF64[$3_1 >> 3] = $10_1;
        $4_1 = 0;
        $11_1 = 0;
        if (!($14_1 > 1500.0)) {
         $11_1 = $2($10_1, $5_1) + .05 > $14_1
        }
        HEAP8[$3_1 + 417 | 0] = $11_1;
        HEAP32[$13 + 56 >> 2] = 0;
        HEAP32[$13 + 60 >> 2] = 0;
        HEAPF64[$13 + 16 >> 3] = $8_1;
        HEAPF64[$13 + 8 >> 3] = $6_1;
        HEAPF64[$13 >> 3] = $7;
        HEAP8[$3_1 + 418 | 0] = $11_1 ^ 1;
        HEAPF64[$13 + 48 >> 3] = $2_1 + 3.14159265;
        if (!($6_1 > 1500.0)) {
         $4_1 = $2($7, $8_1) + .05 > $6_1
        }
        HEAP8[$13 + 417 | 0] = $4_1;
        HEAP8[$13 + 418 | 0] = $4_1 ^ 1;
        block376 : {
         if (!($24_1 + -34.0 < $1_1)) {
          break block376
         }
         if (!(HEAPU8[$13 + 440 | 0] & 8)) {
          break block376
         }
         if (!(HEAPF64[$13 + 256 >> 3] < 30.0)) {
          break block376
         }
         HEAP8[1055936] = 1;
        }
        if (!($1_1 >= $24_1)) {
         break block55
        }
        $6_1 = HEAPF64[$13 >> 3];
        $2_1 = HEAPF64[$13 + 8 >> 3];
        $8_1 = HEAPF64[$13 + 16 >> 3];
        HEAP8[1055768] = 0;
        HEAP32[$9_1 + 264 >> 2] = -1717986918;
        HEAP32[$9_1 + 268 >> 2] = 1072273817;
        HEAP32[$9_1 + 256 >> 2] = 0;
        HEAP32[$9_1 + 260 >> 2] = 1072693248;
        HEAP32[$9_1 + 248 >> 2] = 0;
        HEAP32[$9_1 + 252 >> 2] = 1072693248;
        HEAP32[$9_1 + 240 >> 2] = 1717986918;
        HEAP32[$9_1 + 244 >> 2] = 1072850534;
        HEAP32[$9_1 + 232 >> 2] = 0;
        HEAP32[$9_1 + 236 >> 2] = 1072693248;
        $5_1 = HEAPF64[($9_1 + 232 | 0) + ($27 << 3) >> 3];
        $32_1 = HEAPU8[1055936];
        if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
         HEAP8[$3_1 + 428 | 0] = 1
        }
        HEAP8[$3_1 + 415 | 0] = 0;
        HEAP32[$3_1 + 72 >> 2] = 0;
        HEAP32[$3_1 + 76 >> 2] = -1074790400;
        HEAP32[$3_1 + 64 >> 2] = 0;
        HEAP32[$3_1 + 68 >> 2] = 0;
        HEAP8[$3_1 + 408 | 0] = 1;
        HEAP32[$3_1 + 248 >> 2] = 0;
        HEAP32[$3_1 + 252 >> 2] = 0;
        HEAP32[$3_1 + 112 >> 2] = 0;
        HEAP32[$3_1 + 116 >> 2] = 1077805056;
        HEAP32[$13 + 264 >> 2] = 0;
        HEAP32[$13 + 268 >> 2] = 0;
        HEAP32[$13 + 112 >> 2] = 0;
        HEAP32[$13 + 116 >> 2] = 0;
        $11_1 = 64;
        $4_1 = HEAP32[264566];
        if ($4_1 >>> 0 < 64) {
         $3_1 = Math_imul($4_1, 80);
         HEAPF64[$3_1 + 1058336 >> 3] = $5_1;
         HEAPF64[$3_1 + 1058328 >> 3] = $19_1;
         HEAPF64[$3_1 + 1058320 >> 3] = $15_1;
         HEAPF64[$3_1 + 1058312 >> 3] = $23_1;
         HEAPF64[$3_1 + 1058304 >> 3] = $8_1;
         HEAPF64[$3_1 + 1058296 >> 3] = $2_1;
         HEAPF64[$3_1 + 1058288 >> 3] = $6_1;
         HEAP32[$3_1 + 1058280 >> 2] = $22;
         HEAP32[$3_1 + 1058276 >> 2] = $0_1;
         HEAP32[$3_1 + 1058272 >> 2] = 24;
         $11_1 = $4_1 + 1 | 0;
         HEAP32[264566] = $11_1;
         $4_1 = HEAP32[263955] + 1 | 0;
         HEAP32[$3_1 + 1058284 >> 2] = $4_1;
         HEAP32[263955] = $4_1;
         HEAPF64[$3_1 + 1058344 >> 3] = +(($32_1 & 255) >>> 0) * 10.0 + +($27 >>> 0);
        }
        HEAP32[263916] = 1202590843;
        HEAP32[263917] = 1068792545;
        HEAP32[263914] = 0;
        HEAP32[263915] = 1077411840;
        HEAP32[263918] = 1889785610;
        HEAP32[263919] = 1070008893;
        HEAP32[263912] = 1202590843;
        HEAP32[263913] = 1068792545;
        block379 : {
         if (($27 | 0) == 3) {
          break block379
         }
         if ($2_1 > 1500.0) {
          break block379
         }
         HEAP32[$9_1 + 248 >> 2] = 0;
         HEAP32[$9_1 + 252 >> 2] = 0;
         HEAP32[$9_1 + 240 >> 2] = 0;
         HEAP32[$9_1 + 244 >> 2] = 1081180160;
         HEAP32[$9_1 + 232 >> 2] = 0;
         HEAP32[$9_1 + 236 >> 2] = 1080541184;
         HEAP32[$9_1 + 256 >> 2] = 0;
         HEAP32[$9_1 + 260 >> 2] = 0;
         HEAP32[$9_1 + 264 >> 2] = 0;
         HEAP32[$9_1 + 268 >> 2] = 1078394880;
         $20_1 = HEAP32[740984];
         if (!$20_1) {
          break block379
         }
         $18_1 = HEAPF64[($9_1 + 232 | 0) + ($27 << 3) >> 3];
         $24_1 = $2_1 + 20.0;
         $2_1 = 0.0;
         $3_1 = -2304;
         $4_1 = 0;
         while (1) {
          $12_1 = $11_1;
          block384 : {
           block381 : {
            if ($3_1) {
             $14_1 = HEAPF64[$3_1 + 1058264 >> 3];
             $5_1 = $14_1 - $6_1;
             $7 = $5_1 * $5_1;
             $15_1 = HEAPF64[$3_1 + 1058272 >> 3];
             $10_1 = $15_1 - $8_1;
             $1_1 = $10_1 * $10_1;
             if (!($18_1 > Math_sqrt($7 + $1_1) - HEAPF64[$3_1 + 1058296 >> 3])) {
              break block381
             }
             $11_1 = $4_1 + 1055700 | 0;
             if (HEAPU8[$11_1 | 0] != 1) {
              break block381
             }
             if (!(HEAPF64[$3_1 + 1058328 >> 3] > .5)) {
              break block381
             }
             HEAP8[$11_1 | 0] = 0;
             $7 = Math_sqrt($7 + .010000000000000002 + $1_1);
             block383 : {
              if (!($7 > 1.0e-09)) {
               $10_1 = 1.0;
               $5_1 = 0.0;
               $7 = 0.0;
               break block383;
              }
              $1_1 = 1.0 / $7;
              $10_1 = $10_1 * $1_1;
              $5_1 = $5_1 * $1_1;
              $7 = $1_1 * .1;
             }
             $11_1 = 64;
             if ($12_1 >>> 0 > 63) {
              break block384
             }
             $25_1 = Math_imul($12_1, 80);
             $16 = $25_1;
             HEAP32[$16 + 1058344 >> 2] = 0;
             HEAP32[$16 + 1058348 >> 2] = 1072693248;
             HEAPF64[$16 + 1058336 >> 3] = $2_1;
             HEAPF64[$16 + 1058328 >> 3] = $10_1;
             HEAPF64[$16 + 1058320 >> 3] = $7;
             HEAPF64[$16 + 1058312 >> 3] = $5_1;
             HEAPF64[$16 + 1058304 >> 3] = $15_1;
             HEAPF64[$16 + 1058296 >> 3] = $24_1;
             HEAPF64[$16 + 1058288 >> 3] = $14_1;
             HEAP32[$16 + 1058280 >> 2] = $22;
             HEAP32[$16 + 1058276 >> 2] = $0_1;
             HEAP32[$16 + 1058272 >> 2] = 9;
             $11_1 = $12_1 + 1 | 0;
             HEAP32[264566] = $11_1;
             $12_1 = HEAP32[263955] + 1 | 0;
             HEAP32[$16 + 1058284 >> 2] = $12_1;
             HEAP32[263955] = $12_1;
             break block384;
            }
            $1(32, 32, 1048992);
            wasm2js_trap();
           }
           $11_1 = $12_1;
          }
          $2_1 = $2_1 + 1.0;
          $3_1 = $3_1 + 72 | 0;
          $4_1 = $4_1 + 1 | 0;
          if (($4_1 | 0) != ($20_1 | 0)) {
           continue
          }
          break;
         };
        }
        $1_1 = ($32_1 & 255) == 1 ? 165.0 : 330.0;
        $16 = global$0 - 80 | 0;
        global$0 = $16;
        HEAP32[$16 + 24 >> 2] = -1717986918;
        HEAP32[$16 + 28 >> 2] = 1072798105;
        HEAP32[$16 + 16 >> 2] = -515396076;
        HEAP32[$16 + 20 >> 2] = 1072567418;
        HEAP32[$16 + 8 >> 2] = -1717986918;
        HEAP32[$16 + 12 >> 2] = 1072273817;
        HEAP32[$16 >> 2] = -515396076;
        HEAP32[$16 + 4 >> 2] = 1072567418;
        $17_1 = Math_imul($0_1, 448);
        $11_1 = HEAPU8[$17_1 + 1053627 | 0];
        $8_1 = HEAPF64[(($11_1 >>> 0 >= 3 ? 3 : $11_1) << 3) + $16 >> 3];
        HEAP32[$16 + 48 >> 2] = 343597384;
        HEAP32[$16 + 52 >> 2] = 1072777134;
        HEAP32[$16 + 40 >> 2] = 1717986918;
        HEAP32[$16 + 44 >> 2] = 1072850534;
        HEAP32[$16 + 32 >> 2] = 0;
        HEAP32[$16 + 36 >> 2] = 1072693248;
        block1114 : {
         $17_1 = HEAPU8[$17_1 + 1053632 | 0];
         if ($17_1 >>> 0 <= 2) {
          $2_1 = HEAPF64[($16 + 32 | 0) + ($17_1 << 3) >> 3];
          HEAP32[$16 + 72 >> 2] = -515396076;
          HEAP32[$16 + 76 >> 2] = 1072567418;
          HEAP32[$16 + 64 >> 2] = -1030792151;
          HEAP32[$16 + 68 >> 2] = 1072441589;
          HEAP32[$16 + 56 >> 2] = 0;
          HEAP32[$16 + 60 >> 2] = 1072693248;
          $17_1 = Math_imul($22, 448);
          $11_1 = HEAPU8[$17_1 + 1053632 | 0];
          if ($11_1 >>> 0 < 3) {
           break block1114
          }
          $1($11_1, 3, 1049056);
          wasm2js_trap();
         }
         $1($17_1, 3, 1049040);
         wasm2js_trap();
        }
        $17_1 = $17_1 + 1053208 | 0;
        $1_1 = $1_1 * $8_1 * $2_1 * HEAPF64[($16 + 56 | 0) + ($11_1 << 3) >> 3];
        HEAPF64[$17_1 + 80 >> 3] = HEAPF64[$17_1 + 80 >> 3] - $1_1;
        $1_1 = $1_1 * .6 + HEAPF64[$17_1 + 96 >> 3];
        $1_1 = $1_1 != $1_1 ? 1.0e3 : $1_1;
        HEAPF64[$17_1 + 96 >> 3] = $1_1 < 1.0e3 ? $1_1 : 1.0e3;
        global$0 = $16 + 80 | 0;
        HEAP32[$13 + 264 >> 2] = 0;
        HEAP32[$13 + 268 >> 2] = 0;
        block389 : {
         block388 : {
          block387 : {
           switch ($27 - 1 | 0) {
           default:
            $2_1 = Math_sqrt($23_1 * $23_1 + .12249999999999998 + $19_1 * $19_1);
            if ($2_1 > 1.0e-09) {
             break block388
            }
            $2_1 = 1.0;
            $10_1 = 0.0;
            $5_1 = 0.0;
            break block389;
           case 0:
            $21($0_1, $22, 1, 2, 1048832);
            break block55;
           case 2:
            break block387;
           };
          }
          HEAP32[$9_1 + 248 >> 2] = -1308231576;
          HEAP32[$9_1 + 252 >> 2] = 1067723957;
          HEAP32[$9_1 + 240 >> 2] = 220616687;
          HEAP32[$9_1 + 244 >> 2] = 1069903745;
          HEAP32[$9_1 + 232 >> 2] = -433499102;
          HEAP32[$9_1 + 236 >> 2] = 1072661979;
          $21($0_1, $22, 0, 3, $9_1 + 232 | 0);
          break block55;
         }
         $5_1 = 1.0 / $2_1;
         $2_1 = $19_1 * $5_1;
         $10_1 = $5_1 * .35;
         $5_1 = $23_1 * $5_1;
        }
        HEAPF64[$9_1 + 248 >> 3] = $2_1;
        HEAPF64[$9_1 + 240 >> 3] = $10_1;
        HEAPF64[$9_1 + 232 >> 3] = $5_1;
        $21($0_1, $22, 0, 3, $9_1 + 232 | 0);
        break block55;
       }
       $8_1 = 0.0;
       $2_1 = 0.0;
      }
      $21_1 = $2_1 * 2.7;
      $20_1 = HEAPF64[$27 >> 3] > 0.0 ? $32_1 : $13;
      $10_1 = HEAPF64[$20_1 >> 3] - HEAPF64[$3_1 >> 3];
      $7 = HEAPF64[$20_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
      $1_1 = Math_sqrt($10_1 * $10_1 + $7 * $7);
      block391 : {
       if ($1_1 > .5) {
        $19_1 = $7 / $1_1;
        $1_1 = $10_1 / $1_1;
        break block391;
       }
       $10_1 = HEAPF64[$3_1 + 48 >> 3];
       $19_1 = $91($10_1);
       $1_1 = $95($10_1);
      }
      $7 = $14_1 + ($21_1 + $1_1 * .4);
      $1_1 = $18_1 + ($8_1 * 2.7 - $19_1 * .4);
      $10_1 = $15_1 + ($6_1 * 2.7 + 0.0);
      if (!($10_1 > 1500.0)) {
       $19_1 = $2($1_1, $7);
       $10_1 = $10_1 != $10_1 ? $19_1 : $10_1;
       $19_1 = $19_1 != $19_1 ? $10_1 : $19_1;
       $10_1 = $10_1 > $19_1 ? $10_1 : $19_1;
      }
      block399 : {
       block400 : {
        if (!($5_1 < 12.0)) {
         block394 : {
          if (!(HEAPF64[$3_1 + 72 >> 3] < 12.0)) {
           break block394
          }
          $30_1 = HEAP32[264566];
          if ($30_1 >>> 0 > 63) {
           break block394
          }
          $20_1 = Math_imul($30_1, 80);
          $16 = $20_1;
          HEAP32[$16 + 1058344 >> 2] = 0;
          HEAP32[$16 + 1058348 >> 2] = 0;
          HEAP32[$16 + 1058336 >> 2] = 0;
          HEAP32[$16 + 1058340 >> 2] = 1073741824;
          HEAPF64[$16 + 1058328 >> 3] = $2_1;
          HEAPF64[$16 + 1058320 >> 3] = $6_1;
          HEAPF64[$16 + 1058312 >> 3] = $8_1;
          HEAPF64[$16 + 1058304 >> 3] = $7;
          HEAPF64[$16 + 1058296 >> 3] = $10_1;
          HEAPF64[$16 + 1058288 >> 3] = $1_1;
          HEAP32[$16 + 1058280 >> 2] = $22;
          HEAP32[$16 + 1058276 >> 2] = $0_1;
          HEAP32[$16 + 1058272 >> 2] = 20;
          HEAP32[264566] = $30_1 + 1;
          $30_1 = HEAP32[263955] + 1 | 0;
          HEAP32[$16 + 1058284 >> 2] = $30_1;
          HEAP32[263955] = $30_1;
         }
         $16 = HEAP32[$9_1 + 300 >> 2];
         HEAP32[$3_1 + 40 >> 2] = HEAP32[$9_1 + 296 >> 2];
         HEAP32[$3_1 + 44 >> 2] = $16;
         $17_1 = HEAP32[$9_1 + 292 >> 2];
         HEAP32[$3_1 + 32 >> 2] = HEAP32[$9_1 + 288 >> 2];
         HEAP32[$3_1 + 36 >> 2] = $17_1;
         $16 = HEAP32[$9_1 + 284 >> 2];
         HEAP32[$3_1 + 24 >> 2] = HEAP32[$9_1 + 280 >> 2];
         HEAP32[$3_1 + 28 >> 2] = $16;
         HEAPF64[$3_1 + 16 >> 3] = $7;
         HEAPF64[$3_1 + 8 >> 3] = $10_1;
         HEAPF64[$3_1 >> 3] = $1_1;
         HEAP8[$3_1 + 417 | 0] = 0;
         HEAP8[$3_1 + 418 | 0] = 1;
         $27 = HEAPF64[$27 >> 3] > 0.0 ? $32_1 : $13;
         $2_1 = HEAPF64[$27 >> 3] - $1_1;
         $6_1 = HEAPF64[$27 + 8 >> 3] - $10_1;
         $8_1 = HEAPF64[$27 + 16 >> 3] - $7;
         $19_1 = Math_sqrt($2_1 * $2_1 + $6_1 * $6_1 + $8_1 * $8_1);
         if (!($19_1 < .4)) {
          $2_1 = $98($2_1, $8_1);
          $8_1 = HEAPF64[$3_1 + 48 >> 3];
          $2_1 = $2_1 - $8_1;
          if ($2_1 > 3.14159265) {
           while (1) {
            $2_1 = $2_1 + -6.2831853;
            if ($2_1 > 3.14159265) {
             continue
            }
            break;
           }
          }
          if ($2_1 < -3.14159265) {
           while (1) {
            $2_1 = $2_1 + 6.2831853;
            if ($2_1 < -3.14159265) {
             continue
            }
            break;
           }
          }
          HEAPF64[$3_1 + 48 >> 3] = $8_1 + $2_1;
          $2_1 = $96($6_1 / $19_1);
          $6_1 = HEAPF64[$3_1 + 56 >> 3];
          HEAPF64[$3_1 + 56 >> 3] = $6_1 + ($2_1 - $6_1);
         }
         if (($4_1 & 255) == 14) {
          if (!($5_1 > 6.0)) {
           break block399
          }
          if (!($5_1 < 30.0)) {
           break block399
          }
          if (!(HEAP32[$13 + 440 >> 2] & (HEAP32[$13 + 436 >> 2] ^ -1) & 12)) {
           break block399
          }
          if ($25_1 & 255) {
           break block399
          }
          $2_1 = HEAPF64[$13 + 88 >> 3];
          if (!($2_1 > 150.0)) {
           break block399
          }
          HEAP8[$13 + 414 | 0] = 0;
          HEAPF64[$13 + 88 >> 3] = $2_1 + -150.0;
          $9($22);
          HEAP8[$3_1 + 415 | 0] = 0;
          HEAP32[$3_1 + 72 >> 2] = 0;
          HEAP32[$3_1 + 76 >> 2] = -1074790400;
          HEAP8[$3_1 + 408 | 0] = 22;
          HEAP32[$3_1 + 248 >> 2] = 0;
          HEAP32[$3_1 + 252 >> 2] = 0;
          HEAP32[$3_1 + 144 >> 2] = 0;
          HEAP32[$3_1 + 148 >> 2] = 0;
          HEAP32[$3_1 + 64 >> 2] = 0;
          HEAP32[$3_1 + 68 >> 2] = 1077149696;
          break block55;
         }
         $2_1 = $2($1_1, $7);
         $5_1 = HEAPF64[$3_1 + 8 >> 3];
         if (!($2_1 > $5_1)) {
          break block400
         }
         HEAPF64[$3_1 + 8 >> 3] = $2_1;
         $5_1 = $2_1;
         break block400;
        }
        HEAP8[$3_1 + 417 | 0] = 0;
        HEAP8[$3_1 + 418 | 0] = 1;
        HEAP32[$3_1 + 112 >> 2] = 0;
        HEAP32[$3_1 + 116 >> 2] = 1073741824;
        $6_1 = HEAPF64[$3_1 + 200 >> 3];
        $2_1 = $5_1 / 12.0;
        $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
        $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
        $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
        $2_1 = $2_1 * $2_1;
        $6_1 = $6_1 + $2_1 * ($7 - $6_1);
        HEAPF64[$3_1 + 16 >> 3] = $6_1;
        $5_1 = HEAPF64[$3_1 + 192 >> 3];
        $5_1 = $5_1 + $2_1 * ($10_1 - $5_1);
        HEAPF64[$3_1 + 8 >> 3] = $5_1;
        $10_1 = HEAPF64[$3_1 + 184 >> 3];
        $2_1 = $10_1 + $2_1 * ($1_1 - $10_1);
        HEAPF64[$3_1 >> 3] = $2_1;
        $4_1 = HEAPF64[$27 >> 3] > 0.0 ? $32_1 : $13;
        $2_1 = HEAPF64[$4_1 >> 3] - $2_1;
        $5_1 = HEAPF64[$4_1 + 8 >> 3] - $5_1;
        $10_1 = HEAPF64[$4_1 + 16 >> 3] - $6_1;
        $6_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $10_1 * $10_1);
        if ($6_1 < .4) {
         break block55
        }
        $1_1 = $98($2_1, $10_1);
        $10_1 = HEAPF64[$3_1 + 48 >> 3];
        $2_1 = $1_1 - $10_1;
        if ($2_1 > 3.14159265) {
         while (1) {
          $2_1 = $2_1 + -6.2831853;
          if ($2_1 > 3.14159265) {
           continue
          }
          break;
         }
        }
        if ($2_1 < -3.14159265) {
         while (1) {
          $2_1 = $2_1 + 6.2831853;
          if ($2_1 < -3.14159265) {
           continue
          }
          break;
         }
        }
        HEAPF64[$3_1 + 48 >> 3] = $10_1 + $2_1 * .5;
        $2_1 = $96($5_1 / $6_1);
        $5_1 = HEAPF64[$3_1 + 56 >> 3];
        HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .5;
        break block55;
       }
       if ($5_1 - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
        HEAP8[$3_1 + 428 | 0] = 1
       }
       HEAP8[$3_1 + 415 | 0] = 0;
       HEAP32[$3_1 + 72 >> 2] = 0;
       HEAP32[$3_1 + 76 >> 2] = -1074790400;
       HEAP32[$3_1 + 64 >> 2] = 0;
       HEAP32[$3_1 + 68 >> 2] = 0;
       HEAP8[$3_1 + 408 | 0] = 1;
       HEAP32[$3_1 + 248 >> 2] = 0;
       HEAP32[$3_1 + 252 >> 2] = 0;
       break block55;
      }
      block404 : {
       if (!($5_1 > 18.0)) {
        break block404
       }
       if (HEAPU8[$3_1 + 414 | 0] != 1) {
        if (!($11_1 & 1)) {
         break block404
        }
        if (!(HEAPF64[$3_1 + 128 >> 3] > 4.0)) {
         break block404
        }
       }
       HEAP8[$3_1 + 414 | 0] = 0;
       $4_1 = $11($11_1) & 255;
       block408 : {
        if (!$4_1) {
         HEAP8[$9_1 + 234 | 0] = 1;
         HEAP8[$9_1 + 232 | 0] = 0;
         HEAP8[$9_1 + 233 | 0] = 2;
         if ($12_1 >>> 0 <= 2) {
          HEAP8[$3_1 + 411 | 0] = $12_1 ? HEAPU8[$12_1 + ($9_1 + 232 | 0) | 0] : 1;
          break block408;
         }
         $1($12_1, 3, 1048936);
         wasm2js_trap();
        }
        HEAP8[$3_1 + 411 | 0] = $4_1;
       }
       $4_1 = $3_1 + 24 | 0;
       $2_1 = HEAPF64[$13 + 264 >> 3];
       $26($9_1 + 232 | 0, $0_1);
       $11_1 = $2_1 < 2.0 ? 2 : 3;
       $19_1 = 0.0;
       $24_1 = 0.0;
       $23_1 = 1.0;
       $5_1 = HEAPF64[$9_1 + 232 >> 3];
       $6_1 = HEAPF64[$9_1 + 240 >> 3];
       $8_1 = HEAPF64[$9_1 + 248 >> 3];
       $28_1 = Math_sqrt($5_1 * $5_1 + $6_1 * $6_1 + $8_1 * $8_1);
       if ($28_1 > 1.0e-09) {
        $19_1 = 1.0 / $28_1;
        $23_1 = $8_1 * $19_1;
        $24_1 = $6_1 * $19_1;
        $19_1 = $5_1 * $19_1;
       }
       $15($0_1, $22, 70.0);
       HEAPF64[$13 + 264 >> 3] = $2_1 + 1.0;
       HEAP8[$3_1 + 408 | 0] = 6;
       HEAP32[$3_1 + 248 >> 2] = 0;
       HEAP32[$3_1 + 252 >> 2] = 0;
       HEAP8[$3_1 + 415 | 0] = 1;
       HEAP32[$3_1 + 72 >> 2] = 0;
       HEAP32[$3_1 + 76 >> 2] = 1075970048;
       HEAP32[$3_1 + 64 >> 2] = 0;
       HEAP32[$3_1 + 68 >> 2] = 1075970048;
       HEAP8[$3_1 + 413 | 0] = $11_1;
       HEAP32[$3_1 + 128 >> 2] = 0;
       HEAP32[$3_1 + 132 >> 2] = 0;
       HEAP32[$4_1 >> 2] = 0;
       HEAP32[$4_1 + 4 >> 2] = 0;
       HEAP32[$4_1 + 8 >> 2] = 0;
       HEAP32[$4_1 + 12 >> 2] = 0;
       HEAP32[$4_1 + 16 >> 2] = 0;
       HEAP32[$4_1 + 20 >> 2] = 0;
       $12_1 = HEAPU8[$3_1 + 411 | 0];
       $13 = HEAP32[264566];
       if ($13 >>> 0 < 64) {
        $4_1 = Math_imul($13, 80);
        HEAPF64[$4_1 + 1058336 >> 3] = $11_1 >>> 0;
        HEAPF64[$4_1 + 1058328 >> 3] = $23_1;
        HEAPF64[$4_1 + 1058320 >> 3] = $24_1;
        HEAPF64[$4_1 + 1058312 >> 3] = $19_1;
        HEAP32[$4_1 + 1058280 >> 2] = $22;
        HEAP32[$4_1 + 1058276 >> 2] = $0_1;
        HEAP32[$4_1 + 1058272 >> 2] = 3;
        HEAP32[264566] = $13 + 1;
        HEAPF64[$4_1 + 1058344 >> 3] = ($12_1 & 255) >>> 0;
        $13 = HEAP32[263955] + 1 | 0;
        HEAP32[$4_1 + 1058284 >> 2] = $13;
        HEAP32[263955] = $13;
        HEAPF64[$4_1 + 1058304 >> 3] = $7 + ($14_1 - $7) * .66 + 0.0;
        HEAPF64[$4_1 + 1058296 >> 3] = $10_1 + ($15_1 - $10_1) * .66 + 1.2;
        HEAPF64[$4_1 + 1058288 >> 3] = $1_1 + ($18_1 - $1_1) * .66 + 0.0;
       }
       HEAP32[263916] = 515396076;
       HEAP32[263917] = 1067576197;
       HEAP32[263914] = 0;
       HEAP32[263915] = 1076625408;
       HEAP32[263918] = 1889785610;
       HEAP32[263919] = 1070008893;
       HEAP32[263912] = 515396076;
       HEAP32[263913] = 1067576197;
       $21($0_1, $22, $12_1, $11_1, 1048832);
       if (!($2_1 >= 2.0)) {
        break block55
       }
       $2_1 = HEAPF64[$3_1 + 88 >> 3];
       $2_1 = $2_1 != $2_1 ? 80.0 : $2_1;
       HEAPF64[$3_1 + 88 >> 3] = $2_1 < 80.0 ? $2_1 : 80.0;
       break block55;
      }
      if (!($5_1 > 46.0)) {
       break block55
      }
      $12($0_1);
      $1_1 = HEAPF64[$3_1 + 8 >> 3];
      $2_1 = $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]);
      if (!($1_1 < $2_1)) {
       break block55
      }
      HEAPF64[$3_1 + 8 >> 3] = $2_1;
      break block55;
     }
     HEAP8[$3_1 + 414 | 0] = 0;
     HEAPF64[$3_1 + 88 >> 3] = $2_1 - $5_1;
     $12_1 = HEAP32[264566];
     if ($12_1 >>> 0 <= 63) {
      $11_1 = Math_imul($12_1, 80);
      HEAP32[$11_1 + 1058280 >> 2] = $22;
      HEAP32[$11_1 + 1058276 >> 2] = $0_1;
      HEAP32[$11_1 + 1058272 >> 2] = 39;
      $17_1 = HEAP32[$3_1 + 4 >> 2];
      HEAP32[$11_1 + 1058288 >> 2] = HEAP32[$3_1 >> 2];
      HEAP32[$11_1 + 1058292 >> 2] = $17_1;
      $16 = HEAP32[$3_1 + 12 >> 2];
      HEAP32[$11_1 + 1058296 >> 2] = HEAP32[$3_1 + 8 >> 2];
      HEAP32[$11_1 + 1058300 >> 2] = $16;
      $17_1 = HEAP32[$3_1 + 20 >> 2];
      $16 = $11_1;
      HEAP32[$11_1 + 1058304 >> 2] = HEAP32[$3_1 + 16 >> 2];
      HEAP32[$11_1 + 1058308 >> 2] = $17_1;
      $22 = $3_1 + 152 | 0;
      $13 = $22;
      $11_1 = HEAP32[$13 >> 2];
      $17_1 = $16;
      $16 = HEAP32[$13 + 4 >> 2];
      HEAP32[$17_1 + 1058312 >> 2] = $11_1;
      HEAP32[$17_1 + 1058316 >> 2] = $16;
      $16 = $17_1;
      $17_1 = HEAP32[$13 + 12 >> 2];
      HEAP32[$16 + 1058320 >> 2] = HEAP32[$13 + 8 >> 2];
      HEAP32[$16 + 1058324 >> 2] = $17_1;
      $17_1 = $16;
      $16 = HEAP32[$13 + 20 >> 2];
      HEAP32[$17_1 + 1058328 >> 2] = HEAP32[$13 + 16 >> 2];
      HEAP32[$17_1 + 1058332 >> 2] = $16;
      $22 = HEAP32[263955] + 1 | 0;
      HEAP32[$17_1 + 1058284 >> 2] = $22;
      HEAP32[263955] = $22;
      HEAP32[$17_1 + 1058344 >> 2] = 0;
      HEAP32[$17_1 + 1058348 >> 2] = 0;
      HEAPF64[$17_1 + 1058336 >> 3] = ($4_1 | 0) == 1 ? 1.0 : 0.0;
      HEAP32[264566] = $12_1 + 1;
     }
     HEAP32[$3_1 + 256 >> 2] = 0;
     HEAP32[$3_1 + 260 >> 2] = 1078198272;
     $2_1 = HEAPF64[131993];
     $5($0_1, 0);
     if (($4_1 | 0) != 1) {
      break block55
     }
     $2_1 = $2_1 != $2_1 ? 780.0 : $2_1;
     HEAPF64[131993] = ($2_1 < 780.0 ? $2_1 : 780.0) * .55;
     break block55;
    }
    block414 : {
     block413 : {
      block412 : {
       if (!($11_1 & 16)) {
        break block412
       }
       if (!(HEAPF64[$3_1 + 96 >> 3] >= 1.0e3)) {
        break block412
       }
       if (HEAP32[263920] != 1) {
        break block412
       }
       if (HEAPU8[1055768]) {
        break block412
       }
       $4_1 = HEAPU8[$13 + 408 | 0];
       if ($4_1 >>> 0 > 23) {
        break block413
       }
       if (!(1 << $4_1 & 11943937)) {
        break block413
       }
      }
      if (!$8($0_1, 31)) {
       break block414
      }
      if (HEAPU8[1055768] != 1) {
       break block39
      }
      break block55;
     }
     $10($0_1);
     break block55;
    }
    $2_1 = HEAPF64[$3_1 + 136 >> 3];
    $5_1 = HEAPF64[$3_1 + 88 >> 3];
    block418 : {
     block417 : {
      if (!(($33_1 | 0) != 0 & HEAPF64[$3_1 + 104 >> 3] > 60.0)) {
       $10_1 = HEAPF64[$3_1 + 128 >> 3];
       if ($10_1 > 10.0) {
        break block417
       }
       if (!($2_1 > 18.0)) {
        break block39
       }
       HEAP32[$3_1 + 136 >> 2] = 0;
       HEAP32[$3_1 + 140 >> 2] = 0;
       if ($5_1 > 260.0) {
        break block418
       }
       $11_1 = Math_imul($0_1, 448);
       $22 = HEAPU8[$11_1 + 1053622 | 0];
       HEAP8[$11_1 + 1053622 | 0] = 0;
       $4_1 = HEAP32[264566];
       if ($4_1 >>> 0 < 64) {
        $16 = Math_imul($4_1, 80);
        HEAP32[$16 + 1058280 >> 2] = $0_1;
        HEAP32[$16 + 1058276 >> 2] = $0_1;
        HEAP32[$16 + 1058272 >> 2] = 42;
        $17_1 = $11_1 + 1053208 | 0;
        $12_1 = HEAP32[$17_1 >> 2];
        $11_1 = HEAP32[$17_1 + 4 >> 2];
        HEAP32[$16 + 1058288 >> 2] = $12_1;
        HEAP32[$16 + 1058292 >> 2] = $11_1;
        $11_1 = HEAP32[$17_1 + 12 >> 2];
        HEAP32[$16 + 1058296 >> 2] = HEAP32[$17_1 + 8 >> 2];
        HEAP32[$16 + 1058300 >> 2] = $11_1;
        $11_1 = HEAP32[$17_1 + 20 >> 2];
        HEAP32[$16 + 1058304 >> 2] = HEAP32[$17_1 + 16 >> 2];
        HEAP32[$16 + 1058308 >> 2] = $11_1;
        HEAP32[$16 + 1058312 >> 2] = 0;
        HEAP32[$16 + 1058316 >> 2] = 0;
        HEAP32[$16 + 1058320 >> 2] = 0;
        HEAP32[$16 + 1058324 >> 2] = 0;
        HEAP32[$16 + 1058328 >> 2] = 0;
        HEAP32[$16 + 1058332 >> 2] = 0;
        HEAP32[$16 + 1058344 >> 2] = 0;
        HEAP32[$16 + 1058348 >> 2] = 0;
        HEAP32[264566] = $4_1 + 1;
        $17_1 = HEAP32[263955] + 1 | 0;
        HEAP32[$16 + 1058284 >> 2] = $17_1;
        HEAP32[263955] = $17_1;
        HEAPF64[$16 + 1058336 >> 3] = $22 >>> 0;
       }
       break block39;
      }
      HEAP8[$3_1 + 415 | 0] = 0;
      HEAP32[$3_1 + 72 >> 2] = 0;
      HEAP32[$3_1 + 76 >> 2] = -1074790400;
      HEAP32[$3_1 + 64 >> 2] = 0;
      HEAP32[$3_1 + 68 >> 2] = 0;
      HEAP8[$3_1 + 408 | 0] = 11;
      HEAP32[$3_1 + 248 >> 2] = 0;
      HEAP32[$3_1 + 252 >> 2] = 0;
      HEAP32[$3_1 + 144 >> 2] = 0;
      HEAP32[$3_1 + 148 >> 2] = 1075052544;
      if (HEAPU8[$3_1 + 414 | 0] != 8) {
       break block39
      }
      HEAP8[$3_1 + 414 | 0] = 0;
      break block39;
     }
     HEAP8[$3_1 + 408 | 0] = 4;
     HEAP8[$3_1 + 415 | 0] = 0;
     HEAP32[$3_1 + 72 >> 2] = 0;
     HEAP32[$3_1 + 76 >> 2] = -1074790400;
     HEAP32[$3_1 + 64 >> 2] = 0;
     HEAP32[$3_1 + 68 >> 2] = 0;
     HEAP32[$3_1 + 248 >> 2] = 0;
     HEAP32[$3_1 + 252 >> 2] = 0;
     HEAP8[$3_1 + 413 | 0] = 0;
     HEAP8[$3_1 + 414 | 0] = 0;
     HEAP8[$3_1 + 411 | 0] = 0;
     HEAPF64[$3_1 + 120 >> 3] = HEAPU8[$3_1 + 419 | 0] ? 0.0 : $10_1;
     break block39;
    }
    HEAP8[$3_1 + 415 | 0] = 0;
    HEAP32[$3_1 + 72 >> 2] = 0;
    HEAP32[$3_1 + 76 >> 2] = -1074790400;
    HEAP32[$3_1 + 64 >> 2] = 0;
    HEAP32[$3_1 + 68 >> 2] = 0;
    HEAP8[$3_1 + 408 | 0] = 8;
    HEAP32[$3_1 + 248 >> 2] = 0;
    HEAP32[$3_1 + 252 >> 2] = 0;
   }
   block419 : {
    switch (HEAPU8[$3_1 + 408 | 0] - 14 | 0) {
    case 0:
    case 3:
     break block55;
    default:
     break block419;
    };
   }
   $2_1 = HEAPF64[$3_1 + 16 >> 3] + $1_1 * HEAPF64[$3_1 + 40 >> 3];
   HEAPF64[$3_1 + 16 >> 3] = $2_1;
   HEAPF64[$3_1 + 8 >> 3] = HEAPF64[$3_1 + 8 >> 3] + $1_1 * HEAPF64[$3_1 + 32 >> 3];
   $5_1 = HEAPF64[$3_1 >> 3] + $1_1 * HEAPF64[$3_1 + 24 >> 3];
   HEAPF64[$3_1 >> 3] = $5_1;
   $4_1 = HEAPU8[$3_1 + 417 | 0];
   $2_1 = $2($5_1, $2_1);
   $5_1 = HEAPF64[$3_1 + 8 >> 3];
   block422 : {
    if (!($5_1 <= $2_1 + .02)) {
     $11_1 = 1;
     $12_1 = 0;
     block421 : {
      if (($4_1 & 255) != 1) {
       break block421
      }
      if (!($2_1 + .9 > $5_1)) {
       break block421
      }
      if (!(HEAPF64[$3_1 + 32 >> 3] <= .5)) {
       break block421
      }
      HEAPF64[$3_1 + 8 >> 3] = $2_1;
      $12_1 = 1;
      $11_1 = 0;
     }
     HEAP8[$3_1 + 418 | 0] = $11_1;
     HEAP8[$3_1 + 417 | 0] = $12_1;
     break block422;
    }
    HEAPF64[$3_1 + 8 >> 3] = $2_1;
    $5_1 = HEAPF64[$3_1 + 32 >> 3];
    $4_1 = !($4_1 & 255) & $5_1 < -9.0;
    if ($5_1 < 0.0) {
     HEAP32[$3_1 + 32 >> 2] = 0;
     HEAP32[$3_1 + 36 >> 2] = 0;
    }
    HEAP8[$3_1 + 428 | 0] = 0;
    HEAP8[$3_1 + 417 | 0] = 1;
    HEAP8[$3_1 + 418 | 0] = 0;
    if (!$4_1) {
     break block422
    }
    $5_1 = HEAPF64[$3_1 >> 3];
    $10_1 = HEAPF64[$3_1 + 16 >> 3];
    $12_1 = $3($5_1, $10_1);
    $11_1 = HEAP32[264566];
    if ($11_1 >>> 0 > 63) {
     break block422
    }
    $4_1 = Math_imul($11_1, 80);
    HEAPF64[$4_1 + 1058344 >> 3] = ($12_1 & 255) >>> 0;
    HEAP32[$4_1 + 1058336 >> 2] = 858993459;
    HEAP32[$4_1 + 1058340 >> 2] = 1070805811;
    HEAP32[$4_1 + 1058328 >> 2] = 0;
    HEAP32[$4_1 + 1058332 >> 2] = 0;
    HEAP32[$4_1 + 1058320 >> 2] = 0;
    HEAP32[$4_1 + 1058324 >> 2] = -1074790400;
    HEAP32[$4_1 + 1058312 >> 2] = 0;
    HEAP32[$4_1 + 1058316 >> 2] = 0;
    HEAPF64[$4_1 + 1058304 >> 3] = $10_1;
    HEAPF64[$4_1 + 1058296 >> 3] = $2_1;
    HEAPF64[$4_1 + 1058288 >> 3] = $5_1;
    HEAP32[$4_1 + 1058280 >> 2] = $0_1;
    HEAP32[$4_1 + 1058276 >> 2] = $0_1;
    HEAP32[$4_1 + 1058272 >> 2] = 27;
    HEAP32[264566] = $11_1 + 1;
    $11_1 = HEAP32[263955] + 1 | 0;
    HEAP32[$4_1 + 1058284 >> 2] = $11_1;
    HEAP32[263955] = $11_1;
   }
   $17_1 = HEAP32[$3_1 + 20 >> 2];
   HEAP32[$9_1 + 248 >> 2] = HEAP32[$3_1 + 16 >> 2];
   HEAP32[$9_1 + 252 >> 2] = $17_1;
   $16 = HEAP32[$3_1 + 12 >> 2];
   HEAP32[$9_1 + 240 >> 2] = HEAP32[$3_1 + 8 >> 2];
   HEAP32[$9_1 + 244 >> 2] = $16;
   $17_1 = HEAP32[$3_1 + 4 >> 2];
   HEAP32[$9_1 + 232 >> 2] = HEAP32[$3_1 >> 2];
   HEAP32[$9_1 + 236 >> 2] = $17_1;
   $6($9_1, $9_1 + 232 | 0, .6);
   block425 : {
    if (!(HEAP32[$9_1 >> 2] & 1)) {
     $2_1 = HEAPF64[$3_1 + 16 >> 3];
     $5_1 = HEAPF64[$3_1 >> 3];
     $10_1 = HEAPF64[$3_1 + 8 >> 3];
     break block425;
    }
    $4_1 = Math_imul(HEAP32[$9_1 + 4 >> 2], 72);
    $14_1 = HEAPF64[$4_1 + 1056016 >> 3];
    $8_1 = HEAPF64[$4_1 + 1056008 >> 3];
    $15_1 = HEAPF64[$4_1 + 1056e3 >> 3];
    $19_1 = 1.0;
    $5_1 = HEAPF64[$3_1 >> 3];
    $2_1 = $5_1 - HEAPF64[$4_1 + 1055960 >> 3];
    $21_1 = $2_1;
    $7 = HEAPF64[$4_1 + 1055976 >> 3];
    $28_1 = $7;
    $10_1 = HEAPF64[$4_1 + 1055992 >> 3];
    $6_1 = -$10_1;
    $7 = $7 * $2_1;
    $24_1 = HEAPF64[$4_1 + 1055984 >> 3];
    $2_1 = HEAPF64[$3_1 + 16 >> 3];
    $23_1 = $2_1 - HEAPF64[$4_1 + 1055968 >> 3];
    $7 = $7 + $24_1 * $23_1;
    $7 = $7 != $7 ? $6_1 : $7;
    $6_1 = $6_1 != $6_1 ? $7 : $6_1;
    $6_1 = $6_1 < $7 ? $7 : $6_1;
    $6_1 = $6_1 != $6_1 ? $10_1 : $6_1;
    $10_1 = $10_1 != $10_1 ? $6_1 : $10_1;
    $6_1 = $6_1 < $10_1 ? $6_1 : $10_1;
    $10_1 = $21_1 - $28_1 * $6_1;
    $6_1 = $23_1 - $24_1 * $6_1;
    $7 = Math_sqrt($10_1 * $10_1 + $6_1 * $6_1);
    $18_1 = 0.0;
    block426 : {
     if (!($7 > 1.0e-09)) {
      break block426
     }
     $18_1 = 1.0 / $7;
     $19_1 = $6_1 * $18_1;
     $18_1 = $10_1 * $18_1;
    }
    $10_1 = HEAPF64[$3_1 + 8 >> 3];
    $6_1 = ($10_1 - $8_1) / ($14_1 - $8_1);
    $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
    $6_1 = $15_1 * (Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0) * -.45 + 1.25) + .62 - $7;
    if (!($6_1 > 0.0)) {
     break block425
    }
    $8_1 = HEAPF64[$3_1 + 32 >> 3];
    $8_1 = $8_1 != $8_1 ? 16.0 : $8_1;
    HEAPF64[$3_1 + 32 >> 3] = $8_1 > 16.0 ? $8_1 : 16.0;
    $6_1 = $6_1 != $6_1 ? 1.2 : $6_1;
    $6_1 = $6_1 < 1.2 ? $6_1 : 1.2;
    $2_1 = $2_1 + $19_1 * $6_1;
    HEAPF64[$3_1 + 16 >> 3] = $2_1;
    $5_1 = $5_1 + $18_1 * $6_1;
    HEAPF64[$3_1 >> 3] = $5_1;
   }
   if (!($10_1 > 1500.0)) {
    $6_1 = 0.0;
    $4_1 = HEAPF64[$27 >> 3] > 0.0 ? $32_1 : $13;
    $24_1 = HEAPF64[$4_1 + 16 >> 3];
    $23_1 = HEAPF64[$4_1 + 8 >> 3];
    $28_1 = HEAPF64[$4_1 >> 3];
    $8_1 = 0.0;
    $7 = $2_1 + 0.0;
    $14_1 = $2($5_1 + 2.7, $7) - $10_1;
    if ($14_1 > 1.5) {
     $6_1 = $14_1 + -1.5;
     $6_1 = $6_1 != $6_1 ? 3.0 : $6_1;
     $6_1 = $6_1 < 3.0 ? $6_1 : 3.0;
     $8_1 = 0.0 - $6_1;
     $6_1 = 0.0 - $6_1 * 0.0;
    }
    $14_1 = $5_1 + 1.9091883092036785;
    $15_1 = $2_1 + 1.9091883092036785;
    $18_1 = $2($14_1, $15_1) - $10_1;
    if ($18_1 > 1.5) {
     $18_1 = $18_1 + -1.5;
     $18_1 = $18_1 != $18_1 ? 3.0 : $18_1;
     $18_1 = ($18_1 < 3.0 ? $18_1 : 3.0) * .7071067811865476;
     $6_1 = $6_1 - $18_1;
     $8_1 = $8_1 - $18_1;
    }
    $18_1 = $5_1 + 0.0;
    $19_1 = $2($18_1, $2_1 + 2.7) - $10_1;
    if ($19_1 > 1.5) {
     $19_1 = $19_1 + -1.5;
     $19_1 = $19_1 != $19_1 ? 3.0 : $19_1;
     $19_1 = $19_1 < 3.0 ? $19_1 : 3.0;
     $6_1 = $6_1 - $19_1;
     $8_1 = $8_1 + $19_1 * -0.0;
    }
    $19_1 = $5_1 + -1.9091883092036785;
    $15_1 = $2($19_1, $15_1) - $10_1;
    if ($15_1 > 1.5) {
     $15_1 = $15_1 + -1.5;
     $15_1 = $15_1 != $15_1 ? 3.0 : $15_1;
     $15_1 = ($15_1 < 3.0 ? $15_1 : 3.0) * .7071067811865476;
     $6_1 = $6_1 - $15_1;
     $8_1 = $8_1 + $15_1;
    }
    $7 = $2($5_1 + -2.7, $7) - $10_1;
    if ($7 > 1.5) {
     $7 = $7 + -1.5;
     $7 = $7 != $7 ? 3.0 : $7;
     $7 = $7 < 3.0 ? $7 : 3.0;
     $8_1 = $8_1 + $7;
     $6_1 = $6_1 + $7 * -0.0;
    }
    $7 = $2_1 + -1.9091883092036785;
    $15_1 = $2($19_1, $7) - $10_1;
    if ($15_1 > 1.5) {
     $15_1 = $15_1 + -1.5;
     $15_1 = $15_1 != $15_1 ? 3.0 : $15_1;
     $15_1 = ($15_1 < 3.0 ? $15_1 : 3.0) * -.7071067811865476;
     $6_1 = $6_1 - $15_1;
     $8_1 = $8_1 - $15_1;
    }
    $15_1 = $2($18_1, $2_1 + -2.7) - $10_1;
    if ($15_1 > 1.5) {
     $15_1 = $15_1 + -1.5;
     $15_1 = $15_1 != $15_1 ? 3.0 : $15_1;
     $15_1 = $15_1 < 3.0 ? $15_1 : 3.0;
     $6_1 = $6_1 + $15_1;
     $8_1 = $8_1 + $15_1 * -0.0;
    }
    $7 = $2($14_1, $7) - $10_1;
    if ($7 > 1.5) {
     $7 = $7 + -1.5;
     $7 = $7 != $7 ? 3.0 : $7;
     $7 = ($7 < 3.0 ? $7 : 3.0) * .7071067811865476;
     $6_1 = $6_1 + $7;
     $8_1 = $8_1 - $7;
    }
    $7 = Math_sqrt($6_1 * $6_1 + $8_1 * $8_1);
    block436 : {
     if (!($7 > 1.0e-06)) {
      break block436
     }
     $8_1 = $8_1 / $7;
     $15_1 = HEAPF64[$3_1 + 24 >> 3];
     $14_1 = $6_1 / $7;
     $18_1 = HEAPF64[$3_1 + 40 >> 3];
     $6_1 = $8_1 * $15_1 + $14_1 * $18_1;
     $5_1 = $28_1 - $5_1;
     $21_1 = $5_1 * $5_1;
     $5_1 = $23_1 - $10_1;
     $2_1 = $24_1 - $2_1;
     if (!($6_1 < -6.0 & Math_sqrt($21_1 + $5_1 * $5_1 + $2_1 * $2_1) > 40.0)) {
      $2_1 = $7 * .1;
      $2_1 = $2_1 != $2_1 ? .2 : $2_1;
      $2_1 = $1_1 * ($2_1 < .2 ? $2_1 : .2) * 60.0;
      if ($6_1 < 0.0) {
       HEAPF64[$3_1 + 40 >> 3] = $18_1 - $14_1 * $6_1;
       HEAPF64[$3_1 + 24 >> 3] = $15_1 - $8_1 * $6_1;
       $2_1 = $2_1 - $1_1 * $6_1;
      } else {
       $2_1 = $2_1 + 0.0
      }
      $5_1 = HEAPF64[$3_1 >> 3] + $8_1 * $2_1;
      HEAPF64[$3_1 >> 3] = $5_1;
      $2_1 = $14_1 * $2_1 + HEAPF64[$3_1 + 16 >> 3];
      HEAPF64[$3_1 + 16 >> 3] = $2_1;
      $2_1 = $2($5_1, $2_1);
      if (!($2_1 > HEAPF64[$3_1 + 8 >> 3]) & HEAPU8[$3_1 + 417 | 0] != 1) {
       break block436
      }
      HEAPF64[$3_1 + 8 >> 3] = $2_1;
      break block436;
     }
     HEAP8[$3_1 + 417 | 0] = 0;
     HEAP8[$3_1 + 418 | 0] = 1;
     HEAPF64[$3_1 + 8 >> 3] = HEAPF64[$3_1 + 8 >> 3] + .95;
    }
    $5_1 = HEAPF64[$3_1 >> 3];
    $2_1 = HEAPF64[$3_1 + 16 >> 3];
   }
   $10_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1);
   if (!($10_1 > 2300.0)) {
    break block55
   }
   $10_1 = 2300.0 / $10_1;
   HEAPF64[$3_1 + 16 >> 3] = $2_1 * $10_1;
   HEAPF64[$3_1 >> 3] = $5_1 * $10_1;
  }
  global$0 = $9_1 + 304 | 0;
 }
 
 function $25($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0.0, $13 = 0.0, $14_1 = 0, $15_1 = 0.0, $16 = 0.0, $17_1 = 0.0, $18_1 = 0.0, $19_1 = 0.0, $20_1 = 0.0, $21_1 = 0, $22 = 0.0, $23_1 = 0, $24_1 = 0, $25_1 = 0.0, $26_1 = 0.0, $27 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0.0, wasm2js_i32$0 = 0, wasm2js_f64$0 = 0.0;
  $24_1 = global$0 - 48 | 0;
  global$0 = $24_1;
  $20_1 = Math_sqrt($1_1 * $1_1 + $2_1 * $2_1);
  if ($20_1 > .02) {
   $5_1 = $20_1 / .72;
   $5_1 = $5_1 != $5_1 ? 1.0 : $5_1;
   $11_1 = ($5_1 < 1.0 ? $5_1 : 1.0) / $20_1;
   $5_1 = $2_1 * $11_1;
   $15_1 = $1_1 * $11_1;
  }
  $6_1 = Math_imul($0_1, 448);
  $4_1 = $6_1 + 1053208 | 0;
  $21_1 = $0_1 ^ 1;
  $14_1 = Math_imul($21_1, 448) + 1053208 | 0;
  $10_1 = HEAPF64[($21_1 << 3) + 1055824 >> 3] > 0.0 ? Math_imul($21_1, 24) + 1055840 | 0 : $14_1;
  $22 = HEAPF64[$6_1 + 1053208 >> 3];
  $2_1 = HEAPF64[$10_1 >> 3] - $22;
  $9_1 = $2_1 * $2_1;
  $26_1 = HEAPF64[$6_1 + 1053224 >> 3];
  $1_1 = HEAPF64[$10_1 + 16 >> 3] - $26_1;
  $7 = $1_1 * $1_1;
  $19_1 = Math_sqrt($9_1 + $7);
  block2 : {
   if ($19_1 > .5) {
    $18_1 = $1_1 / $19_1;
    $16 = $2_1 / $19_1;
    break block2;
   }
   $2_1 = HEAPF64[$4_1 + 48 >> 3];
   $18_1 = $91($2_1);
   $16 = $95($2_1);
  }
  $2_1 = HEAPF64[$10_1 + 8 >> 3];
  $11_1 = HEAPF64[$4_1 + 8 >> 3];
  $12_1 = HEAPF64[$14_1 + 8 >> 3];
  $10_1 = $24_1;
  HEAP32[$10_1 + 40 >> 2] = 0;
  HEAP32[$10_1 + 44 >> 2] = 1076363264;
  HEAP32[$10_1 + 32 >> 2] = -1717986918;
  HEAP32[$10_1 + 36 >> 2] = 1076861337;
  HEAP32[$10_1 + 24 >> 2] = -1717986918;
  HEAP32[$10_1 + 28 >> 2] = 1076599193;
  HEAP32[$10_1 + 16 >> 2] = -858993459;
  HEAP32[$10_1 + 20 >> 2] = 1076415692;
  HEAP32[$10_1 + 8 >> 2] = 858993459;
  HEAP32[$10_1 + 12 >> 2] = 1076704051;
  $17_1 = $2_1 - $11_1;
  $1_1 = Math_sqrt($7 + ($9_1 + $17_1 * $17_1));
  $2_1 = HEAPF64[($10_1 + 8 | 0) + (HEAPU8[$4_1 + 409 | 0] % 5 << 3) >> 3] * (HEAPU8[$4_1 + 424 | 0] ? 1.15 : 1.0);
  $8_1 = $2_1;
  block3 : {
   if (!($5_1 > .3)) {
    break block3
   }
   $8_1 = $2_1;
   if (!($1_1 > 45.0)) {
    break block3
   }
   $9_1 = $2_1 + $2_1;
   $7 = ($1_1 + -400.0) / 3600.0;
   $7 = $7 != $7 ? 0.0 : $7;
   $7 = Math_min($7 > 0.0 ? $7 : 0.0, 1.0);
   $7 = $1_1 * ($7 * $7 * (3.0 - ($7 + $7)) * 3.4 + .75);
   $7 = $7 != $7 ? $9_1 : $7;
   $9_1 = $9_1 != $9_1 ? $7 : $9_1;
   $8_1 = $7 > $9_1 ? $7 : $9_1;
  }
  $9_1 = $8_1;
  $25_1 = -$18_1;
  $6_1 = HEAP32[$4_1 + 440 >> 2];
  $7 = $6_1 & 32 ? 1.0 : $6_1 & 64 ? -1.0 : 0.0;
  block7 : {
   block6 : {
    block5 : {
     block4 : {
      if (!(HEAPF64[$4_1 + 328 >> 3] > 15.0)) {
       break block4
      }
      $8_1 = HEAPF64[$4_1 + 88 >> 3];
      if (!($8_1 > 12.0)) {
       break block4
      }
      if ($5_1 * $5_1 + $15_1 * $15_1 > .09) {
       break block5
      }
      if ($7 != 0.0) {
       break block5
      }
     }
     if ($1_1 > 45.0) {
      break block6
     }
     $8_1 = $2_1;
     break block7;
    }
    HEAPF64[$4_1 + 88 >> 3] = $8_1 + $3_1 * -4.4 * 60.0;
    $8_1 = $2_1 * 2.7;
    $9_1 = $9_1 != $9_1 ? $8_1 : $9_1;
    $6_1 = $8_1 != $8_1;
    $13 = $6_1 ? $9_1 : $8_1;
    $9_1 = $9_1 > $13 ? $9_1 : $13;
    $13 = $1_1 * 1.1 + $2_1;
    $8_1 = $6_1 ? $13 : $8_1;
    $13 = $13 != $13 ? $8_1 : $13;
    $27 = 1;
    $8_1 = $8_1 < $13 ? $8_1 : $13;
    break block7;
   }
   $8_1 = $2_1 + $2_1;
  }
  $23_1 = $12_1 > 4.0e4;
  $28_1 = $12_1 > 1500.0;
  $29_1 = $11_1 > 4.0e4;
  $30_1 = $11_1 > 1500.0;
  $6_1 = $1_1 < 2.4 & $5_1 > 0.0;
  $13 = $5_1 * $9_1;
  $8_1 = $15_1 * $8_1;
  $31_1 = $16 * $13 - $18_1 * $8_1;
  $15_1 = $15_1 * $2_1;
  $25_1 = $15_1 * $25_1;
  $8_1 = $16 * $8_1 + $18_1 * $13;
  $16 = $16 * $15_1;
  $15_1 = $2($22, $26_1);
  $22 = HEAPF64[$4_1 + 8 >> 3];
  $10_1 = 0;
  block8 : {
   if ($11_1 > 1500.0) {
    break block8
   }
   if ($12_1 > 1500.0) {
    break block8
   }
   $10_1 = $12_1 - $2(HEAPF64[$14_1 >> 3], HEAPF64[$14_1 + 16 >> 3]) < 2.5;
  }
  $23_1 = $23_1 ? 2 : $28_1;
  $14_1 = $29_1 ? 2 : $30_1;
  $18_1 = $6_1 ? $25_1 : $31_1;
  $16 = $6_1 ? $16 : $8_1;
  $12_1 = $22 - $15_1;
  block24 : {
   block15 : {
    block11 : {
     if (!HEAPU8[$4_1 + 419 | 0]) {
      if ($7 == 0.0) {
       HEAP32[$4_1 + 368 >> 2] = 0;
       HEAP32[$4_1 + 372 >> 2] = 0;
       if (!($5_1 > .2)) {
        break block11
       }
       if (!($1_1 > 2.4)) {
        break block11
       }
       if (!($17_1 > 1.2)) {
        if (!($17_1 < -1.2)) {
         break block11
        }
        if (!($12_1 > .05)) {
         break block11
        }
       }
       block14 : {
        block13 : {
         if (($14_1 | 0) != ($23_1 | 0)) {
          break block13
         }
         if ($1_1 > 200.0) {
          break block13
         }
         $2_1 = $9_1 != $9_1 ? 24.0 : $9_1;
         $11_1 = $2_1 > 24.0 ? $2_1 : 24.0;
         $2_1 = -$11_1;
         $1_1 = $19_1 != $19_1 ? 3.0 : $19_1;
         $1_1 = $17_1 / ($1_1 > 3.0 ? $1_1 : 3.0) * $9_1 * 1.1;
         $1_1 = $1_1 != $1_1 ? $2_1 : $1_1;
         $2_1 = $5_1 * Math_min($1_1 > $2_1 ? $1_1 : $2_1, $11_1);
         break block14;
        }
        $2_1 = ($1_1 + -400.0) / 3600.0;
        $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
        $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
        $2_1 = $17_1 * ($2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 3.0 + 1.15);
       }
       if (!($17_1 > 1.2)) {
        break block15
       }
       HEAP8[$4_1 + 428 | 0] = 1;
       break block15;
      }
      $5_1 = $3_1 * 60.0 + HEAPF64[$4_1 + 368 >> 3];
      HEAPF64[$4_1 + 368 >> 3] = $5_1;
      $1_1 = 3.0;
      block16 : {
       if ($27) {
        break block16
       }
       if (!($7 < 0.0)) {
        $1_1 = ($5_1 + -30.0) / 70.0;
        $1_1 = $1_1 != $1_1 ? 0.0 : $1_1;
        $1_1 = Math_min($1_1 > 0.0 ? $1_1 : 0.0, 1.0);
        $1_1 = $1_1 * $1_1 * (3.0 - ($1_1 + $1_1)) * 1.65 + 1.35;
        break block16;
       }
       $1_1 = ($5_1 + -24.0) / 66.0;
       $1_1 = $1_1 != $1_1 ? 0.0 : $1_1;
       $1_1 = Math_min($1_1 > 0.0 ? $1_1 : 0.0, 1.0);
       $1_1 = $1_1 * $1_1 * (3.0 - ($1_1 + $1_1)) * 1.2 + 2.0;
      }
      $2_1 = $7 * ($2_1 * $1_1);
      if (!($7 > 0.0)) {
       break block15
      }
      HEAP8[$4_1 + 428 | 0] = 1;
      break block15;
     }
     block22 : {
      block21 : {
       $0_1 = $10_1 & $12_1 < 14.0;
       if (!$0_1) {
        block19 : {
         if (($14_1 | 0) != ($23_1 | 0)) {
          break block19
         }
         if ($1_1 > 200.0) {
          break block19
         }
         if (!($1_1 < 60.0)) {
          $2_1 = $17_1 * 2.6;
          $2_1 = $2_1 != $2_1 ? -34.0 : $2_1;
          $2_1 = Math_min($2_1 > -34.0 ? $2_1 : -34.0, 34.0);
          break block21;
         }
         $2_1 = $17_1 * 1.5;
         $2_1 = $2_1 != $2_1 ? -17.0 : $2_1;
         $2_1 = Math_min($2_1 > -17.0 ? $2_1 : -17.0, 17.0);
         break block21;
        }
        $2_1 = 0.0;
        if (!($5_1 > .2)) {
         break block21
        }
        $2_1 = ($1_1 + -400.0) / 3600.0;
        $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
        $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
        $2_1 = $17_1 * ($2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 3.0 + 1.15);
        break block21;
       }
       $1_1 = 0.0;
       if (!($12_1 > .05)) {
        break block22
       }
       $2_1 = HEAPF64[$4_1 + 32 >> 3] + $3_1 * -60.0;
       $2_1 = $2_1 != $2_1 ? -42.0 : $2_1;
       $1_1 = (HEAPU8[$4_1 + 417 | 0] == 1 ? 0.0 : -0.0) + ($2_1 > -42.0 ? $2_1 : -42.0);
       break block22;
      }
      $1_1 = $11_1 > 1500.0 ? $2_1 : $12_1 < .6 ? ($2_1 < 0.0 ? 0.0 : $2_1) : $2_1;
     }
     $5_1 = HEAPF64[$4_1 + 24 >> 3];
     $2_1 = 1.0 - $92($3_1 * -13.0);
     HEAPF64[$4_1 + 24 >> 3] = $5_1 + $2_1 * ($18_1 - $5_1);
     $5_1 = HEAPF64[$4_1 + 40 >> 3];
     HEAPF64[$4_1 + 40 >> 3] = $5_1 + $2_1 * ($16 - $5_1);
     if (!$0_1) {
      $5_1 = HEAPF64[$4_1 + 32 >> 3];
      HEAPF64[$4_1 + 32 >> 3] = $5_1 + $2_1 * ($1_1 - $5_1);
      break block24;
     }
     HEAPF64[$4_1 + 32 >> 3] = $1_1;
     break block24;
    }
    $2_1 = 0.0;
    if (!($12_1 > .05)) {
     break block15
    }
    if (HEAPU8[$4_1 + 428 | 0] == 1) {
     break block15
    }
    $2_1 = HEAPF64[$4_1 + 32 >> 3] + $3_1 * -60.0;
    $2_1 = $2_1 != $2_1 ? -42.0 : $2_1;
    $2_1 = $2_1 > -42.0 ? $2_1 : -42.0;
   }
   $1_1 = 75500.0;
   $5_1 = 72500.05;
   block27 : {
    block26 : {
     switch ($14_1 | 0) {
     case 0:
      $5_1 = $15_1 + .05;
      $1_1 = $15_1 + 230.0;
      break block27;
     case 1:
      break block26;
     default:
      break block27;
     };
    }
    $1_1 = 4300.0;
    $5_1 = 1700.05;
   }
   $11_1 = HEAPF64[$4_1 + 8 >> 3];
   block30 : {
    if (!($11_1 > $1_1 & $2_1 > 0.0)) {
     if (!($5_1 > $11_1)) {
      break block30
     }
     if (!($2_1 < 0.0)) {
      break block30
     }
    }
    $2_1 = 0.0;
   }
   block31 : {
    if (!($7 > 0.0)) {
     break block31
    }
    if (HEAPU8[$4_1 + 417 | 0] != 1) {
     break block31
    }
    if (!($2_1 > 0.0)) {
     break block31
    }
    HEAP32[$4_1 + 32 >> 2] = 0;
    HEAP32[$4_1 + 36 >> 2] = 1075576832;
    $14_1 = HEAP32[264566];
    if ($14_1 >>> 0 > 63) {
     break block31
    }
    $6_1 = Math_imul($14_1, 80);
    HEAP32[$6_1 + 1058280 >> 2] = $21_1;
    HEAP32[$6_1 + 1058276 >> 2] = $0_1;
    HEAP32[$6_1 + 1058272 >> 2] = 41;
    $10_1 = HEAP32[$4_1 + 4 >> 2];
    HEAP32[$6_1 + 1058288 >> 2] = HEAP32[$4_1 >> 2];
    HEAP32[$6_1 + 1058292 >> 2] = $10_1;
    $0_1 = HEAP32[$4_1 + 12 >> 2];
    HEAP32[$6_1 + 1058296 >> 2] = HEAP32[$4_1 + 8 >> 2];
    HEAP32[$6_1 + 1058300 >> 2] = $0_1;
    $10_1 = HEAP32[$4_1 + 20 >> 2];
    HEAP32[$6_1 + 1058304 >> 2] = HEAP32[$4_1 + 16 >> 2];
    HEAP32[$6_1 + 1058308 >> 2] = $10_1;
    HEAP32[$6_1 + 1058344 >> 2] = 0;
    HEAP32[$6_1 + 1058348 >> 2] = 0;
    HEAP32[$6_1 + 1058336 >> 2] = 0;
    HEAP32[$6_1 + 1058340 >> 2] = 1072693248;
    HEAP32[$6_1 + 1058328 >> 2] = 0;
    HEAP32[$6_1 + 1058332 >> 2] = 0;
    HEAP32[$6_1 + 1058320 >> 2] = 0;
    HEAP32[$6_1 + 1058324 >> 2] = 1072693248;
    HEAP32[$6_1 + 1058312 >> 2] = 0;
    HEAP32[$6_1 + 1058316 >> 2] = 0;
    HEAP32[264566] = $14_1 + 1;
    $0_1 = HEAP32[263955] + 1 | 0;
    HEAP32[$6_1 + 1058284 >> 2] = $0_1;
    HEAP32[263955] = $0_1;
   }
   $1_1 = HEAPF64[$4_1 + 24 >> 3];
   $11_1 = -$3_1;
   block33 : {
    if ($20_1 < .02) {
     $5_1 = HEAPF64[$4_1 + 40 >> 3];
     $12_1 = 16.0;
     break block33;
    }
    $5_1 = HEAPF64[$4_1 + 40 >> 3];
    $12_1 = $18_1 * $1_1 + $16 * $5_1 < 0.0 ? 28.0 : 20.0;
   }
   $11_1 = 1.0 - $92($12_1 * $11_1);
   HEAPF64[$4_1 + 40 >> 3] = $5_1 + $11_1 * ($16 - $5_1);
   HEAPF64[$4_1 + 24 >> 3] = $1_1 + ($18_1 - $1_1) * $11_1;
   if (!HEAPU8[$4_1 + 428 | 0]) {
    HEAPF64[$4_1 + 32 >> 3] = $2_1;
    break block24;
   }
   $1_1 = HEAPF64[$4_1 + 32 >> 3];
   (wasm2js_i32$0 = $4_1, wasm2js_f64$0 = $1_1 + (1.0 - $92($3_1 * -9.0)) * ($2_1 - $1_1)), HEAPF64[wasm2js_i32$0 + 32 >> 3] = wasm2js_f64$0;
  }
  global$0 = $24_1 + 48 | 0;
 }
 
 function $26($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0.0;
  $2_1 = $1_1 ^ 1;
  $2_1 = HEAPF64[($2_1 << 3) + 1055824 >> 3] > 0.0 ? Math_imul($2_1, 24) + 1055840 | 0 : Math_imul($2_1, 448) + 1053208 | 0;
  $1_1 = Math_imul($1_1, 448);
  $3_1 = HEAPF64[$2_1 + 16 >> 3] - HEAPF64[$1_1 + 1053224 >> 3];
  HEAPF64[$0_1 + 16 >> 3] = $3_1;
  $4_1 = HEAPF64[$2_1 + 8 >> 3] - HEAPF64[$1_1 + 1053216 >> 3];
  HEAPF64[$0_1 + 8 >> 3] = $4_1;
  $5_1 = HEAPF64[$2_1 >> 3] - HEAPF64[$1_1 + 1053208 >> 3];
  HEAPF64[$0_1 >> 3] = $5_1;
  HEAPF64[$0_1 + 24 >> 3] = Math_sqrt($5_1 * $5_1 + $4_1 * $4_1 + $3_1 * $3_1);
 }
 
 function $28($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = +$2_1;
  var $3_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $0_1 = Math_imul($0_1 & 1, 448) + 1053208 | 0;
  block10 : {
   switch ($1_1 | 0) {
   case 0:
    HEAPF64[$0_1 + 80 >> 3] = $2_1;
    $4();
    return;
   case 1:
    HEAPF64[$0_1 + 96 >> 3] = $2_1;
    $4();
    return;
   case 2:
    HEAPF64[$0_1 + 88 >> 3] = $2_1;
    $4();
    return;
   case 3:
    $1_1 = $2_1 >= 0.0;
    if ($1_1 & $2_1 < 4294967296.0) {
     $3_1 = ~~$2_1 >>> 0
    } else {
     $3_1 = 0
    }
    HEAP8[$0_1 + 419 | 0] = $2_1 > 255.0 ? 255 : $1_1 ? $3_1 : 0;
    $4();
    return;
   case 4:
    $0_1 = 0;
    HEAP32[$0_1 + 1055688 >> 2] = 0;
    HEAP32[$0_1 + 1055692 >> 2] = 1083129856;
    $4();
    return;
   case 8:
    $1_1 = $2_1 >= 0.0;
    if ($1_1 & $2_1 < 4294967296.0) {
     $3_1 = ~~$2_1 >>> 0
    } else {
     $3_1 = 0
    }
    HEAP8[$0_1 + 424 | 0] = $2_1 > 255.0 ? 255 : $1_1 ? $3_1 : 0;
    $4();
    return;
   case 9:
    HEAPF64[131993] = $2_1;
    $4();
    return;
   case 5:
    $1_1 = 256;
    HEAP8[$0_1 + 417 | 0] = $1_1;
    HEAP8[$0_1 + 418 | 0] = $1_1 >>> 8;
    HEAPF64[$0_1 + 8 >> 3] = $2_1;
    (wasm2js_i32$0 = $0_1, wasm2js_i32$1 = $2_1 - $2(HEAPF64[$0_1 >> 3], HEAPF64[$0_1 + 16 >> 3]) > 4.0), HEAP8[wasm2js_i32$0 + 428 | 0] = wasm2js_i32$1;
    $4();
    return;
   case 6:
    HEAPF64[$0_1 >> 3] = $2_1;
    $4();
    return;
   case 7:
    HEAPF64[$0_1 + 16 >> 3] = $2_1;
    break;
   default:
    break block10;
   };
  }
  $4();
 }
 
 function $29() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = HEAP32[0 + 1053208 >> 2];
  $3_1 = HEAP32[$0_1 + 1053212 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ -2128831035, 16777619);
  $2_1 = HEAP32[0 + 1053216 >> 2];
  $0_1 = $2_1;
  $3_1 = HEAP32[$5_1 + 1053220 >> 2];
  $5_1 = $0_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053224 >> 2];
  $3_1 = HEAP32[$0_1 + 1053228 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053288 >> 2];
  $0_1 = $2_1;
  $3_1 = HEAP32[$5_1 + 1053292 >> 2];
  $5_1 = $0_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053296 >> 2];
  $3_1 = HEAP32[$0_1 + 1053300 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053272 >> 2];
  $0_1 = $2_1;
  $3_1 = HEAP32[$5_1 + 1053276 >> 2];
  $5_1 = $0_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053304 >> 2];
  $3_1 = HEAP32[$0_1 + 1053308 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul(HEAPU8[1053616] ^ Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619), 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053656 >> 2];
  $0_1 = $2_1;
  $3_1 = HEAP32[$5_1 + 1053660 >> 2];
  $5_1 = $0_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053664 >> 2];
  $3_1 = HEAP32[$0_1 + 1053668 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053672 >> 2];
  $0_1 = $2_1;
  $3_1 = HEAP32[$5_1 + 1053676 >> 2];
  $5_1 = $0_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053736 >> 2];
  $3_1 = HEAP32[$0_1 + 1053740 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053744 >> 2];
  $3_1 = HEAP32[$5_1 + 1053748 >> 2];
  $5_1 = $2_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053720 >> 2];
  $3_1 = HEAP32[$0_1 + 1053724 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053752 >> 2];
  $3_1 = HEAP32[$5_1 + 1053756 >> 2];
  $5_1 = $2_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  return HEAP32[263911] ^ Math_imul(HEAPU8[1054064] ^ Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619), 16777619);
 }
 
 function $30($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0;
  $0_1 = Math_imul($0_1 & 63, 2752);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2963952 >> 2];
  $4_1 = HEAP32[$1_1 + 2963956 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7 = Math_imul($1_1 ^ $3_1 ^ -2128831035, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2963960 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2963964 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7 = Math_imul($5_1 ^ $3_1 ^ $7, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2963968 >> 2];
  $4_1 = HEAP32[$1_1 + 2963972 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7 = Math_imul($1_1 ^ $3_1 ^ $7, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964032 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2964036 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7 = Math_imul($5_1 ^ $3_1 ^ $7, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2964040 >> 2];
  $4_1 = HEAP32[$1_1 + 2964044 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7 = Math_imul($1_1 ^ $3_1 ^ $7, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964016 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2964020 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7 = Math_imul($5_1 ^ $3_1 ^ $7, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2964048 >> 2];
  $4_1 = HEAP32[$1_1 + 2964052 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7 = Math_imul(HEAPU8[$0_1 + 2964360 | 0] ^ Math_imul($1_1 ^ $3_1 ^ $7, 16777619), 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964400 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2964404 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7 = Math_imul($5_1 ^ $3_1 ^ $7, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2964408 >> 2];
  $4_1 = HEAP32[$1_1 + 2964412 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7 = Math_imul($1_1 ^ $3_1 ^ $7, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964416 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2964420 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7 = Math_imul($5_1 ^ $3_1 ^ $7, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2964480 >> 2];
  $4_1 = HEAP32[$1_1 + 2964484 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7 = Math_imul($1_1 ^ $3_1 ^ $7, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964488 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2964492 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7 = Math_imul($5_1 ^ $3_1 ^ $7, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2964464 >> 2];
  $4_1 = HEAP32[$1_1 + 2964468 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7 = Math_imul($1_1 ^ $3_1 ^ $7, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964496 >> 2];
  $4_1 = HEAP32[$6_1 + 2964500 >> 2];
  $6_1 = $3_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  return HEAP32[$0_1 + 2966388 >> 2] ^ Math_imul(HEAPU8[$0_1 + 2964808 | 0] ^ Math_imul($5_1 ^ $3_1 ^ $7, 16777619), 16777619);
 }
 
 function $31() {
  HEAP32[264566] = 0;
 }
 
 function $32() {
  return HEAP32[264566];
 }
 
 function $33() {
  return 1058272;
 }
 
 function $34() {
  return 1063392;
 }
 
 function $35($0_1, $1_1) {
  $0_1 = +$0_1;
  $1_1 = +$1_1;
  return +$2($0_1, $1_1);
 }
 
 function $36() {
  return 2963940;
 }
 
 function $37($0_1) {
  $0_1 = $0_1 | 0;
  wasm2js_memory_copy(1053208, Math_imul($0_1 & 63, 2752) + 2963952 | 0, 2752);
  $4();
 }
 
 function $38() {
  return 1325536;
 }
 
 function $39() {
  return 1055960;
 }
 
 function $40($0_1) {
  $0_1 = $0_1 | 0;
  wasm2js_memory_copy(Math_imul($0_1 & 63, 2752) + 2963952 | 0, 1053208, 2752);
 }
 
 function $41($0_1) {
  $0_1 = $0_1 | 0;
  HEAP32[740984] = $0_1;
 }
 
 function $42() {
  return 2752;
 }
 
 function $43($0_1) {
  $0_1 = $0_1 | 0;
  return Math_imul($0_1 & 63, 2752) + 2963952 | 0;
 }
 
 function $44($0_1, $1_1, $2_1, $3_1, $4_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  var $5_1 = 0.0, $6_1 = 0, $7 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16 = 0.0;
  $5_1 = (+HEAPF32[536501] * .230624999999975 + +HEAPF32[536502] * .769375000000025) * .7012500000000159 + (+HEAPF32[537141] * .230624999999975 + +HEAPF32[537142] * .769375000000025) * .2987499999999841;
  $7 = $5_1 != $5_1 ? -120.0 : $5_1;
  $12_1 = $5_1 < 0.0 ? 0.0 : $7 > -120.0 ? $7 : -120.0;
  $5_1 = (+HEAPF32[535225] * .769375000000025 + +HEAPF32[535226] * .230624999999975) * .2987499999999841 + (+HEAPF32[535865] * .769375000000025 + +HEAPF32[535866] * .230624999999975) * .7012500000000159;
  $7 = $5_1 != $5_1 ? -120.0 : $5_1;
  $13 = $5_1 < 0.0 ? 0.0 : $7 > -120.0 ? $7 : -120.0;
  $5_1 = $12_1 - $13;
  $7 = Math_sqrt($5_1 * $5_1 + 169.0 + 36.0);
  $15_1 = $5_1 / $7;
  $5_1 = $13 - $12_1;
  $8_1 = Math_sqrt($5_1 * $5_1 + 169.0 + 36.0);
  block2 : {
   if ($8_1 < .4) {
    $8_1 = 2.0;
    if ($7 < .4) {
     $9_1 = -1.1;
     break block2;
    }
    $9_1 = -1.1;
    $7 = $96($15_1);
    while (1) {
     $5_1 = -1.1383885512243588 - $9_1;
     if ($5_1 > 3.14159265) {
      while (1) {
       $5_1 = $5_1 + -6.2831853;
       if ($5_1 > 3.14159265) {
        continue
       }
       break;
      }
     }
     if ($5_1 < -3.14159265) {
      while (1) {
       $5_1 = $5_1 + 6.2831853;
       if ($5_1 < -3.14159265) {
        continue
       }
       break;
      }
     }
     $9_1 = $9_1 + $5_1 * .3;
     $10_1 = $10_1 + ($7 - $10_1) * .3;
     $6_1 = $6_1 + 1 | 0;
     if (($6_1 | 0) != 40) {
      continue
     }
     break;
    };
    break block2;
   }
   $16 = $5_1 / $8_1;
   if (!($7 < .4)) {
    $8_1 = 2.0;
    $9_1 = -1.1;
    while (1) {
     $5_1 = 2.0032041023654346 - $8_1;
     if ($5_1 > 3.14159265) {
      while (1) {
       $5_1 = $5_1 + -6.2831853;
       if ($5_1 > 3.14159265) {
        continue
       }
       break;
      }
     }
     if ($5_1 < -3.14159265) {
      while (1) {
       $5_1 = $5_1 + 6.2831853;
       if ($5_1 < -3.14159265) {
        continue
       }
       break;
      }
     }
     $14_1 = $96($16) - $11_1;
     $7 = -1.1383885512243588 - $9_1;
     if ($7 > 3.14159265) {
      while (1) {
       $7 = $7 + -6.2831853;
       if ($7 > 3.14159265) {
        continue
       }
       break;
      }
     }
     $5_1 = $5_1 * .3;
     $14_1 = $14_1 * .3;
     if ($7 < -3.14159265) {
      while (1) {
       $7 = $7 + 6.2831853;
       if ($7 < -3.14159265) {
        continue
       }
       break;
      }
     }
     $8_1 = $8_1 + $5_1;
     $11_1 = $11_1 + $14_1;
     $9_1 = $9_1 + $7 * .3;
     $10_1 = $10_1 + ($96($15_1) - $10_1) * .3;
     $6_1 = $6_1 + 1 | 0;
     if (($6_1 | 0) != 40) {
      continue
     }
     break;
    };
    break block2;
   }
   $8_1 = 2.0;
   $7 = $96($16);
   while (1) {
    $5_1 = 2.0032041023654346 - $8_1;
    if ($5_1 > 3.14159265) {
     while (1) {
      $5_1 = $5_1 + -6.2831853;
      if ($5_1 > 3.14159265) {
       continue
      }
      break;
     }
    }
    if ($5_1 < -3.14159265) {
     while (1) {
      $5_1 = $5_1 + 6.2831853;
      if ($5_1 < -3.14159265) {
       continue
      }
      break;
     }
    }
    $8_1 = $8_1 + $5_1 * .3;
    $11_1 = $11_1 + ($7 - $11_1) * .3;
    $6_1 = $6_1 + 1 | 0;
    if (($6_1 | 0) != 40) {
     continue
    }
    break;
   };
   $9_1 = -1.1;
  }
  HEAP32[263306] = 0;
  HEAP32[263307] = 1074266112;
  HEAPF64[131652] = $12_1;
  HEAP32[263302] = 0;
  HEAP32[263303] = -1072037888;
  HEAPF64[131658] = $11_1;
  HEAPF64[131657] = $8_1;
  $6_1 = HEAP32[262283];
  HEAP32[263308] = HEAP32[262282];
  HEAP32[263309] = $6_1;
  $6_1 = HEAP32[262285];
  HEAP32[263310] = HEAP32[262284];
  HEAP32[263311] = $6_1;
  $6_1 = HEAP32[262287];
  HEAP32[263312] = HEAP32[262286];
  HEAP32[263313] = $6_1;
  wasm2js_memory_copy(1053272, 1049168, 345);
  HEAP8[1053617] = $1_1;
  HEAP8[1053627] = $3_1;
  HEAP32[263418] = 0;
  HEAP32[263419] = -1073217536;
  HEAPF64[131708] = $13;
  HEAP32[263414] = 0;
  HEAP32[263415] = 1075445760;
  $6_1 = HEAPU16[524759] | HEAPU16[524760] << 16;
  $1_1 = HEAPU16[524757] | HEAPU16[524758] << 16;
  HEAP16[526809] = $1_1;
  HEAP16[526810] = $1_1 >>> 16;
  HEAP16[526811] = $6_1;
  HEAP16[526812] = $6_1 >>> 16;
  HEAP8[1053626] = HEAPU8[1049522];
  $6_1 = HEAP32[262382];
  HEAP32[263407] = HEAP32[262381];
  HEAP32[263408] = $6_1;
  $6_1 = HEAP32[262384];
  HEAP32[263409] = HEAP32[262383];
  HEAP32[263410] = $6_1;
  $6_1 = HEAP32[262386];
  HEAP32[263411] = HEAP32[262385];
  HEAP32[263412] = $6_1;
  HEAP32[263413] = HEAP32[262387];
  $6_1 = HEAP32[262395];
  HEAP32[263420] = HEAP32[262394];
  HEAP32[263421] = $6_1;
  $6_1 = HEAP32[262397];
  HEAP32[263422] = HEAP32[262396];
  HEAP32[263423] = $6_1;
  $6_1 = HEAP32[262399];
  HEAP32[263424] = HEAP32[262398];
  HEAP32[263425] = $6_1;
  HEAPF64[131714] = $10_1;
  HEAPF64[131713] = $9_1;
  wasm2js_memory_copy(1053720, 1049616, 345);
  HEAP8[1054065] = $2_1;
  HEAP8[1054075] = $4_1;
  $6_1 = HEAPU16[524983] | HEAPU16[524984] << 16;
  $1_1 = HEAPU16[524981] | HEAPU16[524982] << 16;
  HEAP16[527033] = $1_1;
  HEAP16[527034] = $1_1 >>> 16;
  HEAP16[527035] = $6_1;
  HEAP16[527036] = $6_1 >>> 16;
  HEAP8[1054074] = HEAPU8[1049970];
  wasm2js_memory_copy(1054076, 1049972, 1568);
  HEAP32[263911] = $0_1 | 1;
  wasm2js_memory_copy(1055648, 1051544, 176);
  HEAP32[263970] = 0;
  HEAP32[263971] = 0;
  HEAP32[263968] = 0;
  HEAP32[263969] = 0;
  HEAP32[263966] = 0;
  HEAP32[263967] = 0;
  HEAP32[263964] = 0;
  HEAP32[263965] = 0;
  HEAP32[263962] = 0;
  HEAP32[263963] = 0;
  HEAP32[263960] = 0;
  HEAP32[263961] = 0;
  HEAP32[263958] = 0;
  HEAP32[263959] = 0;
  HEAP32[263956] = 0;
  HEAP32[263957] = 0;
  wasm2js_memory_copy(1055888, 1051784, 72);
  HEAP32[264566] = 0;
  $4();
 }
 
 function $45() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0.0, $8_1 = 0.0, $9_1 = 0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0, $13 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16 = 0, $17_1 = 0.0, $18_1 = 0, $19_1 = 0.0, $20_1 = 0.0, $21_1 = 0, $22 = 0, $23_1 = 0.0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27 = 0, $28_1 = 0, $29_1 = 0.0, $30_1 = 0, $31_1 = 0.0, $32_1 = 0.0, $33_1 = 0.0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0.0, $39_1 = 0.0, $40_1 = 0.0, $41_1 = 0, $42_1 = 0, $43_1 = 0;
  $9_1 = global$0 + -64 | 0;
  global$0 = $9_1;
  HEAP32[263910] = HEAP32[263910] + 1;
  HEAP32[$9_1 + 20 >> 2] = HEAP32[740985];
  HEAP32[$9_1 + 16 >> 2] = HEAP32[740986];
  $2_1 = HEAPF64[131957];
  block1 : {
   if (!($2_1 > 0.0)) {
    $2_1 = HEAPF64[131956];
    $20_1 = $2_1 + (1.0 - $2_1) * HEAPF64[131959];
    if (!($20_1 > .985)) {
     break block1
    }
    $20_1 = 1.0;
    break block1;
   }
   HEAPF64[131957] = $2_1 + -1.0;
   $20_1 = HEAPF64[131958];
  }
  HEAPF64[131956] = $20_1;
  $2_1 = HEAPF64[131961] + 1.0;
  HEAPF64[131961] = $2_1;
  $3_1 = HEAP32[263920];
  block2 : {
   if (!($2_1 > 150.0)) {
    break block2
   }
   if ($3_1) {
    break block2
   }
   HEAP32[263922] = 0;
   HEAP32[263923] = 0;
   HEAP32[263920] = 1;
   if (HEAPF64[131652] - $2(HEAPF64[131651], HEAPF64[131653]) > 4.0) {
    HEAP8[1053636] = 1
   }
   HEAP32[263320] = 0;
   HEAP32[263321] = -1074790400;
   HEAP32[263318] = 0;
   HEAP32[263319] = 0;
   HEAP8[1053616] = 1;
   HEAP32[263364] = 0;
   HEAP32[263365] = 0;
   HEAP8[1053623] = 0;
   if (HEAPF64[131708] - $2(HEAPF64[131707], HEAPF64[131709]) > 4.0) {
    HEAP8[1054084] = 1
   }
   HEAP32[263432] = 0;
   HEAP32[263433] = -1074790400;
   HEAP32[263430] = 0;
   HEAP32[263431] = 0;
   HEAP8[1054064] = 1;
   HEAP32[263476] = 0;
   HEAP32[263477] = 0;
   HEAP8[1054071] = 0;
   $3_1 = HEAP32[263920];
  }
  block128 : {
   if (($3_1 | 0) == 1) {
    $16 = $9_1 + 20 | 0;
    $27 = 1;
    while (1) {
     $1_1 = Math_imul($4_1, 448);
     $3_1 = $1_1 + 1053208 | 0;
     block9 : {
      block8 : {
       block7 : {
        $5_1 = HEAPU8[$1_1 + 1053627 | 0];
        if ($5_1) {
         $21_1 = $4_1 ^ 1;
         $1_1 = Math_imul($21_1, 448);
         $16 = HEAPF64[($21_1 << 3) + 1055824 >> 3] > 0.0 ? Math_imul($21_1, 24) + 1055840 | 0 : $1_1 + 1053208 | 0;
         $7 = HEAPF64[$16 + 16 >> 3];
         $8_1 = HEAPF64[$16 >> 3];
         $10_1 = HEAPF64[$16 + 8 >> 3];
         $24_1 = HEAPU8[$1_1 + 1053634 | 0];
         $36_1 = HEAPU8[$1_1 + 1053631 | 0];
         $6_1 = HEAPU8[$1_1 + 1053621 | 0];
         $28_1 = HEAPU8[$1_1 + 1053617 | 0];
         $22 = HEAPU8[$1_1 + 1053616 | 0];
         $29_1 = HEAPF64[$1_1 + 1053472 >> 3];
         $17_1 = HEAPF64[$1_1 + 1053272 >> 3];
         $25_1 = HEAPU8[$3_1 + 431 | 0];
         $41_1 = HEAPU8[$3_1 + 427 | 0];
         $34_1 = HEAPU8[$3_1 + 426 | 0];
         $35_1 = HEAPU8[$3_1 + 422 | 0];
         $42_1 = HEAPU8[$3_1 + 421 | 0];
         $12_1 = HEAPU8[$3_1 + 420 | 0];
         $37_1 = HEAPU8[$3_1 + 410 | 0];
         $30_1 = HEAPU8[$3_1 + 409 | 0];
         $1_1 = HEAPU8[$3_1 + 408 | 0];
         $2_1 = HEAPF64[$3_1 + 360 >> 3];
         $38_1 = HEAPF64[$3_1 + 320 >> 3];
         $39_1 = HEAPF64[$3_1 + 120 >> 3];
         $40_1 = HEAPF64[$3_1 + 96 >> 3];
         $23_1 = HEAPF64[$3_1 + 88 >> 3];
         $11_1 = HEAPF64[$3_1 + 72 >> 3];
         $14_1 = HEAPF64[$3_1 + 64 >> 3];
         $19_1 = HEAPF64[$3_1 + 16 >> 3];
         $15_1 = HEAPF64[$3_1 >> 3];
         $13 = HEAPF64[$3_1 + 8 >> 3];
         $32_1 = HEAPF64[$3_1 + 344 >> 3] - $20_1;
         HEAPF64[$3_1 + 344 >> 3] = $32_1;
         $8_1 = $8_1 - $15_1;
         $33_1 = $8_1 * $8_1;
         $8_1 = $10_1 - $13;
         $7 = $7 - $19_1;
         $7 = $33_1 + $8_1 * $8_1 + $7 * $7;
         $18_1 = $5_1 >>> 0 >= 3 ? 3 : $5_1;
         $8_1 = HEAPF64[$3_1 + 352 >> 3];
         if ($8_1 > 0.0) {
          break block7
         }
         break block8;
        }
        $1_1 = HEAP32[$16 >> 2];
        break block9;
       }
       HEAPF64[$3_1 + 352 >> 3] = $8_1 - $20_1;
      }
      $8_1 = Math_sqrt($7);
      $0_1 = $9_1;
      HEAP32[$0_1 + 56 >> 2] = 0;
      HEAP32[$0_1 + 60 >> 2] = 1076494336;
      HEAP32[$0_1 + 48 >> 2] = 0;
      HEAP32[$0_1 + 52 >> 2] = 1077346304;
      HEAP32[$0_1 + 40 >> 2] = 0;
      HEAP32[$0_1 + 44 >> 2] = 1078001664;
      $16 = ($0_1 + 32 | 0) + ($18_1 << 3) | 0;
      $31_1 = HEAPF64[$16 >> 3];
      HEAP32[$0_1 + 56 >> 2] = 0;
      HEAP32[$0_1 + 60 >> 2] = 1076887552;
      HEAP32[$0_1 + 48 >> 2] = 0;
      HEAP32[$0_1 + 52 >> 2] = 1078329344;
      HEAP32[$0_1 + 40 >> 2] = 0;
      HEAP32[$0_1 + 44 >> 2] = 1079345152;
      $10_1 = HEAPF64[$16 >> 3];
      block18 : {
       block16 : {
        block17 : {
         block15 : {
          block14 : {
           if (!(($22 & 255) == 6 & $17_1 < 8.0)) {
            $0_1 = $22 & 255;
            $43_1 = ($0_1 | 0) != 5;
            if (!(!$43_1 & $8_1 < 30.0)) {
             if (($0_1 | 0) != 2) {
              break block14
             }
             if (!($8_1 < 9.0)) {
              break block14
             }
            }
            if (($1_1 | 0) != 1) {
             break block15
            }
            $26_1 = 1;
            if ($43_1) {
             break block16
            }
            if (!($23_1 > 70.0)) {
             break block16
            }
            if ($2_1 != 0.0) {
             break block16
            }
            if (($6_1 & 255) >>> 0 < 2) {
             break block16
            }
            break block17;
           }
           $26_1 = ($1_1 | 0) == 1;
           if ($2_1 != 0.0) {
            break block16
           }
           if (($1_1 | 0) != 1) {
            break block16
           }
           $26_1 = 1;
           if (!($23_1 > 70.0)) {
            break block16
           }
           if (($6_1 & 255) >>> 0 > 1) {
            break block17
           }
           break block16;
          }
          $26_1 = 1;
          if (($1_1 | 0) != 1) {
           break block15
          }
          if (!($17_1 < 5.0)) {
           break block15
          }
          if (($0_1 | 0) != 3) {
           break block15
          }
          if ($8_1 < 4.5) {
           break block16
          }
         }
         $6_1 = $2_1 <= 0.0;
         $7 = $2_1;
         break block18;
        }
        $6_1 = HEAP32[263911];
        $6_1 = $6_1 << 13 ^ $6_1;
        $6_1 = $6_1 >>> 17 ^ $6_1;
        $6_1 = $6_1 << 5 ^ $6_1;
        HEAP32[263911] = $6_1;
        $0_1 = $9_1;
        HEAP32[$0_1 + 56 >> 2] = -1717986918;
        HEAP32[$0_1 + 60 >> 2] = 1071225241;
        HEAP32[$0_1 + 48 >> 2] = -1717986918;
        HEAP32[$0_1 + 52 >> 2] = 1070176665;
        HEAP32[$0_1 + 40 >> 2] = 1202590843;
        HEAP32[$0_1 + 44 >> 2] = 1068792545;
        if (!(HEAPF64[$16 >> 3] > +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
         break block16
        }
        $0_1 = $3_1;
        HEAP32[$0_1 + 360 >> 2] = 0;
        HEAP32[$0_1 + 364 >> 2] = -1069940736;
        $1_1 = $6_1 ^ $6_1 << 13;
        $1_1 = $1_1 >>> 17 ^ $1_1;
        $1_1 = $1_1 << 5 ^ $1_1;
        HEAP32[263911] = $1_1;
        $1_1 = +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08 < .5 ? -411107324 : -410976252;
        break block9;
       }
       $6_1 = $2_1 <= 0.0;
       if (!$6_1) {
        $7 = $2_1;
        break block18;
       }
       $7 = $2_1;
       if (!$26_1) {
        break block18
       }
       $6_1 = HEAP32[263911];
       $6_1 = $6_1 << 13 ^ $6_1;
       $6_1 = $6_1 >>> 17 ^ $6_1;
       $6_1 = $6_1 << 5 ^ $6_1;
       HEAP32[263911] = $6_1;
       $0_1 = $9_1;
       HEAP32[$0_1 + 56 >> 2] = 0;
       HEAP32[$0_1 + 60 >> 2] = 1071644672;
       HEAP32[$0_1 + 48 >> 2] = 858993459;
       HEAP32[$0_1 + 52 >> 2] = 1070805811;
       HEAP32[$0_1 + 40 >> 2] = 1202590843;
       HEAP32[$0_1 + 44 >> 2] = 1069841121;
       $33_1 = +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
       $7 = $33_1 < HEAPF64[$16 >> 3] ? 26.0 : -40.0;
       HEAPF64[$3_1 + 360 >> 3] = $7;
       HEAP32[$0_1 + 56 >> 2] = 1889785610;
       HEAP32[$0_1 + 60 >> 2] = 1067911741;
       HEAP32[$0_1 + 48 >> 2] = -1133871366;
       HEAP32[$0_1 + 52 >> 2] = 1065915252;
       HEAP32[$0_1 + 40 >> 2] = -755914244;
       HEAP32[$0_1 + 44 >> 2] = 1064329805;
       $6_1 = 1;
       if (!(HEAPF64[$16 >> 3] < $33_1)) {
        break block18
       }
       $0_1 = $3_1;
       HEAP32[$0_1 + 256 >> 2] = 0;
       HEAP32[$0_1 + 260 >> 2] = 1078198272;
      }
      block28 : {
       block24 : {
        block23 : {
         block27 : {
          $26_1 = $22 & 255;
          block22 : {
           if (!(($26_1 | 0) == 2 & $8_1 < 6.5)) {
            if ($6_1 & (($1_1 | 0) == 13 & $11_1 < 6.0 & $14_1 >= 6.0)) {
             break block22
            }
            if ($6_1 & (($1_1 | 0) == 16 & $8_1 < 9.0 & ($26_1 | 0) != 15)) {
             break block23
            }
            break block24;
           }
           block26 : {
            switch ($1_1 - 1 | 0) {
            case 0:
             if (!($2_1 < -22.0)) {
              break block24
             }
             $6_1 = HEAP32[263911];
             $6_1 = $6_1 << 13 ^ $6_1;
             $6_1 = $6_1 >>> 17 ^ $6_1;
             $6_1 = $6_1 << 5 ^ $6_1;
             HEAP32[263911] = $6_1;
             $0_1 = $9_1;
             HEAP32[$0_1 + 56 >> 2] = 171798692;
             HEAP32[$0_1 + 60 >> 2] = 1070638039;
             HEAP32[$0_1 + 48 >> 2] = 515396076;
             HEAP32[$0_1 + 52 >> 2] = 1069673349;
             HEAP32[$0_1 + 40 >> 2] = -1717986918;
             HEAP32[$0_1 + 44 >> 2] = 1068079513;
             if (!(HEAPF64[$16 >> 3] > +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
              break block24
             }
             $1_1 = 1;
             break block9;
            case 12:
             break block26;
            case 15:
             break block27;
            default:
             break block24;
            };
           }
           if (!($6_1 & ($11_1 < 6.0 & $14_1 >= 6.0))) {
            break block24
           }
          }
          $6_1 = HEAP32[263911];
          $6_1 = $6_1 << 13 ^ $6_1;
          $6_1 = $6_1 >>> 17 ^ $6_1;
          $6_1 = $6_1 << 5 ^ $6_1;
          HEAP32[263911] = $6_1;
          $0_1 = $9_1;
          HEAP32[$0_1 + 56 >> 2] = -1030792151;
          HEAP32[$0_1 + 60 >> 2] = 1070344437;
          HEAP32[$0_1 + 48 >> 2] = 1202590843;
          HEAP32[$0_1 + 52 >> 2] = 1068792545;
          HEAP32[$0_1 + 40 >> 2] = -343597384;
          HEAP32[$0_1 + 44 >> 2] = 1067366481;
          $2_1 = 20.0;
          if (!(HEAPF64[$16 >> 3] > +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
           break block24
          }
          break block28;
         }
         if (!($8_1 < 9.0) | $6_1 ^ 1) {
          break block24
         }
        }
        $6_1 = HEAP32[263911];
        $6_1 = $6_1 << 13 ^ $6_1;
        $6_1 = $6_1 >>> 17 ^ $6_1;
        $6_1 = $6_1 << 5 ^ $6_1;
        HEAP32[263911] = $6_1;
        $0_1 = $9_1;
        HEAP32[$0_1 + 56 >> 2] = -1717986918;
        HEAP32[$0_1 + 60 >> 2] = 1071225241;
        HEAP32[$0_1 + 48 >> 2] = -1030792151;
        HEAP32[$0_1 + 52 >> 2] = 1070344437;
        HEAP32[$0_1 + 40 >> 2] = 1202590843;
        HEAP32[$0_1 + 44 >> 2] = 1068792545;
        $7 = HEAPF64[$16 >> 3] > +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08 ? 34.0 : -4.0;
        HEAPF64[$3_1 + 360 >> 3] = $7;
       }
       if ($7 > 0.0) {
        $2_1 = $7;
        break block28;
       }
       if ($7 < 0.0) {
        $2_1 = $20_1 + $7;
        $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
        $7 = $2_1 < 0.0 ? $2_1 : 0.0;
        HEAPF64[$3_1 + 360 >> 3] = $7;
       }
       $2_1 = +($5_1 >>> 0);
       HEAP8[$3_1 + 431 | 0] = 0;
       block37 : {
        block49 : {
         block61 : {
          block62 : {
           block38 : {
            block42 : {
             block45 : {
              block44 : {
               block47 : {
                block46 : {
                 block43 : {
                  block41 : {
                   block39 : {
                    block33 : {
                     switch ($1_1 - 14 | 0) {
                     case 9:
                      $1_1 = 0;
                      $7 = HEAPF64[((($28_1 & 255) >>> 0) % 5 << 3) + 1048952 >> 3] - $17_1;
                      if (!($7 < 26.0)) {
                       break block9
                      }
                      if (!($7 > 22.0)) {
                       break block9
                      }
                      $4_1 = HEAP32[263911];
                      $4_1 = $4_1 << 13 ^ $4_1;
                      $4_1 = $4_1 >>> 17 ^ $4_1;
                      $4_1 = $4_1 << 5 ^ $4_1;
                      HEAP32[263911] = $4_1;
                      HEAPF64[$3_1 + 360 >> 3] = $2_1 * .14 + .1 > +($4_1 >>> 8 >>> 0) * 5.9604644775390625e-08 ? 12.0 : -40.0;
                      break block9;
                     case 0:
                      if (HEAPU32[263910] % 7 | 0) {
                       $1_1 = 0;
                       break block9;
                      }
                      if (!($17_1 > 8.0)) {
                       break block37
                      }
                      if (($26_1 | 0) == 17) {
                       break block38
                      }
                      break block37;
                     case 1:
                      $1_1 = $14_1 > 34.0 ? (HEAPU32[263910] % 9 | 0 ? 0 : 4) : 0;
                      break block9;
                     case 3:
                      $1_1 = 0;
                      if (!($14_1 > 22.0)) {
                       break block9
                      }
                      if (HEAPU32[263910] % 3 | 0) {
                       break block9
                      }
                      $1_1 = HEAP32[263911];
                      $1_1 = $1_1 << 13 ^ $1_1;
                      $1_1 = $1_1 >>> 17 ^ $1_1;
                      $1_1 = $1_1 << 5 ^ $1_1;
                      HEAP32[263911] = $1_1;
                      $2_1 = +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
                      if (!($2_1 < .34)) {
                       break block39
                      }
                      $1_1 = 2130706433;
                      break block9;
                     default:
                      break block33;
                     };
                    }
                    if (!($36_1 & 255) & ($26_1 | 0) == 14) {
                     break block41
                    }
                    switch ($1_1 - 3 | 0) {
                    case 0:
                     break block42;
                    case 1:
                     break block43;
                    case 3:
                     break block45;
                    case 5:
                     break block46;
                    case 6:
                     break block47;
                    default:
                     break block44;
                    };
                   }
                   if ($2_1 < .6) {
                    $1_1 = -2130706431;
                    break block9;
                   }
                   $1_1 = $2_1 < .8 ? 8323073 : 8454145;
                   break block9;
                  }
                  $0_1 = $3_1;
                  HEAP32[$0_1 + 304 >> 2] = 0;
                  HEAP32[$0_1 + 308 >> 2] = 0;
                  if ($24_1 & 255) {
                   break block49
                  }
                  block52 : {
                   block51 : {
                    switch ($1_1 - 1 | 0) {
                    case 0:
                     if (!($17_1 > 14.0)) {
                      break block49
                     }
                     if ($17_1 < 34.0) {
                      break block52
                     }
                     break block49;
                    case 5:
                     break block51;
                    default:
                     break block49;
                    };
                   }
                   if (!($17_1 < 34.0)) {
                    break block49
                   }
                   if (!($14_1 > 18.0)) {
                    break block49
                   }
                   if (!($17_1 > 14.0)) {
                    break block49
                   }
                  }
                  $1_1 = HEAPU32[263910] % 5 | 0;
                  if (!($29_1 < 2.5)) {
                   break block49
                  }
                  if ($1_1) {
                   break block49
                  }
                  $1_1 = HEAP32[263911];
                  $1_1 = $1_1 << 13 ^ $1_1;
                  $1_1 = $1_1 >>> 17 ^ $1_1;
                  $1_1 = $1_1 << 5 ^ $1_1;
                  HEAP32[263911] = $1_1;
                  $0_1 = $9_1;
                  HEAP32[$0_1 + 56 >> 2] = -1717986918;
                  HEAP32[$0_1 + 60 >> 2] = 1070176665;
                  HEAP32[$0_1 + 48 >> 2] = 1889785610;
                  HEAP32[$0_1 + 52 >> 2] = 1068960317;
                  HEAP32[$0_1 + 40 >> 2] = -343597384;
                  HEAP32[$0_1 + 44 >> 2] = 1067366481;
                  if (!(HEAPF64[$16 >> 3] > +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
                   break block49
                  }
                  $1_1 = 4;
                  break block9;
                 }
                 $4_1 = $42_1 - 1 & 255;
                 if ($4_1 >>> 0 <= 3) {
                  $0_1 = HEAP32[($4_1 << 2) + 1052656 >> 2]
                 } else {
                  $0_1 = 0
                 }
                 block56 : {
                  if (!(($35_1 | 0) == 1 & HEAPF64[131993] >= 780.0)) {
                   $2_1 = +($41_1 >>> 0) * 5.0 + 26.0;
                   break block56;
                  }
                  block58 : {
                   if ($41_1 >>> 0 <= 2) {
                    if (($30_1 | 0) != 2) {
                     break block58
                    }
                    $2_1 = 92.0;
                    break block56;
                   }
                   if (!$30_1) {
                    break block58
                   }
                   $2_1 = 92.0;
                   break block56;
                  }
                  $2_1 = 58.0;
                 }
                 $1_1 = $0_1 | $2_1 > $39_1;
                 break block9;
                }
                $1_1 = $14_1 < 34.0 ? 2 : 0;
                break block9;
               }
               if (HEAPU8[1055816] != 1) {
                break block45
               }
               $1_1 = HEAP32[263910];
               $0_1 = $9_1;
               HEAP32[$0_1 + 40 >> 2] = 10;
               HEAP32[$0_1 + 44 >> 2] = 8;
               HEAP32[$0_1 + 32 >> 2] = 9;
               HEAP32[$0_1 + 36 >> 2] = 13;
               $4_1 = HEAP32[($0_1 + 32 | 0) + ($18_1 << 2) >> 2];
               if ($4_1) {
                $1_1 = ($1_1 >>> 0) % ($4_1 >>> 0) | 0 ? 0 : 2;
                break block9;
               }
               $53(1052092, 115, 1049024);
               wasm2js_trap();
              }
              if (($1_1 | 0) == 7 & ($12_1 & 255) != 2) {
               break block45
              }
              $10_1 = HEAPF64[$3_1 + 312 >> 3];
              break block61;
             }
             $0_1 = $3_1;
             HEAP32[$0_1 + 304 >> 2] = 0;
             HEAP32[$0_1 + 308 >> 2] = 0;
             HEAPF64[$0_1 + 312 >> 3] = $10_1;
             break block61;
            }
            $1_1 = $37_1;
            if ($41_1 >>> 0 > $1_1 >>> 0) {
             break block62
            }
            HEAPF64[$3_1 + 312 >> 3] = $10_1;
            $1_1 = 0;
            break block9;
           }
           $1_1 = HEAP32[263911];
           $1_1 = $1_1 << 13 ^ $1_1;
           $1_1 = $1_1 >>> 17 ^ $1_1;
           $4_1 = $1_1 << 5 ^ $1_1;
           HEAP32[263911] = $4_1;
           $0_1 = $9_1;
           HEAP32[$0_1 + 56 >> 2] = 858993459;
           HEAP32[$0_1 + 60 >> 2] = 1070805811;
           HEAP32[$0_1 + 48 >> 2] = 1202590843;
           HEAP32[$0_1 + 52 >> 2] = 1069841121;
           HEAP32[$0_1 + 40 >> 2] = -343597384;
           HEAP32[$0_1 + 44 >> 2] = 1068415057;
           $1_1 = 8;
           if (!(HEAPF64[$16 >> 3] > +($4_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
            break block37
           }
           break block9;
          }
          $4_1 = $42_1;
          $1_1 = HEAPU32[263910] % 6 >>> 0 < 2 | (($1_1 | 0) == 4 ? (($4_1 | 0) == 1 ? 2130706432 : ($4_1 | 0) == 2 ? -2130706432 : 0) : 0);
          break block9;
         }
         block64 : {
          if (!($10_1 > 0.0)) {
           $0_1 = !$26_1 | ($22 - 15 & 255) >>> 0 < 2;
           break block64;
          }
          $0_1 = 1;
         }
         $22 = $0_1;
         block92 : {
          block90 : {
           block65 : {
            if (!($32_1 <= 0.0)) {
             break block65
            }
            $5_1 = HEAP32[263911];
            $5_1 = $5_1 << 13 ^ $5_1;
            $5_1 = $5_1 >>> 17 ^ $5_1;
            $6_1 = $5_1 << 5 ^ $5_1;
            $5_1 = $6_1 << 13 ^ $6_1;
            $5_1 = $5_1 >>> 17 ^ $5_1;
            $25_1 = $5_1 << 5 ^ $5_1;
            $5_1 = $25_1 << 13 ^ $25_1;
            $5_1 = $5_1 >>> 17 ^ $5_1;
            $28_1 = $5_1 << 5 ^ $5_1;
            $5_1 = $28_1 << 13 ^ $28_1;
            $5_1 = $5_1 >>> 17 ^ $5_1;
            $5_1 = $5_1 << 5 ^ $5_1;
            HEAP32[263911] = $5_1;
            $11_1 = +($5_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
            $14_1 = +($25_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
            $32_1 = +($6_1 >>> 8 >>> 0);
            $10_1 = +($28_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
            block69 : {
             if (!($10_1 < .45)) {
              $10_1 = ($10_1 + -.45) / .55 * 5.0;
              $25_1 = $10_1 >= 0.0;
              $0_1 = $10_1 > 255.0 ? 255 : $25_1 ? ($10_1 < 4294967296.0 & $10_1 >= 0.0 ? ~~$10_1 >>> 0 : 0) : 0;
              break block69;
             }
             HEAP8[$9_1 + 36 | 0] = 1;
             HEAP8[$9_1 + 34 | 0] = 1;
             HEAP8[$9_1 + 32 | 0] = 1;
             HEAP8[$9_1 + 33 | 0] = 2;
             HEAP8[$9_1 + 35 | 0] = $14_1 > .5 ? 3 : 4;
             $0_1 = HEAPU8[$9_1 + 32 + ($30_1 >>> 0) % 5 | 0];
            }
            HEAP8[$3_1 + 421 | 0] = $0_1;
            HEAP8[$3_1 + 422 | 0] = $14_1 > .45;
            HEAP8[$9_1 + 24 | 0] = 0;
            HEAP8[$9_1 + 25 | 0] = 1;
            HEAP8[$9_1 + 26 | 0] = 1;
            HEAP8[$9_1 + 27 | 0] = 2;
            $18_1 = HEAPU8[$18_1 + ($9_1 + 24 | 0) | 0];
            $0_1 = $9_1;
            HEAP32[$0_1 + 56 >> 2] = 0;
            HEAP32[$0_1 + 60 >> 2] = 1074266112;
            HEAP32[$0_1 + 48 >> 2] = -1717986918;
            HEAP32[$0_1 + 52 >> 2] = 1073846681;
            HEAP32[$0_1 + 40 >> 2] = -1717986918;
            HEAP32[$0_1 + 44 >> 2] = 1073322393;
            $10_1 = $11_1 * HEAPF64[$16 >> 3];
            $6_1 = $10_1 >= 0.0;
            $11_1 = $32_1 * 5.9604644775390625e-08;
            HEAP8[$3_1 + 427 | 0] = $18_1 + ($10_1 > 255.0 ? 255 : $6_1 ? ($10_1 < 4294967296.0 & $10_1 >= 0.0 ? ~~$10_1 >>> 0 : 0) : 0);
            block73 : {
             block72 : {
              if (!(($22 ^ 1) & $40_1 >= 1.0e3)) {
               break block72
              }
              if (!($2_1 * .22 + .22 > $11_1)) {
               break block72
              }
              $37_1 = 0;
              block : {
               if (!(HEAPF64[Math_imul($4_1, 448) + 1053304 >> 3] >= 1.0e3)) {
                break block
               }
               if (HEAP32[263920] != 1) {
                break block
               }
               if (HEAPU8[1055768]) {
                break block
               }
               $37_1 = 1;
               $0_1 = HEAPU8[Math_imul($4_1 ^ 1, 448) + 1053616 | 0];
               if ($0_1 >>> 0 > 23) {
                break block
               }
               $37_1 = 4833278 >>> $0_1 | 0;
              }
              if (!($37_1 & 1)) {
               break block72
              }
              $12_1 = 7;
              break block73;
             }
             $12_1 = 8;
             if ($8_1 > 60.0) {
              break block73
             }
             block77 : {
              block76 : {
               if (!($8_1 > 17.0)) {
                if (!($11_1 < .38)) {
                 break block76
                }
                $12_1 = 1;
                break block73;
               }
               if (!($11_1 < .26)) {
                break block77
               }
               $12_1 = 1;
               break block73;
              }
              $12_1 = 3;
              if ($11_1 < .56) {
               break block73
              }
              $12_1 = 5;
              if ($11_1 < .8) {
               break block73
              }
              $12_1 = $11_1 < .92 ? 6 : 2;
              break block73;
             }
             $12_1 = 2;
             if ($11_1 < .46) {
              break block73
             }
             $12_1 = 3;
             if ($11_1 < .6) {
              break block73
             }
             $12_1 = $23_1 > 400.0 ? ($11_1 < .68 ? 4 : 5) : 5;
            }
            $0_1 = $3_1;
            HEAP32[$0_1 + 352 >> 2] = 0;
            HEAP32[$0_1 + 356 >> 2] = 0;
            HEAP8[$0_1 + 420 | 0] = $12_1;
            HEAP32[$0_1 + 304 >> 2] = 0;
            HEAP32[$0_1 + 308 >> 2] = 0;
            $10_1 = ($2_1 * -.2 + 1.35) * ($14_1 * 46.0) + 30.0;
            HEAPF64[$0_1 + 344 >> 3] = $10_1;
            $5_1 = $5_1 ^ $5_1 << 13;
            $5_1 = $5_1 >>> 17 ^ $5_1;
            $5_1 = $5_1 << 5 ^ $5_1;
            HEAP32[263911] = $5_1;
            block82 : {
             if (($12_1 | 0) == 7 | $22) {
              break block82
             }
             if (!($2_1 * .08 + .1 > +($5_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
              break block82
             }
             block88 : {
              block87 : {
               block86 : {
                switch ($30_1 | 0) {
                case 0:
                 if (!($8_1 < 60.0)) {
                  break block82
                 }
                 if ($8_1 > 3.0) {
                  break block87
                 }
                 break block82;
                case 1:
                 if (!($8_1 < 40.0)) {
                  break block82
                 }
                 $12_1 = 3;
                 break block88;
                case 2:
                 if (!($38_1 <= 0.0)) {
                  break block82
                 }
                 if (!($23_1 > 420.0)) {
                  break block82
                 }
                 if (!($8_1 > 7.0)) {
                  break block82
                 }
                 if (!($8_1 < 60.0)) {
                  break block82
                 }
                 $12_1 = 4;
                 break block88;
                case 3:
                 break block86;
                default:
                 break block82;
                };
               }
               if (!($8_1 < 14.0)) {
                break block82
               }
              }
              $12_1 = 6;
             }
             HEAP8[$0_1 + 420 | 0] = $12_1;
            }
            if ($22 | ($1_1 | 0) != 1) {
             break block65
            }
            block89 : {
             switch ($12_1 - 1 | 0) {
             case 2:
             case 6:
              $31_1 = $31_1 * .5;
              break;
             case 0:
             case 3:
              break block89;
             default:
              break block90;
             };
            }
            HEAPF64[$3_1 + 304 >> 3] = $31_1;
            HEAPF64[$3_1 + 344 >> 3] = $10_1 + $31_1;
            $18_1 = HEAP32[264566];
            if ($18_1 >>> 0 > 63) {
             break block90
            }
            $5_1 = Math_imul($18_1, 80);
            $0_1 = $5_1;
            HEAP32[$0_1 + 1058312 >> 2] = 0;
            HEAP32[$0_1 + 1058316 >> 2] = 0;
            HEAPF64[$0_1 + 1058304 >> 3] = $19_1;
            HEAPF64[$0_1 + 1058296 >> 3] = $13;
            HEAPF64[$0_1 + 1058288 >> 3] = $15_1;
            HEAP32[$0_1 + 1058280 >> 2] = $21_1;
            HEAP32[$0_1 + 1058276 >> 2] = $4_1;
            HEAP32[$0_1 + 1058272 >> 2] = 38;
            HEAP32[$0_1 + 1058320 >> 2] = 0;
            HEAP32[$0_1 + 1058324 >> 2] = 0;
            HEAP32[$0_1 + 1058328 >> 2] = 0;
            HEAP32[$0_1 + 1058332 >> 2] = 0;
            HEAPF64[$0_1 + 1058344 >> 3] = $12_1 >>> 0;
            HEAPF64[$0_1 + 1058336 >> 3] = $31_1;
            HEAP32[264566] = $18_1 + 1;
            $4_1 = HEAP32[263955] + 1 | 0;
            HEAP32[$0_1 + 1058284 >> 2] = $4_1;
            HEAP32[263955] = $4_1;
            break block90;
           }
           if (($1_1 | 0) == 1) {
            break block90
           }
           $4_1 = 0;
           break block92;
          }
          $5_1 = 1054104;
          $18_1 = 1;
          block96 : {
           block95 : {
            while (1) {
             $4_1 = $5_1;
             $5_1 = $4_1 - -64 | 0;
             block94 : {
              block93 : {
               if (HEAPU8[$4_1 + 56 | 0] != 1) {
                break block93
               }
               if (HEAPU8[$4_1 + 57 | 0] != ($21_1 | 0)) {
                break block93
               }
               $10_1 = HEAPF64[$4_1 >> 3] - $15_1;
               $11_1 = $10_1 * $10_1;
               $10_1 = HEAPF64[$4_1 + 8 >> 3] - $13;
               $11_1 = $11_1 + $10_1 * $10_1;
               $10_1 = HEAPF64[$4_1 + 16 >> 3] - $19_1;
               if (Math_sqrt($11_1 + $10_1 * $10_1) < 34.0) {
                break block94
               }
              }
              if (($5_1 | 0) == 1055640) {
               break block95
              }
              continue;
             }
             $18_1 = 0;
             if (($5_1 | 0) != 1055640) {
              continue
             }
             break;
            };
            if ($7 <= 0.0) {
             break block96
            }
            $4_1 = 1;
            break block92;
           }
           $4_1 = 1;
           if (($18_1 | $7 <= 0.0 ^ -1) & 1) {
            break block92
           }
          }
          $4_1 = HEAP32[263911];
          $4_1 = $4_1 << 13 ^ $4_1;
          $4_1 = $4_1 >>> 17 ^ $4_1;
          $4_1 = $4_1 << 5 ^ $4_1;
          HEAP32[263911] = $4_1;
          $7 = +($4_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
          $4_1 = 1;
          block98 : {
           if (($30_1 | 0) == 4) {
            $2_1 = $2_1 * .05 + .05;
            break block98;
           }
           $0_1 = $9_1;
           HEAP32[$0_1 + 56 >> 2] = 515396076;
           HEAP32[$0_1 + 60 >> 2] = 1068624773;
           HEAP32[$0_1 + 48 >> 2] = -343597384;
           HEAP32[$0_1 + 52 >> 2] = 1067366481;
           HEAP32[$0_1 + 40 >> 2] = -755914244;
           HEAP32[$0_1 + 44 >> 2] = 1065378381;
           $2_1 = HEAPF64[$16 >> 3];
          }
          if (!($2_1 > $7)) {
           break block92
          }
          $0_1 = $3_1;
          HEAP32[$0_1 + 360 >> 2] = 0;
          HEAP32[$0_1 + 364 >> 2] = 1077411840;
         }
         block99 : {
          $5_1 = $4_1 ^ 1;
          if ($5_1 | (!($8_1 < 40.0) | (!($17_1 > 12.0) | ($26_1 | 0) != 4)) | $22) {
           break block99
          }
          $21_1 = HEAP32[263911];
          $21_1 = $21_1 << 13 ^ $21_1;
          $21_1 = $21_1 >>> 17 ^ $21_1;
          $21_1 = $21_1 << 5 ^ $21_1;
          HEAP32[263911] = $21_1;
          $0_1 = $9_1;
          HEAP32[$0_1 + 56 >> 2] = 515396076;
          HEAP32[$0_1 + 60 >> 2] = 1067576197;
          HEAP32[$0_1 + 48 >> 2] = -1133871366;
          HEAP32[$0_1 + 52 >> 2] = 1065915252;
          HEAP32[$0_1 + 40 >> 2] = -1133871366;
          HEAP32[$0_1 + 44 >> 2] = 1063818100;
          if (!(HEAPF64[$16 >> 3] > +($21_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
           break block99
          }
          $0_1 = $3_1;
          HEAP32[$0_1 + 344 >> 2] = 0;
          HEAP32[$0_1 + 348 >> 2] = 1078198272;
          HEAP8[$0_1 + 420 | 0] = 1;
          HEAP32[$0_1 + 304 >> 2] = 0;
          HEAP32[$0_1 + 308 >> 2] = 0;
          $1_1 = $8_1 > 5.0 ? 2130706436 : 2130706433;
          break block9;
         }
         block100 : {
          $21_1 = $23_1 > 200.0;
          if (!$21_1) {
           break block100
          }
          if (!($8_1 < 60.0)) {
           break block100
          }
          if (!($8_1 > 7.0)) {
           break block100
          }
          if ($5_1 | ($26_1 | 0) != 7 | $22) {
           break block100
          }
          $18_1 = HEAP32[263911];
          $18_1 = $18_1 << 13 ^ $18_1;
          $18_1 = $18_1 >>> 17 ^ $18_1;
          $18_1 = $18_1 << 5 ^ $18_1;
          HEAP32[263911] = $18_1;
          $0_1 = $9_1;
          HEAP32[$0_1 + 56 >> 2] = 1202590843;
          HEAP32[$0_1 + 60 >> 2] = 1067743969;
          HEAP32[$0_1 + 48 >> 2] = -755914244;
          HEAP32[$0_1 + 52 >> 2] = 1066426957;
          HEAP32[$0_1 + 40 >> 2] = -755914244;
          HEAP32[$0_1 + 44 >> 2] = 1064329805;
          if (!(HEAPF64[$16 >> 3] > +($18_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
           break block100
          }
          $0_1 = $3_1;
          HEAP32[$0_1 + 344 >> 2] = 0;
          HEAP32[$0_1 + 348 >> 2] = 1078198272;
          HEAP8[$0_1 + 420 | 0] = 1;
          HEAP32[$0_1 + 304 >> 2] = 0;
          HEAP32[$0_1 + 308 >> 2] = 0;
          $1_1 = 2130706436;
          break block9;
         }
         block101 : {
          if (!$21_1) {
           break block101
          }
          if ($5_1 | (!($8_1 < 3.8) | (!($17_1 > 50.0) | ($26_1 | 0) != 11)) | $22) {
           break block101
          }
          $5_1 = HEAP32[263911];
          $5_1 = $5_1 << 13 ^ $5_1;
          $5_1 = $5_1 >>> 17 ^ $5_1;
          $5_1 = $5_1 << 5 ^ $5_1;
          HEAP32[263911] = $5_1;
          $0_1 = $9_1;
          HEAP32[$0_1 + 56 >> 2] = -343597384;
          HEAP32[$0_1 + 60 >> 2] = 1067366481;
          HEAP32[$0_1 + 48 >> 2] = 1202590843;
          HEAP32[$0_1 + 52 >> 2] = 1065646817;
          HEAP32[$0_1 + 40 >> 2] = -1133871366;
          HEAP32[$0_1 + 44 >> 2] = 1063818100;
          if (!(HEAPF64[$16 >> 3] > +($5_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
           break block101
          }
          $1_1 = ($35_1 | 0) == 1 ? 2134835204 : 2143354884;
          break block9;
         }
         $17_1 = ($35_1 | 0) == 1 ? 1.0 : -1.0;
         block116 : {
          if (!$22) {
           block103 : {
            $2_1 = HEAPF64[$3_1 + 304 >> 3];
            if (!($2_1 > 0.0)) {
             break block103
            }
            $2_1 = $2_1 - $20_1;
            HEAPF64[$3_1 + 304 >> 3] = $2_1;
            if (!($2_1 > 0.0)) {
             break block103
            }
            $1_1 = $8_1 > 26.0 ? 1694498816 : 0;
            break block9;
           }
           $5_1 = 0;
           $2_1 = 0.0;
           $7 = 0.0;
           block115 : {
            block114 : {
             block111 : {
              switch (($12_1 & 255) - 1 | 0) {
              case 0:
               if ($8_1 < 34.0) {
                $0_1 = HEAPU32[263910] % 14 >>> 0 < 3
               } else {
                $0_1 = 0
               }
               $5_1 = $0_1 & $4_1;
               $2_1 = 1.0;
               break block116;
              case 1:
               $7 = $17_1 * .7;
               switch ($1_1 - 1 | 0) {
               case 0:
               case 6:
                break block114;
               default:
                break block116;
               };
              case 2:
               $5_1 = $4_1;
               break block116;
              case 3:
               if ($4_1) {
                break block115
               }
               break block116;
              case 4:
               $2_1 = .35;
               $7 = $17_1;
               break block116;
              case 5:
               $7 = $30_1 ? $17_1 : 0.0;
               $2_1 = $30_1 ? -.4 : 1.0;
               if (!$4_1) {
                break block116
               }
               $5_1 = HEAPU32[263910] % 40 | 0 ? 0 : 4;
               break block116;
              case 6:
               $5_1 = 16;
               break block116;
              case 7:
               break block111;
              default:
               break block116;
              };
             }
             $2_1 = 1.0;
             if (!($4_1 & $8_1 > 90.0)) {
              break block116
             }
             $5_1 = HEAPU32[263910] % 50 | 0 ? 0 : 4;
             break block116;
            }
            $5_1 = (HEAP32[263910] & 15) >>> 0 < 5 ? 2 : 0;
            break block116;
           }
           $5_1 = 2;
           if (($30_1 | 0) != 2) {
            break block116
           }
           $0_1 = $3_1;
           HEAP32[$0_1 + 320 >> 2] = 0;
           HEAP32[$0_1 + 324 >> 2] = 1082351616;
           break block116;
          }
          $0_1 = $3_1;
          HEAP32[$0_1 + 304 >> 2] = 0;
          HEAP32[$0_1 + 308 >> 2] = 0;
          $2_1 = $17_1 * .55;
          $2_1 = $2_1 != $2_1 ? -1.0 : $2_1;
          $2_1 = Math_min($2_1 > -1.0 ? $2_1 : -1.0, 1.0) * 127.0;
          $1_1 = $2_1 >= -2147483648.0;
          $1_1 = ($2_1 == $2_1 ? ($2_1 > 2147483647.0 ? 2147483647 : $1_1 ? (Math_abs($2_1) < 2147483648.0 ? ~~$2_1 : -2147483648) : -2147483648) : 0) << 16 & 16711680 | ($8_1 < 9.0 ? -1157627904 : $8_1 > 24.0 ? 1157627904 : 0);
          break block9;
         }
         $2_1 = $2_1 != $2_1 ? -1.0 : $2_1;
         $2_1 = Math_min($2_1 > -1.0 ? $2_1 : -1.0, 1.0) * 127.0;
         $1_1 = $2_1 >= -2147483648.0;
         $1_1 = ($2_1 == $2_1 ? ($2_1 > 2147483647.0 ? 2147483647 : $1_1 ? (Math_abs($2_1) < 2147483648.0 ? ~~$2_1 : -2147483648) : -2147483648) : 0) << 24;
         $2_1 = $7 != $7 ? -1.0 : $7;
         $2_1 = Math_min($2_1 > -1.0 ? $2_1 : -1.0, 1.0) * 127.0;
         $4_1 = $2_1 >= -2147483648.0;
         $1_1 = $1_1 | (($2_1 == $2_1 ? ($2_1 > 2147483647.0 ? 2147483647 : $4_1 ? (Math_abs($2_1) < 2147483648.0 ? ~~$2_1 : -2147483648) : -2147483648) : 0) << 16 & 16711680 | $5_1);
         break block9;
        }
        $1_1 = $17_1 > 24.0 ? ($8_1 > 14.0 ? 1476395008 : 0) : 0;
        break block9;
       }
       block125 : {
        if (!(($34_1 & 255) == 1 & $14_1 > 14.0)) {
         if ($14_1 > 12.0) {
          break block125
         }
         $1_1 = 0;
         break block9;
        }
        $1_1 = HEAP32[263911];
        $1_1 = $1_1 << 13 ^ $1_1;
        $1_1 = $1_1 >>> 17 ^ $1_1;
        $1_1 = $1_1 << 5 ^ $1_1;
        HEAP32[263911] = $1_1;
        $0_1 = $9_1;
        HEAP32[$0_1 + 56 >> 2] = -343597384;
        HEAP32[$0_1 + 60 >> 2] = 1067366481;
        HEAP32[$0_1 + 48 >> 2] = 824633721;
        HEAP32[$0_1 + 52 >> 2] = 1066183688;
        HEAP32[$0_1 + 40 >> 2] = -1133871366;
        HEAP32[$0_1 + 44 >> 2] = 1064866676;
        $1_1 = HEAPF64[$16 >> 3] > +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08 ? 8 : 0;
        break block9;
       }
       $1_1 = 0;
       if ($34_1 & 255) {
        break block9
       }
       $1_1 = HEAP32[263911];
       $1_1 = $1_1 << 13 ^ $1_1;
       $1_1 = $1_1 >>> 17 ^ $1_1;
       $1_1 = $1_1 << 5 ^ $1_1;
       HEAP32[263911] = $1_1;
       $0_1 = $9_1;
       HEAP32[$0_1 + 56 >> 2] = -1717986918;
       HEAP32[$0_1 + 60 >> 2] = 1068079513;
       HEAP32[$0_1 + 48 >> 2] = 1202590843;
       HEAP32[$0_1 + 52 >> 2] = 1066695393;
       HEAP32[$0_1 + 40 >> 2] = 1202590843;
       HEAP32[$0_1 + 44 >> 2] = 1064598241;
       $1_1 = HEAPF64[$16 >> 3] > +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08 ? 8 : 0;
       break block9;
      }
      HEAPF64[$3_1 + 360 >> 3] = $2_1 - $20_1;
      $0_1 = $9_1;
      HEAP32[$0_1 + 40 >> 2] = 3;
      HEAP32[$0_1 + 44 >> 2] = 4;
      HEAP32[$0_1 + 32 >> 2] = 0;
      HEAP32[$0_1 + 36 >> 2] = 2;
      if (HEAPU32[($0_1 + 32 | 0) + ($18_1 << 2) >> 2] > $25_1 >>> 0) {
       $1_1 = 8;
       break block9;
      }
      $0_1 = $3_1;
      HEAP32[$0_1 + 360 >> 2] = 0;
      HEAP32[$0_1 + 364 >> 2] = -1069088768;
      HEAP8[$0_1 + 431 | 0] = 0;
      $1_1 = HEAP32[263911];
      $1_1 = $1_1 << 13 ^ $1_1;
      $1_1 = $1_1 >>> 17 ^ $1_1;
      $1_1 = $1_1 << 5 ^ $1_1;
      $4_1 = $1_1 << 13 ^ $1_1;
      $4_1 = $4_1 >>> 17 ^ $4_1;
      $4_1 = $4_1 << 5 ^ $4_1;
      HEAP32[263911] = $4_1;
      $0_1 = $9_1;
      HEAP32[$0_1 + 56 >> 2] = 171798692;
      HEAP32[$0_1 + 60 >> 2] = 1071686615;
      HEAP32[$0_1 + 48 >> 2] = 1546188227;
      HEAP32[$0_1 + 52 >> 2] = 1070973583;
      HEAP32[$0_1 + 40 >> 2] = -343597384;
      HEAP32[$0_1 + 44 >> 2] = 1069463633;
      HEAP32[$0_1 + 32 >> 2] = 0;
      HEAP32[$0_1 + 36 >> 2] = 0;
      $2_1 = +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
      if (!($2_1 < HEAPF64[$16 >> 3])) {
       HEAP32[$0_1 + 56 >> 2] = -858993459;
       HEAP32[$0_1 + 60 >> 2] = 1072483532;
       HEAP32[$0_1 + 48 >> 2] = 2061584302;
       HEAP32[$0_1 + 52 >> 2] = 1072147988;
       HEAP32[$0_1 + 40 >> 2] = -1717986918;
       HEAP32[$0_1 + 44 >> 2] = 1071225241;
       $1_1 = HEAPF64[$16 >> 3] > $2_1 ? (+($4_1 >>> 8 >>> 0) * 5.9604644775390625e-08 < .5 ? -1048641532 : -1048510460) : 0;
       break block9;
      }
      $1_1 = 1;
     }
     HEAP32[$3_1 + 440 >> 2] = $1_1;
     $4_1 = 1;
     $3_1 = $27 & 1;
     $16 = $9_1 + 16 | 0;
     $27 = 0;
     if ($3_1) {
      continue
     }
     break;
    };
    break block128;
   }
   HEAP32[263524] = 0;
   HEAP32[263412] = 0;
  }
  $2_1 = HEAPF64[131978];
  if ($2_1 > 0.0) {
   HEAPF64[131978] = $2_1 - $20_1
  }
  $1_1 = HEAPU8[1053633];
  $5_1 = HEAPU8[1053617];
  $4_1 = HEAPU8[1053616];
  $17_1 = HEAPF64[131688];
  $7 = HEAPF64[131653];
  $8_1 = HEAPF64[131651];
  $3_1 = 3;
  $2_1 = HEAPF64[131652];
  block130 : {
   if ($2_1 > 4.0e4) {
    break block130
   }
   $3_1 = 2;
   if ($2_1 > 1500.0) {
    break block130
   }
   if ($2_1 - $2($8_1, $7) > 130.0) {
    break block130
   }
   $3_1 = $3($8_1, $7) & 255;
   $3_1 = ($3_1 | 0) == 2 ? 1 : ($3_1 | 0) == 1 ? 4 : 0;
  }
  block133 : {
   block132 : {
    block131 : {
     if (($1_1 & 255) == ($3_1 | 0)) {
      break block131
     }
     switch ($4_1 - 18 | 0) {
     case 0:
     case 5:
      break block131;
     default:
      break block132;
     };
    }
    HEAP32[263376] = 0;
    HEAP32[263377] = 0;
    break block133;
   }
   HEAPF64[131688] = $20_1 + HEAPF64[131688];
   if (!($17_1 > 24.0) & ($1_1 & 255) != 9) {
    break block133
   }
   block140 : {
    block138 : {
     switch ($5_1 | 0) {
     default:
      $5_1 = ($3_1 | 0) != 4 ? 2 : 0;
      break block140;
     case 0:
      $5_1 = ($3_1 | 0) == 2;
      break block140;
     case 1:
      $5_1 = !$3_1;
      break block140;
     case 2:
      $5_1 = ($3_1 | 0) == 3;
      break block140;
     case 3:
      break block138;
     };
    }
    $5_1 = ($3_1 | 0) == 1;
   }
   HEAP32[263376] = 0;
   HEAP32[263377] = 0;
   HEAP8[1053633] = $3_1;
   block141 : {
    if (($4_1 | 0) == 20) {
     break block141
    }
    if (($1_1 & 255) == 9) {
     break block141
    }
    if (!$5_1) {
     break block141
    }
    if (HEAP32[263920] != 1) {
     break block141
    }
    $4_1 = HEAP32[264566];
    if ($4_1 >>> 0 > 63) {
     break block141
    }
    $1_1 = Math_imul($4_1, 80);
    $0_1 = $1_1;
    HEAP32[$0_1 + 1058312 >> 2] = 0;
    HEAP32[$0_1 + 1058316 >> 2] = 0;
    HEAPF64[$0_1 + 1058304 >> 3] = $7;
    HEAPF64[$0_1 + 1058296 >> 3] = $2_1;
    HEAPF64[$0_1 + 1058288 >> 3] = $8_1;
    HEAP32[$0_1 + 1058280 >> 2] = 1;
    HEAP32[$0_1 + 1058272 >> 2] = 31;
    HEAP32[$0_1 + 1058276 >> 2] = 0;
    HEAP32[$0_1 + 1058320 >> 2] = 0;
    HEAP32[$0_1 + 1058324 >> 2] = 0;
    HEAP32[$0_1 + 1058328 >> 2] = 0;
    HEAP32[$0_1 + 1058332 >> 2] = 0;
    HEAPF64[$0_1 + 1058344 >> 3] = $5_1 >>> 0;
    HEAPF64[$0_1 + 1058336 >> 3] = $3_1 >>> 0;
    HEAP32[264566] = $4_1 + 1;
    $3_1 = HEAP32[263955] + 1 | 0;
    HEAP32[$0_1 + 1058284 >> 2] = $3_1;
    HEAP32[263955] = $3_1;
   }
   HEAP8[1053632] = $5_1;
  }
  $2_1 = HEAPF64[131979];
  if ($2_1 > 0.0) {
   HEAPF64[131979] = $2_1 - $20_1
  }
  $1_1 = HEAPU8[1054081];
  $5_1 = HEAPU8[1054065];
  $4_1 = HEAPU8[1054064];
  $17_1 = HEAPF64[131744];
  $7 = HEAPF64[131709];
  $8_1 = HEAPF64[131707];
  $3_1 = 3;
  $2_1 = HEAPF64[131708];
  block143 : {
   if ($2_1 > 4.0e4) {
    break block143
   }
   $3_1 = 2;
   if ($2_1 > 1500.0) {
    break block143
   }
   if ($2_1 - $2($8_1, $7) > 130.0) {
    break block143
   }
   $3_1 = $3($8_1, $7) & 255;
   $3_1 = ($3_1 | 0) == 2 ? 1 : ($3_1 | 0) == 1 ? 4 : 0;
  }
  block147 : {
   block144 : {
    if (($1_1 & 255) == ($3_1 | 0)) {
     break block144
    }
    block145 : {
     switch ($4_1 - 18 | 0) {
     case 0:
     case 5:
      break block144;
     default:
      break block145;
     };
    }
    HEAPF64[131744] = $20_1 + HEAPF64[131744];
    if (!($17_1 > 24.0) & ($1_1 & 255) != 9) {
     break block147
    }
    block153 : {
     block152 : {
      switch ($5_1 | 0) {
      case 3:
       $5_1 = ($3_1 | 0) == 1;
       break block153;
      case 2:
       $5_1 = ($3_1 | 0) == 3;
       break block153;
      case 1:
       $5_1 = !$3_1;
       break block153;
      case 0:
       $5_1 = ($3_1 | 0) == 2;
       break block153;
      default:
       break block152;
      };
     }
     $5_1 = ($3_1 | 0) != 4 ? 2 : 0;
    }
    HEAP32[263488] = 0;
    HEAP32[263489] = 0;
    HEAP8[1054081] = $3_1;
    block154 : {
     if (($4_1 | 0) == 20) {
      break block154
     }
     if (($1_1 & 255) == 9) {
      break block154
     }
     if (!$5_1) {
      break block154
     }
     if (HEAP32[263920] != 1) {
      break block154
     }
     $4_1 = HEAP32[264566];
     if ($4_1 >>> 0 > 63) {
      break block154
     }
     $1_1 = Math_imul($4_1, 80);
     $0_1 = $1_1;
     HEAP32[$0_1 + 1058312 >> 2] = 0;
     HEAP32[$0_1 + 1058316 >> 2] = 0;
     HEAPF64[$0_1 + 1058304 >> 3] = $7;
     HEAPF64[$0_1 + 1058296 >> 3] = $2_1;
     HEAPF64[$0_1 + 1058288 >> 3] = $8_1;
     HEAP32[$0_1 + 1058280 >> 2] = 0;
     HEAP32[$0_1 + 1058272 >> 2] = 31;
     HEAP32[$0_1 + 1058276 >> 2] = 1;
     HEAP32[$0_1 + 1058320 >> 2] = 0;
     HEAP32[$0_1 + 1058324 >> 2] = 0;
     HEAP32[$0_1 + 1058328 >> 2] = 0;
     HEAP32[$0_1 + 1058332 >> 2] = 0;
     HEAPF64[$0_1 + 1058344 >> 3] = $5_1 >>> 0;
     HEAPF64[$0_1 + 1058336 >> 3] = $3_1 >>> 0;
     HEAP32[264566] = $4_1 + 1;
     $3_1 = HEAP32[263955] + 1 | 0;
     HEAP32[$0_1 + 1058284 >> 2] = $3_1;
     HEAP32[263955] = $3_1;
    }
    HEAP8[1054080] = $5_1;
    break block147;
   }
   HEAP32[263488] = 0;
   HEAP32[263489] = 0;
  }
  block155 : {
   if (HEAP32[263920] != 1) {
    break block155
   }
   if (HEAPU8[1055768]) {
    break block155
   }
   HEAPF64[131993] = $20_1 + HEAPF64[131993];
  }
  $2_1 = HEAPF64[131690];
  block156 : {
   if (!($2_1 > 0.0)) {
    break block156
   }
   block157 : {
    switch (HEAPU8[1053616] - 1 | 0) {
    case 0:
    case 10:
     break block157;
    default:
     break block156;
    };
   }
   HEAPF64[131690] = $2_1 - $20_1;
  }
  $2_1 = HEAPF64[131691];
  if ($2_1 > 0.0) {
   HEAPF64[131691] = $2_1 - $20_1
  }
  $2_1 = HEAPF64[131746];
  block159 : {
   if (!($2_1 > 0.0)) {
    break block159
   }
   block160 : {
    switch (HEAPU8[1054064] - 1 | 0) {
    case 0:
    case 10:
     break block160;
    default:
     break block159;
    };
   }
   HEAPF64[131746] = $2_1 - $20_1;
  }
  $17_1 = $20_1 * .016666666666666666;
  $2_1 = HEAPF64[131747];
  if ($2_1 > 0.0) {
   HEAPF64[131747] = $2_1 - $20_1
  }
  $3_1 = HEAP32[263910] & 1;
  $24($3_1, $17_1, $20_1);
  $24($3_1 ^ 1, $17_1, $20_1);
  $38_1 = $20_1 * .1;
  $3_1 = -1536;
  block181 : {
   while (1) {
    block163 : {
     $16 = $3_1 + 1055696 | 0;
     $4_1 = HEAPU8[$16 | 0];
     block162 : {
      if (!$4_1) {
       break block162
      }
      $21_1 = $3_1 + 1055697 | 0;
      $22 = HEAPU8[$21_1 | 0];
      $27 = 1 - $22 | 0;
      if ($27 >>> 0 > 1) {
       break block163
      }
      $5_1 = $3_1 + 1055698 | 0;
      $0_1 = $5_1;
      HEAP32[$9_1 + 24 >> 2] = HEAPU16[$0_1 >> 1] | HEAPU16[$0_1 + 2 >> 1] << 16;
      HEAP16[$9_1 + 28 >> 1] = HEAPU16[$3_1 + 1055702 >> 1];
      $39_1 = 0.0;
      $18_1 = $3_1 + 1055664 | 0;
      $7 = HEAPF64[$18_1 >> 3];
      $6_1 = $3_1 + 1055672 | 0;
      $8_1 = HEAPF64[$6_1 >> 3];
      $26_1 = $3_1 + 1055680 | 0;
      $2_1 = HEAPF64[$26_1 >> 3];
      $14_1 = $7 * $7 + $8_1 * $8_1 + $2_1 * $2_1;
      $25_1 = $3_1 + 1055688 | 0;
      $10_1 = HEAPF64[$25_1 >> 3];
      $40_1 = 1.0;
      $29_1 = 0.0;
      $1_1 = Math_imul($27, 448);
      $28_1 = $3_1 + 1055640 | 0;
      $23_1 = HEAPF64[$28_1 >> 3];
      $19_1 = HEAPF64[$1_1 + 1053208 >> 3] + 0.0 - $23_1;
      $36_1 = $3_1 + 1055648 | 0;
      $32_1 = HEAPF64[$36_1 >> 3];
      $15_1 = HEAPF64[$1_1 + 1053216 >> 3] + 1.1 - $32_1;
      $34_1 = $3_1 + 1055656 | 0;
      $31_1 = HEAPF64[$34_1 >> 3];
      $13 = HEAPF64[$1_1 + 1053224 >> 3] + 0.0 - $31_1;
      $11_1 = Math_sqrt($19_1 * $19_1 + $15_1 * $15_1 + $13 * $13);
      if ($11_1 > 1.0e-09) {
       $29_1 = 1.0 / $11_1;
       $40_1 = $13 * $29_1;
       $39_1 = $15_1 * $29_1;
       $29_1 = $19_1 * $29_1;
      }
      $13 = Math_sqrt($14_1);
      $1_1 = $1_1 + 1053208 | 0;
      block165 : {
       if (!($10_1 > 90.0)) {
        break block165
       }
       if (HEAPU8[$1_1 + 408 | 0] == 10) {
        break block165
       }
       $19_1 = 1.0;
       $33_1 = 0.0;
       $15_1 = 0.0;
       $14_1 = 0.0;
       if ($13 > 1.0e-09) {
        $15_1 = 1.0 / $13;
        $19_1 = $2_1 * $15_1;
        $14_1 = $8_1 * $15_1;
        $15_1 = $7 * $15_1;
       }
       $7 = 0.0;
       $2_1 = $13;
       $8_1 = $15_1 + $38_1 * ($29_1 - $15_1);
       $15_1 = $14_1 + $38_1 * ($39_1 - $14_1);
       $19_1 = $19_1 + $38_1 * ($40_1 - $19_1);
       $14_1 = Math_sqrt($8_1 * $8_1 + $15_1 * $15_1 + $19_1 * $19_1);
       if ($14_1 > 1.0e-09) {
        $2_1 = 1.0 / $14_1;
        $7 = $15_1 * $2_1;
        $33_1 = $8_1 * $2_1;
        $2_1 = $13 * ($19_1 * $2_1);
       }
       $8_1 = $13 * $7;
       $7 = $13 * $33_1;
      }
      $19_1 = $23_1 + $17_1 * $7;
      $15_1 = $31_1 + $17_1 * $2_1;
      $14_1 = $2($19_1, $15_1);
      $23_1 = $32_1 + $17_1 * $8_1;
      $24_1 = $14_1 > $23_1;
      $14_1 = $24_1 ? $14_1 : $23_1;
      $10_1 = $10_1 - $20_1;
      block171 : {
       block170 : {
        block169 : {
         block168 : {
          if (!($17_1 * $13 + 1.7 > $11_1)) {
           break block168
          }
          if (!(HEAPF64[$1_1 + 112 >> 3] <= 0.0)) {
           break block168
          }
          $12_1 = HEAPU8[$1_1 + 408 | 0];
          switch ($12_1 - 14 | 0) {
          case 0:
          case 6:
           break block168;
          default:
           break block169;
          };
         }
         if ($10_1 <= 0.0 | $24_1) {
          break block170
         }
         HEAPF64[$9_1 + 48 >> 3] = $15_1;
         HEAPF64[$9_1 + 40 >> 3] = $14_1;
         HEAPF64[$9_1 + 32 >> 3] = $19_1;
         $6($9_1 + 8 | 0, $9_1 + 32 | 0, .2);
         if (HEAP32[$9_1 + 8 >> 2] != 1) {
          break block171
         }
         break block170;
        }
        $13 = Math_sqrt($2_1 * $2_1 + ($8_1 * $8_1 + $7 * $7));
        block173 : {
         if (!($13 > 1.0e-09)) {
          $13 = 1.0;
          $23_1 = 0.0;
          $11_1 = 0.0;
          break block173;
         }
         $11_1 = 1.0 / $13;
         $13 = $2_1 * $11_1;
         $23_1 = $8_1 * $11_1;
         $11_1 = $7 * $11_1;
        }
        block174 : {
         if (($12_1 | 0) != 11) {
          break block174
         }
         if (!(HEAPF64[$1_1 + 400 >> 3] <= 0.0)) {
          break block174
         }
         $12_1 = HEAPU8[$1_1 + 409 | 0];
         block175 : {
          $35_1 = HEAPF64[$1_1 + 256 >> 3] < 10.0;
          if ($35_1) {
           break block175
          }
          if (($12_1 & 255) == 4) {
           break block175
          }
          HEAPF64[$1_1 + 104 >> 3] = HEAPF64[$1_1 + 104 >> 3] + -30.0;
          $4_1 = HEAP32[264566];
          if ($4_1 >>> 0 > 63) {
           break block170
          }
          $1_1 = Math_imul($4_1, 80);
          $0_1 = $1_1;
          HEAP32[$0_1 + 1058344 >> 2] = 0;
          HEAP32[$0_1 + 1058348 >> 2] = 1073741824;
          HEAP32[$0_1 + 1058336 >> 2] = 0;
          HEAP32[$0_1 + 1058340 >> 2] = 1071644672;
          HEAPF64[$0_1 + 1058328 >> 3] = $13;
          HEAPF64[$0_1 + 1058320 >> 3] = $23_1;
          HEAPF64[$0_1 + 1058312 >> 3] = $11_1;
          HEAPF64[$0_1 + 1058304 >> 3] = $15_1;
          HEAPF64[$0_1 + 1058296 >> 3] = $14_1;
          HEAPF64[$0_1 + 1058288 >> 3] = $19_1;
          HEAP32[$0_1 + 1058280 >> 2] = $27;
          HEAP32[$0_1 + 1058276 >> 2] = $22;
          HEAP32[$0_1 + 1058272 >> 2] = 16;
          HEAP32[264566] = $4_1 + 1;
          $4_1 = HEAP32[263955] + 1 | 0;
          HEAP32[$0_1 + 1058284 >> 2] = $4_1;
          HEAP32[263955] = $4_1;
          break block170;
         }
         $24_1 = HEAP32[264566];
         block176 : {
          if (($35_1 ^ 1 | ($12_1 & 255) == 4) != 1) {
           break block176
          }
          if ($24_1 >>> 0 > 63) {
           break block176
          }
          $1_1 = Math_imul($24_1, 80);
          $0_1 = $1_1;
          HEAP32[$0_1 + 1058344 >> 2] = 0;
          HEAP32[$0_1 + 1058348 >> 2] = 0;
          HEAP32[$0_1 + 1058336 >> 2] = 0;
          HEAP32[$0_1 + 1058340 >> 2] = 1072693248;
          HEAPF64[$0_1 + 1058328 >> 3] = $13;
          HEAPF64[$0_1 + 1058320 >> 3] = $23_1;
          HEAPF64[$0_1 + 1058312 >> 3] = $11_1;
          HEAPF64[$0_1 + 1058304 >> 3] = $15_1;
          HEAPF64[$0_1 + 1058296 >> 3] = $14_1;
          HEAPF64[$0_1 + 1058288 >> 3] = $19_1;
          HEAP32[$0_1 + 1058280 >> 2] = $22;
          HEAP32[$0_1 + 1058276 >> 2] = $27;
          HEAP32[$0_1 + 1058272 >> 2] = 35;
          $24_1 = $24_1 + 1 | 0;
          HEAP32[264566] = $24_1;
          $12_1 = HEAP32[263955] + 1 | 0;
          HEAP32[$0_1 + 1058284 >> 2] = $12_1;
          HEAP32[263955] = $12_1;
         }
         $0_1 = HEAP32[$9_1 + 24 >> 2];
         HEAP16[$5_1 >> 1] = $0_1;
         HEAP16[$5_1 + 2 >> 1] = $0_1 >>> 16;
         HEAP16[$5_1 + 4 >> 1] = HEAPU16[$9_1 + 28 >> 1];
         HEAP8[$21_1 | 0] = $27;
         HEAP8[$16 | 0] = $4_1;
         $0_1 = $25_1;
         HEAP32[$0_1 >> 2] = 0;
         HEAP32[$0_1 + 4 >> 2] = 1080213504;
         HEAPF64[$26_1 >> 3] = $2_1 * -1.25;
         HEAPF64[$6_1 >> 3] = $8_1 * -1.25;
         HEAPF64[$18_1 >> 3] = $7 * -1.25;
         HEAPF64[$34_1 >> 3] = $15_1;
         HEAPF64[$36_1 >> 3] = $14_1;
         HEAPF64[$28_1 >> 3] = $19_1;
         if ($24_1 >>> 0 > 63) {
          break block162
         }
         $1_1 = Math_imul($24_1, 80);
         $0_1 = $1_1;
         HEAP32[$0_1 + 1058344 >> 2] = 0;
         HEAP32[$0_1 + 1058348 >> 2] = 1072693248;
         HEAP32[$0_1 + 1058336 >> 2] = 858993459;
         HEAP32[$0_1 + 1058340 >> 2] = 1070805811;
         HEAPF64[$0_1 + 1058328 >> 3] = $13;
         HEAPF64[$0_1 + 1058320 >> 3] = $23_1;
         HEAPF64[$0_1 + 1058312 >> 3] = $11_1;
         HEAPF64[$0_1 + 1058304 >> 3] = $15_1;
         HEAPF64[$0_1 + 1058296 >> 3] = $14_1;
         HEAPF64[$0_1 + 1058288 >> 3] = $19_1;
         HEAP32[$0_1 + 1058280 >> 2] = $22;
         HEAP32[$0_1 + 1058276 >> 2] = $27;
         HEAP32[$0_1 + 1058272 >> 2] = 17;
         HEAP32[264566] = $24_1 + 1;
         $4_1 = HEAP32[263955] + 1 | 0;
         HEAP32[$0_1 + 1058284 >> 2] = $4_1;
         HEAP32[263955] = $4_1;
         break block162;
        }
        $0_1 = $1_1;
        HEAP32[$0_1 + 264 >> 2] = 0;
        HEAP32[$0_1 + 268 >> 2] = 0;
        $15($22, $27, 19.0);
        block177 : {
         block178 : {
          $4_1 = HEAPU8[$0_1 + 408 | 0];
          switch ($4_1 - 4 | 0) {
          case 0:
          case 9:
           break block177;
          default:
           break block178;
          };
         }
         if (($4_1 & 254) == 8) {
          break block177
         }
         if (HEAPU8[$1_1 + 409 | 0] == 1 & ($4_1 - 5 & 255) >>> 0 < 2) {
          break block177
         }
         HEAP8[$1_1 + 415 | 0] = 0;
         HEAP32[$1_1 + 72 >> 2] = 0;
         HEAP32[$0_1 + 76 >> 2] = -1074790400;
         HEAP32[$0_1 + 64 >> 2] = 0;
         HEAP32[$0_1 + 68 >> 2] = 0;
         HEAP8[$0_1 + 408 | 0] = 13;
         HEAP32[$0_1 + 248 >> 2] = 0;
         HEAP32[$0_1 + 252 >> 2] = 0;
         HEAP8[$0_1 + 410 | 0] = 0;
         HEAP32[$0_1 + 144 >> 2] = 0;
         HEAP32[$0_1 + 148 >> 2] = 1076494336;
         HEAP8[$0_1 + 422 | 0] = HEAPU8[$0_1 + 422 | 0] ^ 1;
        }
        HEAP32[$1_1 + 272 >> 2] = 0;
        HEAP32[$0_1 + 276 >> 2] = 0;
        HEAPF64[$0_1 + 40 >> 3] = $13 * 6.0;
        HEAPF64[$0_1 + 32 >> 3] = $23_1 * 6.0;
        HEAPF64[$0_1 + 24 >> 3] = $11_1 * 6.0;
        if (!(HEAPF64[$0_1 + 80 >> 3] <= 0.0)) {
         break block170
        }
        $21($22, $27, 0, 3, 1048832);
       }
       $13 = Math_sqrt($2_1 * $2_1 + ($8_1 * $8_1 + $7 * $7));
       block180 : {
        if (!($13 > 1.0e-09)) {
         $13 = 1.0;
         $23_1 = 0.0;
         $11_1 = 0.0;
         break block180;
        }
        $11_1 = 1.0 / $13;
        $13 = $2_1 * $11_1;
        $23_1 = $8_1 * $11_1;
        $11_1 = $7 * $11_1;
       }
       $12_1 = $3($19_1, $15_1);
       $4_1 = 0;
       $24_1 = HEAP32[264566];
       if ($24_1 >>> 0 > 63) {
        break block171
       }
       $1_1 = Math_imul($24_1, 80);
       HEAPF64[$1_1 + 1058344 >> 3] = ($12_1 & 255) >>> 0;
       $0_1 = $1_1;
       HEAP32[$0_1 + 1058336 >> 2] = 0;
       HEAP32[$0_1 + 1058340 >> 2] = 1072693248;
       HEAPF64[$0_1 + 1058328 >> 3] = $13;
       HEAPF64[$0_1 + 1058320 >> 3] = $23_1;
       HEAPF64[$0_1 + 1058312 >> 3] = $11_1;
       HEAPF64[$0_1 + 1058304 >> 3] = $15_1;
       HEAPF64[$0_1 + 1058296 >> 3] = $14_1;
       HEAPF64[$0_1 + 1058288 >> 3] = $19_1;
       HEAP32[$0_1 + 1058280 >> 2] = $27;
       HEAP32[$0_1 + 1058276 >> 2] = $22;
       HEAP32[$0_1 + 1058272 >> 2] = 13;
       HEAP32[264566] = $24_1 + 1;
       $27 = HEAP32[263955] + 1 | 0;
       HEAP32[$0_1 + 1058284 >> 2] = $27;
       HEAP32[263955] = $27;
      }
      $0_1 = HEAP32[$9_1 + 24 >> 2];
      HEAP16[$5_1 >> 1] = $0_1;
      HEAP16[$5_1 + 2 >> 1] = $0_1 >>> 16;
      HEAP16[$5_1 + 4 >> 1] = HEAPU16[$9_1 + 28 >> 1];
      HEAP8[$21_1 | 0] = $22;
      HEAP8[$16 | 0] = $4_1;
      HEAPF64[$25_1 >> 3] = $10_1;
      HEAPF64[$26_1 >> 3] = $2_1;
      HEAPF64[$6_1 >> 3] = $8_1;
      HEAPF64[$18_1 >> 3] = $7;
      HEAPF64[$34_1 >> 3] = $15_1;
      HEAPF64[$36_1 >> 3] = $14_1;
      HEAPF64[$28_1 >> 3] = $19_1;
     }
     $3_1 = $3_1 - -64 | 0;
     if ($3_1) {
      continue
     }
     break block181;
    }
    break;
   };
   $1($27, 2, 1049008);
   wasm2js_trap();
  }
  $1_1 = HEAPU8[1054064];
  $3_1 = HEAPU8[1053616];
  block182 : {
   if (HEAPU8[1055816] != 1) {
    break block182
   }
   $7 = $20_1 + HEAPF64[131994];
   HEAPF64[131994] = $7;
   $4_1 = HEAP32[263911];
   $4_1 = $4_1 << 13 ^ $4_1;
   $4_1 = $4_1 >>> 17 ^ $4_1;
   $4_1 = $4_1 << 5 ^ $4_1;
   HEAP32[263911] = $4_1;
   $2_1 = HEAPF64[131976] + (+($4_1 >>> 8 >>> 0) * 5.9604644775390625e-08 + -.5) * .03;
   HEAPF64[131976] = $2_1;
   if (!(($3_1 & 255) == 9 & ($1_1 & 255) == 9)) {
    HEAP8[1055816] = 0;
    break block182;
   }
   if (!($7 > 150.0)) {
    $1_1 = 9;
    $3_1 = 9;
    if (!(Math_abs($2_1) >= 1.0)) {
     break block182
    }
   }
   HEAP8[1055816] = 0;
   $4_1 = $2_1 > 0.0;
   $5_1 = !$4_1;
   $3_1 = Math_imul($5_1, 448);
   $1_1 = HEAP32[$3_1 + 1053360 >> 2];
   $0_1 = HEAP32[$3_1 + 1053364 >> 2];
   HEAP32[$9_1 + 32 >> 2] = $1_1;
   HEAP32[$9_1 + 36 >> 2] = $0_1;
   $25_1 = HEAP32[$3_1 + 1053372 >> 2];
   $0_1 = $9_1;
   HEAP32[$0_1 + 40 >> 2] = HEAP32[$3_1 + 1053368 >> 2];
   HEAP32[$0_1 + 44 >> 2] = $25_1;
   $0_1 = HEAP32[$3_1 + 1053380 >> 2];
   HEAP32[$9_1 + 48 >> 2] = HEAP32[$3_1 + 1053376 >> 2];
   HEAP32[$9_1 + 52 >> 2] = $0_1;
   $1_1 = $3_1 + 1053208 | 0;
   if (HEAPF64[$3_1 + 1053216 >> 3] - $2(HEAPF64[$3_1 + 1053208 >> 3], HEAPF64[$3_1 + 1053224 >> 3]) > 4.0) {
    HEAP8[$1_1 + 428 | 0] = 1
   }
   HEAP8[$1_1 + 415 | 0] = 0;
   HEAP32[$1_1 + 72 >> 2] = 0;
   HEAP32[$1_1 + 76 >> 2] = -1074790400;
   HEAP32[$1_1 + 64 >> 2] = 0;
   HEAP32[$1_1 + 68 >> 2] = 0;
   HEAP8[$1_1 + 408 | 0] = 1;
   HEAP32[$1_1 + 248 >> 2] = 0;
   HEAP32[$1_1 + 252 >> 2] = 0;
   $3_1 = Math_imul($4_1, 448);
   $2_1 = HEAPF64[$3_1 + 1053208 >> 3];
   $7 = HEAPF64[$3_1 + 1053216 >> 3];
   $8_1 = HEAPF64[$3_1 + 1053224 >> 3];
   $15($5_1, $4_1, 170.0);
   $1_1 = HEAP32[264566];
   if ($1_1 >>> 0 < 64) {
    $3_1 = Math_imul($1_1, 80);
    HEAPF64[$3_1 + 1058304 >> 3] = $8_1 + 0.0;
    HEAPF64[$3_1 + 1058296 >> 3] = $7 + 1.2;
    HEAPF64[$3_1 + 1058288 >> 3] = $2_1 + 0.0;
    HEAP32[$3_1 + 1058280 >> 2] = $4_1;
    HEAP32[$3_1 + 1058276 >> 2] = $5_1;
    HEAP32[$3_1 + 1058272 >> 2] = 3;
    $25_1 = HEAP32[$9_1 + 36 >> 2];
    $0_1 = $3_1;
    HEAP32[$0_1 + 1058312 >> 2] = HEAP32[$9_1 + 32 >> 2];
    HEAP32[$0_1 + 1058316 >> 2] = $25_1;
    $0_1 = HEAP32[$9_1 + 44 >> 2];
    HEAP32[$3_1 + 1058320 >> 2] = HEAP32[$9_1 + 40 >> 2];
    HEAP32[$3_1 + 1058324 >> 2] = $0_1;
    $25_1 = HEAP32[$9_1 + 52 >> 2];
    $0_1 = $3_1;
    HEAP32[$0_1 + 1058328 >> 2] = HEAP32[$9_1 + 48 >> 2];
    HEAP32[$0_1 + 1058332 >> 2] = $25_1;
    HEAP32[$0_1 + 1058344 >> 2] = 0;
    HEAP32[$0_1 + 1058348 >> 2] = 0;
    HEAP32[$0_1 + 1058336 >> 2] = 0;
    HEAP32[$0_1 + 1058340 >> 2] = 1074266112;
    HEAP32[264566] = $1_1 + 1;
    $1_1 = HEAP32[263955] + 1 | 0;
    HEAP32[$0_1 + 1058284 >> 2] = $1_1;
    HEAP32[263955] = $1_1;
   }
   HEAP32[263916] = 1202590843;
   HEAP32[263917] = 1067743969;
   HEAP32[263914] = 0;
   HEAP32[263915] = 1077018624;
   HEAP32[263918] = 1889785610;
   HEAP32[263919] = 1070008893;
   HEAP32[263912] = 1202590843;
   HEAP32[263913] = 1067743969;
   $21($5_1, $4_1, 0, 3, $9_1 + 32 | 0);
   $1_1 = HEAPU8[1054064];
   $3_1 = HEAPU8[1053616];
  }
  $17_1 = HEAPF64[131707];
  $19_1 = HEAPF64[131651];
  $2_1 = $17_1 - $19_1;
  $7 = HEAPF64[131708] - HEAPF64[131652];
  $11_1 = $2_1 * $2_1 + $7 * $7;
  $15_1 = HEAPF64[131709];
  $13 = HEAPF64[131653];
  $7 = $15_1 - $13;
  $8_1 = Math_sqrt($11_1 + $7 * $7);
  block188 : {
   if (!($8_1 < 1.25)) {
    break block188
   }
   if (($3_1 & 255) == 17) {
    break block188
   }
   if (($1_1 & 255) == 17) {
    break block188
   }
   if (($3_1 & 255) == 14) {
    break block188
   }
   if (($1_1 & 255) == 14) {
    break block188
   }
   if (HEAPU8[1055768]) {
    break block188
   }
   block190 : {
    if (!($8_1 > .05)) {
     $7 = 0.0;
     $2_1 = 1.0;
     break block190;
    }
    $10_1 = 1.0 / $8_1;
    $7 = $7 * $10_1;
    $2_1 = $2_1 * $10_1;
   }
   $8_1 = (1.25 - $8_1) * .5;
   $7 = $8_1 * $7;
   HEAPF64[131709] = $15_1 + $7;
   $2_1 = $8_1 * $2_1;
   HEAPF64[131707] = $17_1 + $2_1;
   HEAPF64[131653] = $13 - $7;
   HEAPF64[131651] = $19_1 - $2_1;
  }
  HEAP32[263411] = HEAP32[263412];
  HEAP32[263523] = HEAP32[263524];
  block192 : {
   block191 : {
    if (HEAP32[263920] != 2) {
     break block191
    }
    $3_1 = HEAP32[263924];
    if (($3_1 | 0) < 0) {
     break block191
    }
    $1_1 = 1 - $3_1 | 0;
    if ($1_1 >>> 0 > 1) {
     break block192
    }
    $1_1 = Math_imul($1_1, 448);
    if (HEAPU8[$1_1 + 1053616 | 0] != 20) {
     break block191
    }
    if (!(HEAPF64[($1_1 + 1053208 | 0) + 64 >> 3] > 50.0)) {
     break block191
    }
    $3_1 = Math_imul($3_1, 448);
    if (HEAPU8[$3_1 + 1053616 | 0] != 1) {
     break block191
    }
    $3_1 = $3_1 + 1053208 | 0;
    HEAP8[$3_1 + 415 | 0] = 0;
    $0_1 = $3_1;
    HEAP32[$0_1 + 72 >> 2] = 0;
    HEAP32[$0_1 + 76 >> 2] = -1074790400;
    HEAP32[$0_1 + 64 >> 2] = 0;
    HEAP32[$0_1 + 68 >> 2] = 0;
    HEAP8[$0_1 + 408 | 0] = 21;
    HEAP32[$0_1 + 248 >> 2] = 0;
    HEAP32[$0_1 + 252 >> 2] = 0;
   }
   $4();
   global$0 = $9_1 - -64 | 0;
   return;
  }
  $1($1_1, 2, 1048920);
  wasm2js_trap();
 }
 
 function $47() {
  return 3140080;
 }
 
 function $48($0_1, $1_1) {
  $0_1 = +$0_1;
  $1_1 = +$1_1;
  return $3($0_1, $1_1) & 255;
 }
 
 function $49($0_1, $1_1) {
  if ($0_1) {
   $50($0_1, $1_1);
   wasm2js_trap();
  }
  $53(1051856, 35, 1051876);
  wasm2js_trap();
 }
 
 function $50($0_1, $1_1) {
  HEAP8[3144648] = 1;
  wasm2js_trap();
 }
 
 function $53($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 16 >> 2] = $1_1;
  HEAP32[$3_1 + 12 >> 2] = $0_1;
  HEAP16[$3_1 + 28 >> 1] = 1;
  HEAP32[$3_1 + 24 >> 2] = $2_1;
  HEAP32[$3_1 + 20 >> 2] = $3_1 + 12;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $1_1 = $3_1 + 20 | 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $3_1;
  HEAP32[$0_1 + 8 >> 2] = $2_1;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $0_1 = $0_1 + 4 | 0;
  $2_1 = HEAP32[$0_1 >> 2];
  $3_1 = HEAP32[$2_1 + 4 >> 2];
  if ($3_1 & 1) {
   $2_1 = HEAP32[$2_1 >> 2];
   HEAP32[$1_1 + 4 >> 2] = $3_1 >>> 1;
   HEAP32[$1_1 >> 2] = $2_1;
   $61($1_1, 1052176, HEAPU8[HEAP32[$0_1 + 8 >> 2] + 8 | 0]);
   wasm2js_trap();
  }
  HEAP32[$1_1 >> 2] = -1;
  HEAP32[$1_1 + 12 >> 2] = $0_1;
  $61($1_1, 1052204, HEAPU8[HEAP32[$0_1 + 8 >> 2] + 8 | 0]);
  wasm2js_trap();
 }
 
 function $54($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13 = 0, $14_1 = 0, $15_1 = 0, $16 = 0;
  $8_1 = HEAP32[$0_1 + 4 >> 2];
  $9_1 = HEAP32[$0_1 >> 2];
  block18 : {
   $11_1 = HEAP32[$1_1 + 8 >> 2];
   if ($11_1 & 402653184) {
    block6 : {
     if (!($11_1 & 268435456)) {
      if ($8_1 >>> 0 >= 16) {
       $3_1 = $9_1 + 3 & -4;
       $7 = $9_1 - $3_1 | 0;
       $10_1 = $7 + $8_1 | 0;
       $6_1 = $10_1 & 3;
       $0_1 = 0;
       if (($3_1 | 0) != ($9_1 | 0)) {
        if ($7 >>> 0 <= 4294967292) {
         while (1) {
          $2_1 = $4_1 + $9_1 | 0;
          $0_1 = ((((HEAP8[$2_1 | 0] > -65) + $0_1 | 0) + (HEAP8[$2_1 + 1 | 0] > -65) | 0) + (HEAP8[$2_1 + 2 | 0] > -65) | 0) + (HEAP8[$2_1 + 3 | 0] > -65) | 0;
          $4_1 = $4_1 + 4 | 0;
          if ($4_1) {
           continue
          }
          break;
         }
        }
        $2_1 = $4_1 + $9_1 | 0;
        while (1) {
         $0_1 = (HEAP8[$2_1 | 0] > -65) + $0_1 | 0;
         $2_1 = $2_1 + 1 | 0;
         $7 = $7 + 1 | 0;
         if ($7) {
          continue
         }
         break;
        };
       }
       block5 : {
        if (!$6_1) {
         break block5
        }
        $2_1 = ($10_1 & 2147483644) + $3_1 | 0;
        $5_1 = HEAP8[$2_1 | 0] > -65;
        if (($6_1 | 0) == 1) {
         break block5
        }
        $5_1 = (HEAP8[$2_1 + 1 | 0] > -65) + $5_1 | 0;
        if (($6_1 | 0) == 2) {
         break block5
        }
        $5_1 = (HEAP8[$2_1 + 2 | 0] > -65) + $5_1 | 0;
       }
       $6_1 = $10_1 >>> 2 | 0;
       $4_1 = $0_1 + $5_1 | 0;
       while (1) {
        $5_1 = $3_1;
        if (!$6_1) {
         break block6
        }
        $10_1 = $6_1 >>> 0 >= 192 ? 192 : $6_1;
        $12_1 = $10_1 & 3;
        $13 = $10_1 << 2;
        $0_1 = $13 & 1008;
        block8 : {
         if (!$0_1) {
          $2_1 = 0;
          break block8;
         }
         $7 = $0_1 + $5_1 | 0;
         $2_1 = 0;
         $0_1 = $5_1;
         while (1) {
          $3_1 = HEAP32[$0_1 + 12 >> 2];
          $14_1 = (($3_1 ^ -1) >>> 7 | $3_1 >>> 6) & 16843009;
          $3_1 = HEAP32[$0_1 + 8 >> 2];
          $15_1 = (($3_1 ^ -1) >>> 7 | $3_1 >>> 6) & 16843009;
          $3_1 = HEAP32[$0_1 + 4 >> 2];
          $16 = (($3_1 ^ -1) >>> 7 | $3_1 >>> 6) & 16843009;
          $3_1 = HEAP32[$0_1 >> 2];
          $2_1 = $14_1 + ($15_1 + ($16 + ($2_1 + ((($3_1 ^ -1) >>> 7 | $3_1 >>> 6) & 16843009) | 0) | 0) | 0) | 0;
          $0_1 = $0_1 + 16 | 0;
          if (($7 | 0) != ($0_1 | 0)) {
           continue
          }
          break;
         };
        }
        $6_1 = $6_1 - $10_1 | 0;
        $3_1 = $5_1 + $13 | 0;
        $4_1 = $4_1 + (Math_imul(($2_1 >>> 8 & 16711935) + ($2_1 & 16711935) | 0, 65537) >>> 16 | 0) | 0;
        if (!$12_1) {
         continue
        }
        break;
       };
       $2_1 = (($10_1 & 252) << 2) + $5_1 | 0;
       $0_1 = HEAP32[$2_1 >> 2];
       $0_1 = (($0_1 ^ -1) >>> 7 | $0_1 >>> 6) & 16843009;
       block9 : {
        if (($12_1 | 0) == 1) {
         break block9
        }
        $3_1 = HEAP32[$2_1 + 4 >> 2];
        $0_1 = $0_1 + ((($3_1 ^ -1) >>> 7 | $3_1 >>> 6) & 16843009) | 0;
        if (($12_1 | 0) == 2) {
         break block9
        }
        $2_1 = HEAP32[$2_1 + 8 >> 2];
        $0_1 = $0_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
       }
       $4_1 = $4_1 + (Math_imul(($0_1 >>> 8 & 459007) + ($0_1 & 16711935) | 0, 65537) >>> 16 | 0) | 0;
       break block6;
      }
      if (!$8_1) {
       break block6
      }
      $2_1 = $8_1 & 3;
      if ($8_1 >>> 0 >= 4) {
       $7 = $8_1 & 12;
       while (1) {
        $0_1 = $3_1 + $9_1 | 0;
        $4_1 = ((((HEAP8[$0_1 | 0] > -65) + $4_1 | 0) + (HEAP8[$0_1 + 1 | 0] > -65) | 0) + (HEAP8[$0_1 + 2 | 0] > -65) | 0) + (HEAP8[$0_1 + 3 | 0] > -65) | 0;
        $3_1 = $3_1 + 4 | 0;
        if (($3_1 | 0) != ($7 | 0)) {
         continue
        }
        break;
       };
       if (!$2_1) {
        break block6
       }
      }
      $0_1 = $3_1 + $9_1 | 0;
      while (1) {
       $4_1 = (HEAP8[$0_1 | 0] > -65) + $4_1 | 0;
       $0_1 = $0_1 + 1 | 0;
       $2_1 = $2_1 - 1 | 0;
       if ($2_1) {
        continue
       }
       break;
      };
      break block6;
     }
     $4_1 = HEAPU16[$1_1 + 14 >> 1];
     block14 : {
      block13 : {
       if (!$4_1) {
        $8_1 = 0;
        break block13;
       }
       $7 = $8_1 + $9_1 | 0;
       $8_1 = 0;
       $2_1 = $9_1;
       $3_1 = $4_1;
       while (1) {
        $0_1 = $2_1;
        if (($7 | 0) == ($0_1 | 0)) {
         break block14
        }
        $2_1 = HEAP8[$0_1 | 0];
        $5_1 = $0_1 + 1 | 0;
        block16 : {
         if (($2_1 | 0) >= 0) {
          break block16
         }
         $5_1 = $0_1 + 2 | 0;
         if ($2_1 >>> 0 < 4294967264) {
          break block16
         }
         $5_1 = ($2_1 >>> 0 > 4294967279 ? 4 : 3) + $0_1 | 0;
        }
        $2_1 = $5_1;
        $8_1 = $8_1 + ($2_1 - $0_1 | 0) | 0;
        $3_1 = $3_1 - 1 | 0;
        if ($3_1) {
         continue
        }
        break;
       };
      }
      $3_1 = 0;
     }
     $4_1 = $4_1 - $3_1 | 0;
    }
    $0_1 = HEAPU16[$1_1 + 12 >> 1];
    if ($0_1 >>> 0 > $4_1 >>> 0) {
     break block18
    }
   }
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], $9_1, $8_1) | 0;
  }
  $5_1 = $0_1 - $4_1 | 0;
  $0_1 = 0;
  $6_1 = 0;
  block19 : {
   block21 : {
    switch (($11_1 >>> 29 & 3) - 1 | 0) {
    case 0:
     $6_1 = $5_1;
     break block19;
    case 1:
     break block21;
    default:
     break block19;
    };
   }
   $6_1 = ($5_1 & 65534) >>> 1 | 0;
  }
  $4_1 = $11_1 & 2097151;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  block23 : {
   while (1) {
    if (($0_1 & 65535) >>> 0 < ($6_1 & 65535) >>> 0) {
     $7 = 1;
     $0_1 = $0_1 + 1 | 0;
     if (!(FUNCTION_TABLE[HEAP32[$2_1 + 16 >> 2]]($3_1, $4_1) | 0)) {
      continue
     }
     break block23;
    }
    break;
   };
   $7 = 1;
   if (FUNCTION_TABLE[HEAP32[$2_1 + 12 >> 2]]($3_1, $9_1, $8_1) | 0) {
    break block23
   }
   $6_1 = $5_1 - $6_1 & 65535;
   $0_1 = 0;
   while (1) {
    if (($0_1 & 65535) >>> 0 >= $6_1 >>> 0) {
     return 0
    }
    $0_1 = $0_1 + 1 | 0;
    if (!(FUNCTION_TABLE[HEAP32[$2_1 + 16 >> 2]]($3_1, $4_1) | 0)) {
     continue
    }
    break;
   };
  }
  return $7 | 0;
 }
 
 function $56($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  block2 : {
   block1 : {
    if (!($3_1 & 1)) {
     $4_1 = HEAPU8[$2_1 | 0];
     if ($4_1) {
      break block1
     }
     $5_1 = 0;
     break block2;
    }
    $5_1 = FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, $2_1, $3_1 >>> 1 | 0) | 0;
    break block2;
   }
   $10_1 = HEAP32[$1_1 + 12 >> 2];
   while (1) {
    $5_1 = $2_1 + 1 | 0;
    block8 : {
     block5 : {
      block6 : {
       block4 : {
        if ($4_1 << 24 >> 24 < 0) {
         $7 = $4_1 & 255;
         if (($7 | 0) == 128) {
          break block4
         }
         if (($7 | 0) != 192) {
          break block5
         }
         HEAP32[$6_1 + 4 >> 2] = $1_1;
         HEAP32[$6_1 >> 2] = $0_1;
         HEAP32[$6_1 + 8 >> 2] = 1610612768;
         HEAP32[$6_1 + 12 >> 2] = 0;
         $4_1 = ($8_1 << 3) + $3_1 | 0;
         if (!(FUNCTION_TABLE[HEAP32[$4_1 + 4 >> 2]](HEAP32[$4_1 >> 2], $6_1) | 0)) {
          break block6
         }
         $5_1 = 1;
         break block2;
        }
        $4_1 = $4_1 & 255;
        if (!(FUNCTION_TABLE[$10_1 | 0]($0_1, $5_1, $4_1) | 0)) {
         $2_1 = $4_1 + $5_1 | 0;
         break block8;
        }
        $5_1 = 1;
        break block2;
       }
       $4_1 = $2_1 + 3 | 0;
       $2_1 = HEAPU8[$2_1 + 1 | 0] | HEAPU8[$2_1 + 2 | 0] << 8;
       if (!(FUNCTION_TABLE[$10_1 | 0]($0_1, $4_1, $2_1) | 0)) {
        $2_1 = $2_1 + $4_1 | 0;
        break block8;
       }
       $5_1 = 1;
       break block2;
      }
      $8_1 = $8_1 + 1 | 0;
      $2_1 = $5_1;
      break block8;
     }
     $11_1 = 1610612768;
     if ($4_1 & 1) {
      $11_1 = HEAPU8[$2_1 + 1 | 0] | HEAPU8[$2_1 + 2 | 0] << 8 | (HEAPU8[$2_1 + 3 | 0] << 16 | HEAPU8[$2_1 + 4 | 0] << 24);
      $5_1 = $2_1 + 5 | 0;
     }
     $7 = 0;
     block12 : {
      if (!($4_1 & 2)) {
       $9_1 = 0;
       $2_1 = $5_1;
       break block12;
      }
      $9_1 = HEAPU8[$5_1 | 0] | HEAPU8[$5_1 + 1 | 0] << 8;
      $2_1 = $5_1 + 2 | 0;
     }
     if ($4_1 & 4) {
      $7 = HEAPU8[$2_1 | 0] | HEAPU8[$2_1 + 1 | 0] << 8;
      $2_1 = $2_1 + 2 | 0;
     }
     $5_1 = $2_1;
     if ($4_1 & 8) {
      $8_1 = HEAPU8[$5_1 | 0] | HEAPU8[$5_1 + 1 | 0] << 8;
      $2_1 = $5_1 + 2 | 0;
     } else {
      $2_1 = $5_1
     }
     if ($4_1 & 16) {
      $9_1 = HEAPU16[(($9_1 << 3) + $3_1 | 0) + 4 >> 1]
     }
     if ($4_1 & 32) {
      $7 = HEAPU16[(($7 << 3) + $3_1 | 0) + 4 >> 1]
     }
     HEAP16[$6_1 + 14 >> 1] = $7;
     HEAP16[$6_1 + 12 >> 1] = $9_1;
     HEAP32[$6_1 + 8 >> 2] = $11_1;
     HEAP32[$6_1 + 4 >> 2] = $1_1;
     HEAP32[$6_1 >> 2] = $0_1;
     $4_1 = ($8_1 << 3) + $3_1 | 0;
     $5_1 = 1;
     if (FUNCTION_TABLE[HEAP32[$4_1 + 4 >> 2]](HEAP32[$4_1 >> 2], $6_1) | 0) {
      break block2
     }
     $8_1 = $8_1 + 1 | 0;
    }
    $4_1 = HEAPU8[$2_1 | 0];
    if ($4_1) {
     continue
    }
    break;
   };
   $5_1 = 0;
  }
  $4_1 = $5_1;
  global$0 = $6_1 + 16 | 0;
  return $4_1;
 }
 
 function $57($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13 = 0;
  $9_1 = global$0 - 16 | 0;
  global$0 = $9_1;
  $3_1 = 10;
  $10_1 = HEAP32[$0_1 >> 2];
  $2_1 = $10_1;
  if ($2_1 >>> 0 >= 1e3) {
   while (1) {
    $0_1 = $2_1;
    $2_1 = ($2_1 >>> 0) / 1e4 | 0;
    $5_1 = $3_1 + ($9_1 + 6 | 0) | 0;
    $6_1 = $5_1 - 4 | 0;
    $7 = $0_1 - Math_imul($2_1, 1e4) | 0;
    $4_1 = (($7 & 65535) >>> 0) / 100 | 0;
    $8_1 = $4_1 << 1;
    $8_1 = HEAPU8[$8_1 + 1051892 | 0] | HEAPU8[$8_1 + 1051893 | 0] << 8;
    HEAP8[$6_1 | 0] = $8_1;
    HEAP8[$6_1 + 1 | 0] = $8_1 >>> 8;
    $6_1 = $5_1 - 2 | 0;
    $4_1 = ($7 - Math_imul($4_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1051892 | 0] | HEAPU8[$4_1 + 1051893 | 0] << 8;
    HEAP8[$6_1 | 0] = $4_1;
    HEAP8[$6_1 + 1 | 0] = $4_1 >>> 8;
    $3_1 = $3_1 - 4 | 0;
    if ($0_1 >>> 0 > 9999999) {
     continue
    }
    break;
   }
  }
  block2 : {
   if ($2_1 >>> 0 <= 9) {
    $0_1 = $2_1;
    break block2;
   }
   $3_1 = $3_1 - 2 | 0;
   $4_1 = $3_1 + ($9_1 + 6 | 0) | 0;
   $0_1 = (($2_1 & 65535) >>> 0) / 100 | 0;
   $2_1 = ($2_1 - Math_imul($0_1, 100) & 65535) << 1;
   $2_1 = HEAPU8[$2_1 + 1051892 | 0] | HEAPU8[$2_1 + 1051893 | 0] << 8;
   HEAP8[$4_1 | 0] = $2_1;
   HEAP8[$4_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!(!$0_1 & ($10_1 | 0) != 0)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($9_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1051893 | 0];
  }
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  $2_1 = $0_1 & 2097152;
  $10_1 = $2_1 ? 43 : -1;
  $8_1 = ($0_1 & 8388608) >>> 23 | 0;
  $12_1 = $3_1 + ($9_1 + 6 | 0) | 0;
  $11_1 = 10 - $3_1 | 0;
  $7 = $11_1 + ($2_1 >>> 21 | 0) | 0;
  $4_1 = HEAPU16[$1_1 + 12 >> 1];
  block11 : {
   if ($7 >>> 0 < $4_1 >>> 0) {
    block12 : {
     block10 : {
      if (!($0_1 & 16777216)) {
       $6_1 = $4_1 - $7 | 0;
       $3_1 = 0;
       $4_1 = 0;
       block7 : {
        block9 : {
         switch (($0_1 >>> 29 & 3) - 1 | 0) {
         case 0:
         case 2:
          $4_1 = $6_1;
          break block7;
         case 1:
          break block9;
         default:
          break block7;
         };
        }
        $4_1 = ($6_1 & 65534) >>> 1 | 0;
       }
       $7 = $0_1 & 2097151;
       $5_1 = HEAP32[$1_1 + 4 >> 2];
       $2_1 = HEAP32[$1_1 >> 2];
       while (1) {
        if (($3_1 & 65535) >>> 0 >= ($4_1 & 65535) >>> 0) {
         break block10
        }
        $0_1 = 1;
        $3_1 = $3_1 + 1 | 0;
        if (!(FUNCTION_TABLE[HEAP32[$5_1 + 16 >> 2]]($2_1, $7) | 0)) {
         continue
        }
        break;
       };
       break block11;
      }
      $6_1 = HEAP32[$1_1 + 12 >> 2];
      $13 = HEAP32[$1_1 + 8 >> 2];
      HEAP32[$1_1 + 8 >> 2] = $13 & -1612709888 | 536870960;
      $0_1 = 1;
      $2_1 = HEAP32[$1_1 >> 2];
      $5_1 = HEAP32[$1_1 + 4 >> 2];
      if ($58($2_1, $5_1, $10_1, $8_1)) {
       break block11
      }
      $3_1 = 0;
      $7 = $4_1 - $7 & 65535;
      while (1) {
       if ($7 >>> 0 <= ($3_1 & 65535) >>> 0) {
        break block12
       }
       $3_1 = $3_1 + 1 | 0;
       if (!(FUNCTION_TABLE[HEAP32[$5_1 + 16 >> 2]]($2_1, 48) | 0)) {
        continue
       }
       break;
      };
      break block11;
     }
     $0_1 = 1;
     if ($58($2_1, $5_1, $10_1, $8_1)) {
      break block11
     }
     if (FUNCTION_TABLE[HEAP32[$5_1 + 12 >> 2]]($2_1, $12_1, $11_1) | 0) {
      break block11
     }
     $4_1 = $6_1 - $4_1 & 65535;
     $3_1 = 0;
     while (1) {
      if (($3_1 & 65535) >>> 0 >= $4_1 >>> 0) {
       $0_1 = 0;
       break block11;
      }
      $3_1 = $3_1 + 1 | 0;
      if (!(FUNCTION_TABLE[HEAP32[$5_1 + 16 >> 2]]($2_1, $7) | 0)) {
       continue
      }
      break;
     };
     break block11;
    }
    if (FUNCTION_TABLE[HEAP32[$5_1 + 12 >> 2]]($2_1, $12_1, $11_1) | 0) {
     break block11
    }
    HEAP32[$1_1 + 8 >> 2] = $13;
    HEAP32[$1_1 + 12 >> 2] = $6_1;
    $0_1 = 0;
    break block11;
   }
   $0_1 = 1;
   $3_1 = HEAP32[$1_1 >> 2];
   $2_1 = HEAP32[$1_1 + 4 >> 2];
   if ($58($3_1, $2_1, $10_1, $8_1)) {
    break block11
   }
   $0_1 = FUNCTION_TABLE[HEAP32[$2_1 + 12 >> 2]]($3_1, $12_1, $11_1) | 0;
  }
  global$0 = $9_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $58($0_1, $1_1, $2_1, $3_1) {
  block : {
   if (($2_1 | 0) == -1) {
    break block
   }
   if (!(FUNCTION_TABLE[HEAP32[$1_1 + 16 >> 2]]($0_1, $2_1) | 0)) {
    break block
   }
   return 1;
  }
  if (!$3_1) {
   return 0
  }
  return FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, $3_1, 0) | 0;
 }
 
 function $59($0_1, $1_1) {
  $53($0_1, 93, $1_1);
  wasm2js_trap();
 }
 
 function $61($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  $3_1 = HEAP32[786048];
  HEAP32[786048] = $3_1 + 1;
  block4 : {
   block3 : {
    block : {
     if (($3_1 | 0) < 0) {
      break block
     }
     block2 : {
      if (!HEAPU8[3144184]) {
       HEAP8[3144184] = 1;
       HEAP32[786045] = HEAP32[786045] + 1;
       $3_1 = HEAP32[786047];
       if (($3_1 | 0) < 0) {
        break block
       }
       $1_1 = $3_1 + 1 | 0;
       if (($3_1 | 0) <= ($1_1 | 0)) {
        break block2
       }
       $0_1 = global$0 - 16 | 0;
       global$0 = $0_1;
       HEAP32[$0_1 + 4 >> 2] = 28;
       HEAP32[$0_1 >> 2] = 1052392;
       HEAP32[$0_1 + 8 >> 2] = $0_1;
       HEAP32[$0_1 + 12 >> 2] = 2;
       $53(1048629, $0_1 + 8 | 0, 1052420);
       wasm2js_trap();
      }
      FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($4_1 + 8 | 0, $0_1);
      wasm2js_trap();
     }
     HEAP32[786047] = $1_1 - 1;
     if (($1_1 | 0) <= 0) {
      break block3
     }
     HEAP8[3144184] = 0;
     if ($2_1) {
      break block4
     }
    }
    wasm2js_trap();
   }
   $53(1052468, 77, 1052508);
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $63($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0, $8_1 = 0, $9_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  block26 : {
   block2 : {
    if ($0_1 >>> 0 <= 244) {
     block8 : {
      block12 : {
       block3 : {
        $3_1 = HEAP32[786151];
        $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
        $1_1 = $5_1 >>> 3 | 0;
        $0_1 = $3_1 >>> $1_1 | 0;
        if (!($0_1 & 3)) {
         if (HEAPU32[786153] >= $5_1 >>> 0) {
          break block2
         }
         if ($0_1) {
          break block3
         }
         $0_1 = HEAP32[786152];
         if (!$0_1) {
          break block2
         }
         $2_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 3144196 >> 2];
         $1_1 = (HEAP32[$2_1 + 4 >> 2] & -8) - $5_1 | 0;
         $3_1 = $2_1;
         while (1) {
          block4 : {
           $0_1 = HEAP32[$2_1 + 16 >> 2];
           if ($0_1) {
            break block4
           }
           $0_1 = HEAP32[$2_1 + 20 >> 2];
           if ($0_1) {
            break block4
           }
           $7 = HEAP32[$3_1 + 24 >> 2];
           block7 : {
            block6 : {
             $0_1 = HEAP32[$3_1 + 12 >> 2];
             if (($0_1 | 0) == ($3_1 | 0)) {
              $0_1 = HEAP32[$3_1 + 20 >> 2];
              $2_1 = HEAP32[($0_1 ? 20 : 16) + $3_1 >> 2];
              if ($2_1) {
               break block6
              }
              $0_1 = 0;
              break block7;
             }
             $2_1 = HEAP32[$3_1 + 8 >> 2];
             HEAP32[$2_1 + 12 >> 2] = $0_1;
             HEAP32[$0_1 + 8 >> 2] = $2_1;
             break block7;
            }
            $4_1 = $0_1 ? $3_1 + 20 | 0 : $3_1 + 16 | 0;
            while (1) {
             $6_1 = $4_1;
             $0_1 = $2_1;
             $2_1 = HEAP32[$0_1 + 20 >> 2];
             $4_1 = $2_1 ? $0_1 + 20 | 0 : $0_1 + 16 | 0;
             $2_1 = HEAP32[($2_1 ? 20 : 16) + $0_1 >> 2];
             if ($2_1) {
              continue
             }
             break;
            };
            HEAP32[$6_1 >> 2] = 0;
           }
           if (!$7) {
            break block8
           }
           $2_1 = (HEAP32[$3_1 + 28 >> 2] << 2) + 3144196 | 0;
           block11 : {
            if (($3_1 | 0) != HEAP32[$2_1 >> 2]) {
             if (HEAP32[$7 + 16 >> 2] != ($3_1 | 0)) {
              HEAP32[$7 + 20 >> 2] = $0_1;
              if ($0_1) {
               break block11
              }
              break block8;
             }
             HEAP32[$7 + 16 >> 2] = $0_1;
             if ($0_1) {
              break block11
             }
             break block8;
            }
            HEAP32[$2_1 >> 2] = $0_1;
            if (!$0_1) {
             break block12
            }
           }
           HEAP32[$0_1 + 24 >> 2] = $7;
           $2_1 = HEAP32[$3_1 + 16 >> 2];
           if ($2_1) {
            HEAP32[$0_1 + 16 >> 2] = $2_1;
            HEAP32[$2_1 + 24 >> 2] = $0_1;
           }
           $2_1 = HEAP32[$3_1 + 20 >> 2];
           if (!$2_1) {
            break block8
           }
           HEAP32[$0_1 + 20 >> 2] = $2_1;
           HEAP32[$2_1 + 24 >> 2] = $0_1;
           break block8;
          }
          $2_1 = (HEAP32[$0_1 + 4 >> 2] & -8) - $5_1 | 0;
          $6_1 = $2_1;
          $2_1 = $1_1 >>> 0 > $2_1 >>> 0;
          $1_1 = $2_1 ? $6_1 : $1_1;
          $3_1 = $2_1 ? $0_1 : $3_1;
          $2_1 = $0_1;
          continue;
         };
        }
        $4_1 = $1_1 + (($0_1 ^ -1) & 1) | 0;
        $0_1 = $4_1 << 3;
        $5_1 = $0_1 + 3144340 | 0;
        $1_1 = HEAP32[$0_1 + 3144348 >> 2];
        $2_1 = HEAP32[$1_1 + 8 >> 2];
        block15 : {
         if (($5_1 | 0) != ($2_1 | 0)) {
          HEAP32[$2_1 + 12 >> 2] = $5_1;
          HEAP32[$5_1 + 8 >> 2] = $2_1;
          break block15;
         }
         (wasm2js_i32$0 = 3144604, wasm2js_i32$1 = __wasm_rotl_i32($4_1) & $3_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
        }
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 3;
        $0_1 = $0_1 + $1_1 | 0;
        HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
        return $1_1 + 8 | 0;
       }
       $2_1 = $0_1 << $1_1;
       $0_1 = 2 << $1_1;
       $6_1 = __wasm_ctz_i32($2_1 & ($0_1 | 0 - $0_1));
       $1_1 = $6_1 << 3;
       $2_1 = $1_1 + 3144340 | 0;
       $0_1 = HEAP32[$1_1 + 3144348 >> 2];
       $4_1 = HEAP32[$0_1 + 8 >> 2];
       block17 : {
        if (($2_1 | 0) != ($4_1 | 0)) {
         HEAP32[$4_1 + 12 >> 2] = $2_1;
         HEAP32[$2_1 + 8 >> 2] = $4_1;
         break block17;
        }
        (wasm2js_i32$0 = 3144604, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $3_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
       }
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $3_1 = $0_1 + $5_1 | 0;
       $5_1 = $1_1 - $5_1 | 0;
       HEAP32[$3_1 + 4 >> 2] = $5_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $5_1;
       $2_1 = HEAP32[786153];
       if ($2_1) {
        $1_1 = HEAP32[786155];
        $4_1 = HEAP32[786151];
        $6_1 = 1 << ($2_1 >>> 3);
        block20 : {
         if (!($4_1 & $6_1)) {
          HEAP32[786151] = $4_1 | $6_1;
          $2_1 = ($2_1 & -8) + 3144340 | 0;
          $4_1 = $2_1;
          break block20;
         }
         $2_1 = $2_1 & -8;
         $4_1 = $2_1 + 3144340 | 0;
         $2_1 = HEAP32[$2_1 + 3144348 >> 2];
        }
        HEAP32[$4_1 + 8 >> 2] = $1_1;
        HEAP32[$2_1 + 12 >> 2] = $1_1;
        HEAP32[$1_1 + 12 >> 2] = $4_1;
        HEAP32[$1_1 + 8 >> 2] = $2_1;
       }
       HEAP32[786155] = $3_1;
       HEAP32[786153] = $5_1;
       return $0_1 + 8 | 0;
      }
      (wasm2js_i32$0 = 3144608, wasm2js_i32$1 = HEAP32[786152] & __wasm_rotl_i32(HEAP32[$3_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block25 : {
      block22 : {
       if ($1_1 >>> 0 >= 16) {
        HEAP32[$3_1 + 4 >> 2] = $5_1 | 3;
        $2_1 = $3_1 + $5_1 | 0;
        HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
        HEAP32[$1_1 + $2_1 >> 2] = $1_1;
        $4_1 = HEAP32[786153];
        if (!$4_1) {
         break block22
        }
        $0_1 = HEAP32[786155];
        $6_1 = HEAP32[786151];
        $7 = 1 << ($4_1 >>> 3);
        block24 : {
         if (!($6_1 & $7)) {
          HEAP32[786151] = $6_1 | $7;
          $4_1 = ($4_1 & -8) + 3144340 | 0;
          $6_1 = $4_1;
          break block24;
         }
         $4_1 = $4_1 & -8;
         $6_1 = $4_1 + 3144340 | 0;
         $4_1 = HEAP32[$4_1 + 3144348 >> 2];
        }
        HEAP32[$6_1 + 8 >> 2] = $0_1;
        HEAP32[$4_1 + 12 >> 2] = $0_1;
        HEAP32[$0_1 + 12 >> 2] = $6_1;
        HEAP32[$0_1 + 8 >> 2] = $4_1;
        break block22;
       }
       $0_1 = $1_1 + $5_1 | 0;
       HEAP32[$3_1 + 4 >> 2] = $0_1 | 3;
       $0_1 = $0_1 + $3_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
       break block25;
      }
      HEAP32[786155] = $2_1;
      HEAP32[786153] = $1_1;
     }
     $0_1 = $3_1 + 8 | 0;
     if (!$0_1) {
      break block2
     }
     break block26;
    }
    $1_1 = $0_1 + 11 | 0;
    $5_1 = $1_1 & -8;
    $8_1 = HEAP32[786152];
    if (!$8_1) {
     break block2
    }
    $7 = 31;
    if ($0_1 >>> 0 < 16777205) {
     $0_1 = Math_clz32($1_1 >>> 8 | 0);
     $7 = (($5_1 >>> 38 - $0_1 & 1) - ($0_1 << 1) | 0) + 62 | 0;
    }
    $1_1 = 0 - $5_1 | 0;
    $3_1 = HEAP32[($7 << 2) + 3144196 >> 2];
    block33 : {
     block31 : {
      block29 : {
       if (!$3_1) {
        $0_1 = 0;
        break block29;
       }
       $4_1 = $5_1 << (($7 | 0) != 31 ? 25 - ($7 >>> 1 | 0) | 0 : 0);
       $0_1 = 0;
       while (1) {
        block30 : {
         $6_1 = HEAP32[$3_1 + 4 >> 2] & -8;
         if ($5_1 >>> 0 > $6_1 >>> 0) {
          break block30
         }
         $6_1 = $6_1 - $5_1 | 0;
         if ($1_1 >>> 0 <= $6_1 >>> 0) {
          break block30
         }
         $2_1 = $3_1;
         $1_1 = $6_1;
         if ($1_1) {
          break block30
         }
         $1_1 = 0;
         $0_1 = $3_1;
         break block31;
        }
        $6_1 = HEAP32[$3_1 + 20 >> 2];
        $3_1 = HEAP32[(($4_1 >>> 29 & 4) + $3_1 | 0) + 16 >> 2];
        $0_1 = $6_1 ? (($3_1 | 0) != ($6_1 | 0) ? $6_1 : $0_1) : $0_1;
        $4_1 = $4_1 << 1;
        if ($3_1) {
         continue
        }
        break;
       };
      }
      if (!($0_1 | $2_1)) {
       $2_1 = 0;
       $0_1 = 2 << $7;
       $0_1 = $8_1 & ($0_1 | 0 - $0_1);
       if (!$0_1) {
        break block2
       }
       $0_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 3144196 >> 2];
      }
      if (!$0_1) {
       break block33
      }
     }
     while (1) {
      $3_1 = HEAP32[$0_1 + 4 >> 2] & -8;
      $4_1 = $3_1 - $5_1 | 0;
      $6_1 = $1_1 >>> 0 > $4_1 >>> 0;
      $7 = $6_1 ? $4_1 : $1_1;
      $4_1 = $3_1 >>> 0 < $5_1 >>> 0;
      $1_1 = $4_1 ? $1_1 : $7;
      $2_1 = $4_1 ? $2_1 : $6_1 ? $0_1 : $2_1;
      $3_1 = HEAP32[$0_1 + 16 >> 2];
      if ($3_1) {
       $0_1 = $3_1
      } else {
       $0_1 = HEAP32[$0_1 + 20 >> 2]
      }
      if ($0_1) {
       continue
      }
      break;
     };
    }
    if (!$2_1) {
     break block2
    }
    $0_1 = HEAP32[786153];
    if ($0_1 >>> 0 >= $5_1 >>> 0 & $0_1 - $5_1 >>> 0 <= $1_1 >>> 0) {
     break block2
    }
    $7 = HEAP32[$2_1 + 24 >> 2];
    block38 : {
     block37 : {
      $0_1 = HEAP32[$2_1 + 12 >> 2];
      if (($0_1 | 0) == ($2_1 | 0)) {
       $0_1 = HEAP32[$2_1 + 20 >> 2];
       $3_1 = HEAP32[($0_1 ? 20 : 16) + $2_1 >> 2];
       if ($3_1) {
        break block37
       }
       $0_1 = 0;
       break block38;
      }
      $3_1 = HEAP32[$2_1 + 8 >> 2];
      HEAP32[$3_1 + 12 >> 2] = $0_1;
      HEAP32[$0_1 + 8 >> 2] = $3_1;
      break block38;
     }
     $4_1 = $0_1 ? $2_1 + 20 | 0 : $2_1 + 16 | 0;
     while (1) {
      $6_1 = $4_1;
      $0_1 = $3_1;
      $3_1 = HEAP32[$0_1 + 20 >> 2];
      $4_1 = $3_1 ? $0_1 + 20 | 0 : $0_1 + 16 | 0;
      $3_1 = HEAP32[($3_1 ? 20 : 16) + $0_1 >> 2];
      if ($3_1) {
       continue
      }
      break;
     };
     HEAP32[$6_1 >> 2] = 0;
    }
    block39 : {
     if (!$7) {
      break block39
     }
     block43 : {
      $3_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 3144196 | 0;
      block42 : {
       if (($2_1 | 0) != HEAP32[$3_1 >> 2]) {
        if (HEAP32[$7 + 16 >> 2] != ($2_1 | 0)) {
         HEAP32[$7 + 20 >> 2] = $0_1;
         if ($0_1) {
          break block42
         }
         break block39;
        }
        HEAP32[$7 + 16 >> 2] = $0_1;
        if ($0_1) {
         break block42
        }
        break block39;
       }
       HEAP32[$3_1 >> 2] = $0_1;
       if (!$0_1) {
        break block43
       }
      }
      HEAP32[$0_1 + 24 >> 2] = $7;
      $3_1 = HEAP32[$2_1 + 16 >> 2];
      if ($3_1) {
       HEAP32[$0_1 + 16 >> 2] = $3_1;
       HEAP32[$3_1 + 24 >> 2] = $0_1;
      }
      $3_1 = HEAP32[$2_1 + 20 >> 2];
      if (!$3_1) {
       break block39
      }
      HEAP32[$0_1 + 20 >> 2] = $3_1;
      HEAP32[$3_1 + 24 >> 2] = $0_1;
      break block39;
     }
     (wasm2js_i32$0 = 3144608, wasm2js_i32$1 = HEAP32[786152] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
    }
    block51 : {
     block48 : {
      block47 : {
       if ($1_1 >>> 0 >= 16) {
        HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
        $3_1 = $2_1 + $5_1 | 0;
        HEAP32[$3_1 + 4 >> 2] = $1_1 | 1;
        HEAP32[$1_1 + $3_1 >> 2] = $1_1;
        if ($1_1 >>> 0 >= 256) {
         $0_1 = 31;
         if ($1_1 >>> 0 < 16777216) {
          break block47
         }
         break block48;
        }
        $0_1 = HEAP32[786151];
        $4_1 = 1 << ($1_1 >>> 3);
        block50 : {
         if (!($0_1 & $4_1)) {
          HEAP32[786151] = $0_1 | $4_1;
          $0_1 = ($1_1 & 248) + 3144340 | 0;
          $1_1 = $0_1;
          break block50;
         }
         $0_1 = $1_1 & 248;
         $1_1 = $0_1 + 3144340 | 0;
         $0_1 = HEAP32[$0_1 + 3144348 >> 2];
        }
        HEAP32[$1_1 + 8 >> 2] = $3_1;
        HEAP32[$0_1 + 12 >> 2] = $3_1;
        HEAP32[$3_1 + 12 >> 2] = $1_1;
        HEAP32[$3_1 + 8 >> 2] = $0_1;
        break block51;
       }
       $0_1 = $1_1 + $5_1 | 0;
       HEAP32[$2_1 + 4 >> 2] = $0_1 | 3;
       $0_1 = $0_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
       break block51;
      }
      $0_1 = Math_clz32($1_1 >>> 8 | 0);
      $0_1 = ($1_1 >>> 38 - $0_1 & 1 | $0_1 << 1) ^ 62;
     }
     HEAP32[$3_1 + 16 >> 2] = 0;
     HEAP32[$3_1 + 20 >> 2] = 0;
     HEAP32[$3_1 + 28 >> 2] = $0_1;
     $4_1 = ($0_1 << 2) + 3144196 | 0;
     $6_1 = 1 << $0_1;
     if (!($6_1 & HEAP32[786152])) {
      HEAP32[$4_1 >> 2] = $3_1;
      HEAP32[$3_1 + 24 >> 2] = $4_1;
      HEAP32[$3_1 + 12 >> 2] = $3_1;
      HEAP32[$3_1 + 8 >> 2] = $3_1;
      HEAP32[786152] = $6_1 | HEAP32[786152];
      break block51;
     }
     block55 : {
      $6_1 = HEAP32[$4_1 >> 2];
      block54 : {
       if ((HEAP32[$6_1 + 4 >> 2] & -8) == ($1_1 | 0)) {
        $0_1 = $6_1;
        break block54;
       }
       $4_1 = $1_1 << (($0_1 | 0) != 31 ? 25 - ($0_1 >>> 1 | 0) | 0 : 0);
       while (1) {
        $7 = ($4_1 >>> 29 & 4) + $6_1 | 0;
        $0_1 = HEAP32[$7 + 16 >> 2];
        if (!$0_1) {
         break block55
        }
        $4_1 = $4_1 << 1;
        $6_1 = $0_1;
        if (($1_1 | 0) != (HEAP32[$0_1 + 4 >> 2] & -8)) {
         continue
        }
        break;
       };
      }
      $1_1 = HEAP32[$0_1 + 8 >> 2];
      HEAP32[$1_1 + 12 >> 2] = $3_1;
      HEAP32[$0_1 + 8 >> 2] = $3_1;
      HEAP32[$3_1 + 24 >> 2] = 0;
      HEAP32[$3_1 + 12 >> 2] = $0_1;
      HEAP32[$3_1 + 8 >> 2] = $1_1;
      break block51;
     }
     HEAP32[$7 + 16 >> 2] = $3_1;
     HEAP32[$3_1 + 24 >> 2] = $6_1;
     HEAP32[$3_1 + 12 >> 2] = $3_1;
     HEAP32[$3_1 + 8 >> 2] = $3_1;
    }
    $0_1 = $2_1 + 8 | 0;
    if ($0_1) {
     break block26
    }
   }
   block65 : {
    block79 : {
     block76 : {
      block75 : {
       block66 : {
        $0_1 = HEAP32[786153];
        if ($0_1 >>> 0 < $5_1 >>> 0) {
         $0_1 = HEAP32[786154];
         if ($0_1 >>> 0 <= $5_1 >>> 0) {
          $0_1 = 0;
          $2_1 = HEAPU8[3144176];
          HEAP8[3144176] = 1;
          $3_1 = 3144656;
          block59 : {
           block58 : {
            $4_1 = $5_1 + 65583 | 0;
            $1_1 = $4_1 & -65536;
            if ($1_1 >>> 0 > 1072) {
             break block58
            }
            if ($2_1 & 255) {
             break block58
            }
            $6_1 = 1072;
            break block59;
           }
           $2_1 = __wasm_memory_grow($4_1 >>> 16 | 0);
           if (($2_1 | 0) == -1) {
            break block26
           }
           $3_1 = $2_1 << 16;
           if (!$3_1) {
            break block26
           }
           $6_1 = (0 - $1_1 | 0) == ($3_1 | 0) ? $1_1 - 16 | 0 : $1_1;
          }
          $0_1 = $6_1 + HEAP32[786157] | 0;
          HEAP32[786157] = $0_1;
          $1_1 = HEAP32[786158];
          HEAP32[786158] = $0_1 >>> 0 > $1_1 >>> 0 ? $0_1 : $1_1;
          block62 : {
           block61 : {
            $1_1 = HEAP32[786156];
            if ($1_1) {
             $0_1 = 3144324;
             while (1) {
              $2_1 = HEAP32[$0_1 >> 2];
              $4_1 = HEAP32[$0_1 + 4 >> 2];
              if (($2_1 + $4_1 | 0) == ($3_1 | 0)) {
               break block61
              }
              $0_1 = HEAP32[$0_1 + 8 >> 2];
              if ($0_1) {
               continue
              }
              break;
             };
             break block62;
            }
            $0_1 = HEAP32[786160];
            if (!(($0_1 | 0) != 0 & $0_1 >>> 0 <= $3_1 >>> 0)) {
             HEAP32[786160] = $3_1
            }
            HEAP32[786161] = 4095;
            HEAP32[786082] = $6_1;
            HEAP32[786081] = $3_1;
            HEAP32[786088] = 3144340;
            HEAP32[786090] = 3144348;
            HEAP32[786087] = 3144340;
            HEAP32[786092] = 3144356;
            HEAP32[786089] = 3144348;
            HEAP32[786094] = 3144364;
            HEAP32[786091] = 3144356;
            HEAP32[786096] = 3144372;
            HEAP32[786093] = 3144364;
            HEAP32[786098] = 3144380;
            HEAP32[786095] = 3144372;
            HEAP32[786100] = 3144388;
            HEAP32[786097] = 3144380;
            HEAP32[786102] = 3144396;
            HEAP32[786099] = 3144388;
            HEAP32[786084] = 0;
            HEAP32[786104] = 3144404;
            HEAP32[786101] = 3144396;
            HEAP32[786103] = 3144404;
            HEAP32[786106] = 3144412;
            HEAP32[786105] = 3144412;
            HEAP32[786108] = 3144420;
            HEAP32[786107] = 3144420;
            HEAP32[786110] = 3144428;
            HEAP32[786109] = 3144428;
            HEAP32[786112] = 3144436;
            HEAP32[786111] = 3144436;
            HEAP32[786114] = 3144444;
            HEAP32[786113] = 3144444;
            HEAP32[786116] = 3144452;
            HEAP32[786115] = 3144452;
            HEAP32[786118] = 3144460;
            HEAP32[786117] = 3144460;
            HEAP32[786120] = 3144468;
            HEAP32[786122] = 3144476;
            HEAP32[786119] = 3144468;
            HEAP32[786124] = 3144484;
            HEAP32[786121] = 3144476;
            HEAP32[786126] = 3144492;
            HEAP32[786123] = 3144484;
            HEAP32[786128] = 3144500;
            HEAP32[786125] = 3144492;
            HEAP32[786130] = 3144508;
            HEAP32[786127] = 3144500;
            HEAP32[786132] = 3144516;
            HEAP32[786129] = 3144508;
            HEAP32[786134] = 3144524;
            HEAP32[786131] = 3144516;
            HEAP32[786136] = 3144532;
            HEAP32[786133] = 3144524;
            HEAP32[786138] = 3144540;
            HEAP32[786135] = 3144532;
            HEAP32[786140] = 3144548;
            HEAP32[786137] = 3144540;
            HEAP32[786142] = 3144556;
            HEAP32[786139] = 3144548;
            HEAP32[786144] = 3144564;
            HEAP32[786141] = 3144556;
            HEAP32[786146] = 3144572;
            HEAP32[786143] = 3144564;
            HEAP32[786148] = 3144580;
            HEAP32[786145] = 3144572;
            HEAP32[786150] = 3144588;
            HEAP32[786147] = 3144580;
            $0_1 = $3_1 + 15 & -8;
            $1_1 = $0_1 - 8 | 0;
            HEAP32[786156] = $1_1;
            HEAP32[786149] = 3144588;
            $2_1 = $3_1 - $0_1 | 0;
            $0_1 = $6_1 - 40 | 0;
            $2_1 = ($2_1 + $0_1 | 0) + 8 | 0;
            HEAP32[786154] = $2_1;
            HEAP32[$1_1 + 4 >> 2] = $2_1 | 1;
            HEAP32[($0_1 + $3_1 | 0) + 4 >> 2] = 40;
            HEAP32[786159] = 2097152;
            break block65;
           }
           if ($1_1 >>> 0 >= $3_1 >>> 0) {
            break block62
           }
           if ($1_1 >>> 0 < $2_1 >>> 0) {
            break block62
           }
           if (!HEAP32[$0_1 + 12 >> 2]) {
            break block66
           }
          }
          $0_1 = HEAP32[786160];
          HEAP32[786160] = $0_1 >>> 0 < $3_1 >>> 0 ? $0_1 : $3_1;
          $2_1 = $3_1 + $6_1 | 0;
          $0_1 = 3144324;
          block69 : {
           block68 : {
            while (1) {
             $4_1 = HEAP32[$0_1 >> 2];
             if (($4_1 | 0) != ($2_1 | 0)) {
              $0_1 = HEAP32[$0_1 + 8 >> 2];
              if ($0_1) {
               continue
              }
              break block68;
             }
             break;
            };
            if (!HEAP32[$0_1 + 12 >> 2]) {
             break block69
            }
           }
           $0_1 = 3144324;
           while (1) {
            block71 : {
             $2_1 = HEAP32[$0_1 >> 2];
             if ($2_1 >>> 0 <= $1_1 >>> 0) {
              $2_1 = HEAP32[$0_1 + 4 >> 2] + $2_1 | 0;
              if ($2_1 >>> 0 > $1_1 >>> 0) {
               break block71
              }
             }
             $0_1 = HEAP32[$0_1 + 8 >> 2];
             continue;
            }
            break;
           };
           $0_1 = $3_1 + 15 & -8;
           $4_1 = $0_1 - 8 | 0;
           HEAP32[786156] = $4_1;
           $7 = $3_1 - $0_1 | 0;
           $0_1 = $6_1 - 40 | 0;
           $7 = ($7 + $0_1 | 0) + 8 | 0;
           HEAP32[786154] = $7;
           HEAP32[$4_1 + 4 >> 2] = $7 | 1;
           HEAP32[($0_1 + $3_1 | 0) + 4 >> 2] = 40;
           HEAP32[786159] = 2097152;
           $0_1 = ($2_1 - 32 & -8) - 8 | 0;
           $4_1 = $1_1 + 16 >>> 0 > $0_1 >>> 0 ? $1_1 : $0_1;
           HEAP32[$4_1 + 4 >> 2] = 27;
           $7 = 0;
           $9_1 = HEAP32[$7 + 3144324 >> 2];
           $8_1 = HEAP32[$7 + 3144328 >> 2];
           $7 = HEAP32[$7 + 3144336 >> 2];
           $0_1 = $4_1 + 16 | 0;
           HEAP32[$0_1 >> 2] = HEAP32[0 + 3144332 >> 2];
           HEAP32[$0_1 + 4 >> 2] = $7;
           $0_1 = $4_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $9_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[786082] = $6_1;
           HEAP32[786081] = $3_1;
           HEAP32[786083] = $0_1;
           HEAP32[786084] = 0;
           $0_1 = $4_1 + 28 | 0;
           while (1) {
            HEAP32[$0_1 >> 2] = 7;
            $0_1 = $0_1 + 4 | 0;
            if ($2_1 >>> 0 > $0_1 >>> 0) {
             continue
            }
            break;
           };
           if (($1_1 | 0) == ($4_1 | 0)) {
            break block65
           }
           HEAP32[$4_1 + 4 >> 2] = HEAP32[$4_1 + 4 >> 2] & -2;
           $0_1 = $4_1 - $1_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$4_1 >> 2] = $0_1;
           if ($0_1 >>> 0 >= 256) {
            $87($1_1, $0_1);
            break block65;
           }
           $2_1 = HEAP32[786151];
           $3_1 = 1 << ($0_1 >>> 3);
           block74 : {
            if (!($2_1 & $3_1)) {
             HEAP32[786151] = $2_1 | $3_1;
             $0_1 = ($0_1 & 248) + 3144340 | 0;
             $2_1 = $0_1;
             break block74;
            }
            $0_1 = $0_1 & 248;
            $2_1 = $0_1 + 3144340 | 0;
            $0_1 = HEAP32[$0_1 + 3144348 >> 2];
           }
           HEAP32[$2_1 + 8 >> 2] = $1_1;
           HEAP32[$0_1 + 12 >> 2] = $1_1;
           HEAP32[$1_1 + 12 >> 2] = $2_1;
           HEAP32[$1_1 + 8 >> 2] = $0_1;
           break block65;
          }
          HEAP32[$0_1 >> 2] = $3_1;
          HEAP32[$0_1 + 4 >> 2] = $6_1 + HEAP32[$0_1 + 4 >> 2];
          $3_1 = ($3_1 + 15 & -8) - 8 | 0;
          HEAP32[$3_1 + 4 >> 2] = $5_1 | 3;
          $2_1 = ($4_1 + 15 & -8) - 8 | 0;
          $0_1 = $3_1 + $5_1 | 0;
          $1_1 = $2_1 - $0_1 | 0;
          if (HEAP32[786156] == ($2_1 | 0)) {
           break block75
          }
          if (HEAP32[786155] == ($2_1 | 0)) {
           break block76
          }
          $5_1 = HEAP32[$2_1 + 4 >> 2];
          if (($5_1 & 3) == 1) {
           $5_1 = $5_1 & -8;
           $78($2_1, $5_1);
           $1_1 = $1_1 + $5_1 | 0;
           $2_1 = $2_1 + $5_1 | 0;
           $5_1 = HEAP32[$2_1 + 4 >> 2];
          }
          HEAP32[$2_1 + 4 >> 2] = $5_1 & -2;
          HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $1_1;
          if ($1_1 >>> 0 >= 256) {
           $87($0_1, $1_1);
           break block79;
          }
          $5_1 = HEAP32[786151];
          $2_1 = 1 << ($1_1 >>> 3);
          block81 : {
           if (!($5_1 & $2_1)) {
            HEAP32[786151] = $2_1 | $5_1;
            $1_1 = ($1_1 & 248) + 3144340 | 0;
            $5_1 = $1_1;
            break block81;
           }
           $1_1 = $1_1 & 248;
           $5_1 = $1_1 + 3144340 | 0;
           $1_1 = HEAP32[$1_1 + 3144348 >> 2];
          }
          HEAP32[$5_1 + 8 >> 2] = $0_1;
          HEAP32[$1_1 + 12 >> 2] = $0_1;
          HEAP32[$0_1 + 12 >> 2] = $5_1;
          HEAP32[$0_1 + 8 >> 2] = $1_1;
          break block79;
         }
         $1_1 = $0_1 - $5_1 | 0;
         HEAP32[786154] = $1_1;
         $0_1 = HEAP32[786156];
         $2_1 = $5_1 + $0_1 | 0;
         HEAP32[786156] = $2_1;
         HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
         $0_1 = $0_1 + 8 | 0;
         break block26;
        }
        $1_1 = HEAP32[786155];
        $2_1 = $0_1 - $5_1 | 0;
        block83 : {
         if ($2_1 >>> 0 <= 15) {
          HEAP32[786155] = 0;
          HEAP32[786153] = 0;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 3;
          $0_1 = $0_1 + $1_1 | 0;
          HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
          break block83;
         }
         HEAP32[786153] = $2_1;
         $3_1 = $1_1 + $5_1 | 0;
         HEAP32[786155] = $3_1;
         HEAP32[$3_1 + 4 >> 2] = $2_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $2_1;
         HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
        }
        return $1_1 + 8 | 0;
       }
       HEAP32[$0_1 + 4 >> 2] = $4_1 + $6_1;
       $0_1 = HEAP32[786156];
       $1_1 = $0_1 + 15 & -8;
       $2_1 = $1_1 - 8 | 0;
       HEAP32[786156] = $2_1;
       $3_1 = $0_1 - $1_1 | 0;
       $1_1 = $6_1 + HEAP32[786154] | 0;
       $3_1 = ($3_1 + $1_1 | 0) + 8 | 0;
       HEAP32[786154] = $3_1;
       HEAP32[$2_1 + 4 >> 2] = $3_1 | 1;
       HEAP32[($0_1 + $1_1 | 0) + 4 >> 2] = 40;
       HEAP32[786159] = 2097152;
       break block65;
      }
      HEAP32[786156] = $0_1;
      $1_1 = $1_1 + HEAP32[786154] | 0;
      HEAP32[786154] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      break block79;
     }
     HEAP32[786155] = $0_1;
     $1_1 = $1_1 + HEAP32[786153] | 0;
     HEAP32[786153] = $1_1;
     HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $1_1;
    }
    return $3_1 + 8 | 0;
   }
   $0_1 = 0;
   $1_1 = HEAP32[786154];
   if ($5_1 >>> 0 >= $1_1 >>> 0) {
    break block26
   }
   $1_1 = $1_1 - $5_1 | 0;
   HEAP32[786154] = $1_1;
   $0_1 = HEAP32[786156];
   $2_1 = $5_1 + $0_1 | 0;
   HEAP32[786156] = $2_1;
   HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
   HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
   return $0_1 + 8 | 0;
  }
  return $0_1;
 }
 
 function $64($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $65($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $1_1 = 0;
  $2_1 = HEAP32[$1_1 + 1052240 >> 2];
  $1_1 = HEAP32[$1_1 + 1052244 >> 2];
  HEAP32[$0_1 + 8 >> 2] = $2_1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = 0;
  $2_1 = HEAP32[$1_1 + 1052232 >> 2];
  $1_1 = HEAP32[$1_1 + 1052236 >> 2];
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $69($0_1) {
  $0_1 = $0_1 | 0;
  wasm2js_trap();
 }
 
 function $71($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $56(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $72($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = global$0 - 32 | 0;
  global$0 = $2_1;
  if (HEAP32[$1_1 >> 2] == -1) {
   $3_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$2_1 + 24 >> 2] = 0;
   HEAP32[$2_1 + 16 >> 2] = 0;
   HEAP32[$2_1 + 20 >> 2] = 1;
   $3_1 = HEAP32[$3_1 >> 2];
   $56($2_1 + 16 | 0, 1052152, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
   $3_1 = HEAP32[$2_1 + 24 >> 2];
   HEAP32[$2_1 + 8 >> 2] = $3_1;
   $4_1 = HEAP32[$2_1 + 20 >> 2];
   $5_1 = HEAP32[$2_1 + 16 >> 2];
   HEAP32[$2_1 >> 2] = $5_1;
   HEAP32[$2_1 + 4 >> 2] = $4_1;
   HEAP32[$1_1 + 8 >> 2] = $3_1;
   HEAP32[$1_1 >> 2] = $5_1;
   HEAP32[$1_1 + 4 >> 2] = $4_1;
  }
  $3_1 = HEAP32[$1_1 + 8 >> 2];
  HEAP32[$1_1 + 8 >> 2] = 0;
  $5_1 = HEAP32[$1_1 >> 2];
  $4_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$1_1 >> 2] = 0;
  HEAP32[$1_1 + 4 >> 2] = 1;
  HEAP32[$2_1 + 24 >> 2] = $3_1;
  HEAP32[$2_1 + 16 >> 2] = $5_1;
  HEAP32[$2_1 + 20 >> 2] = $4_1;
  $1_1 = $63(12);
  if (!$1_1) {
   $50(4, 12);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $4_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = 1052452;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $73($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = global$0 - 32 | 0;
  global$0 = $2_1;
  if (HEAP32[$1_1 >> 2] == -1) {
   $3_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$2_1 + 28 >> 2] = 0;
   HEAP32[$2_1 + 20 >> 2] = 0;
   HEAP32[$2_1 + 24 >> 2] = 1;
   $3_1 = HEAP32[$3_1 >> 2];
   $56($2_1 + 20 | 0, 1052152, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
   $3_1 = HEAP32[$2_1 + 28 >> 2];
   HEAP32[$2_1 + 16 >> 2] = $3_1;
   $4_1 = HEAP32[$2_1 + 24 >> 2];
   $5_1 = HEAP32[$2_1 + 20 >> 2];
   HEAP32[$2_1 + 8 >> 2] = $5_1;
   HEAP32[$2_1 + 12 >> 2] = $4_1;
   HEAP32[$1_1 + 8 >> 2] = $3_1;
   HEAP32[$1_1 >> 2] = $5_1;
   HEAP32[$1_1 + 4 >> 2] = $4_1;
  }
  HEAP32[$0_1 + 4 >> 2] = 1052452;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $74($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  $10_1 = global$0 - 16 | 0;
  global$0 = $10_1;
  $1_1 = $1_1 + $2_1 | 0;
  if ($1_1 >>> 0 < $2_1 >>> 0) {
   $49(0, 0);
   wasm2js_trap();
  }
  $11_1 = $10_1 + 4 | 0;
  $2_1 = HEAP32[$0_1 >> 2];
  $6_1 = $2_1;
  $7 = HEAP32[$0_1 + 4 >> 2];
  $2_1 = $6_1 << 1;
  $2_1 = $1_1 >>> 0 > $2_1 >>> 0 ? $1_1 : $2_1;
  $2_1 = $2_1 >>> 0 <= 8 ? 8 : $2_1;
  $1_1 = $2_1;
  block1 : {
   if (($1_1 | 0) < 0) {
    $6_1 = 1;
    $1_1 = 0;
    $7 = 4;
    break block1;
   }
   block19 : {
    block17 : {
     block8 : {
      block7 : {
       block13 : {
        block16 : {
         block5 : {
          block3 : {
           if ($6_1) {
            $8_1 = $7 - 4 | 0;
            $9_1 = HEAP32[$8_1 >> 2];
            $5_1 = $9_1 & -8;
            $3_1 = $9_1 & 3;
            if ($5_1 >>> 0 < $6_1 + ($3_1 ? 4 : 8) >>> 0) {
             break block3
            }
            if (($3_1 | 0) != 0 & $6_1 + 39 >>> 0 < $5_1 >>> 0) {
             break block5
            }
            $6_1 = $1_1 >>> 0 < 11 ? 16 : $1_1 + 11 & -8;
            $4_1 = $7 - 8 | 0;
            if (!$3_1) {
             if ($6_1 >>> 0 < 256) {
              break block7
             }
             if (!$4_1) {
              break block7
             }
             if ($6_1 >>> 0 >= $5_1 >>> 0) {
              break block7
             }
             if ($5_1 - $6_1 >>> 0 > 131072) {
              break block7
             }
             $6_1 = $7;
             break block8;
            }
            $3_1 = $4_1 + $5_1 | 0;
            block10 : {
             if ($6_1 >>> 0 > $5_1 >>> 0) {
              if (HEAP32[786156] == ($3_1 | 0)) {
               break block10
              }
              if (($3_1 | 0) != HEAP32[786155]) {
               $9_1 = HEAP32[$3_1 + 4 >> 2];
               if ($9_1 & 2) {
                break block7
               }
               $9_1 = $9_1 & -8;
               $5_1 = $5_1 + $9_1 | 0;
               if ($6_1 >>> 0 > $5_1 >>> 0) {
                break block7
               }
               $78($3_1, $9_1);
               $3_1 = $5_1 - $6_1 | 0;
               if ($3_1 >>> 0 >= 16) {
                HEAP32[$8_1 >> 2] = HEAP32[$8_1 >> 2] & 1 | $6_1 | 2;
                $6_1 = $4_1 + $6_1 | 0;
                HEAP32[$6_1 + 4 >> 2] = $3_1 | 3;
                $5_1 = $4_1 + $5_1 | 0;
                HEAP32[$5_1 + 4 >> 2] = HEAP32[$5_1 + 4 >> 2] | 1;
                $79($6_1, $3_1);
                break block13;
               }
               HEAP32[$8_1 >> 2] = HEAP32[$8_1 >> 2] & 1 | $5_1 | 2;
               $6_1 = $4_1 + $5_1 | 0;
               HEAP32[$6_1 + 4 >> 2] = HEAP32[$6_1 + 4 >> 2] | 1;
               break block13;
              }
              $5_1 = $5_1 + HEAP32[786153] | 0;
              if ($6_1 >>> 0 > $5_1 >>> 0) {
               break block7
              }
              $3_1 = $5_1 - $6_1 | 0;
              block15 : {
               if ($3_1 >>> 0 <= 15) {
                HEAP32[$8_1 >> 2] = $5_1 | $9_1 & 1 | 2;
                $6_1 = $4_1 + $5_1 | 0;
                HEAP32[$6_1 + 4 >> 2] = HEAP32[$6_1 + 4 >> 2] | 1;
                $3_1 = 0;
                $6_1 = 0;
                break block15;
               }
               HEAP32[$8_1 >> 2] = $9_1 & 1 | $6_1 | 2;
               $6_1 = $4_1 + $6_1 | 0;
               HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
               $5_1 = $4_1 + $5_1 | 0;
               HEAP32[$5_1 >> 2] = $3_1;
               HEAP32[$5_1 + 4 >> 2] = HEAP32[$5_1 + 4 >> 2] & -2;
              }
              HEAP32[786155] = $6_1;
              HEAP32[786153] = $3_1;
              break block13;
             }
             $5_1 = $5_1 - $6_1 | 0;
             if ($5_1 >>> 0 <= 15) {
              break block13
             }
             HEAP32[$8_1 >> 2] = $9_1 & 1 | $6_1 | 2;
             $6_1 = $4_1 + $6_1 | 0;
             HEAP32[$6_1 + 4 >> 2] = $5_1 | 3;
             HEAP32[$3_1 + 4 >> 2] = HEAP32[$3_1 + 4 >> 2] | 1;
             $79($6_1, $5_1);
             break block13;
            }
            $5_1 = $5_1 + HEAP32[786154] | 0;
            if ($6_1 >>> 0 < $5_1 >>> 0) {
             break block16
            }
            break block7;
           }
           $6_1 = $63($1_1);
           if ($6_1) {
            break block8
           }
           break block17;
          }
          $59(1052264, 1052312);
          wasm2js_trap();
         }
         $59(1052328, 1052376);
         wasm2js_trap();
        }
        HEAP32[$8_1 >> 2] = $9_1 & 1 | $6_1 | 2;
        $3_1 = $4_1 + $6_1 | 0;
        $6_1 = $5_1 - $6_1 | 0;
        HEAP32[$3_1 + 4 >> 2] = $6_1 | 1;
        HEAP32[786154] = $6_1;
        HEAP32[786156] = $3_1;
       }
       if (!$4_1) {
        break block7
       }
       $6_1 = $7;
       break block8;
      }
      $6_1 = $63($1_1);
      if (!$6_1) {
       break block17
      }
      $5_1 = HEAP32[$8_1 >> 2];
      $5_1 = ($5_1 & 3 ? -4 : -8) + ($5_1 & -8) | 0;
      $5_1 = $1_1 >>> 0 < $5_1 >>> 0 ? $1_1 : $5_1;
      if ($5_1) {
       wasm2js_memory_copy($6_1, $7, $5_1)
      }
      $3_1 = $7;
      $4_1 = $3_1 - 8 | 0;
      $8_1 = HEAP32[$3_1 - 4 >> 2];
      $3_1 = $8_1 & -8;
      $7 = $4_1 + $3_1 | 0;
      __inlined_func$70$100 : {
       block : {
        if ($8_1 & 1) {
         break block
        }
        if (!($8_1 & 2)) {
         break __inlined_func$70$100
        }
        $8_1 = HEAP32[$4_1 >> 2];
        $3_1 = $3_1 + $8_1 | 0;
        $4_1 = $4_1 - $8_1 | 0;
        if (($4_1 | 0) == HEAP32[786155]) {
         if ((HEAP32[$7 + 4 >> 2] & 3) != 3) {
          break block
         }
         HEAP32[786153] = $3_1;
         HEAP32[$7 + 4 >> 2] = HEAP32[$7 + 4 >> 2] & -2;
         HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
         HEAP32[$7 >> 2] = $3_1;
         break __inlined_func$70$100;
        }
        $78($4_1, $8_1);
       }
       block9 : {
        block112 : {
         block83 : {
          block74 : {
           block55 : {
            block4 : {
             $8_1 = HEAP32[$7 + 4 >> 2];
             block6 : {
              if (!($8_1 & 2)) {
               if (HEAP32[786156] == ($7 | 0)) {
                break block4
               }
               if (HEAP32[786155] == ($7 | 0)) {
                break block55
               }
               $8_1 = $8_1 & -8;
               $78($7, $8_1);
               $3_1 = $3_1 + $8_1 | 0;
               HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
               HEAP32[$3_1 + $4_1 >> 2] = $3_1;
               if (HEAP32[786155] != ($4_1 | 0)) {
                break block6
               }
               HEAP32[786153] = $3_1;
               break __inlined_func$70$100;
              }
              HEAP32[$7 + 4 >> 2] = $8_1 & -2;
              HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
              HEAP32[$3_1 + $4_1 >> 2] = $3_1;
             }
             if ($3_1 >>> 0 < 256) {
              break block74
             }
             $7 = 31;
             if ($3_1 >>> 0 < 16777216) {
              break block83
             }
             break block9;
            }
            HEAP32[786156] = $4_1;
            $3_1 = $3_1 + HEAP32[786154] | 0;
            HEAP32[786154] = $3_1;
            HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
            if (($4_1 | 0) == HEAP32[786155]) {
             HEAP32[786153] = 0;
             HEAP32[786155] = 0;
            }
            $8_1 = HEAP32[786159];
            if ($8_1 >>> 0 >= $3_1 >>> 0) {
             break __inlined_func$70$100
            }
            $3_1 = HEAP32[786156];
            if (!$3_1) {
             break __inlined_func$70$100
            }
            $5_1 = HEAP32[786154];
            if ($5_1 >>> 0 < 41) {
             break block112
            }
            $4_1 = 3144324;
            while (1) {
             $7 = HEAP32[$4_1 >> 2];
             if ($7 >>> 0 <= $3_1 >>> 0 & HEAP32[$4_1 + 4 >> 2] + $7 >>> 0 > $3_1 >>> 0) {
              break block112
             }
             $4_1 = HEAP32[$4_1 + 8 >> 2];
             continue;
            };
           }
           HEAP32[786155] = $4_1;
           $3_1 = $3_1 + HEAP32[786153] | 0;
           HEAP32[786153] = $3_1;
           HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
           HEAP32[$3_1 + $4_1 >> 2] = $3_1;
           break __inlined_func$70$100;
          }
          $7 = HEAP32[786151];
          $8_1 = 1 << ($3_1 >>> 3);
          block14 : {
           if (!($7 & $8_1)) {
            HEAP32[786151] = $7 | $8_1;
            $3_1 = ($3_1 & 248) + 3144340 | 0;
            $7 = $3_1;
            break block14;
           }
           $3_1 = $3_1 & 248;
           $7 = $3_1 + 3144340 | 0;
           $3_1 = HEAP32[$3_1 + 3144348 >> 2];
          }
          HEAP32[$7 + 8 >> 2] = $4_1;
          HEAP32[$3_1 + 12 >> 2] = $4_1;
          HEAP32[$4_1 + 12 >> 2] = $7;
          HEAP32[$4_1 + 8 >> 2] = $3_1;
          break __inlined_func$70$100;
         }
         $7 = Math_clz32($3_1 >>> 8 | 0);
         $7 = ($3_1 >>> 38 - $7 & 1 | $7 << 1) ^ 62;
         break block9;
        }
        $3_1 = HEAP32[786083];
        if ($3_1) {
         $4_1 = 0;
         while (1) {
          $4_1 = $4_1 + 1 | 0;
          $3_1 = HEAP32[$3_1 + 8 >> 2];
          if ($3_1) {
           continue
          }
          break;
         };
         $7 = $4_1 >>> 0 <= 4095 ? 4095 : $4_1;
        } else {
         $7 = 4095
        }
        HEAP32[786161] = $7;
        if ($5_1 >>> 0 <= $8_1 >>> 0) {
         break __inlined_func$70$100
        }
        HEAP32[786159] = -1;
        break __inlined_func$70$100;
       }
       HEAP32[$4_1 + 16 >> 2] = 0;
       HEAP32[$4_1 + 20 >> 2] = 0;
       HEAP32[$4_1 + 28 >> 2] = $7;
       $8_1 = ($7 << 2) + 3144196 | 0;
       $5_1 = 1 << $7;
       block18 : {
        if (!($5_1 & HEAP32[786152])) {
         HEAP32[$8_1 >> 2] = $4_1;
         HEAP32[$4_1 + 24 >> 2] = $8_1;
         HEAP32[$4_1 + 12 >> 2] = $4_1;
         HEAP32[$4_1 + 8 >> 2] = $4_1;
         HEAP32[786152] = $5_1 | HEAP32[786152];
         break block18;
        }
        block21 : {
         $5_1 = HEAP32[$8_1 >> 2];
         block20 : {
          if ((HEAP32[$5_1 + 4 >> 2] & -8) == ($3_1 | 0)) {
           $7 = $5_1;
           break block20;
          }
          $8_1 = $3_1 << (($7 | 0) != 31 ? 25 - ($7 >>> 1 | 0) | 0 : 0);
          while (1) {
           $9_1 = ($8_1 >>> 29 & 4) + $5_1 | 0;
           $7 = HEAP32[$9_1 + 16 >> 2];
           if (!$7) {
            break block21
           }
           $8_1 = $8_1 << 1;
           $5_1 = $7;
           if (($3_1 | 0) != (HEAP32[$5_1 + 4 >> 2] & -8)) {
            continue
           }
           break;
          };
         }
         $3_1 = HEAP32[$7 + 8 >> 2];
         HEAP32[$3_1 + 12 >> 2] = $4_1;
         HEAP32[$7 + 8 >> 2] = $4_1;
         HEAP32[$4_1 + 24 >> 2] = 0;
         HEAP32[$4_1 + 12 >> 2] = $7;
         HEAP32[$4_1 + 8 >> 2] = $3_1;
         break block18;
        }
        HEAP32[$9_1 + 16 >> 2] = $4_1;
        HEAP32[$4_1 + 24 >> 2] = $5_1;
        HEAP32[$4_1 + 12 >> 2] = $4_1;
        HEAP32[$4_1 + 8 >> 2] = $4_1;
       }
       $4_1 = HEAP32[786161] - 1 | 0;
       HEAP32[786161] = $4_1;
       if ($4_1) {
        break __inlined_func$70$100
       }
       $3_1 = HEAP32[786083];
       if ($3_1) {
        $4_1 = 0;
        while (1) {
         $4_1 = $4_1 + 1 | 0;
         $3_1 = HEAP32[$3_1 + 8 >> 2];
         if ($3_1) {
          continue
         }
         break;
        };
        $7 = $4_1 >>> 0 <= 4095 ? 4095 : $4_1;
       } else {
        $7 = 4095
       }
       HEAP32[786161] = $7;
      }
     }
     HEAP32[$11_1 + 4 >> 2] = $6_1;
     $6_1 = 0;
     break block19;
    }
    HEAP32[$11_1 + 4 >> 2] = 1;
    $6_1 = 1;
   }
   $7 = 8;
  }
  HEAP32[$7 + $11_1 >> 2] = $1_1;
  HEAP32[$11_1 >> 2] = $6_1;
  if (HEAP32[$10_1 + 4 >> 2] == 1) {
   $49(HEAP32[$10_1 + 8 >> 2], HEAP32[$10_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$10_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $10_1 + 16 | 0;
 }
 
 function $77($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $1_1 = 0;
  $2_1 = HEAP32[$1_1 + 1052256 >> 2];
  $1_1 = HEAP32[$1_1 + 1052260 >> 2];
  HEAP32[$0_1 + 8 >> 2] = $2_1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = 0;
  $2_1 = HEAP32[$1_1 + 1052248 >> 2];
  $1_1 = HEAP32[$1_1 + 1052252 >> 2];
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $78($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $2_1 = HEAP32[$0_1 + 12 >> 2];
  block8 : {
   block4 : {
    block7 : {
     if ($1_1 >>> 0 >= 256) {
      $4_1 = HEAP32[$0_1 + 24 >> 2];
      block3 : {
       block2 : {
        if (($0_1 | 0) == ($2_1 | 0)) {
         $2_1 = HEAP32[$0_1 + 20 >> 2];
         $1_1 = HEAP32[($2_1 ? 20 : 16) + $0_1 >> 2];
         if ($1_1) {
          break block2
         }
         $2_1 = 0;
         break block3;
        }
        $1_1 = HEAP32[$0_1 + 8 >> 2];
        HEAP32[$1_1 + 12 >> 2] = $2_1;
        HEAP32[$2_1 + 8 >> 2] = $1_1;
        break block3;
       }
       $3_1 = $2_1 ? $0_1 + 20 | 0 : $0_1 + 16 | 0;
       while (1) {
        $5_1 = $3_1;
        $2_1 = $1_1;
        $1_1 = HEAP32[$2_1 + 20 >> 2];
        $3_1 = $1_1 ? $2_1 + 20 | 0 : $2_1 + 16 | 0;
        $1_1 = HEAP32[($1_1 ? 20 : 16) + $2_1 >> 2];
        if ($1_1) {
         continue
        }
        break;
       };
       HEAP32[$5_1 >> 2] = 0;
      }
      if (!$4_1) {
       break block4
      }
      block6 : {
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 3144196 | 0;
       if (($0_1 | 0) != HEAP32[$1_1 >> 2]) {
        if (($0_1 | 0) == HEAP32[$4_1 + 16 >> 2]) {
         break block6
        }
        HEAP32[$4_1 + 20 >> 2] = $2_1;
        if ($2_1) {
         break block7
        }
        break block4;
       }
       HEAP32[$1_1 >> 2] = $2_1;
       if (!$2_1) {
        break block8
       }
       break block7;
      }
      HEAP32[$4_1 + 16 >> 2] = $2_1;
      if ($2_1) {
       break block7
      }
      break block4;
     }
     $3_1 = HEAP32[$0_1 + 8 >> 2];
     if (($2_1 | 0) != ($3_1 | 0)) {
      HEAP32[$3_1 + 12 >> 2] = $2_1;
      HEAP32[$2_1 + 8 >> 2] = $3_1;
      return;
     }
     (wasm2js_i32$0 = 3144604, wasm2js_i32$1 = HEAP32[786151] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     return;
    }
    HEAP32[$2_1 + 24 >> 2] = $4_1;
    $1_1 = HEAP32[$0_1 + 16 >> 2];
    if ($1_1) {
     HEAP32[$2_1 + 16 >> 2] = $1_1;
     HEAP32[$1_1 + 24 >> 2] = $2_1;
    }
    $1_1 = HEAP32[$0_1 + 20 >> 2];
    if (!$1_1) {
     break block4
    }
    HEAP32[$2_1 + 20 >> 2] = $1_1;
    HEAP32[$1_1 + 24 >> 2] = $2_1;
    return;
   }
   return;
  }
  (wasm2js_i32$0 = 3144608, wasm2js_i32$1 = HEAP32[786152] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $79($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = $0_1 + $1_1 | 0;
  block9 : {
   block8 : {
    block5 : {
     $3_1 = HEAP32[$0_1 + 4 >> 2];
     block1 : {
      block : {
       if ($3_1 & 1) {
        break block
       }
       if (!($3_1 & 2)) {
        break block1
       }
       $3_1 = HEAP32[$0_1 >> 2];
       $1_1 = $1_1 + $3_1 | 0;
       $0_1 = $0_1 - $3_1 | 0;
       if (($0_1 | 0) == HEAP32[786155]) {
        if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
         break block
        }
        HEAP32[786153] = $1_1;
        HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
        HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
        HEAP32[$2_1 >> 2] = $1_1;
        return;
       }
       $78($0_1, $3_1);
      }
      block4 : {
       $3_1 = HEAP32[$2_1 + 4 >> 2];
       block6 : {
        if (!($3_1 & 2)) {
         if (HEAP32[786156] == ($2_1 | 0)) {
          break block4
         }
         if (HEAP32[786155] == ($2_1 | 0)) {
          break block5
         }
         $3_1 = $3_1 & -8;
         $78($2_1, $3_1);
         $1_1 = $1_1 + $3_1 | 0;
         HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $1_1;
         if (HEAP32[786155] != ($0_1 | 0)) {
          break block6
         }
         HEAP32[786153] = $1_1;
         return;
        }
        HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
        HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
        HEAP32[$0_1 + $1_1 >> 2] = $1_1;
       }
       if ($1_1 >>> 0 >= 256) {
        $2_1 = 31;
        if ($1_1 >>> 0 < 16777216) {
         break block8
        }
        break block9;
       }
       $2_1 = HEAP32[786151];
       $3_1 = 1 << ($1_1 >>> 3);
       block11 : {
        if (!($2_1 & $3_1)) {
         HEAP32[786151] = $2_1 | $3_1;
         $1_1 = ($1_1 & 248) + 3144340 | 0;
         $2_1 = $1_1;
         break block11;
        }
        $1_1 = $1_1 & 248;
        $2_1 = $1_1 + 3144340 | 0;
        $1_1 = HEAP32[$1_1 + 3144348 >> 2];
       }
       HEAP32[$2_1 + 8 >> 2] = $0_1;
       HEAP32[$1_1 + 12 >> 2] = $0_1;
       HEAP32[$0_1 + 12 >> 2] = $2_1;
       HEAP32[$0_1 + 8 >> 2] = $1_1;
       return;
      }
      HEAP32[786156] = $0_1;
      $1_1 = $1_1 + HEAP32[786154] | 0;
      HEAP32[786154] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      if (HEAP32[786155] != ($0_1 | 0)) {
       break block1
      }
      HEAP32[786153] = 0;
      HEAP32[786155] = 0;
     }
     return;
    }
    HEAP32[786155] = $0_1;
    $1_1 = $1_1 + HEAP32[786153] | 0;
    HEAP32[786153] = $1_1;
    HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
    HEAP32[$0_1 + $1_1 >> 2] = $1_1;
    return;
   }
   $2_1 = Math_clz32($1_1 >>> 8 | 0);
   $2_1 = ($1_1 >>> 38 - $2_1 & 1 | $2_1 << 1) ^ 62;
  }
  HEAP32[$0_1 + 16 >> 2] = 0;
  HEAP32[$0_1 + 20 >> 2] = 0;
  HEAP32[$0_1 + 28 >> 2] = $2_1;
  $3_1 = ($2_1 << 2) + 3144196 | 0;
  $4_1 = 1 << $2_1;
  if (!($4_1 & HEAP32[786152])) {
   HEAP32[$3_1 >> 2] = $0_1;
   HEAP32[$0_1 + 24 >> 2] = $3_1;
   HEAP32[$0_1 + 12 >> 2] = $0_1;
   HEAP32[$0_1 + 8 >> 2] = $0_1;
   HEAP32[786152] = $4_1 | HEAP32[786152];
   return;
  }
  block15 : {
   $4_1 = HEAP32[$3_1 >> 2];
   block14 : {
    if ((HEAP32[$4_1 + 4 >> 2] & -8) == ($1_1 | 0)) {
     $2_1 = $4_1;
     break block14;
    }
    $3_1 = $1_1 << (($2_1 | 0) != 31 ? 25 - ($2_1 >>> 1 | 0) | 0 : 0);
    while (1) {
     $5_1 = ($3_1 >>> 29 & 4) + $4_1 | 0;
     $2_1 = HEAP32[$5_1 + 16 >> 2];
     if (!$2_1) {
      break block15
     }
     $3_1 = $3_1 << 1;
     $4_1 = $2_1;
     if (($1_1 | 0) != (HEAP32[$2_1 + 4 >> 2] & -8)) {
      continue
     }
     break;
    };
   }
   $1_1 = HEAP32[$2_1 + 8 >> 2];
   HEAP32[$1_1 + 12 >> 2] = $0_1;
   HEAP32[$2_1 + 8 >> 2] = $0_1;
   HEAP32[$0_1 + 24 >> 2] = 0;
   HEAP32[$0_1 + 12 >> 2] = $2_1;
   HEAP32[$0_1 + 8 >> 2] = $1_1;
   return;
  }
  HEAP32[$5_1 + 16 >> 2] = $0_1;
  HEAP32[$0_1 + 24 >> 2] = $4_1;
  HEAP32[$0_1 + 12 >> 2] = $0_1;
  HEAP32[$0_1 + 8 >> 2] = $0_1;
 }
 
 function $80($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block2 : {
   block1 : {
    if ($2_1 >>> 0 > HEAP32[$0_1 >> 2] - $3_1 >>> 0) {
     $74($0_1, $3_1, $2_1);
     $3_1 = HEAP32[$0_1 + 8 >> 2];
     break block1;
    }
    if (!$2_1) {
     break block2
    }
   }
   if (!$2_1) {
    break block2
   }
   wasm2js_memory_copy($3_1 + HEAP32[$0_1 + 4 >> 2] | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $81($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0;
  $5_1 = HEAP32[$0_1 + 8 >> 2];
  $3_1 = 1;
  block1 : {
   if ($1_1 >>> 0 < 128) {
    break block1
   }
   $3_1 = 2;
   if ($1_1 >>> 0 < 2048) {
    break block1
   }
   $3_1 = $1_1 >>> 0 < 65536 ? 3 : 4;
  }
  if ($3_1 >>> 0 > HEAP32[$0_1 >> 2] - $5_1 >>> 0) {
   $74($0_1, $5_1, $3_1)
  }
  $2_1 = $5_1 + HEAP32[$0_1 + 4 >> 2] | 0;
  block6 : {
   if ($1_1 >>> 0 >= 128) {
    $6_1 = $1_1 & 63 | -128;
    $4_1 = $1_1 >>> 6 | 0;
    if ($1_1 >>> 0 < 2048) {
     HEAP8[$2_1 + 1 | 0] = $6_1;
     HEAP8[$2_1 | 0] = $4_1 | 192;
     break block6;
    }
    $7 = $1_1 >>> 12 | 0;
    $4_1 = $4_1 & 63 | -128;
    if ($1_1 >>> 0 <= 65535) {
     HEAP8[$2_1 + 2 | 0] = $6_1;
     HEAP8[$2_1 + 1 | 0] = $4_1;
     HEAP8[$2_1 | 0] = $7 | 224;
     break block6;
    }
    HEAP8[$2_1 + 3 | 0] = $6_1;
    HEAP8[$2_1 + 2 | 0] = $4_1;
    HEAP8[$2_1 + 1 | 0] = $7 & 63 | -128;
    HEAP8[$2_1 | 0] = $1_1 >>> 18 | -16;
    break block6;
   }
   HEAP8[$2_1 | 0] = $1_1;
  }
  HEAP32[$0_1 + 8 >> 2] = $5_1 + $3_1;
  return 0;
 }
 
 function $82($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $56($0_1, 1052152, $1_1, $2_1) | 0;
 }
 
 function $83($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $84($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $63(8);
  if (!$1_1) {
   $50(4, 8);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1052436;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $85($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1052436;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $86($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $2_1;
 }
 
 function $87($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = 31;
  HEAP32[$0_1 + 16 >> 2] = 0;
  HEAP32[$0_1 + 20 >> 2] = 0;
  if ($1_1 >>> 0 < 16777216) {
   $2_1 = Math_clz32($1_1 >>> 8 | 0);
   $2_1 = ($1_1 >>> 38 - $2_1 & 1 | $2_1 << 1) ^ 62;
  }
  HEAP32[$0_1 + 28 >> 2] = $2_1;
  $3_1 = ($2_1 << 2) + 3144196 | 0;
  $4_1 = 1 << $2_1;
  if (!($4_1 & HEAP32[786152])) {
   HEAP32[$3_1 >> 2] = $0_1;
   HEAP32[$0_1 + 24 >> 2] = $3_1;
   HEAP32[$0_1 + 12 >> 2] = $0_1;
   HEAP32[$0_1 + 8 >> 2] = $0_1;
   HEAP32[786152] = $4_1 | HEAP32[786152];
   return;
  }
  block4 : {
   $4_1 = HEAP32[$3_1 >> 2];
   block3 : {
    if ((HEAP32[$4_1 + 4 >> 2] & -8) == ($1_1 | 0)) {
     $2_1 = $4_1;
     break block3;
    }
    $3_1 = $1_1 << (($2_1 | 0) != 31 ? 25 - ($2_1 >>> 1 | 0) | 0 : 0);
    while (1) {
     $5_1 = ($3_1 >>> 29 & 4) + $4_1 | 0;
     $2_1 = HEAP32[$5_1 + 16 >> 2];
     if (!$2_1) {
      break block4
     }
     $3_1 = $3_1 << 1;
     $4_1 = $2_1;
     if (($1_1 | 0) != (HEAP32[$2_1 + 4 >> 2] & -8)) {
      continue
     }
     break;
    };
   }
   $3_1 = HEAP32[$2_1 + 8 >> 2];
   HEAP32[$3_1 + 12 >> 2] = $0_1;
   HEAP32[$2_1 + 8 >> 2] = $0_1;
   HEAP32[$0_1 + 24 >> 2] = 0;
   HEAP32[$0_1 + 12 >> 2] = $2_1;
   HEAP32[$0_1 + 8 >> 2] = $3_1;
   return;
  }
  HEAP32[$5_1 + 16 >> 2] = $0_1;
  HEAP32[$0_1 + 24 >> 2] = $4_1;
  HEAP32[$0_1 + 12 >> 2] = $0_1;
  HEAP32[$0_1 + 8 >> 2] = $0_1;
 }
 
 function $90($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0, $7 = 0.0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13 = 0, $14_1 = 0, $15_1 = 0, $16 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0;
  $14_1 = global$0 - 48 | 0;
  global$0 = $14_1;
  wasm2js_scratch_store_f64(+$1_1);
  $5_1 = wasm2js_scratch_load_i32(1) | 0;
  $15_1 = $5_1;
  $3_1 = wasm2js_scratch_load_i32(0) | 0;
  block5 : {
   block13 : {
    $6_1 = $5_1 & 2147483647;
    if ($6_1 >>> 0 >= 1074752123) {
     if ($6_1 >>> 0 >= 1075594812) {
      block4 : {
       block3 : {
        if ($6_1 >>> 0 >= 1094263291) {
         if ($6_1 >>> 0 > 2146435071) {
          break block3
         }
         wasm2js_scratch_store_i32(0, $3_1 | 0);
         wasm2js_scratch_store_i32(1, $5_1 & 1048575 | 1096810496);
         $1_1 = +wasm2js_scratch_load_f64();
         $4_1 = +(~~$1_1 | 0);
         HEAPF64[$14_1 >> 3] = $4_1;
         $1_1 = ($1_1 - $4_1) * 16777216.0;
         $5_1 = ~~$1_1;
         $4_1 = +($5_1 | 0);
         HEAPF64[$14_1 + 8 >> 3] = $4_1;
         $1_1 = ($1_1 - $4_1) * 16777216.0;
         HEAPF64[$14_1 + 16 >> 3] = $1_1;
         HEAP32[$14_1 + 40 >> 2] = 0;
         HEAP32[$14_1 + 44 >> 2] = 0;
         HEAP32[$14_1 + 32 >> 2] = 0;
         HEAP32[$14_1 + 36 >> 2] = 0;
         HEAP32[$14_1 + 24 >> 2] = 0;
         HEAP32[$14_1 + 28 >> 2] = 0;
         $13 = $14_1;
         $27 = $14_1 + 24 | 0;
         $2_1 = global$0 - 560 | 0;
         global$0 = $2_1;
         HEAP32[$2_1 + 152 >> 2] = 0;
         HEAP32[$2_1 + 156 >> 2] = 0;
         HEAP32[$2_1 + 144 >> 2] = 0;
         HEAP32[$2_1 + 148 >> 2] = 0;
         HEAP32[$2_1 + 136 >> 2] = 0;
         HEAP32[$2_1 + 140 >> 2] = 0;
         HEAP32[$2_1 + 128 >> 2] = 0;
         HEAP32[$2_1 + 132 >> 2] = 0;
         HEAP32[$2_1 + 120 >> 2] = 0;
         HEAP32[$2_1 + 124 >> 2] = 0;
         HEAP32[$2_1 + 112 >> 2] = 0;
         HEAP32[$2_1 + 116 >> 2] = 0;
         HEAP32[$2_1 + 104 >> 2] = 0;
         HEAP32[$2_1 + 108 >> 2] = 0;
         HEAP32[$2_1 + 96 >> 2] = 0;
         HEAP32[$2_1 + 100 >> 2] = 0;
         HEAP32[$2_1 + 88 >> 2] = 0;
         HEAP32[$2_1 + 92 >> 2] = 0;
         HEAP32[$2_1 + 80 >> 2] = 0;
         HEAP32[$2_1 + 84 >> 2] = 0;
         HEAP32[$2_1 + 72 >> 2] = 0;
         HEAP32[$2_1 + 76 >> 2] = 0;
         HEAP32[$2_1 + 64 >> 2] = 0;
         HEAP32[$2_1 + 68 >> 2] = 0;
         HEAP32[$2_1 + 56 >> 2] = 0;
         HEAP32[$2_1 + 60 >> 2] = 0;
         HEAP32[$2_1 + 48 >> 2] = 0;
         HEAP32[$2_1 + 52 >> 2] = 0;
         HEAP32[$2_1 + 40 >> 2] = 0;
         HEAP32[$2_1 + 44 >> 2] = 0;
         HEAP32[$2_1 + 32 >> 2] = 0;
         HEAP32[$2_1 + 36 >> 2] = 0;
         HEAP32[$2_1 + 24 >> 2] = 0;
         HEAP32[$2_1 + 28 >> 2] = 0;
         HEAP32[$2_1 + 16 >> 2] = 0;
         HEAP32[$2_1 + 20 >> 2] = 0;
         HEAP32[$2_1 + 8 >> 2] = 0;
         HEAP32[$2_1 + 12 >> 2] = 0;
         HEAP32[$2_1 >> 2] = 0;
         HEAP32[$2_1 + 4 >> 2] = 0;
         HEAP32[$2_1 + 312 >> 2] = 0;
         HEAP32[$2_1 + 316 >> 2] = 0;
         HEAP32[$2_1 + 304 >> 2] = 0;
         HEAP32[$2_1 + 308 >> 2] = 0;
         HEAP32[$2_1 + 296 >> 2] = 0;
         HEAP32[$2_1 + 300 >> 2] = 0;
         HEAP32[$2_1 + 288 >> 2] = 0;
         HEAP32[$2_1 + 292 >> 2] = 0;
         HEAP32[$2_1 + 280 >> 2] = 0;
         HEAP32[$2_1 + 284 >> 2] = 0;
         HEAP32[$2_1 + 272 >> 2] = 0;
         HEAP32[$2_1 + 276 >> 2] = 0;
         HEAP32[$2_1 + 264 >> 2] = 0;
         HEAP32[$2_1 + 268 >> 2] = 0;
         HEAP32[$2_1 + 256 >> 2] = 0;
         HEAP32[$2_1 + 260 >> 2] = 0;
         HEAP32[$2_1 + 248 >> 2] = 0;
         HEAP32[$2_1 + 252 >> 2] = 0;
         HEAP32[$2_1 + 240 >> 2] = 0;
         HEAP32[$2_1 + 244 >> 2] = 0;
         HEAP32[$2_1 + 232 >> 2] = 0;
         HEAP32[$2_1 + 236 >> 2] = 0;
         HEAP32[$2_1 + 224 >> 2] = 0;
         HEAP32[$2_1 + 228 >> 2] = 0;
         HEAP32[$2_1 + 216 >> 2] = 0;
         HEAP32[$2_1 + 220 >> 2] = 0;
         HEAP32[$2_1 + 208 >> 2] = 0;
         HEAP32[$2_1 + 212 >> 2] = 0;
         HEAP32[$2_1 + 200 >> 2] = 0;
         HEAP32[$2_1 + 204 >> 2] = 0;
         HEAP32[$2_1 + 192 >> 2] = 0;
         HEAP32[$2_1 + 196 >> 2] = 0;
         HEAP32[$2_1 + 184 >> 2] = 0;
         HEAP32[$2_1 + 188 >> 2] = 0;
         HEAP32[$2_1 + 176 >> 2] = 0;
         HEAP32[$2_1 + 180 >> 2] = 0;
         HEAP32[$2_1 + 168 >> 2] = 0;
         HEAP32[$2_1 + 172 >> 2] = 0;
         HEAP32[$2_1 + 160 >> 2] = 0;
         HEAP32[$2_1 + 164 >> 2] = 0;
         HEAP32[$2_1 + 472 >> 2] = 0;
         HEAP32[$2_1 + 476 >> 2] = 0;
         HEAP32[$2_1 + 464 >> 2] = 0;
         HEAP32[$2_1 + 468 >> 2] = 0;
         HEAP32[$2_1 + 456 >> 2] = 0;
         HEAP32[$2_1 + 460 >> 2] = 0;
         HEAP32[$2_1 + 448 >> 2] = 0;
         HEAP32[$2_1 + 452 >> 2] = 0;
         HEAP32[$2_1 + 440 >> 2] = 0;
         HEAP32[$2_1 + 444 >> 2] = 0;
         HEAP32[$2_1 + 432 >> 2] = 0;
         HEAP32[$2_1 + 436 >> 2] = 0;
         HEAP32[$2_1 + 424 >> 2] = 0;
         HEAP32[$2_1 + 428 >> 2] = 0;
         HEAP32[$2_1 + 416 >> 2] = 0;
         HEAP32[$2_1 + 420 >> 2] = 0;
         HEAP32[$2_1 + 408 >> 2] = 0;
         HEAP32[$2_1 + 412 >> 2] = 0;
         HEAP32[$2_1 + 400 >> 2] = 0;
         HEAP32[$2_1 + 404 >> 2] = 0;
         HEAP32[$2_1 + 392 >> 2] = 0;
         HEAP32[$2_1 + 396 >> 2] = 0;
         HEAP32[$2_1 + 384 >> 2] = 0;
         HEAP32[$2_1 + 388 >> 2] = 0;
         HEAP32[$2_1 + 376 >> 2] = 0;
         HEAP32[$2_1 + 380 >> 2] = 0;
         HEAP32[$2_1 + 368 >> 2] = 0;
         HEAP32[$2_1 + 372 >> 2] = 0;
         HEAP32[$2_1 + 360 >> 2] = 0;
         HEAP32[$2_1 + 364 >> 2] = 0;
         HEAP32[$2_1 + 352 >> 2] = 0;
         HEAP32[$2_1 + 356 >> 2] = 0;
         HEAP32[$2_1 + 344 >> 2] = 0;
         HEAP32[$2_1 + 348 >> 2] = 0;
         HEAP32[$2_1 + 336 >> 2] = 0;
         HEAP32[$2_1 + 340 >> 2] = 0;
         HEAP32[$2_1 + 328 >> 2] = 0;
         HEAP32[$2_1 + 332 >> 2] = 0;
         HEAP32[$2_1 + 320 >> 2] = 0;
         HEAP32[$2_1 + 324 >> 2] = 0;
         wasm2js_memory_fill($2_1 + 480 | 0, 0, 80);
         $16 = HEAP32[263169];
         $3_1 = $1_1 != 0.0 ? 3 : $5_1 ? 2 : 1;
         $12_1 = $3_1 - 1 | 0;
         $8_1 = $16 + $12_1 | 0;
         $5_1 = ($6_1 >>> 20 | 0) - 1046 | 0;
         $6_1 = ($5_1 - 3 | 0) / 24 | 0;
         $18_1 = ($6_1 | 0) > 0 ? $6_1 : 0;
         $6_1 = $18_1 - $12_1 | 0;
         $10_1 = (($18_1 << 2) - ($3_1 << 2) | 0) + 1052692 | 0;
         $3_1 = 0;
         while (1) {
          HEAPF64[($3_1 << 3) + $2_1 >> 3] = ($6_1 | 0) < 0 ? 0.0 : +HEAP32[$10_1 >> 2];
          if ($3_1 >>> 0 < $8_1 >>> 0) {
           $10_1 = $10_1 + 4 | 0;
           $6_1 = $6_1 + 1 | 0;
           $3_1 = ($3_1 >>> 0 < $8_1 >>> 0) + $3_1 | 0;
           if ($8_1 >>> 0 >= $3_1 >>> 0) {
            continue
           }
          }
          break;
         };
         $6_1 = 0;
         while (1) {
          $8_1 = $6_1 + $12_1 | 0;
          $1_1 = 0.0;
          $3_1 = 0;
          while (1) {
           block30 : {
            $1_1 = $1_1 + HEAPF64[($3_1 << 3) + $13 >> 3] * HEAPF64[($8_1 - $3_1 << 3) + $2_1 >> 3];
            if ($3_1 >>> 0 >= $12_1 >>> 0) {
             break block30
            }
            $3_1 = ($3_1 >>> 0 < $12_1 >>> 0) + $3_1 | 0;
            if ($12_1 >>> 0 >= $3_1 >>> 0) {
             continue
            }
           }
           break;
          };
          HEAPF64[($2_1 + 320 | 0) + ($6_1 << 3) >> 3] = $1_1;
          if ($6_1 >>> 0 < $16 >>> 0) {
           $6_1 = ($6_1 >>> 0 < $16 >>> 0) + $6_1 | 0;
           if ($16 >>> 0 >= $6_1 >>> 0) {
            continue
           }
          }
          break;
         };
         $19_1 = Math_imul($18_1, -24) + $5_1 | 0;
         $11_1 = $19_1 - 24 | 0;
         $23_1 = $11_1 >>> 0 > 2046;
         $24_1 = $11_1 >>> 0 < 4294965305;
         $25_1 = ($11_1 | 0) < -1022;
         $26_1 = ($11_1 | 0) > 1023;
         wasm2js_scratch_store_i32(0, 0);
         $28_1 = $23_1 ? ($11_1 >>> 0 >= 3069 ? 3069 : $11_1) - 2046 | 0 : $19_1 - 1047 | 0;
         $29_1 = $24_1 ? ($11_1 >>> 0 <= 4294964336 ? -2960 : $11_1) + 1938 | 0 : $19_1 + 945 | 0;
         wasm2js_scratch_store_i32(1, ($26_1 ? $28_1 : $25_1 ? $29_1 : $11_1) + 1023 << 20);
         $7 = ($26_1 ? ($23_1 ? Infinity : 8988465674311579538646525.0e283) : $25_1 ? ($24_1 ? 0.0 : 2.004168360008973e-292) : 1.0) * +wasm2js_scratch_load_f64();
         $32_1 = ($2_1 + ($16 << 2) | 0) + 476 | 0;
         $33_1 = 47 - $19_1 & 31;
         $30_1 = 48 - $19_1 & 31;
         $31_1 = ($11_1 | 0) > 0;
         $34_1 = $11_1 - 1 | 0;
         $6_1 = $16;
         block34 : {
          label8 : while (1) {
           $5_1 = $6_1;
           $1_1 = HEAPF64[($2_1 + 320 | 0) + ($5_1 << 3) >> 3];
           block51 : {
            if (!$5_1) {
             break block51
            }
            $8_1 = $2_1 + 480 | 0;
            $3_1 = $5_1;
            while (1) {
             $4_1 = +(~~($1_1 * 5.9604644775390625e-08) | 0);
             HEAP32[$8_1 >> 2] = ~~($1_1 + $4_1 * -16777216.0);
             $1_1 = HEAPF64[($2_1 + ($3_1 << 3) | 0) + 312 >> 3] + $4_1;
             $6_1 = ($3_1 | 0) == 1;
             if ($6_1) {
              break block51
             }
             $8_1 = $8_1 + 4 | 0;
             $3_1 = $6_1 ? 1 : $3_1 - 1 | 0;
             if ($3_1) {
              continue
             }
             break;
            };
           }
           $6_1 = 0;
           wasm2js_scratch_store_i32(0, 0);
           block8 : {
            block7 : {
             if (!$26_1) {
              if ($25_1) {
               break block7
              }
              $3_1 = $11_1;
              break block8;
             }
             $1_1 = $1_1 * 8988465674311579538646525.0e283;
             $1_1 = $23_1 ? $1_1 * 8988465674311579538646525.0e283 : $1_1;
             $3_1 = $28_1;
             break block8;
            }
            $1_1 = $1_1 * 2.004168360008973e-292;
            $1_1 = $24_1 ? $1_1 * 2.004168360008973e-292 : $1_1;
            $3_1 = $29_1;
           }
           wasm2js_scratch_store_i32(1, $3_1 + 1023 << 20);
           $1_1 = $1_1 * +wasm2js_scratch_load_f64();
           $1_1 = $1_1 + Math_floor($1_1 * .125) * -8.0;
           $20_1 = ~~$1_1;
           $1_1 = $1_1 - +($20_1 | 0);
           block12 : {
            block302 : {
             block14 : {
              block133 : {
               block11 : {
                if (!$31_1) {
                 if (!$11_1) {
                  $17_1 = HEAP32[($2_1 + ($5_1 << 2) | 0) + 476 >> 2] >> 23;
                  break block11;
                 }
                 $17_1 = 2;
                 $3_1 = 0;
                 if (!($1_1 >= .5)) {
                  break block12
                 }
                 break block133;
                }
                $3_1 = ($2_1 + ($5_1 << 2) | 0) + 476 | 0;
                $10_1 = $3_1;
                $3_1 = HEAP32[$3_1 >> 2];
                $17_1 = $3_1;
                $3_1 = $3_1 >> $30_1;
                $8_1 = $17_1 - ($3_1 << $30_1) | 0;
                HEAP32[$10_1 >> 2] = $8_1;
                $20_1 = $3_1 + $20_1 | 0;
                $17_1 = $8_1 >> $33_1;
               }
               if (($17_1 | 0) <= 0) {
                break block14
               }
              }
              $8_1 = 1;
              block15 : {
               if (!$5_1) {
                break block15
               }
               $10_1 = 0;
               if (($5_1 | 0) != 1) {
                $35_1 = $5_1 & 1;
                $21_1 = $5_1 & 30;
                $3_1 = $2_1 + 480 | 0;
                while (1) {
                 $8_1 = HEAP32[$3_1 >> 2];
                 block20 : {
                  block19 : {
                   if ($10_1) {
                    $10_1 = 16777215
                   } else {
                    if (!$8_1) {
                     break block19
                    }
                    $10_1 = 16777216;
                   }
                   HEAP32[$3_1 >> 2] = $10_1 - $8_1;
                   $10_1 = 0;
                   break block20;
                  }
                  $10_1 = 1;
                 }
                 $22 = $3_1 + 4 | 0;
                 $8_1 = HEAP32[$22 >> 2];
                 block24 : {
                  block23 : {
                   if ($10_1) {
                    if (!$8_1) {
                     break block23
                    }
                    $10_1 = 16777216;
                   } else {
                    $10_1 = 16777215
                   }
                   HEAP32[$22 >> 2] = $10_1 - $8_1;
                   $8_1 = 0;
                   $10_1 = 1;
                   break block24;
                  }
                  $8_1 = 1;
                  $10_1 = 0;
                 }
                 $3_1 = $3_1 + 8 | 0;
                 $6_1 = $6_1 + 2 | 0;
                 if (($6_1 | 0) != ($21_1 | 0)) {
                  continue
                 }
                 break;
                };
                if (!$35_1) {
                 break block15
                }
               }
               $6_1 = ($2_1 + 480 | 0) + ($6_1 << 2) | 0;
               $3_1 = HEAP32[$6_1 >> 2];
               if ($10_1) {
                $10_1 = 16777215
               } else {
                $8_1 = 1;
                if (!$3_1) {
                 break block15
                }
                $10_1 = 16777216;
               }
               HEAP32[$6_1 >> 2] = $10_1 - $3_1;
               $8_1 = 0;
              }
              block27 : {
               if (!$31_1) {
                break block27
               }
               $3_1 = 8388607;
               block28 : {
                switch ($34_1 | 0) {
                case 1:
                 $3_1 = 4194303;
                 break;
                case 0:
                 break block28;
                default:
                 break block27;
                };
               }
               $6_1 = ($2_1 + ($5_1 << 2) | 0) + 476 | 0;
               HEAP32[$6_1 >> 2] = $3_1 & HEAP32[$6_1 >> 2];
              }
              $20_1 = $20_1 + 1 | 0;
              if (($17_1 | 0) == 2) {
               break block302
              }
             }
             $3_1 = $17_1;
             break block12;
            }
            $1_1 = 1.0 - $1_1;
            $1_1 = $8_1 ? $1_1 : $1_1 - $7;
            $3_1 = 2;
           }
           $21_1 = $3_1;
           if ($1_1 == 0.0) {
            $3_1 = $32_1;
            $6_1 = $5_1;
            block32 : {
             $8_1 = $5_1 - 1 | 0;
             if ($8_1 >>> 0 < $16 >>> 0) {
              break block32
             }
             $10_1 = 0;
             while (1) {
              block33 : {
               $10_1 = $10_1 | HEAP32[($2_1 + 480 | 0) + ($8_1 << 2) >> 2];
               if ($8_1 >>> 0 <= $16 >>> 0) {
                break block33
               }
               $8_1 = $8_1 - ($8_1 >>> 0 > $16 >>> 0) | 0;
               if ($8_1 >>> 0 >= $16 >>> 0) {
                continue
               }
              }
              break;
             };
             $6_1 = $5_1;
             if (!$10_1) {
              break block32
             }
             $3_1 = ($2_1 + ($5_1 << 2) | 0) + 476 | 0;
             while (1) {
              $5_1 = $5_1 - 1 | 0;
              $11_1 = $11_1 - 24 | 0;
              $12_1 = HEAP32[$3_1 >> 2];
              $3_1 = $3_1 - 4 | 0;
              if (!$12_1) {
               continue
              }
              break;
             };
             break block34;
            }
            while (1) {
             $6_1 = $6_1 + 1 | 0;
             $8_1 = HEAP32[$3_1 >> 2];
             $3_1 = $3_1 - 4 | 0;
             if (!$8_1) {
              continue
             }
             break;
            };
            if ($5_1 >>> 0 >= $6_1 >>> 0) {
             continue
            }
            $10_1 = $5_1 + 1 | 0;
            while (1) {
             $8_1 = $12_1 + $10_1 | 0;
             HEAPF64[($8_1 << 3) + $2_1 >> 3] = HEAP32[($10_1 + $18_1 << 2) + 1052688 >> 2];
             $3_1 = 0;
             $1_1 = 0.0;
             while (1) {
              block35 : {
               $1_1 = $1_1 + HEAPF64[($3_1 << 3) + $13 >> 3] * HEAPF64[($8_1 - $3_1 << 3) + $2_1 >> 3];
               if ($3_1 >>> 0 >= $12_1 >>> 0) {
                break block35
               }
               $3_1 = ($3_1 >>> 0 < $12_1 >>> 0) + $3_1 | 0;
               if ($12_1 >>> 0 >= $3_1 >>> 0) {
                continue
               }
              }
              break;
             };
             HEAPF64[($2_1 + 320 | 0) + ($10_1 << 3) >> 3] = $1_1;
             $3_1 = ($6_1 >>> 0 > $10_1 >>> 0) + $10_1 | 0;
             if ($6_1 >>> 0 <= $10_1 >>> 0) {
              continue label8
             }
             $10_1 = $3_1;
             if ($3_1 >>> 0 <= $6_1 >>> 0) {
              continue
             }
             break;
            };
            continue;
           }
           break;
          };
          block37 : {
           block39 : {
            block38 : {
             $3_1 = 0 - $11_1 | 0;
             if (($3_1 | 0) <= 1023) {
              if (($3_1 | 0) >= -1022) {
               break block37
              }
              $1_1 = $1_1 * 2.004168360008973e-292;
              if ($3_1 >>> 0 <= 4294965304) {
               break block38
              }
              $3_1 = 969 - $11_1 | 0;
              break block37;
             }
             $1_1 = $1_1 * 8988465674311579538646525.0e283;
             if ($3_1 >>> 0 > 2046) {
              break block39
             }
             $3_1 = -1023 - $11_1 | 0;
             break block37;
            }
            $1_1 = $1_1 * 2.004168360008973e-292;
            $3_1 = ($3_1 >>> 0 <= 4294964336 ? -2960 : $3_1) + 1938 | 0;
            break block37;
           }
           $1_1 = $1_1 * 8988465674311579538646525.0e283;
           $3_1 = ($3_1 >>> 0 >= 3069 ? 3069 : $3_1) - 2046 | 0;
          }
          wasm2js_scratch_store_i32(0, 0);
          wasm2js_scratch_store_i32(1, $3_1 + 1023 << 20);
          $1_1 = $1_1 * +wasm2js_scratch_load_f64();
          block41 : {
           if (!($1_1 >= 16777216.0)) {
            $4_1 = $1_1;
            break block41;
           }
           $4_1 = +(~~($1_1 * 5.9604644775390625e-08) | 0);
           HEAP32[($2_1 + 480 | 0) + ($5_1 << 2) >> 2] = ~~($1_1 + $4_1 * -16777216.0);
           $5_1 = $5_1 + 1 | 0;
           $11_1 = $19_1;
          }
          HEAP32[($2_1 + 480 | 0) + ($5_1 << 2) >> 2] = ~~$4_1;
         }
         block44 : {
          block45 : {
           block43 : {
            if (($11_1 | 0) <= 1023) {
             if (($11_1 | 0) < -1022) {
              break block43
             }
             $1_1 = 1.0;
             break block44;
            }
            if ($11_1 >>> 0 > 2046) {
             break block45
            }
            $11_1 = $11_1 - 1023 | 0;
            $1_1 = 8988465674311579538646525.0e283;
            break block44;
           }
           if ($11_1 >>> 0 > 4294965304) {
            $11_1 = $11_1 + 969 | 0;
            $1_1 = 2.004168360008973e-292;
            break block44;
           }
           $11_1 = ($11_1 >>> 0 <= 4294964336 ? -2960 : $11_1) + 1938 | 0;
           $1_1 = 0.0;
           break block44;
          }
          $11_1 = ($11_1 >>> 0 >= 3069 ? 3069 : $11_1) - 2046 | 0;
          $1_1 = Infinity;
         }
         wasm2js_scratch_store_i32(0, 0);
         wasm2js_scratch_store_i32(1, $11_1 + 1023 << 20);
         $1_1 = $1_1 * +wasm2js_scratch_load_f64();
         if ($5_1 & 1) {
          $13 = $5_1
         } else {
          HEAPF64[($2_1 + 320 | 0) + ($5_1 << 3) >> 3] = $1_1 * +HEAP32[($2_1 + 480 | 0) + ($5_1 << 2) >> 2];
          $1_1 = $1_1 * 5.9604644775390625e-08;
          $13 = $5_1 - 1 | 0;
         }
         if ($5_1) {
          $3_1 = ($2_1 + ($13 << 3) | 0) + 312 | 0;
          $12_1 = ($2_1 + ($13 << 2) | 0) + 476 | 0;
          while (1) {
           $4_1 = $1_1 * 5.9604644775390625e-08;
           HEAPF64[$3_1 >> 3] = $4_1 * +HEAP32[$12_1 >> 2];
           HEAPF64[$3_1 + 8 >> 3] = $1_1 * +HEAP32[$12_1 + 4 >> 2];
           $3_1 = $3_1 - 16 | 0;
           $12_1 = $12_1 - 8 | 0;
           $1_1 = $4_1 * 5.9604644775390625e-08;
           $8_1 = ($13 | 0) != 1;
           $13 = $13 - 2 | 0;
           if ($8_1) {
            continue
           }
           break;
          };
         }
         $17_1 = $5_1 + 1 | 0;
         $8_1 = ($2_1 + 320 | 0) + ($5_1 << 3) | 0;
         $3_1 = $5_1;
         while (1) {
          $10_1 = $3_1;
          $18_1 = $5_1 - $3_1 | 0;
          $3_1 = $16 >>> 0 < $18_1 >>> 0 ? $16 : $18_1;
          block52 : {
           block514 : {
            if (!$3_1) {
             $1_1 = 0.0;
             $12_1 = 0;
             break block514;
            }
            $3_1 = $3_1 + 1 | 0;
            $22 = $3_1 & 1;
            $6_1 = $3_1 & -2;
            $1_1 = 0.0;
            $3_1 = 0;
            $12_1 = 0;
            while (1) {
             $13 = $3_1 + $8_1 | 0;
             $1_1 = $1_1 + HEAPF64[$3_1 + 1052952 >> 3] * HEAPF64[$13 >> 3] + HEAPF64[$3_1 + 1052960 >> 3] * HEAPF64[$13 + 8 >> 3];
             $3_1 = $3_1 + 16 | 0;
             $12_1 = $12_1 + 2 | 0;
             if (($12_1 | 0) != ($6_1 | 0)) {
              continue
             }
             break;
            };
            if (!$22) {
             break block52
            }
           }
           $1_1 = $1_1 + HEAPF64[($12_1 << 3) + 1052952 >> 3] * HEAPF64[($2_1 + 320 | 0) + ($12_1 + $10_1 << 3) >> 3];
          }
          HEAPF64[($2_1 + 160 | 0) + ($18_1 << 3) >> 3] = $1_1;
          $8_1 = $8_1 - 8 | 0;
          $3_1 = $10_1 - 1 | 0;
          if ($10_1) {
           continue
          }
          break;
         };
         $13 = $17_1 & 3;
         block65 : {
          if (!$13) {
           $1_1 = 0.0;
           $12_1 = $5_1;
           break block65;
          }
          $3_1 = ($2_1 + 160 | 0) + ($5_1 << 3) | 0;
          $1_1 = 0.0;
          $12_1 = $5_1;
          while (1) {
           $12_1 = $12_1 - 1 | 0;
           $1_1 = $1_1 + HEAPF64[$3_1 >> 3];
           $3_1 = $3_1 - 8 | 0;
           $13 = $13 - 1 | 0;
           if ($13) {
            continue
           }
           break;
          };
         }
         if ($5_1 >>> 0 >= 3) {
          $3_1 = ($2_1 + ($12_1 << 3) | 0) + 136 | 0;
          while (1) {
           $1_1 = $1_1 + HEAPF64[$3_1 + 24 >> 3] + HEAPF64[$3_1 + 16 >> 3] + HEAPF64[$3_1 + 8 >> 3] + HEAPF64[$3_1 >> 3];
           $3_1 = $3_1 - 32 | 0;
           $13 = ($12_1 | 0) != 3;
           $12_1 = $12_1 - 4 | 0;
           if ($13) {
            continue
           }
           break;
          };
         }
         HEAPF64[$27 >> 3] = $21_1 ? -$1_1 : $1_1;
         $1_1 = HEAPF64[$2_1 + 160 >> 3] - $1_1;
         block67 : {
          if (!$5_1) {
           break block67
          }
          $3_1 = 1;
          while (1) {
           $1_1 = $1_1 + HEAPF64[($2_1 + 160 | 0) + ($3_1 << 3) >> 3];
           if ($3_1 >>> 0 >= $5_1 >>> 0) {
            break block67
           }
           $3_1 = ($3_1 >>> 0 < $5_1 >>> 0) + $3_1 | 0;
           if ($5_1 >>> 0 >= $3_1 >>> 0) {
            continue
           }
           break;
          };
         }
         HEAPF64[$27 + 8 >> 3] = $21_1 ? -$1_1 : $1_1;
         global$0 = $2_1 + 560 | 0;
         $6_1 = $20_1 & 7;
         $5_1 = $15_1;
         if (($5_1 | 0) < -1) {
          $5_1 = 1
         } else {
          $5_1 = ($5_1 | 0) < 0
         }
         if ($5_1) {
          break block4
         }
         HEAP32[$0_1 + 8 >> 2] = $6_1;
         HEAPF64[$0_1 + 16 >> 3] = HEAPF64[$14_1 + 32 >> 3];
         HEAPF64[$0_1 >> 3] = HEAPF64[$14_1 + 24 >> 3];
         break block5;
        }
        $4_1 = $1_1 * .6366197723675814 + 6755399441055744.0 + -6755399441055744.0;
        $1_1 = $1_1 + $4_1 * -1.5707963267341256;
        $9_1 = $4_1 * 6.077100506506192e-11;
        $7 = $1_1 - $9_1;
        wasm2js_scratch_store_f64(+$7);
        $15_1 = wasm2js_scratch_load_i32(1) | 0;
        wasm2js_scratch_load_i32(0) | 0;
        $6_1 = $6_1 >>> 20 | 0;
        block6 : {
         if (($6_1 - ($15_1 >>> 20 & 2047) | 0) < 17) {
          break block6
         }
         $9_1 = $1_1;
         $7 = $4_1 * 6.077100506303966e-11;
         $1_1 = $1_1 - $7;
         $9_1 = $4_1 * 2.0222662487959506e-21 - ($9_1 - $1_1 - $7);
         $7 = $1_1 - $9_1;
         wasm2js_scratch_store_f64(+$7);
         $5_1 = wasm2js_scratch_load_i32(1) | 0;
         wasm2js_scratch_load_i32(0) | 0;
         if (($6_1 - ($5_1 >>> 20 & 2047) | 0) < 50) {
          break block6
         }
         $9_1 = $1_1;
         $7 = $4_1 * 2.0222662487111665e-21;
         $1_1 = $1_1 - $7;
         $9_1 = $4_1 * 8.4784276603689e-32 - ($9_1 - $1_1 - $7);
         $7 = $1_1 - $9_1;
        }
        HEAPF64[$0_1 >> 3] = $7;
        HEAP32[$0_1 + 8 >> 2] = ~~$4_1;
        HEAPF64[$0_1 + 16 >> 3] = $1_1 - $7 - $9_1;
        break block5;
       }
       HEAP32[$0_1 + 8 >> 2] = 0;
       $1_1 = $1_1 - $1_1;
       HEAPF64[$0_1 + 16 >> 3] = $1_1;
       HEAPF64[$0_1 >> 3] = $1_1;
       break block5;
      }
      HEAP32[$0_1 + 8 >> 2] = 0 - $6_1;
      HEAPF64[$0_1 + 16 >> 3] = -HEAPF64[$14_1 + 32 >> 3];
      HEAPF64[$0_1 >> 3] = -HEAPF64[$14_1 + 24 >> 3];
      break block5;
     }
     if ($6_1 >>> 0 >= 1075183037) {
      if (($6_1 | 0) == 1075388923) {
       $4_1 = $1_1 * .6366197723675814 + 6755399441055744.0 + -6755399441055744.0;
       $1_1 = $1_1 + $4_1 * -1.5707963267341256;
       $9_1 = $4_1 * 6.077100506506192e-11;
       $7 = $1_1 - $9_1;
       wasm2js_scratch_store_f64(+$7);
       $3_1 = wasm2js_scratch_load_i32(1) | 0;
       wasm2js_scratch_load_i32(0) | 0;
       block10 : {
        if (($3_1 & 2146435072) >>> 0 > 1058013183) {
         break block10
        }
        $9_1 = $1_1;
        $7 = $4_1 * 6.077100506303966e-11;
        $1_1 = $1_1 - $7;
        $9_1 = $4_1 * 2.0222662487959506e-21 - ($9_1 - $1_1 - $7);
        $7 = $1_1 - $9_1;
        wasm2js_scratch_store_f64(+$7);
        $3_1 = wasm2js_scratch_load_i32(1) | 0;
        wasm2js_scratch_load_i32(0) | 0;
        $15_1 = $3_1 & 2130706432;
        if (!(($15_1 | 0) == 1023410175 | $15_1 >>> 0 < 1023410175)) {
         break block10
        }
        $9_1 = $1_1;
        $7 = $4_1 * 2.0222662487111665e-21;
        $1_1 = $1_1 - $7;
        $9_1 = $4_1 * 8.4784276603689e-32 - ($9_1 - $1_1 - $7);
        $7 = $1_1 - $9_1;
       }
       HEAPF64[$0_1 >> 3] = $7;
       HEAP32[$0_1 + 8 >> 2] = ~~$4_1;
       HEAPF64[$0_1 + 16 >> 3] = $1_1 - $7 - $9_1;
       break block5;
      }
      if (($15_1 | 0) >= 0) {
       HEAP32[$0_1 + 8 >> 2] = 4;
       $1_1 = $1_1 + -6.2831853069365025;
       $4_1 = $1_1 + -2.430840202602477e-10;
       HEAPF64[$0_1 >> 3] = $4_1;
       HEAPF64[$0_1 + 16 >> 3] = $1_1 - $4_1 + -2.430840202602477e-10;
       break block5;
      }
      HEAP32[$0_1 + 8 >> 2] = -4;
      $1_1 = $1_1 + 6.2831853069365025;
      $4_1 = $1_1 + 2.430840202602477e-10;
      HEAPF64[$0_1 >> 3] = $4_1;
      HEAPF64[$0_1 + 16 >> 3] = $1_1 - $4_1 + 2.430840202602477e-10;
      break block5;
     }
     if (($6_1 | 0) == 1074977148) {
      break block13
     }
     if (($15_1 | 0) >= 0) {
      HEAP32[$0_1 + 8 >> 2] = 3;
      $1_1 = $1_1 + -4.712388980202377;
      $4_1 = $1_1 + -1.8231301519518578e-10;
      HEAPF64[$0_1 >> 3] = $4_1;
      HEAPF64[$0_1 + 16 >> 3] = $1_1 - $4_1 + -1.8231301519518578e-10;
      break block5;
     }
     HEAP32[$0_1 + 8 >> 2] = -3;
     $1_1 = $1_1 + 4.712388980202377;
     $4_1 = $1_1 + 1.8231301519518578e-10;
     HEAPF64[$0_1 >> 3] = $4_1;
     HEAPF64[$0_1 + 16 >> 3] = $1_1 - $4_1 + 1.8231301519518578e-10;
     break block5;
    }
    if (($5_1 & 1048575) != 598523) {
     if ($6_1 >>> 0 >= 1073928573) {
      if (!(($15_1 | 0) < 0 | ($15_1 | 0) < -1)) {
       HEAP32[$0_1 + 8 >> 2] = 2;
       $1_1 = $1_1 + -3.1415926534682512;
       $4_1 = $1_1 + -1.2154201013012384e-10;
       HEAPF64[$0_1 >> 3] = $4_1;
       HEAPF64[$0_1 + 16 >> 3] = $1_1 - $4_1 + -1.2154201013012384e-10;
       break block5;
      }
      HEAP32[$0_1 + 8 >> 2] = -2;
      $1_1 = $1_1 + 3.1415926534682512;
      $4_1 = $1_1 + 1.2154201013012384e-10;
      HEAPF64[$0_1 >> 3] = $4_1;
      HEAPF64[$0_1 + 16 >> 3] = $1_1 - $4_1 + 1.2154201013012384e-10;
      break block5;
     }
     if (($15_1 | 0) < 0) {
      HEAP32[$0_1 + 8 >> 2] = -1;
      $1_1 = $1_1 + 1.5707963267341256;
      $4_1 = $1_1 + 6.077100506506192e-11;
      HEAPF64[$0_1 >> 3] = $4_1;
      HEAPF64[$0_1 + 16 >> 3] = $1_1 - $4_1 + 6.077100506506192e-11;
      break block5;
     }
     HEAP32[$0_1 + 8 >> 2] = 1;
     $1_1 = $1_1 + -1.5707963267341256;
     $4_1 = $1_1 + -6.077100506506192e-11;
     HEAPF64[$0_1 >> 3] = $4_1;
     HEAPF64[$0_1 + 16 >> 3] = $1_1 - $4_1 + -6.077100506506192e-11;
     break block5;
    }
    $4_1 = $1_1 * .6366197723675814 + 6755399441055744.0 + -6755399441055744.0;
    $1_1 = $1_1 + $4_1 * -1.5707963267341256;
    $9_1 = $4_1 * 6.077100506506192e-11;
    $7 = $1_1 - $9_1;
    wasm2js_scratch_store_f64(+$7);
    $3_1 = wasm2js_scratch_load_i32(1) | 0;
    wasm2js_scratch_load_i32(0) | 0;
    $6_1 = $6_1 >>> 20 | 0;
    block195 : {
     if (($6_1 - ($3_1 >>> 20 & 2047) | 0) < 17) {
      break block195
     }
     $9_1 = $1_1;
     $7 = $4_1 * 6.077100506303966e-11;
     $1_1 = $1_1 - $7;
     $9_1 = $4_1 * 2.0222662487959506e-21 - ($9_1 - $1_1 - $7);
     $7 = $1_1 - $9_1;
     wasm2js_scratch_store_f64(+$7);
     $15_1 = wasm2js_scratch_load_i32(1) | 0;
     wasm2js_scratch_load_i32(0) | 0;
     if (($6_1 - ($15_1 >>> 20 & 2047) | 0) < 50) {
      break block195
     }
     $9_1 = $1_1;
     $7 = $4_1 * 2.0222662487111665e-21;
     $1_1 = $1_1 - $7;
     $9_1 = $4_1 * 8.4784276603689e-32 - ($9_1 - $1_1 - $7);
     $7 = $1_1 - $9_1;
    }
    HEAPF64[$0_1 >> 3] = $7;
    HEAP32[$0_1 + 8 >> 2] = ~~$4_1;
    HEAPF64[$0_1 + 16 >> 3] = $1_1 - $7 - $9_1;
    break block5;
   }
   $4_1 = $1_1 * .6366197723675814 + 6755399441055744.0 + -6755399441055744.0;
   $1_1 = $1_1 + $4_1 * -1.5707963267341256;
   $9_1 = $4_1 * 6.077100506506192e-11;
   $7 = $1_1 - $9_1;
   wasm2js_scratch_store_f64(+$7);
   $5_1 = wasm2js_scratch_load_i32(1) | 0;
   wasm2js_scratch_load_i32(0) | 0;
   block21 : {
    if (($5_1 & 2146435072) >>> 0 > 1058013183) {
     break block21
    }
    $9_1 = $1_1;
    $7 = $4_1 * 6.077100506303966e-11;
    $1_1 = $1_1 - $7;
    $9_1 = $4_1 * 2.0222662487959506e-21 - ($9_1 - $1_1 - $7);
    $7 = $1_1 - $9_1;
    wasm2js_scratch_store_f64(+$7);
    $5_1 = wasm2js_scratch_load_i32(1) | 0;
    wasm2js_scratch_load_i32(0) | 0;
    $3_1 = $5_1 & 2130706432;
    if (!(($3_1 | 0) == 1023410175 | $3_1 >>> 0 < 1023410175)) {
     break block21
    }
    $9_1 = $1_1;
    $7 = $4_1 * 2.0222662487111665e-21;
    $1_1 = $1_1 - $7;
    $9_1 = $4_1 * 8.4784276603689e-32 - ($9_1 - $1_1 - $7);
    $7 = $1_1 - $9_1;
   }
   HEAPF64[$0_1 >> 3] = $7;
   HEAP32[$0_1 + 8 >> 2] = ~~$4_1;
   HEAPF64[$0_1 + 16 >> 3] = $1_1 - $7 - $9_1;
  }
  global$0 = $14_1 + 48 | 0;
 }
 
 function $91($0_1) {
  var $1_1 = 0.0, $2_1 = 0.0, $3_1 = 0.0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7 = 0.0, $8_1 = 0, $9_1 = 0;
  $5_1 = global$0 - 32 | 0;
  global$0 = $5_1;
  wasm2js_scratch_store_f64(+$0_1);
  $8_1 = wasm2js_scratch_load_i32(1) | 0;
  $9_1 = wasm2js_scratch_load_i32(0) | 0;
  block7 : {
   block4 : {
    block3 : {
     block2 : {
      block5 : {
       block1 : {
        if (32 >= 32) {
         $4_1 = $8_1 >>> $4_1 | 0
        } else {
         $4_1 = ((1 << $4_1) - 1 & $8_1) << 32 - $4_1 | $9_1 >>> $4_1
        }
        $4_1 = $4_1 & 2147483647;
        if ($4_1 >>> 0 >= 1072243196) {
         if ($4_1 >>> 0 > 2146435071) {
          break block1
         }
         $90($5_1 + 8 | 0, $0_1);
         $3_1 = HEAPF64[$5_1 + 24 >> 3];
         $1_1 = HEAPF64[$5_1 + 8 >> 3];
         $0_1 = $1_1 * $1_1;
         switch ((HEAP32[$5_1 + 16 >> 2] & 3) - 1 | 0) {
         case 0:
          break block3;
         case 1:
          break block4;
         case 2:
          break block5;
         default:
          break block2;
         };
        }
        if (!~~$0_1) {
         $1_1 = 1.0;
         if ($4_1 >>> 0 < 1044816030) {
          break block7
         }
        }
        $1_1 = $0_1 * $0_1;
        $3_1 = $1_1 * .5;
        $2_1 = 1.0 - $3_1;
        $3_1 = 1.0 - $2_1 - $3_1;
        $6_1 = $3_1;
        $3_1 = $1_1 * $1_1;
        $1_1 = $2_1 + ($6_1 + ($1_1 * ($1_1 * ($1_1 * ($1_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $3_1 * $3_1 * ($1_1 * ($1_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) + $0_1 * -0.0));
        break block7;
       }
       $1_1 = $0_1 - $0_1;
       break block7;
      }
      $2_1 = $1_1 * $0_1;
      $1_1 = $1_1 - ($2_1 * .16666666666666632 + ($0_1 * ($3_1 * .5 - $2_1 * ($0_1 * ($0_1 * $0_1) * ($0_1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($0_1 * ($0_1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249))) - $3_1));
      break block7;
     }
     $2_1 = $0_1 * .5;
     $7 = 1.0 - $2_1;
     $2_1 = 1.0 - $7 - $2_1;
     $6_1 = $2_1;
     $2_1 = $0_1 * $0_1;
     $1_1 = $7 + ($6_1 + ($0_1 * ($0_1 * ($0_1 * ($0_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $2_1 * $2_1 * ($0_1 * ($0_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) - $1_1 * $3_1));
     break block7;
    }
    $2_1 = $1_1 * $0_1;
    $1_1 = -($1_1 - ($2_1 * .16666666666666632 + ($0_1 * ($3_1 * .5 - $2_1 * ($0_1 * ($0_1 * $0_1) * ($0_1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($0_1 * ($0_1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249))) - $3_1)));
    break block7;
   }
   $2_1 = $0_1 * .5;
   $7 = 1.0 - $2_1;
   $2_1 = 1.0 - $7 - $2_1;
   $6_1 = $2_1;
   $2_1 = $0_1 * $0_1;
   $1_1 = -($7 + ($6_1 + ($0_1 * ($0_1 * ($0_1 * ($0_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $2_1 * $2_1 * ($0_1 * ($0_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) - $1_1 * $3_1)));
  }
  global$0 = $5_1 + 32 | 0;
  return $1_1;
 }
 
 function $92($0_1) {
  var $1_1 = 0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0.0;
  $7 = global$0 - 16 | 0;
  wasm2js_scratch_store_f64(+$0_1);
  $1_1 = wasm2js_scratch_load_i32(1) | 0;
  $8_1 = wasm2js_scratch_load_i32(0) | 0;
  $4_1 = $8_1;
  $6_1 = 63;
  $3_1 = 31;
  if ($6_1 >>> 0 >= 32) {
   $4_1 = $1_1 >>> $3_1 | 0
  } else {
   $4_1 = ((1 << $3_1) - 1 & $1_1) << 32 - $3_1 | $4_1 >>> $3_1
  }
  $5_1 = $1_1;
  $1_1 = $8_1;
  $6_1 = 32;
  $3_1 = 0;
  block4 : {
   block7 : {
    block9 : {
     block8 : {
      block6 : {
       block2 : {
        if ($6_1 >>> 0 >= 32) {
         $1_1 = $5_1 >>> $3_1 | 0
        } else {
         $1_1 = ((1 << $3_1) - 1 & $5_1) << 32 - $3_1 | $1_1 >>> $3_1
        }
        $1_1 = $1_1 & 2147483647;
        block3 : {
         if ($1_1 >>> 0 >= 1082532651) {
          if ($0_1 != $0_1) {
           return $0_1
          }
          if ($0_1 > 709.782712893384) {
           break block2
          }
          if (!($0_1 < -708.3964185322641)) {
           break block3
          }
          HEAPF32[$7 + 4 >> 2] = -1.401298464324817e-45 / $0_1;
          if (!($0_1 < -745.1332191019411)) {
           break block3
          }
          break block4;
         }
         if ($1_1 >>> 0 <= 1071001154) {
          if ($1_1 >>> 0 <= 1043333120) {
           break block6
          }
          $1_1 = 0;
          $2_1 = $0_1;
          break block7;
         }
         if ($1_1 >>> 0 <= 1072734897) {
          break block8
         }
        }
        $1_1 = ~~($0_1 * 1.4426950408889634 + HEAPF64[($4_1 << 3) + 1053016 >> 3]);
        break block9;
       }
       return $0_1 * 8988465674311579538646525.0e283;
      }
      HEAPF64[$7 + 8 >> 3] = $0_1 + 8988465674311579538646525.0e283;
      return $0_1 + 1.0;
     }
     $1_1 = ($4_1 ^ 1) - $4_1 | 0;
    }
    $2_1 = +($1_1 | 0);
    $0_1 = $0_1 + $2_1 * -.6931471803691238;
    $9_1 = $2_1 * 1.9082149292705877e-10;
    $2_1 = $0_1 - $9_1;
   }
   $10_1 = $0_1;
   $0_1 = $2_1 * $2_1;
   $0_1 = $2_1 - $0_1 * ($0_1 * ($0_1 * ($0_1 * ($0_1 * 4.1381367970572385e-08 + -1.6533902205465252e-06) + 6.613756321437934e-05) + -2.7777777777015593e-03) + .16666666666666602);
   $2_1 = $10_1 + ($2_1 * $0_1 / (2.0 - $0_1) - $9_1) + 1.0;
   if (!$1_1) {
    break block4
   }
   block11 : {
    block13 : {
     block12 : {
      if (($1_1 | 0) <= 1023) {
       if (($1_1 | 0) >= -1022) {
        break block11
       }
       $2_1 = $2_1 * 2.004168360008973e-292;
       if ($1_1 >>> 0 <= 4294965304) {
        break block12
       }
       $1_1 = $1_1 + 969 | 0;
       break block11;
      }
      $2_1 = $2_1 * 8988465674311579538646525.0e283;
      if ($1_1 >>> 0 > 2046) {
       break block13
      }
      $1_1 = $1_1 - 1023 | 0;
      break block11;
     }
     $2_1 = $2_1 * 2.004168360008973e-292;
     $1_1 = ($1_1 >>> 0 <= 4294964336 ? -2960 : $1_1) + 1938 | 0;
     break block11;
    }
    $2_1 = $2_1 * 8988465674311579538646525.0e283;
    $1_1 = ($1_1 >>> 0 >= 3069 ? 3069 : $1_1) - 2046 | 0;
   }
   $4_1 = 0;
   $5_1 = $1_1 + 1023 | 0;
   $6_1 = 52;
   $3_1 = 20;
   if ($6_1 >>> 0 >= 32) {
    $1_1 = $5_1 << $3_1;
    $4_1 = 0;
   } else {
    $1_1 = (1 << $3_1) - 1 & $5_1 >>> 32 - $3_1 | $4_1 << $3_1;
    $4_1 = $5_1 << $3_1;
   }
   wasm2js_scratch_store_i32(0, $4_1 | 0);
   wasm2js_scratch_store_i32(1, $1_1 | 0);
   $2_1 = $2_1 * +wasm2js_scratch_load_f64();
  }
  return $2_1;
 }
 
 function $94($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0, $13 = 0, $14_1 = 0.0, $15_1 = 0.0, $16 = 0, $17_1 = 0.0, $18_1 = 0.0, $19_1 = 0.0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0, wasm2js_i32$2 = 0;
  $2_1 = 1.0;
  wasm2js_scratch_store_f64(+$1_1);
  block : {
   $3_1 = wasm2js_scratch_load_i32(1) | 0;
   $12_1 = $3_1;
   $4_1 = $3_1 & 2147483647;
   $8_1 = wasm2js_scratch_load_i32(0) | 0;
   if (!($4_1 | $8_1)) {
    break block
   }
   wasm2js_scratch_store_f64(+$0_1);
   $5_1 = wasm2js_scratch_load_i32(1) | 0;
   $7 = wasm2js_scratch_load_i32(0) | 0;
   if (!($7 | ($5_1 | 0) != 1072693248)) {
    break block
   }
   block10 : {
    block11 : {
     block8 : {
      block7 : {
       block6 : {
        block2 : {
         $13 = $5_1 & 2147483647;
         if ($13 >>> 0 > 2146435072) {
          break block2
         }
         block4 : {
          if (($13 | 0) == 2146435072) {
           if ($7) {
            break block2
           }
           if ($4_1 >>> 0 > 2146435072) {
            break block2
           }
           break block4;
          }
          if ($4_1 >>> 0 >= 2146435073) {
           break block2
          }
         }
         if (($4_1 | 0) == 2146435072 & ($8_1 | 0) != 0) {
          break block2
         }
         if (($5_1 | 0) < 0) {
          break block6
         }
         break block7;
        }
        return $0_1 + $1_1;
       }
       $16 = 2;
       if ($4_1 >>> 0 > 1128267775) {
        break block8
       }
       if ($4_1 >>> 0 < 1072693248) {
        break block7
       }
       $9_1 = $4_1 >>> 20 | 0;
       if ($4_1 >>> 0 <= 1094713343) {
        if ($8_1) {
         break block10
        }
        $8_1 = 1043 - $9_1 | 0;
        $9_1 = $4_1 >>> $8_1 | 0;
        if (($4_1 | 0) != $9_1 << $8_1) {
         break block11
        }
        $10_1 = 2 - ($9_1 & 1) | 0;
        break block11;
       }
       $9_1 = 1075 - $9_1 | 0;
       $10_1 = $8_1 >>> $9_1 | 0;
       $16 = 0;
       if (($8_1 | 0) != $10_1 << $9_1) {
        break block8
       }
       $16 = 2 - ($10_1 & 1) | 0;
       break block8;
      }
      $16 = 0;
     }
     $10_1 = $16;
     if ($8_1) {
      break block10
     }
    }
    block14 : {
     block16 : {
      block17 : {
       block15 : {
        block13 : {
         if (($4_1 | 0) != 1072693248) {
          if (($4_1 | 0) != 2146435072) {
           break block13
          }
          if (!($7 | $13 - 1072693248)) {
           break block
          }
          if ($13 >>> 0 > 1072693247) {
           break block14
          }
          return ($3_1 | 0) >= 0 ? 0.0 : -$1_1;
         }
         $10_1 = $3_1;
         if (($3_1 | 0) < -1) {
          $3_1 = 1
         } else {
          $3_1 = ($10_1 | 0) < 0
         }
         if ($3_1) {
          break block15
         }
         return $0_1;
        }
        if (($12_1 | 0) == 1071644672) {
         break block16
        }
        if (($12_1 | 0) == 1073741824) {
         break block17
        }
        break block10;
       }
       return 1.0 / $0_1;
      }
      return $0_1 * $0_1;
     }
     if (($5_1 | 0) < 0) {
      break block10
     }
     return Math_sqrt($0_1);
    }
    return ($3_1 | 0) >= 0 ? $1_1 : 0.0;
   }
   $2_1 = Math_abs($0_1);
   block20 : {
    block18 : {
     if ($7) {
      break block18
     }
     if (($5_1 | 0) < 0) {
      if (($5_1 | 0) == -2147483648) {
       break block20
      }
      if (($5_1 | 0) == -1074790400) {
       break block20
      }
      if (($5_1 | 0) != -1048576) {
       break block18
      }
      break block20;
     }
     if (!$5_1) {
      break block20
     }
     if (($5_1 | 0) == 1072693248) {
      break block20
     }
     if (($5_1 | 0) == 2146435072) {
      break block20
     }
    }
    $14_1 = 1.0;
    $9_1 = $5_1;
    if (($9_1 | 0) > 0) {
     $5_1 = 1
    } else {
     $5_1 = ($9_1 | 0) >= 0
    }
    block21 : {
     if ($5_1) {
      break block21
     }
     block23 : {
      switch ($10_1 | 0) {
      case 0:
       $1_1 = $0_1 - $0_1;
       return $1_1 / $1_1;
      case 1:
       break block23;
      default:
       break block21;
      };
     }
     $14_1 = -1.0;
    }
    block27 : {
     if ($4_1 >>> 0 <= 1105199104) {
      wasm2js_scratch_store_f64(+($2_1 * 9007199254740992.0));
      $10_1 = wasm2js_scratch_load_i32(1) | 0;
      $5_1 = wasm2js_scratch_load_i32(0) | 0;
      wasm2js_scratch_store_f64(+$2_1);
      wasm2js_scratch_load_i32(1) | 0;
      $7 = $13 >>> 0 < 1048576;
      $5_1 = (wasm2js_i32$0 = $5_1, wasm2js_i32$1 = wasm2js_scratch_load_i32(0) | 0, wasm2js_i32$2 = $7, wasm2js_i32$2 ? wasm2js_i32$0 : wasm2js_i32$1);
      $12_1 = $7 ? $10_1 : $13;
      $8_1 = $12_1 & 1048575;
      $4_1 = $8_1 | 1072693248;
      $12_1 = ($12_1 >> 20) + ($7 ? -1076 : -1023) | 0;
      $7 = 0;
      block25 : {
       if ($8_1 >>> 0 < 235663) {
        break block25
       }
       if ($8_1 >>> 0 < 767610) {
        $7 = 1;
        break block25;
       }
       $4_1 = $8_1 | 1071644672;
       $12_1 = $12_1 + 1 | 0;
      }
      $8_1 = $7 << 3;
      $19_1 = HEAPF64[$8_1 + 1053048 >> 3];
      $0_1 = HEAPF64[$8_1 + 1053032 >> 3];
      wasm2js_scratch_store_i32(0, $5_1 | 0);
      wasm2js_scratch_store_i32(1, $4_1 | 0);
      $11_1 = +wasm2js_scratch_load_f64();
      $2_1 = 1.0 / ($0_1 + $11_1);
      $15_1 = $2_1;
      wasm2js_scratch_store_i32(0, 0);
      wasm2js_scratch_store_i32(1, (($7 << 18) + ($4_1 >>> 1 | 0) | 0) + 537395200 | 0);
      $6_1 = $11_1 - $0_1;
      $18_1 = $6_1;
      $17_1 = +wasm2js_scratch_load_f64();
      $6_1 = $6_1 * $2_1;
      wasm2js_scratch_store_f64(+$6_1);
      $5_1 = wasm2js_scratch_load_i32(1) | 0;
      wasm2js_scratch_load_i32(0) | 0;
      wasm2js_scratch_store_i32(0, 0);
      wasm2js_scratch_store_i32(1, $5_1 | 0);
      $2_1 = +wasm2js_scratch_load_f64();
      $0_1 = $15_1 * ($18_1 - $17_1 * $2_1 - ($0_1 - $17_1 + $11_1) * $2_1);
      $15_1 = $0_1;
      $11_1 = $2_1 * $2_1;
      $18_1 = $0_1 * ($6_1 + $2_1);
      $0_1 = $6_1 * $6_1;
      $17_1 = $18_1 + $0_1 * $0_1 * ($0_1 * ($0_1 * ($0_1 * ($0_1 * ($0_1 * .20697501780033842 + .23066074577556175) + .272728123808534) + .33333332981837743) + .4285714285785502) + .5999999999999946);
      wasm2js_scratch_store_f64(+($11_1 + 3.0 + $17_1));
      $9_1 = wasm2js_scratch_load_i32(1) | 0;
      wasm2js_scratch_load_i32(0) | 0;
      wasm2js_scratch_store_i32(0, 0);
      wasm2js_scratch_store_i32(1, $9_1 | 0);
      $0_1 = +wasm2js_scratch_load_f64();
      $6_1 = $15_1 * $0_1 + $6_1 * ($17_1 - ($0_1 + -3.0 - $11_1));
      $2_1 = $2_1 * $0_1;
      wasm2js_scratch_store_f64(+($6_1 + $2_1));
      $5_1 = wasm2js_scratch_load_i32(1) | 0;
      wasm2js_scratch_load_i32(0) | 0;
      wasm2js_scratch_store_i32(0, 0);
      wasm2js_scratch_store_i32(1, $5_1 | 0);
      $0_1 = +wasm2js_scratch_load_f64();
      $2_1 = $19_1 + (($6_1 - ($0_1 - $2_1)) * .9617966939259756 + $0_1 * -7.028461650952758e-09);
      $15_1 = $2_1;
      $6_1 = HEAPF64[$8_1 + 1053064 >> 3];
      $11_1 = $0_1 * .9617967009544373;
      $0_1 = $6_1 + ($2_1 + $11_1);
      $2_1 = +($12_1 | 0);
      wasm2js_scratch_store_f64(+($0_1 + $2_1));
      $5_1 = wasm2js_scratch_load_i32(1) | 0;
      wasm2js_scratch_load_i32(0) | 0;
      wasm2js_scratch_store_i32(0, 0);
      wasm2js_scratch_store_i32(1, $5_1 | 0);
      $0_1 = +wasm2js_scratch_load_f64();
      $6_1 = $15_1 - ($0_1 - $2_1 - $6_1 - $11_1);
      break block27;
     }
     block29 : {
      block30 : {
       if ($4_1 >>> 0 <= 1139802112) {
        if ($13 >>> 0 < 1072693247) {
         break block29
        }
        if ($13 >>> 0 > 1072693248) {
         break block30
        }
        $0_1 = $2_1 + -1.0;
        $2_1 = $0_1 * 1.9259629911266175e-08 + $0_1 * $0_1 * (.5 - $0_1 * ($0_1 * -.25 + .3333333333333333)) * -1.4426950408889634;
        $6_1 = $0_1 * 1.4426950216293335;
        wasm2js_scratch_store_f64(+($2_1 + $6_1));
        $9_1 = wasm2js_scratch_load_i32(1) | 0;
        wasm2js_scratch_load_i32(0) | 0;
        wasm2js_scratch_store_i32(0, 0);
        wasm2js_scratch_store_i32(1, $9_1 | 0);
        $0_1 = +wasm2js_scratch_load_f64();
        $6_1 = $2_1 - ($0_1 - $6_1);
        break block27;
       }
       if ($13 >>> 0 <= 1072693247) {
        return ($3_1 | 0) < 0 ? Infinity : 0.0
       }
       return ($12_1 | 0) > 0 ? Infinity : 0.0;
      }
      if (($12_1 | 0) <= 0) {
       return $14_1 * 1.0e-300 * 1.0e-300
      }
      return $14_1 * 1.e+300 * 1.e+300;
     }
     if (($3_1 | 0) >= 0) {
      return $14_1 * 1.0e-300 * 1.0e-300
     }
     return $14_1 * 1.e+300 * 1.e+300;
    }
    wasm2js_scratch_store_i32(0, 0);
    wasm2js_scratch_store_i32(1, $3_1 | 0);
    $11_1 = +wasm2js_scratch_load_f64();
    $2_1 = $0_1 * $11_1;
    $1_1 = ($1_1 - $11_1) * $0_1 + $1_1 * $6_1;
    $0_1 = $2_1 + $1_1;
    wasm2js_scratch_store_f64(+$0_1);
    $9_1 = wasm2js_scratch_load_i32(1) | 0;
    $3_1 = $9_1;
    $7 = wasm2js_scratch_load_i32(0) | 0;
    block35 : {
     block36 : {
      $4_1 = $3_1;
      if (($4_1 | 0) <= 1083179007) {
       if (($4_1 & 2147482624) >>> 0 <= 1083231231) {
        break block35
       }
       if ($7 | $4_1 + 1064252416) {
        break block36
       }
       if (!($0_1 - $2_1 >= $1_1)) {
        break block35
       }
       return $14_1 * 1.0e-300 * 1.0e-300;
      }
      if ($7 | $4_1 - 1083179008) {
       return $14_1 * 1.e+300 * 1.e+300
      }
      if (!($1_1 + 8.008566259537294e-17 > $0_1 - $2_1)) {
       break block35
      }
      return $14_1 * 1.e+300 * 1.e+300;
     }
     return $14_1 * 1.0e-300 * 1.0e-300;
    }
    $7 = 0;
    if (($4_1 & 2147483647) >>> 0 > 1071644672) {
     $4_1 = $4_1 + (1048576 >>> ($4_1 >>> 20 | 0) + 2 | 0) | 0;
     $8_1 = $4_1 >>> 20 | 0;
     $7 = ($4_1 & 1048575 | 1048576) >>> 19 - $8_1 | 0;
     $7 = ($3_1 | 0) < 0 ? 0 - $7 | 0 : $7;
     wasm2js_scratch_store_i32(0, 0);
     wasm2js_scratch_store_i32(1, $4_1 & -1048576 >> $8_1 + 1);
     $2_1 = $2_1 - +wasm2js_scratch_load_f64();
     wasm2js_scratch_store_f64(+($1_1 + $2_1));
     $5_1 = wasm2js_scratch_load_i32(1) | 0;
     wasm2js_scratch_load_i32(0) | 0;
     $3_1 = $5_1;
    }
    wasm2js_scratch_store_i32(0, 0);
    wasm2js_scratch_store_i32(1, $3_1 | 0);
    $0_1 = +wasm2js_scratch_load_f64();
    $6_1 = $0_1 * .6931471824645996;
    $2_1 = ($1_1 - ($0_1 - $2_1)) * .6931471805599453 + $0_1 * -1.904654299957768e-09;
    $1_1 = $6_1 + $2_1;
    $0_1 = $1_1 * $1_1;
    $0_1 = $1_1 - $0_1 * ($0_1 * ($0_1 * ($0_1 * ($0_1 * 4.1381367970572385e-08 + -1.6533902205465252e-06) + 6.613756321437934e-05) + -2.7777777777015593e-03) + .16666666666666602);
    $15_1 = $1_1 * $0_1 / ($0_1 + -2.0);
    $0_1 = $2_1 - ($1_1 - $6_1);
    $1_1 = $1_1 - ($15_1 - ($0_1 + $1_1 * $0_1)) + 1.0;
    wasm2js_scratch_store_f64(+$1_1);
    $5_1 = wasm2js_scratch_load_i32(1) | 0;
    $3_1 = wasm2js_scratch_load_i32(0) | 0;
    $4_1 = ($7 << 20) + $5_1 | 0;
    block40 : {
     if (($4_1 | 0) >= 1048576) {
      wasm2js_scratch_store_i32(0, $3_1 | 0);
      wasm2js_scratch_store_i32(1, $4_1 | 0);
      $0_1 = +wasm2js_scratch_load_f64();
      break block40;
     }
     block1 : {
      block3 : {
       block24 : {
        $3_1 = $7;
        if (($3_1 | 0) <= 1023) {
         if (($3_1 | 0) >= -1022) {
          break block1
         }
         $1_1 = $1_1 * 2.004168360008973e-292;
         if ($3_1 >>> 0 <= 4294965304) {
          break block24
         }
         $3_1 = $3_1 + 969 | 0;
         break block1;
        }
        $1_1 = $1_1 * 8988465674311579538646525.0e283;
        if ($3_1 >>> 0 > 2046) {
         break block3
        }
        $3_1 = $3_1 - 1023 | 0;
        break block1;
       }
       $1_1 = $1_1 * 2.004168360008973e-292;
       $3_1 = ($3_1 >>> 0 <= 4294964336 ? -2960 : $3_1) + 1938 | 0;
       break block1;
      }
      $1_1 = $1_1 * 8988465674311579538646525.0e283;
      $3_1 = ($3_1 >>> 0 >= 3069 ? 3069 : $3_1) - 2046 | 0;
     }
     wasm2js_scratch_store_i32(0, 0);
     wasm2js_scratch_store_i32(1, $3_1 + 1023 << 20);
     $0_1 = $1_1 * +wasm2js_scratch_load_f64();
    }
    $2_1 = $14_1 * $0_1;
    break block;
   }
   $2_1 = ($3_1 | 0) < 0 ? 1.0 / $2_1 : $2_1;
   if (($5_1 | 0) >= 0) {
    break block
   }
   if (!($13 - 1072693248 | $10_1)) {
    $1_1 = $2_1 - $2_1;
    return $1_1 / $1_1;
   }
   return ($10_1 | 0) == 1 ? -$2_1 : $2_1;
  }
  return $2_1;
 }
 
 function $95($0_1) {
  var $1_1 = 0.0, $2_1 = 0, $3_1 = 0.0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0.0, $7 = 0.0, $8_1 = 0, $9_1 = 0;
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  wasm2js_scratch_store_f64(+$0_1);
  $8_1 = wasm2js_scratch_load_i32(1) | 0;
  $9_1 = wasm2js_scratch_load_i32(0) | 0;
  if (32 >= 32) {
   $2_1 = $8_1 >>> $2_1 | 0
  } else {
   $2_1 = ((1 << $2_1) - 1 & $8_1) << 32 - $2_1 | $9_1 >>> $2_1
  }
  $2_1 = $2_1 & 2147483647;
  block6 : {
   if ($2_1 >>> 0 >= 1072243196) {
    block4 : {
     block3 : {
      block2 : {
       block5 : {
        if ($2_1 >>> 0 <= 2146435071) {
         $90($4_1 + 8 | 0, $0_1);
         $5_1 = HEAPF64[$4_1 + 24 >> 3];
         $1_1 = HEAPF64[$4_1 + 8 >> 3];
         $0_1 = $1_1 * $1_1;
         $6_1 = $0_1 * $0_1;
         switch ((HEAP32[$4_1 + 16 >> 2] & 3) - 1 | 0) {
         case 0:
          break block3;
         case 1:
          break block4;
         case 2:
          break block5;
         default:
          break block2;
         };
        }
        $0_1 = $0_1 - $0_1;
        break block6;
       }
       $3_1 = $0_1 * .5;
       $7 = 1.0 - $3_1;
       $0_1 = -($7 + (1.0 - $7 - $3_1 + ($0_1 * ($0_1 * ($0_1 * ($0_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $6_1 * $6_1 * ($0_1 * ($0_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) - $1_1 * $5_1)));
       break block6;
      }
      $3_1 = $1_1 * $0_1;
      $0_1 = $1_1 - ($3_1 * .16666666666666632 + ($0_1 * ($5_1 * .5 - $3_1 * ($0_1 * $6_1 * ($0_1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($0_1 * ($0_1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249))) - $5_1));
      break block6;
     }
     $3_1 = $0_1 * .5;
     $7 = 1.0 - $3_1;
     $0_1 = $7 + (1.0 - $7 - $3_1 + ($0_1 * ($0_1 * ($0_1 * ($0_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $6_1 * $6_1 * ($0_1 * ($0_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) - $1_1 * $5_1));
     break block6;
    }
    $3_1 = $1_1 * $0_1;
    $0_1 = -($1_1 - ($3_1 * .16666666666666632 + ($0_1 * ($5_1 * .5 - $3_1 * ($0_1 * $6_1 * ($0_1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($0_1 * ($0_1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249))) - $5_1)));
    break block6;
   }
   if ($2_1 >>> 0 >= 1045430272) {
    $1_1 = $0_1 * $0_1;
    $0_1 = $0_1 + $0_1 * $1_1 * ($1_1 * ($1_1 * ($1_1 * $1_1) * ($1_1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($1_1 * ($1_1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249)) + -.16666666666666632);
    break block6;
   }
   if ($2_1 >>> 0 >= 1048576) {
    HEAPF64[$4_1 + 8 >> 3] = $0_1 + 1329227995784915872903807.0e12;
    break block6;
   }
   HEAPF64[$4_1 + 8 >> 3] = $0_1 * 7.52316384526264e-37;
  }
  global$0 = $4_1 + 32 | 0;
  return $0_1;
 }
 
 function $96($0_1) {
  var $1_1 = 0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7 = 0.0, $8_1 = 0;
  wasm2js_scratch_store_f64(+$0_1);
  $4_1 = wasm2js_scratch_load_i32(1) | 0;
  $3_1 = wasm2js_scratch_load_i32(0) | 0;
  $1_1 = $3_1;
  $8_1 = $4_1;
  $3_1 = $1_1;
  $6_1 = 32;
  $1_1 = 0;
  if ($6_1 >>> 0 >= 32) {
   $1_1 = $4_1 >>> $1_1 | 0
  } else {
   $1_1 = ((1 << $1_1) - 1 & $4_1) << 32 - $1_1 | $3_1 >>> $1_1
  }
  $1_1 = $1_1 & 2147483647;
  if ($1_1 >>> 0 <= 1072693247) {
   block4 : {
    block3 : {
     block2 : {
      if ($1_1 >>> 0 >= 1071644672) {
       $0_1 = (1.0 - Math_abs($0_1)) * .5;
       $7 = $0_1 * ($0_1 * ($0_1 * ($0_1 * ($0_1 * ($0_1 * 3.479331075960212e-05 + 7.915349942898145e-04) + -.04005553450067941) + .20121253213486293) + -.3255658186224009) + .16666666666666666) / ($0_1 * ($0_1 * ($0_1 * ($0_1 * .07703815055590194 + -.6882839716054533) + 2.0209457602335057) + -2.403394911734414) + 1.0);
       $2_1 = Math_sqrt($0_1);
       if ($1_1 >>> 0 > 1072640818) {
        break block2
       }
       wasm2js_scratch_store_f64(+$2_1);
       $1_1 = wasm2js_scratch_load_i32(1) | 0;
       wasm2js_scratch_load_i32(0) | 0;
       wasm2js_scratch_store_i32(0, 0);
       wasm2js_scratch_store_i32(1, $1_1 | 0);
       $5_1 = +wasm2js_scratch_load_f64();
       $0_1 = ($0_1 - $5_1 * $5_1) / ($2_1 + $5_1);
       $0_1 = .7853981633974483 - ($5_1 + $5_1) + (6.123233995736766e-17 - ($0_1 + $0_1) - ($2_1 + $2_1) * $7) + .7853981633974483;
       break block3;
      }
      if ($1_1 + -1048576 >>> 0 < 1044381696) {
       break block4
      }
      $2_1 = $0_1 * $0_1;
      return $0_1 + $0_1 * ($2_1 * ($2_1 * ($2_1 * ($2_1 * ($2_1 * ($2_1 * 3.479331075960212e-05 + 7.915349942898145e-04) + -.04005553450067941) + .20121253213486293) + -.3255658186224009) + .16666666666666666) / ($2_1 * ($2_1 * ($2_1 * ($2_1 * .07703815055590194 + -.6882839716054533) + 2.0209457602335057) + -2.403394911734414) + 1.0));
     }
     $0_1 = $2_1 + $2_1 * $7;
     $0_1 = 1.5707963267948966 - ($0_1 + $0_1 + -6.123233995736766e-17);
    }
    $2_1 = -$0_1;
    $1_1 = $3_1;
    $6_1 = 0;
    $4_1 = 0;
    $3_1 = $8_1;
    if (($4_1 | 0) > ($3_1 | 0)) {
     $1_1 = 1
    } else {
     $1_1 = $1_1 >>> 0 < $6_1 >>> 0 & ($4_1 | 0) >= ($3_1 | 0)
    }
    $0_1 = $1_1 ? $2_1 : $0_1;
   }
   return $0_1;
  }
  if ($3_1 | $1_1 - 1072693248) {
   return 0.0 / ($0_1 - $0_1)
  }
  return $0_1 * 1.5707963267948966 + 7.52316384526264e-37;
 }
 
 function $97($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0.0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0.0, $8_1 = 0.0, $9_1 = 0;
  $9_1 = global$0 - 16 | 0;
  wasm2js_scratch_store_f64(+$0_1);
  $1_1 = wasm2js_scratch_load_i32(1) | 0;
  $4_1 = wasm2js_scratch_load_i32(0) | 0;
  $5_1 = $1_1;
  $2_1 = 32;
  block5 : {
   block4 : {
    block2 : {
     block3 : {
      block1 : {
       if (($2_1 & 63) >>> 0 >= 32) {
        $1_1 = $1_1 >>> $6_1 | 0
       } else {
        $1_1 = ((1 << $6_1) - 1 & $1_1) << 32 - $6_1 | $4_1 >>> $6_1
       }
       $2_1 = $1_1 & 2147483647;
       if ($2_1 >>> 0 <= 1141899263) {
        if ($2_1 >>> 0 < 1071382528) {
         break block1
        }
        $0_1 = Math_abs($0_1);
        if ($2_1 >>> 0 < 1072889856) {
         break block2
        }
        if ($2_1 >>> 0 < 1073971200) {
         break block3
        }
        $0_1 = -1.0 / $0_1;
        $1_1 = 3;
        break block4;
       }
       if ($0_1 != $0_1) {
        break block5
       }
       wasm2js_scratch_store_f64(1.5707963267948966);
       $5_1 = wasm2js_scratch_load_i32(1) | 0;
       $1_1 = wasm2js_scratch_load_i32(0) | 0;
       wasm2js_scratch_store_f64(+$0_1);
       $4_1 = wasm2js_scratch_load_i32(1) | 0;
       wasm2js_scratch_load_i32(0) | 0;
       wasm2js_scratch_store_i32(0, $1_1 | 0);
       wasm2js_scratch_store_i32(1, $5_1 & 2147483647 | $4_1 & -2147483648);
       return +wasm2js_scratch_load_f64();
      }
      $1_1 = -1;
      if ($2_1 >>> 0 >= 1044381696) {
       break block4
      }
      if ($2_1 >>> 0 >= 1048576) {
       break block5
      }
      HEAPF32[$9_1 + 12 >> 2] = $0_1;
      return $0_1;
     }
     $0_1 = ($0_1 + -1.5) / ($0_1 * 1.5 + 1.0);
     $1_1 = 2;
     break block4;
    }
    if ($2_1 >>> 0 >= 1072037888) {
     $0_1 = ($0_1 + -1.0) / ($0_1 + 1.0);
     $1_1 = 1;
     break block4;
    }
    $0_1 = ($0_1 + $0_1 + -1.0) / ($0_1 + 2.0);
    $1_1 = 0;
   }
   $7 = $0_1 * $0_1;
   $3_1 = $7 * $7;
   $8_1 = $3_1 * ($3_1 * ($3_1 * ($3_1 * ($3_1 * -.036531572744216916 + -.058335701337905735) + -.0769187620504483) + -.11111110405462356) + -.19999999999876483);
   $3_1 = $7 * ($3_1 * ($3_1 * ($3_1 * ($3_1 * ($3_1 * .016285820115365782 + .049768779946159324) + .06661073137387531) + .09090887133436507) + .14285714272503466) + .3333333333333293);
   if ($2_1 >>> 0 >= 1071382528) {
    $2_1 = $1_1 << 3;
    $0_1 = HEAPF64[$2_1 + 1053080 >> 3] - ($0_1 * ($8_1 + $3_1) - HEAPF64[$2_1 + 1053112 >> 3] - $0_1);
    $3_1 = -$0_1;
    $1_1 = $4_1;
    $2_1 = 0;
    $4_1 = 0;
    if (($4_1 | 0) > ($5_1 | 0)) {
     $1_1 = 1
    } else {
     $1_1 = $2_1 >>> 0 > $1_1 >>> 0 & ($4_1 | 0) >= ($5_1 | 0)
    }
    return $1_1 ? $3_1 : $0_1;
   }
   $0_1 = $0_1 - $0_1 * ($8_1 + $3_1);
  }
  return $0_1;
 }
 
 function $98($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0;
  block6 : {
   block9 : {
    if (!($1_1 != $1_1 | $0_1 != $0_1)) {
     wasm2js_scratch_store_f64(+$1_1);
     $3_1 = wasm2js_scratch_load_i32(1) | 0;
     $6_1 = wasm2js_scratch_load_i32(0) | 0;
     $2_1 = $6_1;
     $5_1 = $2_1;
     $8_1 = 32;
     $11_1 = $2_1;
     if ($8_1 >>> 0 >= 32) {
      $7 = $3_1 >>> $4_1 | 0
     } else {
      $7 = ((1 << $4_1) - 1 & $3_1) << 32 - $4_1 | $5_1 >>> $4_1
     }
     if (!($2_1 | $7 - 1072693248)) {
      return $97($0_1)
     }
     wasm2js_scratch_store_f64(+$0_1);
     $2_1 = wasm2js_scratch_load_i32(1) | 0;
     $6_1 = wasm2js_scratch_load_i32(0) | 0;
     $3_1 = $6_1;
     $8_1 = 63;
     $4_1 = 31;
     if ($8_1 >>> 0 >= 32) {
      $5_1 = $2_1 >>> $4_1 | 0
     } else {
      $5_1 = ((1 << $4_1) - 1 & $2_1) << 32 - $4_1 | $3_1 >>> $4_1
     }
     $10_1 = $7 >>> 30 & 2;
     $3_1 = $5_1 | $10_1;
     $5_1 = $2_1;
     $2_1 = $6_1;
     $8_1 = 32;
     $4_1 = 0;
     $6_1 = $2_1;
     if ($8_1 >>> 0 >= 32) {
      $2_1 = $5_1 >>> $4_1 | 0
     } else {
      $2_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $2_1 >>> $4_1
     }
     $2_1 = $2_1 & 2147483647;
     block5 : {
      if (!($6_1 | $2_1)) {
       $1_1 = -3.141592653589793;
       block4 : {
        switch ($3_1 - 2 | 0) {
        default:
         return $0_1;
        case 0:
         break block4;
        case 1:
         break block5;
        };
       }
       return 3.141592653589793;
      }
      $7 = $7 & 2147483647;
      if (!($11_1 | $7)) {
       break block6
      }
      block8 : {
       if (($7 | 0) == 2146435072) {
        if (($2_1 | 0) != 2146435072) {
         break block8
        }
        return HEAPF64[($3_1 << 3) + 1053144 >> 3];
       }
       if (($2_1 | 0) == 2146435072) {
        break block9
       }
       if ($2_1 >>> 0 > $7 + 67108864 >>> 0) {
        break block9
       }
       block11 : {
        if ($10_1) {
         $9_1 = 0.0;
         if ($7 >>> 0 > $2_1 + 67108864 >>> 0) {
          break block11
         }
        }
        $9_1 = $97(Math_abs($0_1 / $1_1));
       }
       $1_1 = $9_1;
       block13 : {
        switch ($3_1 - 1 | 0) {
        case 2:
         return $1_1 + -1.2246467991473532e-16 + -3.141592653589793;
        case 0:
         return -$1_1;
        case 1:
         break block13;
        default:
         break block5;
        };
       }
       return 3.141592653589793 - ($1_1 + -1.2246467991473532e-16);
      }
      $1_1 = HEAPF64[($3_1 << 3) + 1053176 >> 3];
     }
     return $1_1;
    }
    return $0_1 + $1_1;
   }
   wasm2js_scratch_store_f64(1.5707963267948966);
   $3_1 = wasm2js_scratch_load_i32(1) | 0;
   $2_1 = wasm2js_scratch_load_i32(0) | 0;
   $5_1 = $3_1 & 2147483647;
   $6_1 = $2_1;
   wasm2js_scratch_store_f64(+$0_1);
   $2_1 = wasm2js_scratch_load_i32(1) | 0;
   wasm2js_scratch_load_i32(0) | 0;
   wasm2js_scratch_store_i32(0, $6_1 | 0);
   wasm2js_scratch_store_i32(1, $5_1 | $2_1 & -2147483648);
   return +wasm2js_scratch_load_f64();
  }
  wasm2js_scratch_store_f64(1.5707963267948966);
  $3_1 = wasm2js_scratch_load_i32(1) | 0;
  $2_1 = wasm2js_scratch_load_i32(0) | 0;
  $5_1 = $3_1 & 2147483647;
  $6_1 = $2_1;
  wasm2js_scratch_store_f64(+$0_1);
  $2_1 = wasm2js_scratch_load_i32(1) | 0;
  wasm2js_scratch_load_i32(0) | 0;
  wasm2js_scratch_store_i32(0, $6_1 | 0);
  wasm2js_scratch_store_i32(1, $5_1 | $2_1 & -2147483648);
  return +wasm2js_scratch_load_f64();
 }
 
 function $99($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7 = 0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13 = 0.0;
  block1 : {
   block5 : {
    wasm2js_scratch_store_f64(+$0_1);
    $2_1 = wasm2js_scratch_load_i32(1) | 0;
    $7 = wasm2js_scratch_load_i32(0) | 0;
    $3_1 = $7;
    $8_1 = $2_1;
    $5_1 = 1048576;
    if (($2_1 | 0) < ($5_1 | 0)) {
     $1_1 = 1
    } else {
     $1_1 = $3_1 >>> 0 < $1_1 >>> 0 & ($2_1 | 0) <= ($5_1 | 0)
    }
    block3 : {
     if (!$1_1) {
      $2_1 = 2146435071;
      $3_1 = $8_1;
      if (0 | $2_1 >>> 0 < $3_1 >>> 0) {
       break block1
      }
      $8_1 = -1023;
      $1_1 = $3_1;
      $5_1 = $7;
      $2_1 = 32;
      if (($2_1 & 63) >>> 0 >= 32) {
       $3_1 = 0;
       $1_1 = $1_1 >>> $4_1 | 0;
      } else {
       $3_1 = $1_1 >>> $4_1 | 0;
       $1_1 = ((1 << $4_1) - 1 & $1_1) << 32 - $4_1 | $5_1 >>> $4_1;
      }
      if (!(($1_1 | 0) == 1072693248 & !$3_1)) {
       break block3
      }
      $1_1 = 1072693248;
      if ($7) {
       break block3
      }
      return 0.0;
     }
     if ($0_1 == 0.0) {
      return -1.0 / ($0_1 * $0_1)
     }
     $2_1 = $7;
     $5_1 = 0;
     $3_1 = 0;
     $1_1 = $8_1;
     if (($3_1 | 0) > ($1_1 | 0)) {
      $1_1 = 1
     } else {
      $1_1 = $2_1 >>> 0 < $5_1 >>> 0 & ($3_1 | 0) >= ($1_1 | 0)
     }
     if ($1_1) {
      break block5
     }
     wasm2js_scratch_store_f64(+($0_1 * 18014398509481984.0));
     $2_1 = wasm2js_scratch_load_i32(1) | 0;
     $7 = wasm2js_scratch_load_i32(0) | 0;
     $1_1 = $7;
     $8_1 = -1077;
     $5_1 = $1_1;
     $3_1 = 32;
     if (($3_1 & 63) >>> 0 >= 32) {
      $1_1 = $2_1 >>> $4_1 | 0
     } else {
      $1_1 = ((1 << $4_1) - 1 & $2_1) << 32 - $4_1 | $5_1 >>> $4_1
     }
    }
    $2_1 = $1_1 + 614242 | 0;
    $6_1 = +(($2_1 >>> 20 | 0) + $8_1 | 0);
    $10_1 = $6_1 * .6931471803691238;
    $1_1 = 0;
    $2_1 = ($2_1 & 1048575) + 1072079006 | 0;
    $3_1 = 32;
    if (($3_1 & 63) >>> 0 >= 32) {
     $5_1 = $2_1 << $4_1;
     $1_1 = 0;
    } else {
     $5_1 = (1 << $4_1) - 1 & $2_1 >>> 32 - $4_1 | $1_1 << $4_1;
     $1_1 = $2_1 << $4_1;
    }
    wasm2js_scratch_store_i32(0, $1_1 | $7);
    wasm2js_scratch_store_i32(1, $5_1 | 0);
    $0_1 = +wasm2js_scratch_load_f64() + -1.0;
    $11_1 = $0_1;
    $12_1 = $6_1 * 1.9082149292705877e-10;
    $6_1 = $0_1 / ($0_1 + 2.0);
    $13 = $6_1;
    $9_1 = $0_1 * ($0_1 * .5);
    $6_1 = $6_1 * $6_1;
    $0_1 = $6_1 * $6_1;
    return $10_1 + ($11_1 + ($12_1 + $13 * ($9_1 + ($0_1 * ($0_1 * ($0_1 * .15313837699209373 + .22222198432149784) + .3999999999940942) + $6_1 * ($0_1 * ($0_1 * ($0_1 * .14798198605116586 + .1818357216161805) + .2857142874366239) + .6666666666666735))) - $9_1));
   }
   $0_1 = ($0_1 - $0_1) / 0.0;
  }
  return $0_1;
 }
 
 function __wasm_ctz_i32($0_1) {
  if ($0_1) {
   return 31 - Math_clz32($0_1 ^ $0_1 - 1) | 0
  }
  return 32;
 }
 
 function __wasm_rotl_i32($0_1) {
  var $1_1 = 0;
  $1_1 = $0_1 & 31;
  $0_1 = 0 - $0_1 & 31;
  return (-1 >>> $1_1 & -2) << $1_1 | (-1 << $0_1 & -2) >>> $0_1;
 }
 
 bufferView = HEAPU8;
 initActiveSegments(imports);
 var FUNCTION_TABLE = [null, $57, $54, $69, $80, $81, $82, $83, $84, $85, $86, $69, $71, $72, $73, $64, $65, $77];
 function __wasm_memory_size() {
  return buffer.byteLength >> 16;
 }
 
 function __wasm_memory_grow(pagesToAdd) {
  pagesToAdd = pagesToAdd | 0;
  var oldPages = __wasm_memory_size() | 0;
  var newPages = oldPages + pagesToAdd | 0;
  if ((oldPages <= newPages) && (newPages < 65536)) {
   if (oldPages < newPages) {
    var newBuffer = new ArrayBuffer(newPages << 16);
    var newHEAP8 = new Int8Array(newBuffer);
    newHEAP8.set(HEAP8);
    HEAP8 = new Int8Array(newBuffer);
    HEAP16 = new Int16Array(newBuffer);
    HEAP32 = new Int32Array(newBuffer);
    HEAPU8 = new Uint8Array(newBuffer);
    HEAPU16 = new Uint16Array(newBuffer);
    HEAPU32 = new Uint32Array(newBuffer);
    HEAPF32 = new Float32Array(newBuffer);
    HEAPF64 = new Float64Array(newBuffer);
    buffer = newBuffer;
    bufferView = HEAPU8;
   }
   return oldPages;
  }
  return -1;
 }
 
 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    "value": __wasm_memory_grow
   }, 
   "buffer": {
    "get": function () {
     return buffer;
    }
    
   }
  }), 
  "cheat": $28, 
  "checksum": $29, 
  "checksum_at": $30, 
  "clear_events": $31, 
  "event_count": $32, 
  "events": $33, 
  "far_ptr": $34, 
  "floor_at": $35, 
  "inputs": $36, 
  "load": $37, 
  "near_ptr": $38, 
  "rocks_ptr": $39, 
  "save": $40, 
  "set_rocks": $41, 
  "size": $42, 
  "slot_ptr": $43, 
  "start": $44, 
  "step": $45, 
  "view": $47, 
  "water_at": $48
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var cheat = retasmFunc.cheat;
export var checksum = retasmFunc.checksum;
export var checksum_at = retasmFunc.checksum_at;
export var clear_events = retasmFunc.clear_events;
export var event_count = retasmFunc.event_count;
export var events = retasmFunc.events;
export var far_ptr = retasmFunc.far_ptr;
export var floor_at = retasmFunc.floor_at;
export var inputs = retasmFunc.inputs;
export var load = retasmFunc.load;
export var near_ptr = retasmFunc.near_ptr;
export var rocks_ptr = retasmFunc.rocks_ptr;
export var save = retasmFunc.save;
export var set_rocks = retasmFunc.set_rocks;
export var size = retasmFunc.size;
export var slot_ptr = retasmFunc.slot_ptr;
export var start = retasmFunc.start;
export var step = retasmFunc.step;
export var view = retasmFunc.view;
export var water_at = retasmFunc.water_at;
