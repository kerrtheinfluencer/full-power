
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
  base64DecodeToExistingUint8Array(bufferView, 1048576, "IGluZGV4IG91dCBvZiBib3VuZHM6IHRoZSBsZW4gaXMgwBIgYnV0IHRoZSBpbmRleCBpcyDAAC91c3Ivc3JjL3J1c3RjLTEuOTcuMS9saWJyYXJ5L3N0ZC9zcmMvc3lzL3N5bmMvcndsb2NrL25vX3RocmVhZHMucnMAcnVzdC9zaW0ucnMAL3Vzci9zcmMvcnVzdGMtMS45Ny4xL2xpYnJhcnkvYWxsb2Mvc3JjL3Jhd192ZWMvbW9kLnJzAC9ydXN0L2RlcHMvZGxtYWxsb2MtMC4yLjEzL3NyYy9kbG1hbGxvYy5ycwAAAAB7ABAACwAAACgAAABXAQ==");
  base64DecodeToExistingUint8Array(bufferView, 1048856, "ewAQAAsAAABLAAAAWQAAAHsAEAALAAAATwAAAJQAAAB7ABAACwAAAE8AAADzAAAAewAQAAsAAABPAAAAKwEAAHsAEAALAAAAkAEAAE8AAAB7ABAACwAAAF8AAABRAAAAewAQAAsAAAA/AQAAsgAAAAAAAAAAQG9AAAAAAACAb0AAAAAAAIBtQAAAAAAAAHBAAAAAAAAgcEB7ABAACwAAACoBAAB2AAAAewAQAAsAAABfAQAAgQAAAHsAEAALAAAAdQEAAHsAAAB7ABAACwAAAGgAAAA8AAAAewAQAAsAAABoAAAAOAEAAHsAEAALAAAATgAAAIMAAAB7ABAACwAAAE4AAACwAAAAewAQAAsAAABCAAAASgAAAHsAEAALAAAAQgAAAJQ=");
  base64DecodeToExistingUint8Array(bufferView, 1049237, "QI9AAAAAAABAj0A=");
  base64DecodeToExistingUint8Array(bufferView, 1049261, "QI9A");
  base64DecodeToExistingUint8Array(bufferView, 1049390, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1049429, "OI9A");
  base64DecodeToExistingUint8Array(bufferView, 1049470, "TkAAAAAAAEBwQA==");
  base64DecodeToExistingUint8Array(bufferView, 1049533, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1049565, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1049577, "AQAAAAAAAAAJAAM=");
  base64DecodeToExistingUint8Array(bufferView, 1049693, "QI9AAAAAAABAj0A=");
  base64DecodeToExistingUint8Array(bufferView, 1049717, "QI9A");
  base64DecodeToExistingUint8Array(bufferView, 1049846, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1049885, "OI9A");
  base64DecodeToExistingUint8Array(bufferView, 1049926, "TkAAAAAAAEBwQA==");
  base64DecodeToExistingUint8Array(bufferView, 1049989, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1050021, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1050033, "AQAAAAAAAAAJAAM=");
  base64DecodeToExistingUint8Array(bufferView, 1051604, "AQ==");
  base64DecodeToExistingUint8Array(bufferView, 1051614, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1051630, "8D97FK5H4XrEPw==");
  base64DecodeToExistingUint8Array(bufferView, 1051656, "/////wEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB");
  base64DecodeToExistingUint8Array(bufferView, 1051942, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1051976, "Y2FwYWNpdHkgb3ZlcmZsb3cAAACHABAANgAAABwAAAAFAAAAMDAwMTAyMDMwNDA1MDYwNzA4MDkxMDExMTIxMzE0MTUxNjE3MTgxOTIwMjEyMjIzMjQyNTI2MjcyODI5MzAzMTMyMzMzNDM1MzYzNzM4Mzk0MDQxNDI0MzQ0NDU0NjQ3NDg0OTUwNTE1MjUzNTQ1NTU2NTc1ODU5NjA2MTYyNjM2NDY1NjY2NzY4Njk3MDcxNzI3Mzc0NzU3Njc3Nzg3OTgwODE4MjgzODQ4NTg2ODc4ODg5OTA5MTkyOTM5NDk1OTY5Nzk4OTlhdHRlbXB0IHRvIGNhbGN1bGF0ZSB0aGUgcmVtYWluZGVyIHdpdGggYSBkaXZpc29yIG9mIHplcm8AAAADAAAADAAAAAQAAAAEAAAABQAAAAYAAAAAAAAACAAAAAQAAAAHAAAACAAAAAkAAAAKAAAACwAAABAAAAAEAAAADAAAAA0AAAAOAAAADwAAAFz26V/cAva58cFwbPJhwSQDMRnZpd2K6TVT7POjf38BYXNzZXJ0aW9uIGZhaWxlZDogcHNpemUgPj0gc2l6ZSArIG1pbl9vdmVyaGVhZAAAvgAQACoAAACxBAAACQAAAGFzc2VydGlvbiBmYWlsZWQ6IHBzaXplIDw9IHNpemUgKyBtYXhfb3ZlcmhlYWQAAL4AEAAqAAAAtwQAAA0AAAByd2xvY2sgb3ZlcmZsb3dlZCByZWFkIGxvY2tzNwAQAEMAAAAVAAAALAAAAAAAAAAIAAAABAAAABAAAAADAAAADAAAAAQAAAARAAAAcndsb2NrIGhhcyBub3QgYmVlbiBsb2NrZWQgZm9yIHJlYWRpbmcAADcAEABDAAAAPgAAAAkAAAAAAAAAmpmZmZmZuT+amZmZmZm5P4XrUbgehe+/16NwPQrX7z/Xo3A9Ctfvv8P1KFyPwsU/AAAAAAAALkAAAAAAAAAuQAAAAAAAADBAAAAAAAAAMUAAAAAAAAASQAAAAAAAABRAAAAAAAAAFkAAAAAAAAAWQAAAAAAAAC5AAAAAAAAAMUAAAAAAAAA0QAAAAAAAADhAzczMzMzM7D8AAAAAAADwP5qZmZmZmfE/MzMzMzMz8z8AAAB/AAAAgQAAgQAAAH8AAwAAAAQAAAAEAAAABgAAAIP5ogBETm4A/CkVANFXJwDdNPUAYtvAADyZlQBBkEMAY1H+ALveqwC3YcUAOm4kANJNQgBJBuAACeouAByS0QDrHf4AKbEcAOg+pwD1NYIARLsuAJzphAC0JnAAQX5fANaROQBTgzkAnPQ5AItfhAAo+b0A+B87AN7/lwAPmAUAES/vAApaiwBtH20Az342AAnLJwBGT7cAnmY/AC3qXwC6J3UA5evHAD178QD3OQcAklKKAPtr6gAfsV8ACF2NADADVgB7/EYA8KtrACC8zwA29JoA46kdAF5hkQAIG+YAhZllAKAUXwCNQGgAgNj/ACdzTQAGBjEAylYVAMmocwB74mAAa4zAAAAAAED7Ifk/AAAAAC1EdD4AAACAmEb4PAAAAGBRzHg7AAAAgIMb8DkAAABAICV6OAAAAIAiguM2AAAAAB3zaTUAAAAAAADgPwAAAAAAAOC/AAAAAAAA8D8AAAAAAAD4PwAAAAAAAAAABtDPQ+v9TD4=");
  base64DecodeToExistingUint8Array(bufferView, 1053243, "QAO44j9Pu2EFZ6zdPxgtRFT7Iek/m/aB0gtz7z8YLURU+yH5P+JlLyJ/K3o8B1wUMyamgTy9y/B6iAdwPAdcFDMmppE8GC1EVPsh6T8YLURU+yHpv9IhM3982QJA0iEzf3zZAsA=");
  base64DecodeToExistingUint8Array(bufferView, 1053359, "gBgtRFT7IQlAGC1EVPshCcA=");
  base64DecodeToExistingUint8Array(bufferView, 1053461, "QI9AAAAAAABAj0A=");
  base64DecodeToExistingUint8Array(bufferView, 1053485, "QI9A");
  base64DecodeToExistingUint8Array(bufferView, 1053614, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1053653, "OI9A");
  base64DecodeToExistingUint8Array(bufferView, 1053694, "TkAAAAAAAEBwQA==");
  base64DecodeToExistingUint8Array(bufferView, 1053757, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1053789, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1053801, "AQAAAAAAAAAJAAM=");
  base64DecodeToExistingUint8Array(bufferView, 1053917, "QI9AAAAAAABAj0A=");
  base64DecodeToExistingUint8Array(bufferView, 1053941, "QI9A");
  base64DecodeToExistingUint8Array(bufferView, 1054070, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1054109, "OI9A");
  base64DecodeToExistingUint8Array(bufferView, 1054150, "TkAAAAAAAEBwQA==");
  base64DecodeToExistingUint8Array(bufferView, 1054213, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1054245, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1054257, "AQAAAAAAAAAJAAM=");
  base64DecodeToExistingUint8Array(bufferView, 1055828, "AQ==");
  base64DecodeToExistingUint8Array(bufferView, 1055838, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1055854, "8D97FK5H4XrEPw==");
  base64DecodeToExistingUint8Array(bufferView, 1055880, "/////wEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB");
  base64DecodeToExistingUint8Array(bufferView, 1056166, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056222, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056294, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056366, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056438, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056510, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056582, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056654, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056726, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056798, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056870, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056942, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057014, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057086, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057158, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057230, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057302, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057374, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057446, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057518, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057590, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057662, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057734, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057806, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057878, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057950, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058022, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058094, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058166, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058238, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058310, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058382, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058454, "8D8=");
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
 var buffer = new ArrayBuffer(3211264);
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
  var $6_1 = 0.0, $7 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0;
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
     $13_1 = $4_1 > 4294967295.0 ? -1 : $7 ? $8_1 : 0;
     $7 = $9_1 + Math_imul($2_1, $13_1) | 0;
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
  $3_1 = $4_1 - +($13_1 >>> 0);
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
  $56(1048576, $3_1 + 16 | 0, $2_1);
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
     $2_1 = $0(1325776, 409600, 640, 1200.0, $0_1, $1_1);
     if (!($4_1 < 1.0e4)) {
      break block1
     }
     $0_1 = $0(1325776, 409600, 640, 1200.0, $0_1, $1_1);
     break block2;
    }
    $2_1 = $0(1063632, 65536, 256, 14.0e3, $0_1, $1_1);
    if (!($4_1 < 1.0e4)) {
     break block1
    }
    $0_1 = $0(1063632, 65536, 256, 14.0e3, $0_1, $1_1);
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
      $3_1 = $0(1063632, 65536, 256, 14.0e3, $0_1, $1_1);
      break block2;
     }
     $3_1 = $0(1325776, 409600, 640, 1200.0, $0_1, $1_1);
    }
    $4_1 = 1;
    if ($3_1 < 0.0) {
     break block3
    }
   }
   block5 : {
    if (!($2_1 < 1150.0)) {
     $0_1 = $0(1063632, 65536, 256, 14.0e3, $0_1, $1_1);
     break block5;
    }
    $0_1 = $0(1325776, 409600, 640, 1200.0, $0_1, $1_1);
   }
   $4_1 = $0_1 < -120.0 ? 2 : 0;
  }
  return $4_1;
 }
 
 function $4() {
  var $0_1 = 0, $1_1 = 0.0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7 = 0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18 = 0.0, $19_1 = 0.0, $20_1 = 0.0, $21_1 = 0.0, $22_1 = 0.0, $23 = 0.0, $24_1 = 0.0, $25_1 = 0.0, $26_1 = 0.0, $27_1 = 0.0, $28_1 = 0.0, $29 = 0.0, $30 = 0.0, $31_1 = 0.0, $32_1 = 0.0, $33_1 = 0.0, $34_1 = 0.0, $35_1 = 0.0, $36_1 = 0.0, $37_1 = 0.0, $38_1 = 0.0, $39_1 = 0.0, $40_1 = 0, $41_1 = 0, $42_1 = 0, $43_1 = 0, $44_1 = 0, $45_1 = 0, $46_1 = 0, $47_1 = 0, $48_1 = 0, $49 = 0, $50_1 = 0, $51_1 = 0, $52_1 = 0, $53_1 = 0, $54 = 0, $55 = 0, $56_1 = 0, $57_1 = 0, $58 = 0, $59_1 = 0, $60_1 = 0, $61_1 = 0;
  HEAPF64[393117] = HEAPF64[131979];
  HEAPF64[393119] = HEAPF64[131984];
  HEAPF64[393122] = HEAPF64[131990];
  HEAPF64[393123] = HEAPF64[131991];
  HEAPF64[393124] = HEAPF64[131992];
  HEAPF64[393116] = HEAPU32[263956];
  HEAPF64[393118] = HEAPU32[263966];
  HEAPF64[393120] = HEAP32[263970];
  HEAPF64[393121] = HEAPU8[1055952];
  HEAPF64[393125] = HEAPF64[131993];
  HEAPF64[393128] = HEAPF64[131999];
  HEAPF64[393126] = HEAPU8[1055953];
  HEAPF64[393127] = HEAPU8[1056e3];
  $3_1 = HEAPU8[1055915];
  $4_1 = HEAPU8[1055914];
  $6_1 = HEAPU8[1055913];
  $7 = HEAPU8[1055912];
  $8_1 = HEAPU8[1055911];
  $13_1 = HEAPU8[1055910];
  $14_1 = HEAPU8[1055909];
  $15_1 = HEAPU8[1055908];
  $16_1 = HEAPU8[1055907];
  $17_1 = HEAPU8[1055906];
  $40_1 = HEAPU8[1055905];
  $41_1 = HEAPU8[1055904];
  $42_1 = HEAPU8[1055903];
  $43_1 = HEAPU8[1055902];
  $44_1 = HEAPU8[1055901];
  $45_1 = HEAPU8[1055900];
  $46_1 = HEAPU8[1055899];
  $47_1 = HEAPU8[1055898];
  $48_1 = HEAPU8[1055897];
  $49 = HEAPU8[1055896];
  $50_1 = HEAPU8[1055895];
  $51_1 = HEAPU8[1055894];
  $52_1 = HEAPU8[1055893];
  $53_1 = HEAPU8[1055892];
  $54 = HEAPU8[1055891];
  $55 = HEAPU8[1055890];
  $56_1 = HEAPU8[1055889];
  $57_1 = HEAPU8[1055888];
  $58 = HEAPU8[1055887];
  $59_1 = HEAPU8[1055886];
  $60_1 = HEAPU8[1055884];
  $61_1 = HEAPU8[1055885];
  HEAPF64[393596] = HEAPF64[132001];
  HEAPF64[393597] = HEAPF64[132003];
  HEAPF64[393598] = HEAPF64[132004];
  HEAPF64[393599] = HEAPF64[132005];
  HEAPF64[393600] = HEAPF64[132002];
  HEAPF64[393601] = HEAPF64[132006];
  HEAPF64[393602] = HEAPF64[132007];
  HEAPF64[393603] = HEAPF64[132008];
  $5_1 = HEAPF64[132016];
  HEAPF64[393617] = $5_1 / 780.0;
  HEAPF64[393129] = (($60_1 | 0) == 1 | (($61_1 | 0) == 1 ? 2 : 0) | (($59_1 | 0) == 1 ? 4 : 0) | (($58 | 0) == 1 ? 8 : 0) | (($57_1 | 0) == 1 ? 16 : 0) | (($56_1 | 0) == 1 ? 32 : 0) | (($55 | 0) == 1 ? 64 : 0) | (($54 | 0) == 1 ? 128 : 0) | (($53_1 | 0) == 1 ? 256 : 0) | (($52_1 | 0) == 1 ? 512 : 0) | (($51_1 | 0) == 1 ? 1024 : 0) | (($50_1 | 0) == 1 ? 2048 : 0) | (($49 | 0) == 1 ? 4096 : 0) | (($48_1 | 0) == 1 ? 8192 : 0) | (($47_1 | 0) == 1 ? 16384 : 0) | (($46_1 | 0) == 1 ? 32768 : 0) | (($45_1 | 0) == 1 ? 65536 : 0) | (($44_1 | 0) == 1 ? 131072 : 0) | (($43_1 | 0) == 1 ? 262144 : 0) | (($42_1 | 0) == 1 ? 524288 : 0) | (($41_1 | 0) == 1 ? 1048576 : 0) | (($40_1 | 0) == 1 ? 2097152 : 0) | (($17_1 | 0) == 1 ? 4194304 : 0) | (($16_1 | 0) == 1 ? 8388608 : 0) | (($15_1 | 0) == 1 ? 16777216 : 0) | (($14_1 | 0) == 1 ? 33554432 : 0) | (($13_1 | 0) == 1 ? 67108864 : 0) | (($8_1 | 0) == 1 ? 134217728 : 0) | (($7 | 0) == 1 ? 268435456 : 0) | (($6_1 | 0) == 1 ? 536870912 : 0) | (($4_1 | 0) == 1 ? 1073741824 : 0) | (($3_1 | 0) == 1 ? -2147483648 : 0)) >>> 0;
  HEAPF64[393618] = HEAPF64[131710];
  HEAPF64[393619] = HEAPF64[131767];
  $4_1 = HEAP32[263456];
  $1_1 = +($4_1 << 8 >> 24) / 127.0;
  $2_1 = +($4_1 >> 24) / 127.0;
  $3_1 = 0;
  block : {
   if ($1_1 * $1_1 + $2_1 * $2_1 < .16) {
    break block
   }
   if (!(Math_abs($2_1) >= Math_abs($1_1))) {
    $3_1 = $1_1 < 0.0 ? 3 : 4;
    break block;
   }
   $3_1 = $2_1 > 0.0 ? 1 : 2;
  }
  HEAPF64[393622] = $3_1 >>> 0;
  $3_1 = HEAP32[263570];
  $1_1 = +($3_1 << 8 >> 24) / 127.0;
  $2_1 = +($3_1 >> 24) / 127.0;
  block2 : {
   if ($1_1 * $1_1 + $2_1 * $2_1 < .16) {
    break block2
   }
   if (!(Math_abs($2_1) >= Math_abs($1_1))) {
    $0_1 = $1_1 < 0.0 ? 3 : 4;
    break block2;
   }
   $0_1 = $2_1 > 0.0 ? 1 : 2;
  }
  HEAPF64[393623] = $0_1 >>> 0;
  HEAPF64[393418] = HEAPF64[132018];
  HEAPF64[393419] = HEAPF64[132019];
  $0_1 = HEAPU8[1056192];
  HEAPF64[393416] = $0_1 >>> 0;
  $3_1 = HEAPU8[1056193];
  HEAPF64[393417] = $3_1 >>> 0;
  $1_1 = +HEAPU8[1053812];
  HEAPF64[393624] = +HEAPU8[1053813] * 4.0 + ($1_1 + $1_1 + +HEAPU8[1053814]);
  $1_1 = +HEAPU8[1054268];
  HEAPF64[393625] = +HEAPU8[1054269] * 4.0 + ($1_1 + $1_1 + +HEAPU8[1054270]);
  $10_1 = HEAPF64[132020];
  HEAPF64[393420] = $10_1;
  $2_1 = HEAPF64[132021];
  HEAPF64[393421] = $2_1;
  HEAPF64[393422] = HEAPU8[1056195];
  block11 : {
   block5 : {
    if (($0_1 | 0) == 1) {
     $4_1 = 1 - $3_1 | 0;
     if ($4_1 >>> 0 > 1) {
      break block5
     }
     $6_1 = Math_imul($4_1, 456);
     $1_1 = HEAPF64[$6_1 + 1053456 >> 3];
     block8 : {
      if (!($1_1 <= 0.0)) {
       $0_1 = 0;
       $8_1 = 1;
       block7 : {
        if ($5_1 >= 1716.0000000000002) {
         break block7
        }
        $8_1 = 2;
        if ($5_1 >= 1248.0) {
         break block7
        }
        $8_1 = $5_1 >= 780.0 ? 3 : 9;
       }
       $7 = HEAPU8[1056194];
       if ($8_1 >>> 0 > (($7 | 0) == 1 ? ($2_1 > .8 ? 2 : $2_1 < -.45 ? 2 : 1) : $7 >>> 0 >= 3 ? 3 : $7) >>> 0) {
        break block8
       }
      }
      $6_1 = $6_1 + 1053376 | 0;
      $5_1 = HEAPF64[$6_1 + 8 >> 3];
      if ($5_1 > 4.0e4) {
       $0_1 = 0;
       if ($2_1 > .8) {
        break block8
       }
       $0_1 = $2_1 < -.45 ? 4 : 3;
       break block8;
      }
      if (!($2_1 > .8)) {
       $7 = $2_1 < -.45;
       $0_1 = $7 ? 4 : 3;
       if ($7) {
        break block8
       }
       if ($5_1 > 1500.0) {
        break block8
       }
       if ($3_1 >>> 0 >= 2) {
        break block11
       }
       $11_1 = HEAPF64[$6_1 >> 3];
       $4_1 = HEAPF64[($4_1 << 3) + 1056008 >> 3] > 0.0 ? Math_imul($4_1, 24) + 1056024 | 0 : $6_1;
       $0_1 = Math_imul($3_1, 456);
       $1_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$0_1 + 1053376 >> 3];
       $2_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$0_1 + 1053392 >> 3];
       $5_1 = Math_sqrt($1_1 * $1_1 + $2_1 * $2_1);
       block13 : {
        if ($5_1 > .5) {
         $12_1 = $2_1 / $5_1;
         $9_1 = $1_1 / $5_1;
         break block13;
        }
        $1_1 = HEAPF64[($0_1 + 1053376 | 0) + 48 >> 3];
        $12_1 = $94($1_1);
        $9_1 = $98($1_1);
       }
       $1_1 = 1.0;
       $2_1 = $10_1 < 0.0 ? -1.0 : 1.0;
       $12_1 = $2_1 * $12_1;
       wasm2js_scratch_store_f64(0.0);
       $0_1 = wasm2js_scratch_load_i32(1) | 0;
       $4_1 = wasm2js_scratch_load_i32(0) | 0;
       wasm2js_scratch_store_f64(+$2_1);
       $3_1 = wasm2js_scratch_load_i32(1) | 0;
       wasm2js_scratch_load_i32(0) | 0;
       wasm2js_scratch_store_i32(0, $4_1 | 0);
       wasm2js_scratch_store_i32(1, $3_1 & -2147483648 | $0_1 & 2147483647);
       $18 = +wasm2js_scratch_load_f64();
       $9_1 = $2_1 * $9_1;
       $2_1 = 0.0;
       $10_1 = $11_1 * -.0012;
       $11_1 = Math_sqrt($10_1 * $10_1 + 1.0);
       if ($11_1 > 1.0e-09) {
        $1_1 = 1.0 / $11_1;
        $2_1 = $1_1 * 0.0;
        $5_1 = $10_1 * $1_1;
       } else {
        $5_1 = 0.0
       }
       $0_1 = $9_1 * $5_1 + $18 * $2_1 + $12_1 * $1_1 > -.4 ? 3 : 4;
       break block8;
      }
      $0_1 = $1_1 <= 0.0 ? 2 : $5_1 > 1500.0 ? 2 : HEAPU8[1056194] > 3 ? 2 : 1;
     }
     $9_1 = +($0_1 >>> 0);
    } else {
     $9_1 = 0.0
    }
    HEAPF64[393423] = $9_1;
    HEAPF64[393606] = HEAPF64[131995];
    $3_1 = HEAP32[263993];
    HEAP32[787216] = HEAP32[263992];
    HEAP32[787217] = $3_1;
    $0_1 = HEAP32[263995];
    HEAP32[787218] = HEAP32[263994];
    HEAP32[787219] = $0_1;
    $3_1 = HEAP32[263997];
    HEAP32[787220] = HEAP32[263996];
    HEAP32[787221] = $3_1;
    $0_1 = HEAP32[264019];
    HEAP32[787222] = HEAP32[264018];
    HEAP32[787223] = $0_1;
    $3_1 = HEAP32[264021];
    HEAP32[787224] = HEAP32[264020];
    HEAP32[787225] = $3_1;
    $0_1 = HEAP32[264023];
    HEAP32[787226] = HEAP32[264022];
    HEAP32[787227] = $0_1;
    HEAPF64[393424] = HEAPU8[1056194];
    HEAPF64[393620] = HEAPU8[1053810];
    HEAPF64[393621] = HEAPU8[1054266];
    HEAPF64[393607] = HEAPU8[1056120];
    $3_1 = HEAP32[264029];
    HEAP32[787232] = HEAP32[264028];
    HEAP32[787233] = $3_1;
    $0_1 = HEAP32[264027];
    HEAP32[787230] = HEAP32[264026];
    HEAP32[787231] = $0_1;
    $3_1 = HEAP32[264025];
    HEAP32[787228] = HEAP32[264024];
    HEAP32[787229] = $3_1;
    $0_1 = HEAPU8[1053808];
    $3_1 = HEAPU8[1053809];
    $1_1 = HEAPF64[131672];
    $2_1 = HEAPF64[131673];
    $5_1 = HEAPF64[131674];
    $10_1 = HEAPF64[131675];
    $11_1 = HEAPF64[131676];
    $12_1 = HEAPF64[131677];
    $9_1 = HEAPF64[131678];
    $18 = HEAPF64[131679];
    $4_1 = HEAPU8[1053792];
    $19_1 = HEAPF64[131680];
    $6_1 = HEAPU8[1053794];
    $20_1 = HEAPF64[131682];
    $21_1 = HEAPF64[131683];
    $22_1 = HEAPF64[131684];
    $23 = HEAPF64[131685];
    $24_1 = HEAPF64[131687];
    $7 = HEAPU8[1053797];
    $8_1 = HEAPU8[1053795];
    $25_1 = HEAPF64[131691];
    $26_1 = HEAPF64[131692];
    $27_1 = HEAPF64[131693];
    $13_1 = HEAPU8[1053796];
    $28_1 = HEAPF64[131701];
    $29 = HEAPF64[131708];
    $14_1 = HEAPU8[1053801];
    $30 = HEAPF64[131686];
    $31_1 = HEAPF64[131707];
    $15_1 = HEAPU8[1053793];
    $16_1 = HEAPU8[1053806];
    $32_1 = HEAPF64[131694];
    $33_1 = HEAPF64[131703];
    $34_1 = HEAPF64[131688];
    $35_1 = HEAPF64[131689];
    $17_1 = HEAPU8[1053807];
    $36_1 = HEAPF64[131704];
    $37_1 = HEAPF64[131705];
    $38_1 = HEAPF64[131695];
    $39_1 = HEAPF64[131696];
    HEAPF64[393171] = HEAPF64[131697];
    HEAPF64[393170] = $39_1;
    HEAPF64[393169] = $38_1;
    HEAPF64[393167] = $37_1;
    HEAPF64[393166] = $36_1;
    HEAPF64[393165] = $17_1 >>> 0;
    HEAPF64[393164] = $35_1;
    HEAPF64[393163] = $34_1;
    HEAPF64[393162] = $33_1;
    HEAPF64[393161] = $32_1;
    HEAPF64[393160] = $16_1 >>> 0;
    HEAPF64[393159] = $15_1 >>> 0;
    HEAPF64[393158] = $31_1;
    HEAPF64[393157] = $30;
    HEAPF64[393156] = $14_1 >>> 0;
    HEAPF64[393155] = $29;
    HEAPF64[393154] = $28_1;
    HEAPF64[393153] = $13_1 >>> 0;
    HEAPF64[393152] = $27_1;
    HEAPF64[393151] = $26_1;
    HEAPF64[393150] = $25_1;
    HEAPF64[393149] = $8_1 >>> 0;
    HEAPF64[393148] = $7 >>> 0;
    HEAPF64[393147] = $24_1;
    HEAPF64[393146] = $23;
    HEAPF64[393145] = $22_1;
    HEAPF64[393144] = $21_1;
    HEAPF64[393143] = $20_1;
    HEAPF64[393142] = $6_1 >>> 0;
    HEAPF64[393141] = $19_1;
    HEAPF64[393140] = $4_1 >>> 0;
    HEAPF64[393139] = $18;
    HEAPF64[393138] = $9_1;
    HEAPF64[393137] = $12_1;
    HEAPF64[393136] = $11_1;
    HEAPF64[393135] = $10_1;
    HEAPF64[393134] = $5_1;
    HEAPF64[393133] = $2_1;
    HEAPF64[393132] = $1_1;
    HEAPF64[393168] = +($3_1 >>> 0) * 10.0 + +($0_1 >>> 0);
    $0_1 = HEAPU8[1054264];
    $3_1 = HEAPU8[1054265];
    $4_1 = HEAPU8[1054248];
    $6_1 = HEAPU8[1054250];
    $7 = HEAPU8[1054253];
    $8_1 = HEAPU8[1054251];
    $13_1 = HEAPU8[1054252];
    $14_1 = HEAPU8[1054257];
    $15_1 = HEAPU8[1054249];
    $16_1 = HEAPU8[1054262];
    $17_1 = HEAPU8[1054263];
    $1_1 = HEAPF64[131729];
    $2_1 = HEAPF64[131730];
    $5_1 = HEAPF64[131731];
    $10_1 = HEAPF64[131732];
    $11_1 = HEAPF64[131733];
    $12_1 = HEAPF64[131734];
    $9_1 = HEAPF64[131735];
    $18 = HEAPF64[131736];
    $19_1 = HEAPF64[131737];
    $20_1 = HEAPF64[131739];
    $21_1 = HEAPF64[131740];
    $22_1 = HEAPF64[131741];
    $23 = HEAPF64[131742];
    $24_1 = HEAPF64[131744];
    $25_1 = HEAPF64[131748];
    $26_1 = HEAPF64[131749];
    $27_1 = HEAPF64[131750];
    $28_1 = HEAPF64[131758];
    $29 = HEAPF64[131765];
    $30 = HEAPF64[131743];
    $31_1 = HEAPF64[131764];
    $32_1 = HEAPF64[131751];
    $33_1 = HEAPF64[131760];
    $34_1 = HEAPF64[131745];
    $35_1 = HEAPF64[131746];
    $36_1 = HEAPF64[131761];
    $37_1 = HEAPF64[131762];
    $38_1 = HEAPF64[131752];
    $39_1 = HEAPF64[131753];
    HEAPF64[393211] = HEAPF64[131754];
    HEAPF64[393210] = $39_1;
    HEAPF64[393209] = $38_1;
    HEAPF64[393207] = $37_1;
    HEAPF64[393206] = $36_1;
    HEAPF64[393204] = $35_1;
    HEAPF64[393203] = $34_1;
    HEAPF64[393202] = $33_1;
    HEAPF64[393201] = $32_1;
    HEAPF64[393198] = $31_1;
    HEAPF64[393197] = $30;
    HEAPF64[393195] = $29;
    HEAPF64[393194] = $28_1;
    HEAPF64[393192] = $27_1;
    HEAPF64[393191] = $26_1;
    HEAPF64[393190] = $25_1;
    HEAPF64[393187] = $24_1;
    HEAPF64[393186] = $23;
    HEAPF64[393185] = $22_1;
    HEAPF64[393184] = $21_1;
    HEAPF64[393183] = $20_1;
    HEAPF64[393181] = $19_1;
    HEAPF64[393179] = $18;
    HEAPF64[393178] = $9_1;
    HEAPF64[393177] = $12_1;
    HEAPF64[393176] = $11_1;
    HEAPF64[393175] = $10_1;
    HEAPF64[393174] = $5_1;
    HEAPF64[393173] = $2_1;
    HEAPF64[393172] = $1_1;
    HEAPF64[393205] = $17_1 >>> 0;
    HEAPF64[393200] = $16_1 >>> 0;
    HEAPF64[393199] = $15_1 >>> 0;
    HEAPF64[393196] = $14_1 >>> 0;
    HEAPF64[393193] = $13_1 >>> 0;
    HEAPF64[393189] = $8_1 >>> 0;
    HEAPF64[393188] = $7 >>> 0;
    HEAPF64[393182] = $6_1 >>> 0;
    HEAPF64[393180] = $4_1 >>> 0;
    HEAPF64[393208] = +($3_1 >>> 0) * 10.0 + +($0_1 >>> 0);
    $0_1 = -1536;
    while (1) {
     HEAPF64[$0_1 + 3147272 >> 3] = HEAPF64[$0_1 + 1055824 >> 3];
     HEAPF64[$0_1 + 3147280 >> 3] = HEAPF64[$0_1 + 1055832 >> 3];
     HEAPF64[$0_1 + 3147288 >> 3] = HEAPF64[$0_1 + 1055840 >> 3];
     HEAPF64[$0_1 + 3147296 >> 3] = HEAPF64[$0_1 + 1055848 >> 3];
     HEAPF64[$0_1 + 3147304 >> 3] = HEAPF64[$0_1 + 1055856 >> 3];
     HEAPF64[$0_1 + 3147312 >> 3] = HEAPF64[$0_1 + 1055864 >> 3];
     HEAPF64[$0_1 + 3147264 >> 3] = HEAPU8[$0_1 + 1055880 | 0];
     HEAPF64[$0_1 + 3147320 >> 3] = HEAPU8[$0_1 + 1055883 | 0];
     $0_1 = $0_1 - -64 | 0;
     if ($0_1) {
      continue
     }
     break;
    };
    return;
   }
   $1($4_1, 2, 1048936);
   wasm2js_trap();
  }
  $1($3_1, 2, 1049136);
  wasm2js_trap();
 }
 
 function $5($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0.0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0, $16_1 = 0, $17_1 = 0.0, $18 = 0.0;
  $6_1 = global$0 - 80 | 0;
  global$0 = $6_1;
  $4_1 = Math_imul($0_1, 456);
  HEAP32[$4_1 + 1053744 >> 2] = 0;
  HEAP32[$4_1 + 1053748 >> 2] = 0;
  $2_1 = $4_1 + 1053376 | 0;
  block1 : {
   if (HEAPU8[$4_1 + 1053807 | 0] == 1) {
    HEAP8[$2_1 + 423 | 0] = 0;
    HEAP32[$2_1 + 72 >> 2] = 0;
    HEAP32[$2_1 + 76 >> 2] = -1074790400;
    HEAP32[$2_1 + 64 >> 2] = 0;
    HEAP32[$2_1 + 68 >> 2] = 0;
    HEAP8[$2_1 + 416 | 0] = 20;
    HEAP32[$2_1 + 248 >> 2] = 0;
    HEAP32[$2_1 + 252 >> 2] = 0;
    break block1;
   }
   block3 : {
    if ($1_1) {
     HEAP8[$2_1 + 423 | 0] = 0;
     HEAP32[$2_1 + 72 >> 2] = 0;
     HEAP32[$2_1 + 76 >> 2] = -1074790400;
     HEAP32[$2_1 + 64 >> 2] = 0;
     HEAP32[$2_1 + 68 >> 2] = 0;
     HEAP8[$2_1 + 416 | 0] = 15;
     HEAP32[$2_1 + 248 >> 2] = 0;
     HEAP32[$2_1 + 252 >> 2] = 0;
     $15_1 = HEAPU8[$2_1 + 434 | 0];
     break block3;
    }
    $3_1 = HEAPF64[$2_1 + 24 >> 3];
    $11_1 = HEAPF64[$2_1 + 32 >> 3];
    $7 = HEAPF64[$2_1 + 40 >> 3];
    $5_1 = Math_sqrt($3_1 * $3_1 + $11_1 * $11_1 + $7 * $7);
    $15_1 = HEAPU8[$2_1 + 434 | 0];
    $9_1 = ($15_1 | 0) == 1 ? 0.0 : 16.0;
    if ($5_1 > $9_1) {
     $5_1 = $9_1 / $5_1;
     HEAPF64[$2_1 + 40 >> 3] = $7 * $5_1;
     HEAPF64[$2_1 + 32 >> 3] = $11_1 * $5_1;
     HEAPF64[$2_1 + 24 >> 3] = $3_1 * $5_1;
    }
    HEAP8[$2_1 + 423 | 0] = 0;
    HEAP32[$2_1 + 72 >> 2] = 0;
    HEAP32[$2_1 + 76 >> 2] = -1074790400;
    HEAP32[$2_1 + 64 >> 2] = 0;
    HEAP32[$2_1 + 68 >> 2] = 0;
    HEAP8[$2_1 + 416 | 0] = 16;
    HEAP32[$2_1 + 248 >> 2] = 0;
    HEAP32[$2_1 + 252 >> 2] = 0;
    $1_1 = HEAP32[264626];
    if ($1_1 >>> 0 < 64) {
     $4_1 = Math_imul($1_1, 80);
     HEAP32[$4_1 + 1058520 >> 2] = $0_1 ^ 1;
     HEAP32[$4_1 + 1058516 >> 2] = $0_1;
     HEAP32[$4_1 + 1058512 >> 2] = 26;
     $10_1 = HEAP32[$2_1 + 4 >> 2];
     HEAP32[$4_1 + 1058528 >> 2] = HEAP32[$2_1 >> 2];
     HEAP32[$4_1 + 1058532 >> 2] = $10_1;
     $10_1 = HEAP32[$2_1 + 12 >> 2];
     HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$2_1 + 8 >> 2];
     HEAP32[$4_1 + 1058540 >> 2] = $10_1;
     $10_1 = HEAP32[$2_1 + 20 >> 2];
     HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$2_1 + 16 >> 2];
     HEAP32[$4_1 + 1058548 >> 2] = $10_1;
     HEAP32[$4_1 + 1058552 >> 2] = 0;
     HEAP32[$4_1 + 1058556 >> 2] = 0;
     HEAP32[$4_1 + 1058560 >> 2] = 0;
     HEAP32[$4_1 + 1058564 >> 2] = 0;
     HEAP32[$4_1 + 1058568 >> 2] = 0;
     HEAP32[$4_1 + 1058572 >> 2] = 0;
     HEAP32[$4_1 + 1058584 >> 2] = 0;
     HEAP32[$4_1 + 1058588 >> 2] = 1072693248;
     HEAP32[$4_1 + 1058576 >> 2] = 858993459;
     HEAP32[$4_1 + 1058580 >> 2] = 1071854387;
     HEAP32[264626] = $1_1 + 1;
     $1_1 = HEAP32[264001] + 1 | 0;
     HEAP32[$4_1 + 1058524 >> 2] = $1_1;
     HEAP32[264001] = $1_1;
    }
    if (HEAPU8[$2_1 + 438 | 0] != 1) {
     break block3
    }
    HEAP32[$2_1 + 64 >> 2] = 0;
    HEAP32[$2_1 + 68 >> 2] = 1076363264;
   }
   HEAP8[$2_1 + 438 | 0] = 0;
   HEAP8[$2_1 + 434 | 0] = 0;
   $3_1 = HEAPF64[$2_1 + 312 >> 3];
   $3_1 = $3_1 != $3_1 ? 14.0 : $3_1;
   HEAPF64[$2_1 + 312 >> 3] = $3_1 > 14.0 ? $3_1 : 14.0;
   $16_1 = $0_1 ^ 1;
   $4_1 = Math_imul($16_1, 456);
   $1_1 = $4_1 + 1053376 | 0;
   $10_1 = HEAPU8[$4_1 + 1053792 | 0];
   $3_1 = HEAPF64[$4_1 + 1053392 >> 3];
   $11_1 = HEAPF64[$4_1 + 1053376 >> 3];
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
    HEAP32[264032] = 0;
    HEAP32[264033] = 0;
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
   $18 = $8_1 * $8_1;
   $8_1 = HEAPF64[$2_1 + 168 >> 3];
   $10_1 = Math_sqrt($18 + $8_1 * $8_1) < .2;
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
    $13_1 = $7 * $8_1;
   }
   $10_1 = $4_1 + 1053504 | 0;
   $4_1 = $4_1 + 1053400 | 0;
   $7 = $9_1 + $13_1 * 12.5;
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
    $8_1 = $5_1 + ($13_1 * .867423225594017 + $12_1 * .49757104789172696) * 12.5;
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    $7 = $9_1 + ($13_1 * .49757104789172696 - $12_1 * .867423225594017) * 12.5;
    HEAPF64[$6_1 + 56 >> 3] = $7;
    $6($6_1 + 40 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 40 >> 2] != 1) {
     break block10
    }
    HEAPF64[$6_1 + 64 >> 3] = $3_1;
    $8_1 = $5_1 + ($13_1 * .8632093666488737 + $12_1 * -.5048461045998576) * 12.5;
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    $7 = $9_1 + ($13_1 * -.5048461045998576 - $12_1 * .8632093666488737) * 12.5;
    HEAPF64[$6_1 + 56 >> 3] = $7;
    $6($6_1 + 32 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 32 >> 2] != 1) {
     break block10
    }
    HEAPF64[$6_1 + 64 >> 3] = $3_1;
    $8_1 = $5_1 + ($13_1 * -.008407247367149063 + $12_1 * -.999964658471342) * 12.5;
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    $7 = $9_1 + ($13_1 * -.999964658471342 + $12_1 * .008407247367149063) * 12.5;
    HEAPF64[$6_1 + 56 >> 3] = $7;
    $6($6_1 + 24 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 24 >> 2] != 1) {
     break block10
    }
    HEAPF64[$6_1 + 64 >> 3] = $3_1;
    $8_1 = $5_1 + ($13_1 * -.8715757724135882 + $12_1 * -.4902608213406994) * 12.5;
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    $7 = $9_1 + ($13_1 * -.4902608213406994 + $12_1 * .8715757724135882) * 12.5;
    HEAPF64[$6_1 + 56 >> 3] = $7;
    $6($6_1 + 16 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 16 >> 2] != 1) {
     break block10
    }
    HEAPF64[$6_1 + 64 >> 3] = $3_1;
    $8_1 = $5_1 + ($12_1 * .5120854772418407 - $13_1 * .858934493426592) * 12.5;
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    $7 = $9_1 + ($13_1 * .5120854772418407 + $12_1 * .858934493426592) * 12.5;
    HEAPF64[$6_1 + 56 >> 3] = $7;
    $6($6_1 + 8 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 8 >> 2] != 1) {
     break block10
    }
    $7 = $9_1 + ($13_1 * .9998586363834151 - $12_1 * .0168139004843506) * 12.5;
    $8_1 = $5_1 + ($13_1 * .0168139004843506 + $12_1 * .9998586363834151) * 12.5;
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
    HEAP8[$1_1 + 436 | 0] = 1
   }
   HEAP8[$1_1 + 423 | 0] = 0;
   HEAP32[$1_1 + 72 >> 2] = 0;
   HEAP32[$1_1 + 76 >> 2] = -1074790400;
   HEAP32[$1_1 + 64 >> 2] = 0;
   HEAP32[$1_1 + 68 >> 2] = 0;
   HEAP8[$1_1 + 416 | 0] = 1;
   HEAP32[$1_1 + 248 >> 2] = 0;
   HEAP32[$1_1 + 252 >> 2] = 0;
   HEAP32[$1_1 + 312 >> 2] = 0;
   HEAP32[$1_1 + 316 >> 2] = 1078460416;
   HEAP32[$1_1 + 112 >> 2] = 0;
   HEAP32[$1_1 + 116 >> 2] = 1076363264;
   $4_1 = HEAPF64[($0_1 << 3) + 1056008 >> 3] > 0.0 ? Math_imul($0_1, 24) + 1056024 | 0 : $2_1;
   $3_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$1_1 >> 3];
   $5_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$1_1 + 8 >> 3];
   $9_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$1_1 + 16 >> 3];
   $14_1 = Math_sqrt($3_1 * $3_1 + $5_1 * $5_1 + $9_1 * $9_1);
   if (!($14_1 < .4)) {
    $3_1 = $101($3_1, $9_1);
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
    $3_1 = $99($5_1 / $14_1);
    $5_1 = HEAPF64[$1_1 + 56 >> 3];
    HEAPF64[$1_1 + 56 >> 3] = $5_1 + ($3_1 - $5_1);
   }
   $4_1 = HEAPF64[($16_1 << 3) + 1056008 >> 3] > 0.0 ? Math_imul($16_1, 24) + 1056024 | 0 : $1_1;
   $3_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$2_1 >> 3];
   $5_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$2_1 + 8 >> 3];
   $9_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$2_1 + 16 >> 3];
   $14_1 = Math_sqrt($3_1 * $3_1 + $5_1 * $5_1 + $9_1 * $9_1);
   if (!($14_1 < .4)) {
    $3_1 = $101($3_1, $9_1);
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
    $3_1 = $99($5_1 / $14_1);
    $5_1 = HEAPF64[$2_1 + 56 >> 3];
    HEAPF64[$2_1 + 56 >> 3] = $5_1 + ($3_1 - $5_1);
   }
   $4_1 = HEAP32[264626];
   if ($4_1 >>> 0 >= 64) {
    break block1
   }
   $2_1 = Math_imul($4_1, 80);
   HEAP32[$2_1 + 1058584 >> 2] = 0;
   HEAP32[$2_1 + 1058588 >> 2] = 0;
   HEAPF64[$2_1 + 1058568 >> 3] = $12_1;
   HEAPF64[$2_1 + 1058560 >> 3] = $17_1;
   HEAPF64[$2_1 + 1058552 >> 3] = $13_1;
   HEAPF64[$2_1 + 1058544 >> 3] = $8_1;
   HEAPF64[$2_1 + 1058536 >> 3] = $11_1;
   HEAPF64[$2_1 + 1058528 >> 3] = $7;
   HEAP32[$2_1 + 1058520 >> 2] = $0_1;
   HEAP32[$2_1 + 1058516 >> 2] = $16_1;
   HEAP32[$2_1 + 1058512 >> 2] = 40;
   HEAP32[264626] = $4_1 + 1;
   $4_1 = HEAP32[264001] + 1 | 0;
   HEAP32[$2_1 + 1058524 >> 2] = $4_1;
   HEAP32[264001] = $4_1;
   HEAPF64[$2_1 + 1058576 >> 3] = ($15_1 | 0) == 1 ? 1.0 : 0.0;
  }
  global$0 = $6_1 + 80 | 0;
 }
 
 function $6($0_1, $1_1, $2_1) {
  var $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0.0, $6_1 = 0.0, $7 = 0, $8_1 = 0.0, $9_1 = 0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0, $17_1 = 0;
  block : {
   $9_1 = HEAP32[741044];
   if (!$9_1) {
    break block
   }
   $13_1 = HEAPF64[$1_1 + 16 >> 3];
   $14_1 = HEAPF64[$1_1 >> 3];
   $10_1 = HEAPF64[$1_1 + 8 >> 3];
   $1_1 = -2304;
   block1 : {
    while (1) {
     if (!$1_1) {
      break block1
     }
     block2 : {
      if (!HEAPU8[$7 + 1055884 | 0]) {
       break block2
      }
      if (HEAPF64[$1_1 + 1058568 >> 3] < .5) {
       break block2
      }
      $6_1 = HEAPF64[$1_1 + 1058560 >> 3];
      if ($6_1 < $10_1) {
       break block2
      }
      $11_1 = HEAPF64[$1_1 + 1058552 >> 3];
      if ($11_1 + -30.0 > $10_1) {
       break block2
      }
      $5_1 = $14_1 - HEAPF64[$1_1 + 1058504 >> 3];
      $15_1 = $5_1;
      $8_1 = HEAPF64[$1_1 + 1058520 >> 3];
      $16_1 = $8_1;
      $4_1 = HEAPF64[$1_1 + 1058536 >> 3];
      $3_1 = -$4_1;
      $5_1 = $5_1 * $8_1;
      $8_1 = $13_1 - HEAPF64[$1_1 + 1058512 >> 3];
      $12_1 = HEAPF64[$1_1 + 1058528 >> 3];
      $5_1 = $5_1 + $8_1 * $12_1;
      $5_1 = $5_1 != $5_1 ? $3_1 : $5_1;
      $3_1 = $3_1 != $3_1 ? $5_1 : $3_1;
      $3_1 = $3_1 < $5_1 ? $5_1 : $3_1;
      $3_1 = $3_1 != $3_1 ? $4_1 : $3_1;
      $4_1 = $4_1 != $4_1 ? $3_1 : $4_1;
      $4_1 = $3_1 < $4_1 ? $3_1 : $4_1;
      $3_1 = $15_1 - $16_1 * $4_1;
      $4_1 = $8_1 - $12_1 * $4_1;
      $6_1 = ($10_1 - $11_1) / ($6_1 - $11_1);
      $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
      if (!(Math_sqrt($3_1 * $3_1 + $4_1 * $4_1) < $2_1 + (Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0) * -.45 + 1.25) * HEAPF64[$1_1 + 1058544 >> 3])) {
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
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7 = 0.0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0, $17_1 = 0, $18 = 0.0, $19_1 = 0.0, $20_1 = 0, $21_1 = 0.0, $22_1 = 0, $23 = 0, $24_1 = 0, $25_1 = 0;
  $3_1 = Math_imul($0_1, 456);
  $25_1 = HEAPU8[$3_1 + 1053798 | 0];
  $8_1 = $25_1 & $1_1;
  block : {
   if (!$8_1) {
    break block
   }
   $5_1 = HEAP32[$3_1 + 1053824 >> 2];
   $24_1 = HEAPU8[$3_1 + 1053803 | 0];
   $16_1 = HEAPF64[$3_1 + 1053480 >> 3];
   $9_1 = HEAPF64[$3_1 + 1053472 >> 3];
   $7 = HEAPF64[$3_1 + 1053464 >> 3];
   $2_1 = $0_1 ^ 1;
   $17_1 = Math_imul($2_1, 456);
   $22_1 = $17_1 + 1053376 | 0;
   $23 = HEAPF64[($2_1 << 3) + 1056008 >> 3] > 0.0 ? Math_imul($2_1, 24) + 1056024 | 0 : $22_1;
   $1_1 = $3_1 + 1053376 | 0;
   $11_1 = HEAPF64[$23 >> 3] - HEAPF64[$1_1 >> 3];
   $10_1 = $11_1 * $11_1;
   $15_1 = HEAPF64[$23 + 8 >> 3] - HEAPF64[$1_1 + 8 >> 3];
   $18 = HEAPF64[$1_1 + 16 >> 3];
   $12_1 = HEAPF64[$23 + 16 >> 3] - $18;
   $19_1 = $12_1 * $12_1;
   $6_1 = Math_sqrt($10_1 + $15_1 * $15_1 + $19_1);
   $13_1 = HEAPF64[$1_1 + 384 >> 3];
   $14_1 = HEAPF64[$1_1 + 392 >> 3];
   block8 : {
    block11 : {
     block34 : {
      block16 : {
       block4 : {
        block6 : {
         block10 : {
          block14 : {
           block12 : {
            block7 : {
             block9 : {
              block5 : {
               $20_1 = HEAPU8[$17_1 + 1053792 | 0];
               if (($20_1 | 0) == 14) {
                $21_1 = HEAPF64[$17_1 + 1053440 >> 3];
                $2_1 = HEAPU8[$22_1 + 431 | 0] | HEAPU8[$22_1 + 434 | 0];
                $3_1 = HEAPF64[$22_1 + 264 >> 3] < 2.5;
                $17_1 = $7 > 90.0;
                block2 : {
                 if (!$17_1) {
                  break block2
                 }
                 if (!$3_1) {
                  break block2
                 }
                 if (($8_1 | 0) != 4) {
                  break block2
                 }
                 if (!($21_1 <= 3.0)) {
                  break block2
                 }
                 if (!($2_1 & 255)) {
                  break block
                 }
                }
                block3 : {
                 if ($8_1 - 1 & $8_1) {
                  break block3
                 }
                 switch (__wasm_ctz_i32($8_1) - 1 | 0) {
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
                if ($24_1) {
                 break block
                }
                if ($21_1 < 5.0) {
                 break block
                }
                if (HEAP32[263966] != 1) {
                 break block
                }
                HEAP8[$1_1 + 416 | 0] = 4;
                HEAP8[$1_1 + 423 | 0] = 0;
                HEAP32[$1_1 + 72 >> 2] = 0;
                HEAP32[$1_1 + 76 >> 2] = -1074790400;
                HEAP32[$1_1 + 64 >> 2] = 0;
                HEAP32[$1_1 + 68 >> 2] = 0;
                HEAP32[$1_1 + 248 >> 2] = 0;
                HEAP32[$1_1 + 252 >> 2] = 0;
                HEAP8[$1_1 + 442 | 0] = 1;
                HEAP8[$1_1 + 421 | 0] = 0;
                HEAP8[$1_1 + 422 | 0] = 0;
                HEAP8[$1_1 + 419 | 0] = 0;
                HEAPF64[$1_1 + 120 >> 3] = HEAPF64[$1_1 + 128 >> 3];
                break block8;
               }
               if (($8_1 | 0) != 4) {
                break block9
               }
               break block10;
              }
              if (!(!($2_1 & 255) & ($17_1 & $21_1 > 3.0) & $3_1)) {
               break block10
              }
              HEAPF64[$1_1 + 88 >> 3] = $7 + -90.0;
              $2_1 = Math_imul($0_1, 456);
              HEAP8[$2_1 + 1053799 | 0] = 0;
              HEAP32[$2_1 + 1053448 >> 2] = 0;
              HEAP32[$2_1 + 1053452 >> 2] = -1074790400;
              HEAP32[$2_1 + 1053440 >> 2] = 0;
              HEAP32[$2_1 + 1053444 >> 2] = 0;
              HEAP8[$2_1 + 1053792 | 0] = 17;
              HEAP32[$2_1 + 1053624 >> 2] = 0;
              HEAP32[$2_1 + 1053628 >> 2] = 0;
              HEAP8[$2_1 + 1053795 | 0] = 0;
              $5_1 = HEAP32[$2_1 + 1053380 >> 2];
              HEAP32[$2_1 + 1053560 >> 2] = HEAP32[$2_1 + 1053376 >> 2];
              HEAP32[$2_1 + 1053564 >> 2] = $5_1;
              $5_1 = HEAP32[$2_1 + 1053388 >> 2];
              HEAP32[$2_1 + 1053568 >> 2] = HEAP32[$2_1 + 1053384 >> 2];
              HEAP32[$2_1 + 1053572 >> 2] = $5_1;
              $5_1 = HEAP32[$2_1 + 1053396 >> 2];
              HEAP32[$2_1 + 1053576 >> 2] = HEAP32[$2_1 + 1053392 >> 2];
              HEAP32[$2_1 + 1053580 >> 2] = $5_1;
              $3_1 = HEAP32[264626];
              if ($3_1 >>> 0 < 64) {
               $4_1 = Math_imul($3_1, 80);
               $8_1 = $0_1 ^ 1;
               HEAP32[$4_1 + 1058520 >> 2] = $8_1;
               HEAP32[$4_1 + 1058516 >> 2] = $0_1;
               HEAP32[$4_1 + 1058512 >> 2] = 20;
               $2_1 = $2_1 + 1053376 | 0;
               $0_1 = HEAP32[$2_1 >> 2];
               $5_1 = HEAP32[$2_1 + 4 >> 2];
               HEAP32[$4_1 + 1058528 >> 2] = $0_1;
               HEAP32[$4_1 + 1058532 >> 2] = $5_1;
               $5_1 = HEAP32[$2_1 + 12 >> 2];
               HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$2_1 + 8 >> 2];
               HEAP32[$4_1 + 1058540 >> 2] = $5_1;
               $5_1 = HEAP32[$2_1 + 20 >> 2];
               HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$2_1 + 16 >> 2];
               HEAP32[$4_1 + 1058548 >> 2] = $5_1;
               $2_1 = HEAP32[264001] + 1 | 0;
               HEAP32[$4_1 + 1058524 >> 2] = $2_1;
               HEAP32[264001] = $2_1;
               $2_1 = Math_imul($8_1, 456);
               $0_1 = HEAP32[$2_1 + 1053528 >> 2];
               $5_1 = HEAP32[$2_1 + 1053532 >> 2];
               HEAP32[$4_1 + 1058552 >> 2] = $0_1;
               HEAP32[$4_1 + 1058556 >> 2] = $5_1;
               $5_1 = HEAP32[$2_1 + 1053540 >> 2];
               HEAP32[$4_1 + 1058560 >> 2] = HEAP32[$2_1 + 1053536 >> 2];
               HEAP32[$4_1 + 1058564 >> 2] = $5_1;
               $5_1 = HEAP32[$2_1 + 1053548 >> 2];
               HEAP32[$4_1 + 1058568 >> 2] = HEAP32[$2_1 + 1053544 >> 2];
               HEAP32[$4_1 + 1058572 >> 2] = $5_1;
               HEAP32[$4_1 + 1058584 >> 2] = 0;
               HEAP32[$4_1 + 1058588 >> 2] = 0;
               HEAP32[$4_1 + 1058576 >> 2] = 0;
               HEAP32[$4_1 + 1058580 >> 2] = 1072693248;
               HEAP32[264626] = $3_1 + 1;
              }
              break block11;
             }
             $3_1 = HEAPU8[$3_1 + 1053804 | 0];
             if ($8_1 - 1 & $8_1) {
              break block12
             }
             switch (__wasm_ctz_i32($8_1) - 1 | 0) {
             case 1:
              break block10;
             case 0:
              break block4;
             case 2:
              break block6;
             case 3:
              break block7;
             default:
              break block12;
             };
            }
            block13 : {
             if (!($9_1 >= 1.0e3)) {
              break block13
             }
             if (HEAP32[263966] != 1) {
              break block13
             }
             if (HEAPU8[1055952]) {
              break block13
             }
             if ($20_1 >>> 0 > 23) {
              break block14
             }
             if (!(1 << $20_1 & 11943937)) {
              break block14
             }
            }
            if (!($9_1 < 1.0e3)) {
             break block
            }
            $9($0_1);
            return 0;
           }
           if (($3_1 & 255) == 3 & ($24_1 | 0) != 0) {
            break block16
           }
           if (!($6_1 < 4.6)) {
            HEAP8[$1_1 + 423 | 0] = 0;
            HEAP32[$1_1 + 72 >> 2] = 0;
            HEAP32[$1_1 + 76 >> 2] = -1074790400;
            HEAP32[$1_1 + 64 >> 2] = 0;
            HEAP32[$1_1 + 68 >> 2] = 0;
            HEAP8[$1_1 + 416 | 0] = 2;
            HEAP32[$1_1 + 248 >> 2] = 0;
            HEAP32[$1_1 + 252 >> 2] = 0;
            $4_1 = HEAP32[264626];
            if ($4_1 >>> 0 >= 64) {
             break block11
            }
            $3_1 = Math_imul($4_1, 80);
            HEAP32[$3_1 + 1058520 >> 2] = $2_1;
            HEAP32[$3_1 + 1058516 >> 2] = $0_1;
            HEAP32[$3_1 + 1058512 >> 2] = 28;
            $5_1 = HEAP32[$1_1 + 4 >> 2];
            HEAP32[$3_1 + 1058528 >> 2] = HEAP32[$1_1 >> 2];
            HEAP32[$3_1 + 1058532 >> 2] = $5_1;
            $2_1 = HEAP32[$1_1 + 12 >> 2];
            HEAP32[$3_1 + 1058536 >> 2] = HEAP32[$1_1 + 8 >> 2];
            HEAP32[$3_1 + 1058540 >> 2] = $2_1;
            $5_1 = HEAP32[$1_1 + 20 >> 2];
            HEAP32[$3_1 + 1058544 >> 2] = HEAP32[$1_1 + 16 >> 2];
            HEAP32[$3_1 + 1058548 >> 2] = $5_1;
            HEAP32[$3_1 + 1058552 >> 2] = 0;
            HEAP32[$3_1 + 1058556 >> 2] = 0;
            HEAP32[$3_1 + 1058560 >> 2] = 0;
            HEAP32[$3_1 + 1058564 >> 2] = 0;
            HEAP32[$3_1 + 1058568 >> 2] = 0;
            HEAP32[$3_1 + 1058572 >> 2] = 0;
            HEAP32[$3_1 + 1058584 >> 2] = 0;
            HEAP32[$3_1 + 1058588 >> 2] = 0;
            HEAPF64[$3_1 + 1058576 >> 3] = $6_1;
            HEAP32[264626] = $4_1 + 1;
            $0_1 = HEAP32[264001] + 1 | 0;
            HEAP32[$3_1 + 1058524 >> 2] = $0_1;
            HEAP32[264001] = $0_1;
            break block11;
           }
           HEAP8[$1_1 + 423 | 0] = 0;
           HEAP32[$1_1 + 72 >> 2] = 0;
           HEAP32[$1_1 + 76 >> 2] = -1074790400;
           HEAP32[$1_1 + 64 >> 2] = 0;
           HEAP32[$1_1 + 68 >> 2] = 0;
           HEAP8[$1_1 + 416 | 0] = 3;
           HEAP16[$1_1 + 418 >> 1] = 0;
           break block11;
          }
          $10($0_1);
          break block11;
         }
         $9_1 = +($5_1 << 8 >> 24) / 127.0;
         $16_1 = $9_1;
         $21_1 = $9_1 * $9_1;
         $9_1 = +($5_1 >> 24) / 127.0;
         $3_1 = $21_1 + $9_1 * $9_1 < .05;
         $13_1 = $3_1 ? $13_1 : $16_1;
         $14_1 = $3_1 ? $14_1 : $9_1;
         $9_1 = 0.0;
         block18 : {
          if ($24_1) {
           break block18
          }
          $9_1 = 1.0;
          if ($5_1 & 32) {
           break block18
          }
          $9_1 = $5_1 & 64 ? -1.0 : 0.0;
         }
         $4_1 = $14_1 * $14_1 + $13_1 * $13_1 < .1;
         $3_1 = 0;
         block19 : {
          block20 : {
           switch ($20_1 - 14 | 0) {
           case 0:
           case 4:
            break block19;
           default:
            break block20;
           };
          }
          $3_1 = ($20_1 | 0) != 20 & $9_1 == 0.0;
          if ($4_1) {
           break block19
          }
          if (!$3_1) {
           break block19
          }
          $3_1 = 0;
          if (!($14_1 > .35)) {
           break block19
          }
          $3_1 = Math_abs($13_1) * .7 < $14_1;
         }
         HEAP8[$1_1 + 437 | 0] = 0;
         if (!($7 < 55.0)) {
          HEAPF64[$1_1 + 88 >> 3] = $7 + -55.0
         }
         block23 : {
          block24 : {
           switch (HEAPU8[$1_1 + 417 | 0]) {
           case 0:
            if ($7 < 55.0) {
             break block23
            }
            if (!($3_1 & $6_1 < 70.0)) {
             break block23
            }
            $11($0_1);
            break block11;
           case 3:
            break block24;
           default:
            break block23;
           };
          }
          $2_1 = HEAP32[$1_1 + 20 >> 2];
          $8_1 = Math_imul($0_1, 24);
          $5_1 = $8_1;
          HEAP32[$5_1 + 1056040 >> 2] = HEAP32[$1_1 + 16 >> 2];
          HEAP32[$5_1 + 1056044 >> 2] = $2_1;
          $5_1 = HEAP32[$1_1 + 12 >> 2];
          $2_1 = $8_1;
          HEAP32[$2_1 + 1056032 >> 2] = HEAP32[$1_1 + 8 >> 2];
          HEAP32[$2_1 + 1056036 >> 2] = $5_1;
          $5_1 = $2_1;
          $2_1 = HEAP32[$1_1 + 4 >> 2];
          HEAP32[$5_1 + 1056024 >> 2] = HEAP32[$1_1 >> 2];
          HEAP32[$5_1 + 1056028 >> 2] = $2_1;
          $5_1 = $0_1 << 3;
          HEAP32[$5_1 + 1056008 >> 2] = 0;
          HEAP32[$5_1 + 1056012 >> 2] = 1078263808;
         }
         if (!(($7 < 55.0 ^ -1) & $6_1 < 3.9 & $3_1 & Math_abs($15_1) < 2.5)) {
          $4_1 = $9_1 == 0.0 & $4_1;
          $6_1 = HEAPF64[$23 + 16 >> 3] - $18;
          $10_1 = Math_sqrt($10_1 + $6_1 * $6_1);
          block28 : {
           if ($10_1 > .5) {
            $6_1 = $6_1 / $10_1;
            $10_1 = $11_1 / $10_1;
            break block28;
           }
           $10_1 = HEAPF64[$1_1 + 48 >> 3];
           $6_1 = $94($10_1);
           $10_1 = $98($10_1);
          }
          $18 = 1.0;
          $19_1 = 0.0;
          $16_1 = 0.0;
          $13_1 = $4_1 ? 0.0 : $13_1;
          $14_1 = $4_1 ? 1.0 : $14_1;
          $12_1 = $3_1 ? $12_1 : $13_1 * $10_1 + $14_1 * $6_1;
          $15_1 = $3_1 ? $15_1 : $9_1;
          $11_1 = $3_1 ? $11_1 : $14_1 * $10_1 - $13_1 * $6_1;
          $6_1 = Math_sqrt($12_1 * $12_1 + ($15_1 * $15_1 + $11_1 * $11_1));
          if ($6_1 > 1.0e-09) {
           $6_1 = 1.0 / $6_1;
           $18 = $12_1 * $6_1;
           $19_1 = $11_1 * $6_1;
           $16_1 = $15_1 * $6_1;
          }
          HEAP8[$1_1 + 423 | 0] = 0;
          HEAP32[$1_1 + 72 >> 2] = 0;
          HEAP32[$1_1 + 76 >> 2] = -1074790400;
          HEAP32[$1_1 + 64 >> 2] = 0;
          HEAP32[$1_1 + 68 >> 2] = 0;
          HEAP8[$1_1 + 416 | 0] = 10;
          HEAP32[$1_1 + 248 >> 2] = 0;
          HEAP32[$1_1 + 252 >> 2] = 0;
          HEAPF64[$1_1 + 168 >> 3] = $18;
          HEAPF64[$1_1 + 160 >> 3] = $16_1;
          HEAPF64[$1_1 + 152 >> 3] = $19_1;
          $4_1 = $7 < 55.0;
          HEAPF64[$1_1 + 176 >> 3] = $4_1 ? 38.0 : 62.0;
          HEAPF64[$1_1 + 112 >> 3] = $4_1 ? 0.0 : $3_1 ? 6.0 : 9.0;
          HEAP8[$1_1 + 437 | 0] = $3_1 & ($4_1 ^ 1);
          if ($9_1 > 0.0) {
           HEAP8[$1_1 + 436 | 0] = 1
          }
          $8_1 = HEAP32[264626];
          if ($8_1 >>> 0 > 63) {
           break block11
          }
          $4_1 = Math_imul($8_1, 80);
          HEAP32[$4_1 + 1058520 >> 2] = $0_1;
          HEAP32[$4_1 + 1058516 >> 2] = $0_1;
          HEAP32[$4_1 + 1058512 >> 2] = 19;
          $5_1 = HEAP32[$1_1 + 4 >> 2];
          $2_1 = $4_1;
          HEAP32[$2_1 + 1058528 >> 2] = HEAP32[$1_1 >> 2];
          HEAP32[$2_1 + 1058532 >> 2] = $5_1;
          $2_1 = HEAP32[$1_1 + 12 >> 2];
          HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$1_1 + 8 >> 2];
          HEAP32[$4_1 + 1058540 >> 2] = $2_1;
          $5_1 = HEAP32[$1_1 + 20 >> 2];
          $2_1 = $4_1;
          HEAP32[$2_1 + 1058544 >> 2] = HEAP32[$1_1 + 16 >> 2];
          HEAP32[$2_1 + 1058548 >> 2] = $5_1;
          HEAP32[$2_1 + 1058584 >> 2] = 0;
          HEAP32[$2_1 + 1058588 >> 2] = 0;
          HEAPF64[$2_1 + 1058568 >> 3] = $18;
          HEAPF64[$2_1 + 1058560 >> 3] = $16_1;
          HEAPF64[$2_1 + 1058552 >> 3] = $19_1;
          HEAP32[264626] = $8_1 + 1;
          $0_1 = HEAP32[264001] + 1 | 0;
          HEAP32[$2_1 + 1058524 >> 2] = $0_1;
          HEAP32[264001] = $0_1;
          HEAPF64[$2_1 + 1058576 >> 3] = $7 < 55.0 ? .5 : $3_1 ? 2.0 : 1.0;
          break block11;
         }
         HEAP8[$1_1 + 423 | 0] = 0;
         HEAP32[$1_1 + 72 >> 2] = 0;
         HEAP32[$1_1 + 76 >> 2] = -1074790400;
         HEAP32[$1_1 + 64 >> 2] = 0;
         HEAP32[$1_1 + 68 >> 2] = 0;
         HEAP8[$1_1 + 416 | 0] = 10;
         HEAP32[$1_1 + 248 >> 2] = 0;
         HEAP32[$1_1 + 252 >> 2] = 0;
         HEAP32[$1_1 + 160 >> 2] = 0;
         HEAP32[$1_1 + 164 >> 2] = 0;
         HEAP8[$1_1 + 437 | 0] = 2;
         HEAP32[$1_1 + 112 >> 2] = 0;
         HEAP32[$1_1 + 116 >> 2] = 1076101120;
         $2_1 = HEAP32[$1_1 + 4 >> 2];
         HEAP32[$1_1 + 184 >> 2] = HEAP32[$1_1 >> 2];
         HEAP32[$1_1 + 188 >> 2] = $2_1;
         $5_1 = HEAP32[$1_1 + 12 >> 2];
         HEAP32[$1_1 + 192 >> 2] = HEAP32[$1_1 + 8 >> 2];
         HEAP32[$1_1 + 196 >> 2] = $5_1;
         $2_1 = HEAP32[$1_1 + 20 >> 2];
         HEAP32[$1_1 + 200 >> 2] = HEAP32[$1_1 + 16 >> 2];
         HEAP32[$1_1 + 204 >> 2] = $2_1;
         $7 = Math_sqrt($10_1 + $19_1);
         $7 = $7 != $7 ? .01 : $7;
         $7 = $7 > .01 ? $7 : .01;
         HEAPF64[$1_1 + 176 >> 3] = $7;
         HEAPF64[$1_1 + 168 >> 3] = -$12_1 / $7;
         HEAPF64[$1_1 + 152 >> 3] = -$11_1 / $7;
         $2_1 = 1;
         block31 : {
          if ($13_1 > .2) {
           break block31
          }
          $2_1 = 0;
          if ($13_1 < -.2) {
           break block31
          }
          $2_1 = HEAPU8[$1_1 + 430 | 0] ^ 1;
         }
         HEAP8[$1_1 + 430 | 0] = $2_1;
         block33 : {
          if (!($6_1 > 1.0e-09)) {
           $12_1 = 1.0;
           $11_1 = 0.0;
           $7 = 0.0;
           break block33;
          }
          $6_1 = 1.0 / $6_1;
          $12_1 = $12_1 * $6_1;
          $11_1 = $11_1 * $6_1;
          $7 = $15_1 * $6_1;
         }
         $4_1 = HEAP32[264626];
         if ($4_1 >>> 0 > 63) {
          break block11
         }
         $3_1 = Math_imul($4_1, 80);
         HEAP32[$3_1 + 1058520 >> 2] = $0_1;
         HEAP32[$3_1 + 1058516 >> 2] = $0_1;
         HEAP32[$3_1 + 1058512 >> 2] = 19;
         $5_1 = HEAP32[$1_1 + 4 >> 2];
         HEAP32[$3_1 + 1058528 >> 2] = HEAP32[$1_1 >> 2];
         HEAP32[$3_1 + 1058532 >> 2] = $5_1;
         $2_1 = HEAP32[$1_1 + 12 >> 2];
         HEAP32[$3_1 + 1058536 >> 2] = HEAP32[$1_1 + 8 >> 2];
         HEAP32[$3_1 + 1058540 >> 2] = $2_1;
         $5_1 = HEAP32[$1_1 + 20 >> 2];
         HEAP32[$3_1 + 1058544 >> 2] = HEAP32[$1_1 + 16 >> 2];
         HEAP32[$3_1 + 1058548 >> 2] = $5_1;
         HEAP32[$3_1 + 1058584 >> 2] = 0;
         HEAP32[$3_1 + 1058588 >> 2] = 0;
         HEAP32[$3_1 + 1058576 >> 2] = 0;
         HEAP32[$3_1 + 1058580 >> 2] = 1074266112;
         HEAPF64[$3_1 + 1058568 >> 3] = $12_1;
         HEAPF64[$3_1 + 1058560 >> 3] = $7;
         HEAPF64[$3_1 + 1058552 >> 3] = $11_1;
         HEAP32[264626] = $4_1 + 1;
         $0_1 = HEAP32[264001] + 1 | 0;
         HEAP32[$3_1 + 1058524 >> 2] = $0_1;
         HEAP32[264001] = $0_1;
         break block11;
        }
        if ($16_1 <= 60.0) {
         break block
        }
        HEAP8[$1_1 + 423 | 0] = 0;
        HEAP32[$1_1 + 72 >> 2] = 0;
        HEAP32[$1_1 + 76 >> 2] = -1074790400;
        HEAP32[$1_1 + 64 >> 2] = 0;
        HEAP32[$1_1 + 68 >> 2] = 0;
        HEAP8[$1_1 + 416 | 0] = 11;
        HEAP32[$1_1 + 248 >> 2] = 0;
        HEAP32[$1_1 + 252 >> 2] = 0;
        HEAP32[$1_1 + 144 >> 2] = 0;
        HEAP32[$1_1 + 148 >> 2] = 1075052544;
        if (($25_1 | 0) != 8) {
         break block11
        }
        HEAP8[$1_1 + 422 | 0] = 0;
        break block11;
       }
       if (!($7 <= 45.0)) {
        break block34
       }
       $9($0_1);
       return 0;
      }
      HEAP8[$1_1 + 423 | 0] = 0;
      HEAP32[$1_1 + 72 >> 2] = 0;
      HEAP32[$1_1 + 76 >> 2] = -1074790400;
      HEAP32[$1_1 + 64 >> 2] = 0;
      HEAP32[$1_1 + 68 >> 2] = 0;
      HEAP8[$1_1 + 416 | 0] = 4;
      HEAP32[$1_1 + 248 >> 2] = 0;
      HEAP32[$1_1 + 252 >> 2] = 0;
      HEAP32[$1_1 + 120 >> 2] = 0;
      HEAP32[$1_1 + 124 >> 2] = 0;
      HEAP8[$1_1 + 442 | 0] = 0;
      HEAP8[$1_1 + 421 | 0] = 0;
      HEAP8[$1_1 + 422 | 0] = 0;
      HEAP8[$1_1 + 419 | 0] = 0;
      break block11;
     }
     HEAP8[$1_1 + 423 | 0] = 0;
     HEAP32[$1_1 + 72 >> 2] = 0;
     HEAP32[$1_1 + 76 >> 2] = -1074790400;
     HEAP32[$1_1 + 64 >> 2] = 0;
     HEAP32[$1_1 + 68 >> 2] = 0;
     HEAP8[$1_1 + 416 | 0] = 7;
     HEAP32[$1_1 + 248 >> 2] = 0;
     HEAP32[$1_1 + 252 >> 2] = 0;
     HEAPF64[$1_1 + 88 >> 3] = $7 + -45.0;
     HEAP8[$1_1 + 430 | 0] = HEAPU8[$1_1 + 430 | 0] ^ 1;
    }
    HEAP8[$1_1 + 422 | 0] = 0;
   }
   $4_1 = 1;
  }
  return $4_1;
 }
 
 function $9($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $2_1 = Math_imul($0_1, 456);
  $4_1 = HEAPU8[$2_1 + 1053798 | 0];
  HEAP8[$2_1 + 1053798 | 0] = 0;
  $3_1 = HEAP32[264626];
  if ($3_1 >>> 0 < 64) {
   $1_1 = Math_imul($3_1, 80);
   HEAP32[$1_1 + 1058520 >> 2] = $0_1;
   HEAP32[$1_1 + 1058516 >> 2] = $0_1;
   HEAP32[$1_1 + 1058512 >> 2] = 42;
   $0_1 = $2_1 + 1053376 | 0;
   $2_1 = HEAP32[$0_1 + 4 >> 2];
   HEAP32[$1_1 + 1058528 >> 2] = HEAP32[$0_1 >> 2];
   HEAP32[$1_1 + 1058532 >> 2] = $2_1;
   $2_1 = HEAP32[$0_1 + 12 >> 2];
   HEAP32[$1_1 + 1058536 >> 2] = HEAP32[$0_1 + 8 >> 2];
   HEAP32[$1_1 + 1058540 >> 2] = $2_1;
   $2_1 = HEAP32[$0_1 + 20 >> 2];
   HEAP32[$1_1 + 1058544 >> 2] = HEAP32[$0_1 + 16 >> 2];
   HEAP32[$1_1 + 1058548 >> 2] = $2_1;
   HEAP32[$1_1 + 1058552 >> 2] = 0;
   HEAP32[$1_1 + 1058556 >> 2] = 0;
   HEAP32[$1_1 + 1058560 >> 2] = 0;
   HEAP32[$1_1 + 1058564 >> 2] = 0;
   HEAP32[$1_1 + 1058568 >> 2] = 0;
   HEAP32[$1_1 + 1058572 >> 2] = 0;
   HEAP32[$1_1 + 1058584 >> 2] = 0;
   HEAP32[$1_1 + 1058588 >> 2] = 0;
   HEAP32[264626] = $3_1 + 1;
   $0_1 = HEAP32[264001] + 1 | 0;
   HEAP32[$1_1 + 1058524 >> 2] = $0_1;
   HEAP32[264001] = $0_1;
   HEAPF64[$1_1 + 1058576 >> 3] = $4_1 >>> 0;
  }
 }
 
 function $10($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7 = 0.0, $8_1 = 0, $9_1 = 0.0;
  HEAP32[264004] = 0;
  HEAP32[264005] = 0;
  HEAP32[264002] = 0;
  HEAP32[264003] = 0;
  HEAP8[1056e3] = 0;
  HEAP8[1055816] = 0;
  HEAP8[1055752] = 0;
  HEAP8[1055688] = 0;
  HEAP8[1055624] = 0;
  HEAP8[1055560] = 0;
  HEAP8[1055496] = 0;
  HEAP8[1055432] = 0;
  HEAP8[1055368] = 0;
  HEAP8[1055304] = 0;
  HEAP8[1055240] = 0;
  HEAP8[1055176] = 0;
  HEAP8[1055112] = 0;
  HEAP8[1055048] = 0;
  HEAP8[1054984] = 0;
  HEAP8[1054920] = 0;
  HEAP8[1054856] = 0;
  HEAP8[1054792] = 0;
  HEAP8[1054728] = 0;
  HEAP8[1054664] = 0;
  HEAP8[1054600] = 0;
  HEAP8[1054536] = 0;
  HEAP8[1054472] = 0;
  HEAP8[1054408] = 0;
  HEAP8[1054344] = 0;
  $6_1 = Math_imul($0_1, 456);
  $2_1 = $6_1 + 1053376 | 0;
  $8_1 = $0_1 ^ 1;
  $3_1 = Math_imul($8_1, 456) + 1053376 | 0;
  $1_1 = HEAPF64[($8_1 << 3) + 1056008 >> 3] > 0.0 ? Math_imul($8_1, 24) + 1056024 | 0 : $3_1;
  $5_1 = HEAPF64[$1_1 >> 3] - HEAPF64[$6_1 + 1053376 >> 3];
  $7 = HEAPF64[$1_1 + 16 >> 3] - HEAPF64[$6_1 + 1053392 >> 3];
  $9_1 = Math_sqrt($5_1 * $5_1 + $7 * $7);
  block1 : {
   if ($9_1 > .5) {
    $7 = $7 / $9_1;
    $5_1 = $5_1 / $9_1;
    break block1;
   }
   $5_1 = HEAPF64[$2_1 + 48 >> 3];
   $7 = $94($5_1);
   $5_1 = $98($5_1);
  }
  HEAPF64[132011] = $7;
  HEAP32[264020] = 0;
  HEAP32[264021] = 0;
  HEAPF64[132009] = $5_1;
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
  HEAP8[$2_1 + 416 | 0] = 18;
  HEAP8[$2_1 + 423 | 0] = 0;
  $1_1 = $2_1;
  HEAP32[$1_1 + 72 >> 2] = 0;
  HEAP32[$1_1 + 76 >> 2] = -1074790400;
  HEAP32[$1_1 + 64 >> 2] = 0;
  HEAP32[$1_1 + 68 >> 2] = 0;
  HEAP32[$1_1 + 248 >> 2] = 0;
  HEAP32[$1_1 + 252 >> 2] = 0;
  HEAP8[$3_1 + 416 | 0] = 23;
  HEAP8[$3_1 + 423 | 0] = 0;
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
  HEAP8[1055953] = $0_1;
  HEAP8[1055952] = 1;
  HEAP32[263986] = 0;
  HEAP32[263987] = 0;
  $1_1 = HEAP32[$2_1 + 4 >> 2];
  HEAP32[263980] = HEAP32[$2_1 >> 2];
  HEAP32[263981] = $1_1;
  $4_1 = HEAP32[$2_1 + 12 >> 2];
  HEAP32[263982] = HEAP32[$2_1 + 8 >> 2];
  HEAP32[263983] = $4_1;
  $1_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[263984] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[263985] = $1_1;
  $4_1 = HEAP32[$3_1 + 4 >> 2];
  HEAP32[263992] = HEAP32[$3_1 >> 2];
  HEAP32[263993] = $4_1;
  $1_1 = HEAP32[$3_1 + 12 >> 2];
  HEAP32[263994] = HEAP32[$3_1 + 8 >> 2];
  HEAP32[263995] = $1_1;
  $4_1 = HEAP32[$3_1 + 20 >> 2];
  HEAP32[263996] = HEAP32[$3_1 + 16 >> 2];
  HEAP32[263997] = $4_1;
  HEAP32[263990] = 0;
  HEAP32[263991] = 0;
  HEAP32[263960] = 0;
  HEAP32[263961] = 0;
  HEAP32[263958] = 0;
  HEAP32[263959] = 1072693248;
  $1_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[264028] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[264029] = $1_1;
  $4_1 = HEAP32[$2_1 + 12 >> 2];
  HEAP32[264026] = HEAP32[$2_1 + 8 >> 2];
  HEAP32[264027] = $4_1;
  $1_1 = HEAP32[$2_1 + 4 >> 2];
  HEAP32[264024] = HEAP32[$2_1 >> 2];
  HEAP32[264025] = $1_1;
  HEAP8[1056120] = 0;
  $6_1 = HEAP32[264626];
  if ($6_1 >>> 0 < 64) {
   $3_1 = Math_imul($6_1, 80);
   HEAP32[$3_1 + 1058520 >> 2] = $8_1;
   HEAP32[$3_1 + 1058516 >> 2] = $0_1;
   HEAP32[$3_1 + 1058512 >> 2] = 22;
   $4_1 = HEAP32[$2_1 + 4 >> 2];
   $1_1 = $3_1;
   HEAP32[$1_1 + 1058528 >> 2] = HEAP32[$2_1 >> 2];
   HEAP32[$1_1 + 1058532 >> 2] = $4_1;
   $1_1 = HEAP32[$2_1 + 12 >> 2];
   HEAP32[$3_1 + 1058536 >> 2] = HEAP32[$2_1 + 8 >> 2];
   HEAP32[$3_1 + 1058540 >> 2] = $1_1;
   $4_1 = HEAP32[$2_1 + 20 >> 2];
   $1_1 = $3_1;
   HEAP32[$1_1 + 1058544 >> 2] = HEAP32[$2_1 + 16 >> 2];
   HEAP32[$1_1 + 1058548 >> 2] = $4_1;
   HEAP32[$1_1 + 1058576 >> 2] = 0;
   HEAP32[$1_1 + 1058580 >> 2] = 1072693248;
   HEAPF64[$1_1 + 1058568 >> 3] = $7;
   HEAP32[$1_1 + 1058560 >> 2] = 0;
   HEAP32[$1_1 + 1058564 >> 2] = 0;
   HEAPF64[$1_1 + 1058552 >> 3] = $5_1;
   $0_1 = HEAP32[264001] + 1 | 0;
   HEAP32[264001] = $0_1;
   HEAP32[$1_1 + 1058524 >> 2] = $0_1;
   HEAPF64[$1_1 + 1058584 >> 3] = HEAPU8[$2_1 + 417 | 0];
   HEAP32[264626] = $6_1 + 1;
  }
 }
 
 function $11($0_1) {
  var $1_1 = 0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7 = 0, $8_1 = 0.0, $9_1 = 0.0, $10_1 = 0.0, $11_1 = 0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18 = 0.0;
  $5_1 = Math_imul($0_1, 456);
  $1_1 = $5_1 + 1053376 | 0;
  $11_1 = $0_1 ^ 1;
  $16_1 = Math_imul($11_1, 24) + 1056024 | 0;
  $4_1 = Math_imul($11_1, 456) + 1053376 | 0;
  $17_1 = $11_1 << 3;
  $7 = HEAPF64[$17_1 + 1056008 >> 3] > 0.0 ? $16_1 : $4_1;
  $2_1 = HEAPF64[$7 >> 3] - HEAPF64[$5_1 + 1053376 >> 3];
  $8_1 = HEAPF64[$7 + 16 >> 3] - HEAPF64[$5_1 + 1053392 >> 3];
  $9_1 = Math_sqrt($2_1 * $2_1 + $8_1 * $8_1);
  block1 : {
   if ($9_1 > .5) {
    $12_1 = $8_1 / $9_1;
    $13_1 = $2_1 / $9_1;
    break block1;
   }
   $2_1 = HEAPF64[$1_1 + 48 >> 3];
   $12_1 = $94($2_1);
   $13_1 = $98($2_1);
  }
  $9_1 = $12_1 * 2.4 + HEAPF64[$4_1 + 16 >> 3];
  $8_1 = HEAPF64[$4_1 + 8 >> 3] + 0.0;
  $14_1 = $13_1 * 2.4 + HEAPF64[$4_1 >> 3];
  $7 = HEAP32[264626];
  if ($7 >>> 0 <= 63) {
   $5_1 = Math_imul($7, 80);
   HEAP32[$5_1 + 1058520 >> 2] = $11_1;
   HEAP32[$5_1 + 1058516 >> 2] = $0_1;
   HEAP32[$5_1 + 1058512 >> 2] = 20;
   $15_1 = HEAP32[$1_1 + 4 >> 2];
   $3_1 = $5_1;
   HEAP32[$3_1 + 1058528 >> 2] = HEAP32[$1_1 >> 2];
   HEAP32[$3_1 + 1058532 >> 2] = $15_1;
   $3_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$5_1 + 1058536 >> 2] = HEAP32[$1_1 + 8 >> 2];
   HEAP32[$5_1 + 1058540 >> 2] = $3_1;
   $15_1 = HEAP32[$1_1 + 20 >> 2];
   $3_1 = $5_1;
   HEAP32[$3_1 + 1058544 >> 2] = HEAP32[$1_1 + 16 >> 2];
   HEAP32[$3_1 + 1058548 >> 2] = $15_1;
   HEAP32[$3_1 + 1058576 >> 2] = 0;
   HEAP32[$3_1 + 1058580 >> 2] = 0;
   HEAPF64[$3_1 + 1058568 >> 3] = $12_1;
   HEAP32[$3_1 + 1058560 >> 2] = 0;
   HEAP32[$3_1 + 1058564 >> 2] = 0;
   HEAPF64[$3_1 + 1058552 >> 3] = $13_1;
   HEAP32[$3_1 + 1058584 >> 2] = 0;
   HEAP32[$3_1 + 1058588 >> 2] = 0;
   HEAP32[264626] = $7 + 1;
   $7 = HEAP32[264001] + 1 | 0;
   HEAP32[$3_1 + 1058524 >> 2] = $7;
   HEAP32[264001] = $7;
  }
  $5_1 = $17_1 + 1056008 | 0;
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
   HEAP8[$1_1 + 436 | 0] = 1
  }
  HEAP8[$1_1 + 423 | 0] = 0;
  HEAP32[$1_1 + 72 >> 2] = 0;
  HEAP32[$1_1 + 76 >> 2] = -1074790400;
  HEAP32[$1_1 + 64 >> 2] = 0;
  HEAP32[$1_1 + 68 >> 2] = 0;
  HEAP8[$1_1 + 416 | 0] = 1;
  HEAP32[$1_1 + 248 >> 2] = 0;
  HEAP32[$1_1 + 252 >> 2] = 0;
  $3_1 = $4_1;
  HEAP32[$3_1 + 400 >> 2] = 0;
  HEAP32[$3_1 + 404 >> 2] = 1077805056;
  HEAP32[$1_1 + 264 >> 2] = 0;
  HEAP32[$1_1 + 268 >> 2] = 0;
  HEAP32[$1_1 + 112 >> 2] = 0;
  HEAP32[$1_1 + 116 >> 2] = 1076625408;
  $4_1 = HEAPF64[$5_1 >> 3] > 0.0 ? $16_1 : $3_1;
  $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$1_1 >> 3];
  $6_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$1_1 + 8 >> 3];
  $10_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$1_1 + 16 >> 3];
  $18 = Math_sqrt($2_1 * $2_1 + $6_1 * $6_1 + $10_1 * $10_1);
  if (!($18 < .4)) {
   $2_1 = $101($2_1, $10_1);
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
   $2_1 = $99($6_1 / $18);
   $6_1 = HEAPF64[$1_1 + 56 >> 3];
   HEAPF64[$1_1 + 56 >> 3] = $6_1 + ($2_1 - $6_1);
  }
  $4_1 = HEAP32[264626];
  if ($4_1 >>> 0 < 64) {
   $1_1 = Math_imul($4_1, 80);
   HEAP32[$1_1 + 1058584 >> 2] = 0;
   HEAP32[$1_1 + 1058588 >> 2] = 0;
   HEAP32[$1_1 + 1058576 >> 2] = 0;
   HEAP32[$1_1 + 1058580 >> 2] = 1073741824;
   HEAPF64[$1_1 + 1058568 >> 3] = $12_1;
   HEAP32[$1_1 + 1058560 >> 2] = 0;
   HEAP32[$1_1 + 1058564 >> 2] = 0;
   HEAPF64[$1_1 + 1058552 >> 3] = $13_1;
   HEAPF64[$1_1 + 1058544 >> 3] = $9_1;
   HEAPF64[$1_1 + 1058536 >> 3] = $8_1;
   HEAPF64[$1_1 + 1058528 >> 3] = $14_1;
   HEAP32[$1_1 + 1058520 >> 2] = $11_1;
   HEAP32[$1_1 + 1058516 >> 2] = $0_1;
   HEAP32[$1_1 + 1058512 >> 2] = 20;
   HEAP32[264626] = $4_1 + 1;
   $4_1 = HEAP32[264001] + 1 | 0;
   HEAP32[$1_1 + 1058524 >> 2] = $4_1;
   HEAP32[264001] = $4_1;
  }
 }
 
 function $12($0_1) {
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
 
 function $13($0_1) {
  var $1_1 = 0;
  $1_1 = Math_imul($0_1, 456);
  $0_1 = $1_1 + 1053376 | 0;
  if (HEAPF64[$1_1 + 1053384 >> 3] - $2(HEAPF64[$1_1 + 1053376 >> 3], HEAPF64[$1_1 + 1053392 >> 3]) > 4.0) {
   HEAP8[$0_1 + 436 | 0] = 1
  }
  HEAP8[$0_1 + 423 | 0] = 0;
  HEAP32[$0_1 + 72 >> 2] = 0;
  HEAP32[$0_1 + 76 >> 2] = -1074790400;
  HEAP32[$0_1 + 64 >> 2] = 0;
  HEAP32[$0_1 + 68 >> 2] = 0;
  HEAP8[$0_1 + 416 | 0] = 1;
  HEAP32[$0_1 + 248 >> 2] = 0;
  HEAP32[$0_1 + 252 >> 2] = 0;
 }
 
 function $14($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0, $4_1 = 0.0, $5_1 = 0.0, $6_1 = 0.0;
  $3_1 = $0_1 ^ 1;
  $3_1 = HEAPF64[($3_1 << 3) + 1056008 >> 3] > 0.0 ? Math_imul($3_1, 24) + 1056024 | 0 : Math_imul($3_1, 456) + 1053376 | 0;
  $0_1 = Math_imul($0_1, 456);
  $2_1 = HEAPF64[$3_1 >> 3] - HEAPF64[$0_1 + 1053376 >> 3];
  $4_1 = HEAPF64[$3_1 + 8 >> 3] - HEAPF64[$0_1 + 1053384 >> 3];
  $5_1 = HEAPF64[$3_1 + 16 >> 3] - HEAPF64[$0_1 + 1053392 >> 3];
  $6_1 = Math_sqrt($2_1 * $2_1 + $4_1 * $4_1 + $5_1 * $5_1);
  if (!($6_1 < .4)) {
   $2_1 = $101($2_1, $5_1);
   $0_1 = $0_1 + 1053376 | 0;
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
   $2_1 = $99($4_1 / $6_1);
   $4_1 = HEAPF64[$0_1 + 56 >> 3];
   HEAPF64[$0_1 + 56 >> 3] = $4_1 + $1_1 * ($2_1 - $4_1);
  }
 }
 
 function $15($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0, $7 = 0.0, $8_1 = 0.0, $9_1 = 0.0;
  $3_1 = global$0 - 96 | 0;
  global$0 = $3_1;
  $5_1 = Math_imul($1_1, 456);
  $4_1 = HEAPF64[$5_1 + 1053640 >> 3];
  HEAP32[$3_1 + 24 >> 2] = -343597384;
  HEAP32[$3_1 + 28 >> 2] = 1073133649;
  HEAP32[$3_1 + 16 >> 2] = -687194767;
  HEAP32[$3_1 + 20 >> 2] = 1073049763;
  HEAP32[$3_1 + 8 >> 2] = 0;
  HEAP32[$3_1 + 12 >> 2] = 1072693248;
  HEAP32[$3_1 >> 2] = -1546188227;
  HEAP32[$3_1 + 4 >> 2] = 1072315760;
  block2 : {
   block1 : {
    if ($0_1 >>> 0 <= 1) {
     $1_1 = Math_imul($0_1, 456);
     $6_1 = HEAPU8[$1_1 + 1053803 | 0];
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
     $8_1 = HEAPF64[($3_1 + 32 | 0) + (HEAPU8[$1_1 + 1053793 | 0] % 5 << 3) >> 3];
     HEAP32[$3_1 + 88 >> 2] = 515396076;
     HEAP32[$3_1 + 92 >> 2] = 1072819077;
     HEAP32[$3_1 + 80 >> 2] = 0;
     HEAP32[$3_1 + 84 >> 2] = 1072955392;
     HEAP32[$3_1 + 72 >> 2] = 0;
     HEAP32[$3_1 + 76 >> 2] = 1072693248;
     $0_1 = HEAPU8[$1_1 + 1053808 | 0];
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
     $0_1 = $5_1 + 1053376 | 0;
     $5_1 = HEAPU8[$0_1 + 432 | 0];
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
  $1_1 = $1_1 + 1053376 | 0;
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
 
 function $16($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0.0, $7 = 0.0, $8_1 = 0.0;
  block2 : {
   block1 : {
    $5_1 = Math_imul($0_1, 456);
    if (!HEAPU8[$5_1 + 1053803 | 0]) {
     $5_1 = $5_1 + 1053376 | 0;
     $2_1 = $2_1 - 1 | 0;
     if (($2_1 & 255) >>> 0 < 3) {
      break block1
     }
     $6_1 = .17;
     $7 = .985;
     break block2;
    }
    $17($0_1, $1_1, $2_1, $3_1, 1048832);
    return;
   }
   $2_1 = $2_1 << 3 & 2040;
   $6_1 = HEAPF64[$2_1 + 1052672 >> 3];
   $7 = HEAPF64[$2_1 + 1052648 >> 3];
  }
  HEAP32[264044] = 0;
  HEAP32[264045] = 0;
  HEAPF64[132021] = $6_1;
  HEAPF64[132020] = $7;
  HEAPF64[132019] = $4_1;
  HEAP32[264036] = 0;
  HEAP32[264037] = 0;
  HEAP32[264046] = 0;
  HEAP32[264047] = 0;
  HEAP8[1056194] = $3_1;
  HEAP8[1056193] = $0_1;
  HEAP8[1056192] = 1;
  HEAP32[263960] = 0;
  HEAP32[263961] = 0;
  HEAP32[263958] = -343597384;
  HEAP32[263959] = 1067366481;
  HEAP8[1056195] = $4_1 < 30.0;
  HEAP32[264049] = 0;
  $0_1 = $0_1 ^ 1;
  $0_1 = HEAPF64[($0_1 << 3) + 1056008 >> 3] > 0.0 ? Math_imul($0_1, 24) + 1056024 | 0 : Math_imul($0_1, 456) + 1053376 | 0;
  $4_1 = HEAPF64[$0_1 >> 3] - HEAPF64[$5_1 >> 3];
  $6_1 = HEAPF64[$0_1 + 16 >> 3] - HEAPF64[$5_1 + 16 >> 3];
  $7 = Math_sqrt($4_1 * $4_1 + $6_1 * $6_1);
  block4 : {
   if ($7 > .5) {
    $6_1 = $6_1 / $7;
    $7 = $4_1 / $7;
    break block4;
   }
   $4_1 = HEAPF64[$5_1 + 48 >> 3];
   $6_1 = $94($4_1);
   $7 = $98($4_1);
  }
  $3_1 = Math_imul($1_1, 456);
  HEAP8[$3_1 + 1053799 | 0] = 0;
  $2_1 = $3_1;
  HEAP32[$2_1 + 1053448 >> 2] = 0;
  HEAP32[$2_1 + 1053452 >> 2] = -1074790400;
  HEAP32[$2_1 + 1053440 >> 2] = 0;
  HEAP32[$2_1 + 1053444 >> 2] = 0;
  HEAP8[$2_1 + 1053792 | 0] = 13;
  HEAP32[$2_1 + 1053624 >> 2] = 0;
  HEAP32[$2_1 + 1053628 >> 2] = 0;
  $0_1 = $2_1 + 1053376 | 0;
  $4_1 = HEAPF64[$2_1 + 1053384 >> 3];
  if (!($4_1 > 1500.0)) {
   $8_1 = $2(HEAPF64[$0_1 >> 3], HEAPF64[$0_1 + 16 >> 3]);
   $4_1 = $4_1 != $4_1 ? $8_1 : $4_1;
   $8_1 = $8_1 != $8_1 ? $4_1 : $8_1;
   HEAPF64[$0_1 + 8 >> 3] = $4_1 > $8_1 ? $4_1 : $8_1;
  }
  HEAP32[$0_1 + 32 >> 2] = 0;
  HEAP32[$0_1 + 36 >> 2] = 1075314688;
  HEAPF64[$0_1 + 40 >> 3] = $6_1 * 5.0 + 0.0;
  HEAPF64[$0_1 + 24 >> 3] = $7 * 5.0 + 0.0;
  HEAP8[$0_1 + 418 | 0] = 4;
  HEAP32[$0_1 + 144 >> 2] = 0;
  HEAP32[$0_1 + 148 >> 2] = 1078198272;
  HEAP32[$0_1 + 272 >> 2] = 0;
  HEAP32[$0_1 + 276 >> 2] = 0;
  HEAPF64[$5_1 + 32 >> 3] = HEAPF64[$5_1 + 32 >> 3] * .2;
  HEAPF64[$5_1 + 40 >> 3] = HEAPF64[$5_1 + 40 >> 3] * .2;
  HEAPF64[$5_1 + 24 >> 3] = HEAPF64[$5_1 + 24 >> 3] * .2;
 }
 
 function $17($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0.0, $6_1 = 0, $7 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0.0, $16_1 = 0.0, $17_1 = 0.0, $18 = 0.0, $19_1 = 0.0, $20_1 = 0.0, $21_1 = 0.0, $22_1 = 0.0, $23 = 0, $24_1 = 0.0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0.0;
  $23 = global$0 - 32 | 0;
  global$0 = $23;
  block45 : {
   block51 : {
    block28 : {
     block42 : {
      block33 : {
       block35 : {
        block43 : {
         block26 : {
          block37 : {
           block1 : {
            $6_1 = 1 - $0_1 | 0;
            if ($6_1 >>> 0 <= 1) {
             if ($0_1 >>> 0 >= 2) {
              break block1
             }
             $12_1 = Math_imul($0_1, 456);
             $14_1 = $12_1 + 1053376 | 0;
             $6_1 = HEAPF64[($6_1 << 3) + 1056008 >> 3] > 0.0 ? Math_imul($6_1, 24) + 1056024 | 0 : Math_imul($6_1, 456) + 1053376 | 0;
             $11_1 = HEAPF64[$6_1 >> 3] - HEAPF64[$12_1 + 1053376 >> 3];
             $10_1 = HEAPF64[$6_1 + 16 >> 3] - HEAPF64[$12_1 + 1053392 >> 3];
             $15_1 = Math_sqrt($11_1 * $11_1 + $10_1 * $10_1);
             block3 : {
              if ($15_1 > .5) {
               $5_1 = $10_1 / $15_1;
               $7 = $11_1 / $15_1;
               break block3;
              }
              $11_1 = HEAPF64[$14_1 + 48 >> 3];
              $5_1 = $94($11_1);
              $7 = $98($11_1);
             }
             $11_1 = HEAPF64[$14_1 + 112 >> 3];
             $12_1 = Math_imul($1_1, 456);
             $24_1 = HEAPF64[$12_1 + 1053456 >> 3];
             block5 : {
              if ($24_1 <= 0.0) {
               $25_1 = $11_1 >= 29.0;
               $3_1 = 3;
               $14_1 = 1;
               break block5;
              }
              $6_1 = $3_1 & 255;
              $3_1 = $6_1 >>> 0 >= 3 ? 3 : $6_1;
              $14_1 = $11_1 >= 29.0;
              if ($14_1) {
               $25_1 = 1;
               $14_1 = 1;
               break block5;
              }
              $25_1 = $14_1 | $6_1 >>> 0 < 4;
              $11_1 = HEAPF64[132016];
              $6_1 = 1;
              block8 : {
               if ($11_1 >= 1716.0000000000002) {
                break block8
               }
               $6_1 = 2;
               if ($11_1 >= 1248.0) {
                break block8
               }
               $6_1 = $11_1 >= 780.0 ? 3 : 9;
              }
              $14_1 = $6_1 >>> 0 <= $3_1 >>> 0;
             }
             $11_1 = HEAPF64[$12_1 + 1053384 >> 3];
             block13 : {
              block15 : {
               block14 : {
                block12 : {
                 block11 : {
                  $6_1 = $2_1 & 255;
                  if (($6_1 | 0) == 9) {
                   $8_1 = HEAPF64[$4_1 + 8 >> 3];
                   if ($8_1 > .8) {
                    break block11
                   }
                   if ($8_1 < -.45) {
                    break block12
                   }
                   break block13;
                  }
                  $10_1 = HEAPF64[$4_1 >> 3];
                  $8_1 = HEAPF64[$4_1 + 8 >> 3];
                  $15_1 = $10_1 * $10_1 + $8_1 * $8_1;
                  $10_1 = HEAPF64[$4_1 + 16 >> 3];
                  $26_1 = Math_sqrt($15_1 + $10_1 * $10_1) > .5;
                  $13_1 = $2_1;
                  switch ($6_1 - 1 | 0) {
                  case 0:
                   break block11;
                  case 1:
                   break block12;
                  case 2:
                   break block14;
                  case 3:
                   break block15;
                  default:
                   break block13;
                  };
                 }
                 $5_1 = $5_1 * .02;
                 $7 = $7 * .02;
                 $9_1 = 1.0;
                 $13_1 = 1;
                 break block13;
                }
                $5_1 = $5_1 * .1;
                $7 = $7 * .1;
                $9_1 = -1.0;
                $13_1 = 2;
                break block13;
               }
               $10_1 = $5_1 * .25 - $7;
               $7 = $7 * .25 + $5_1;
               $13_1 = 3;
               $5_1 = $10_1;
               break block13;
              }
              $10_1 = $7 + $5_1 * .25;
              $7 = $7 * .25 - $5_1;
              $13_1 = 4;
              $5_1 = $10_1;
             }
             $6_1 = $12_1 + 1053376 | 0;
             $15_1 = HEAPF64[$12_1 + 1053392 >> 3];
             $10_1 = HEAPF64[$12_1 + 1053376 >> 3];
             $17_1 = 1.0;
             $12_1 = $26_1 | ($2_1 & 255) == 9;
             $7 = $12_1 ? HEAPF64[$4_1 >> 3] : $7;
             $8_1 = $12_1 ? $8_1 : $9_1;
             $5_1 = $12_1 ? HEAPF64[$4_1 + 16 >> 3] : $5_1;
             $9_1 = Math_sqrt($7 * $7 + $8_1 * $8_1 + $5_1 * $5_1);
             if ($9_1 > 1.0e-09) {
              $16_1 = 1.0 / $9_1;
              $17_1 = $5_1 * $16_1;
              $21_1 = $8_1 * $16_1;
              $16_1 = $7 * $16_1;
             }
             $27_1 = $11_1 > 1500.0;
             $12_1 = !$27_1;
             HEAP8[$6_1 + 421 | 0] = $3_1;
             HEAPF64[$6_1 + 168 >> 3] = $17_1;
             HEAPF64[$6_1 + 160 >> 3] = $21_1;
             HEAPF64[$6_1 + 152 >> 3] = $16_1;
             $4_1 = 0;
             HEAP8[$6_1 + 424 | 0] = 0;
             HEAPF64[$6_1 + 200 >> 3] = $15_1;
             HEAPF64[$6_1 + 192 >> 3] = $11_1;
             HEAPF64[$6_1 + 184 >> 3] = $10_1;
             HEAP32[$6_1 + 288 >> 2] = 0;
             HEAP32[$6_1 + 292 >> 2] = 0;
             HEAP32[$6_1 + 120 >> 2] = 0;
             HEAP32[$6_1 + 124 >> 2] = -1070333952;
             HEAP32[$6_1 + 272 >> 2] = 0;
             HEAP32[$6_1 + 276 >> 2] = 0;
             HEAP8[$6_1 + 431 | 0] = $24_1 <= 0.0;
             block27 : {
              block31 : {
               block29 : {
                block23 : {
                 block18 : {
                  block22 : {
                   block20 : {
                    if (!$26_1) {
                     block19 : {
                      switch (($13_1 & 255) - 1 | 0) {
                      case 0:
                       break block18;
                      case 1:
                       break block19;
                      default:
                       break block20;
                      };
                     }
                     $4_1 = $11_1 > 1500.0;
                     if (!($4_1 | $14_1 ^ 1)) {
                      break block22
                     }
                     HEAP8[$6_1 + 420 | 0] = 2;
                     if (!($4_1 & $14_1)) {
                      break block23
                     }
                     $8_1 = Math_sqrt($10_1 * $10_1 + $15_1 * $15_1);
                     block25 : {
                      if (!($8_1 > 480.0)) {
                       $5_1 = $15_1;
                       $7 = $10_1;
                       if (!($8_1 < 140.0)) {
                        break block25
                       }
                      }
                      $5_1 = -300.0;
                      $7 = 0.0;
                      if ($8_1 < 1.0) {
                       break block25
                      }
                      $7 = $10_1 / $8_1 * 260.0;
                     }
                     $4_1 = 1;
                     $19_1 = 4.0;
                     break block26;
                    }
                    HEAP8[$6_1 + 420 | 0] = 0;
                    if ($12_1 & $14_1) {
                     break block27
                    }
                    break block28;
                   }
                   $5_1 = 1500.0;
                   if ($14_1 & $11_1 > 1500.0) {
                    break block29
                   }
                  }
                  $4_1 = 0;
                  HEAP8[$6_1 + 420 | 0] = 0;
                  if (!($12_1 & $14_1)) {
                   break block28
                  }
                  $5_1 = 1.0;
                  $9_1 = 0.0;
                  $8_1 = 0.0;
                  $7 = $10_1 * -.0012;
                  $19_1 = Math_sqrt($7 * $7 + 1.0);
                  if ($19_1 > 1.0e-09) {
                   $5_1 = 1.0 / $19_1;
                   $9_1 = $5_1 * 0.0;
                   $8_1 = $7 * $5_1;
                  }
                  $4_1 = $13_1 & 255;
                  if (($4_1 | 0) != 2) {
                   break block31
                  }
                  $7 = 0.0;
                  $8_1 = $16_1 * .3 + $10_1 * -.0009;
                  $9_1 = Math_sqrt($8_1 * $8_1 + 2.5000000000000005e-03 + 1.0);
                  if ($9_1 > 1.0e-09) {
                   $5_1 = 1.0 / $9_1;
                   $20_1 = $5_1 * .05;
                   $7 = $8_1 * $5_1;
                   $5_1 = -$5_1;
                  } else {
                   $5_1 = 1.0
                  }
                  HEAPF64[$6_1 + 168 >> 3] = $5_1;
                  HEAPF64[$6_1 + 160 >> 3] = $20_1;
                  HEAPF64[$6_1 + 152 >> 3] = $7;
                  break block33;
                 }
                 HEAP8[$6_1 + 420 | 0] = 1;
                 if ($11_1 > 4.0e4) {
                  $5_1 = $11_1 + 46.0 + +((Math_imul($3_1, 28) & 252) >>> 0);
                  break block35;
                 }
                 $12_1 = $27_1 & ($11_1 > 4.0e4 ^ -1);
                 if (!$14_1) {
                  $5_1 = ($12_1 ? 36.0 : 0.0) + ($11_1 + 26.0 + +(($3_1 << 4 & 240) >>> 0));
                  break block35;
                 }
                 $4_1 = 1;
                 $12_1 = $25_1 ^ 1 | $12_1;
                 $19_1 = $12_1 ? 2.0 : 1.0;
                 $5_1 = $12_1 ? 74.0e3 : 3100.0;
                 break block35;
                }
                if ($11_1 > 1500.0) {
                 break block37
                }
                $7 = 10.0;
                if (($2_1 & 255) == 9) {
                 $5_1 = $11_1 - $2($10_1, $15_1);
                 $5_1 = $5_1 != $5_1 ? 1.2 : $5_1;
                 $5_1 = ($5_1 > 1.2 ? $5_1 : 1.2) / -$21_1;
                 $5_1 = $5_1 != $5_1 ? 90.0 : $5_1;
                 $7 = $5_1 < 90.0 ? $5_1 : 90.0;
                }
                $5_1 = $15_1 + $17_1 * $7;
                $7 = $10_1 + $16_1 * $7;
                $4_1 = 0;
                break block26;
               }
               HEAP8[$6_1 + 420 | 0] = 2;
               $7 = $10_1 + $16_1 * 700.0;
               $7 = $7 != $7 ? -900.0 : $7;
               $7 = Math_min($7 > -900.0 ? $7 : -900.0, 900.0);
               $4_1 = 1;
               $19_1 = 3.0;
               break block26;
              }
              if (!$4_1) {
               $19_1 = 0.0;
               $22_1 = $5_1;
               $7 = Math_sqrt($17_1 * $17_1 + $16_1 * $16_1);
               if ($7 > 1.0e-09) {
                $7 = 1.0 / $7;
                $19_1 = $7 * 0.0;
                $18 = $16_1 * $7;
                $22_1 = $17_1 * $7 * $5_1;
               }
               $20_1 = $21_1;
               $7 = $16_1;
               if (!($22_1 + ($9_1 * $19_1 + $8_1 * $18) > -.4)) {
                break block33
               }
              }
              $20_1 = 0.0;
              $7 = 0.0;
              $9_1 = $4_1 ? .86 : .6;
              $5_1 = $17_1 + $9_1 * ($5_1 - $17_1);
              $22_1 = $5_1 * $5_1;
              $5_1 = $16_1 + $9_1 * ($8_1 - $16_1);
              $8_1 = Math_sqrt($22_1 + ($21_1 * $21_1 + $5_1 * $5_1));
              if ($8_1 > 1.0e-09) {
               $7 = 1.0 / $8_1;
               $20_1 = $21_1 * $7;
               $7 = $5_1 * $7;
              }
              HEAPF64[$6_1 + 160 >> 3] = $20_1;
              HEAPF64[$6_1 + 152 >> 3] = $7;
              $5_1 = $15_1 + 700.0;
              $5_1 = $5_1 != $5_1 ? 1080.0 : $5_1;
              $8_1 = Math_min($5_1 > 1080.0 ? $5_1 : 1080.0, 1750.0);
              $5_1 = $10_1 + $7 * 760.0;
              $5_1 = $5_1 != $5_1 ? -900.0 : $5_1;
              $18 = Math_min($5_1 > -900.0 ? $5_1 : -900.0, 900.0);
              $9_1 = -120.0;
              $19_1 = 3.0;
              break block42;
             }
             $5_1 = $15_1 + $17_1 * 900.0;
             $8_1 = $5_1;
             $7 = $10_1 + $16_1 * 900.0;
             $5_1 = Math_sqrt($7 * $7 + $5_1 * $5_1);
             $5_1 = $5_1 != $5_1 ? 1.0 : $5_1;
             $5_1 = 2.0e3 / ($5_1 > 1.0 ? $5_1 : 1.0);
             $5_1 = $5_1 != $5_1 ? 1.0 : $5_1;
             $5_1 = $5_1 < 1.0 ? $5_1 : 1.0;
             $8_1 = $8_1 * $5_1;
             $9_1 = ($11_1 + $21_1 * 900.0) * $5_1;
             $18 = $7 * $5_1;
             $19_1 = 3.0;
             $20_1 = $21_1;
             break block42;
            }
            $1($6_1, 2, 1049120);
            wasm2js_trap();
           }
           $1($0_1, 2, 1049136);
           wasm2js_trap();
          }
          $5_1 = $15_1 + $17_1 * 60.0;
          $7 = $10_1 + $16_1 * 60.0;
          $4_1 = 0;
          $8_1 = $11_1 + -70.0 - +((Math_imul($3_1, 40) & 248) >>> 0);
          break block43;
         }
         $8_1 = $2($7, $5_1);
        }
        HEAPF64[$6_1 + 224 >> 3] = $5_1;
        HEAPF64[$6_1 + 216 >> 3] = $8_1;
        HEAPF64[$6_1 + 208 >> 3] = $7;
        $5_1 = $11_1 - $8_1;
        if ($5_1 > 3.0e4) {
         HEAPF64[$6_1 + 232 >> 3] = 122;
         break block45;
        }
        if ($5_1 > 1.0e3) {
         HEAPF64[$6_1 + 232 >> 3] = 80;
         break block45;
        }
        $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
        HEAPF64[$6_1 + 232 >> 3] = Math_min($5_1 > 0.0 ? $5_1 : 0.0, 260.0) * .26 + 10.0;
        break block45;
       }
       HEAPF64[$6_1 + 216 >> 3] = $5_1;
       HEAPF64[$6_1 + 224 >> 3] = $15_1 + $17_1 * 60.0;
       HEAPF64[$6_1 + 208 >> 3] = $10_1 + $16_1 * 60.0;
       $5_1 = $5_1 - $11_1;
       if ($5_1 > 3.0e4) {
        HEAPF64[$6_1 + 232 >> 3] = 120;
        break block45;
       }
       if ($5_1 > 1.0e3) {
        HEAPF64[$6_1 + 232 >> 3] = 84;
        break block45;
       }
       HEAPF64[$6_1 + 232 >> 3] = $5_1 * .08 + 34.0;
       break block45;
      }
      $5_1 = $10_1 * .55 + $7 * 240.0;
      $5_1 = $5_1 != $5_1 ? -420.0 : $5_1;
      $18 = Math_min($5_1 > -420.0 ? $5_1 : -420.0, 420.0);
      $8_1 = 330.0;
      $9_1 = 0.0;
      $19_1 = 4.0;
      if ($15_1 > 420.0) {
       break block42
      }
      $5_1 = $15_1 + -620.0;
      $5_1 = $5_1 != $5_1 ? -760.0 : $5_1;
      $8_1 = Math_min($5_1 > -760.0 ? $5_1 : -760.0, -230.0);
     }
     HEAPF64[$6_1 + 224 >> 3] = $8_1;
     HEAPF64[$6_1 + 216 >> 3] = $9_1;
     HEAPF64[$6_1 + 208 >> 3] = $18;
     $5_1 = 1.0;
     $7 = 0.0;
     $9_1 = 0.0;
     $22_1 = 1.0;
     $18 = $18 - $10_1;
     $8_1 = $8_1 - $15_1;
     $28_1 = Math_sqrt($18 * $18 + $8_1 * $8_1);
     if ($28_1 > 1.0e-09) {
      $9_1 = 1.0 / $28_1;
      $22_1 = $8_1 * $9_1;
      $9_1 = $18 * $9_1;
     }
     $8_1 = 0.0;
     $18 = Math_sqrt($20_1 * $20_1 + $9_1 * $9_1 + $22_1 * $22_1);
     if ($18 > 1.0e-09) {
      $7 = 1.0 / $18;
      $5_1 = $22_1 * $7;
      $8_1 = $20_1 * $7;
      $7 = $9_1 * $7;
     }
     HEAPF64[$6_1 + 168 >> 3] = $5_1;
     HEAPF64[$6_1 + 160 >> 3] = $8_1;
     HEAPF64[$6_1 + 152 >> 3] = $7;
     $4_1 = 1;
     break block51;
    }
    $5_1 = $17_1;
    $8_1 = $21_1;
    $7 = $16_1;
   }
   if ($14_1) {
    $20_1 = 430.0
   } else {
    $13_1 = $23;
    HEAP32[$13_1 + 24 >> 2] = 0;
    HEAP32[$13_1 + 28 >> 2] = 1080033280;
    HEAP32[$13_1 + 16 >> 2] = 0;
    HEAP32[$13_1 + 20 >> 2] = 1079443456;
    HEAP32[$13_1 + 8 >> 2] = 0;
    HEAP32[$13_1 + 12 >> 2] = 1078657024;
    HEAP32[$13_1 >> 2] = 0;
    HEAP32[$13_1 + 4 >> 2] = 0;
    $20_1 = HEAPF64[($3_1 << 3) + $13_1 >> 3];
   }
   HEAPF64[$6_1 + 176 >> 3] = $20_1;
   block53 : {
    if ($11_1 > 1500.0) {
     break block53
    }
    $9_1 = .1;
    block54 : {
     if (($14_1 | ($2_1 & 255) != 9) & 1) {
      break block54
     }
     if (!($11_1 - $2($10_1, $15_1) > 4.0)) {
      break block54
     }
     $9_1 = -.45;
    }
    $5_1 = HEAPF64[$6_1 + 168 >> 3];
    $7 = HEAPF64[$6_1 + 152 >> 3];
    $8_1 = HEAPF64[$6_1 + 160 >> 3];
    if (!($9_1 > $8_1)) {
     break block53
    }
    $8_1 = Math_sqrt(($14_1 ? 2.5000000000000005e-03 : .028900000000000006) + $7 * $7 + $5_1 * $5_1);
    block56 : {
     if (!($8_1 > 1.0e-09)) {
      $7 = 0.0;
      $8_1 = 0.0;
      $5_1 = 1.0;
      break block56;
     }
     $9_1 = 1.0 / $8_1;
     $8_1 = ($14_1 ? .05 : .17) * $9_1;
     $7 = $7 * $9_1;
     $5_1 = $5_1 * $9_1;
    }
    HEAPF64[$6_1 + 168 >> 3] = $5_1;
    HEAPF64[$6_1 + 160 >> 3] = $8_1;
    HEAPF64[$6_1 + 152 >> 3] = $7;
   }
   $9_1 = HEAPF64[$6_1 + 176 >> 3];
   HEAPF64[$6_1 + 40 >> 3] = $5_1 * $9_1;
   HEAPF64[$6_1 + 32 >> 3] = $8_1 * $9_1;
   HEAPF64[$6_1 + 24 >> 3] = $7 * $9_1;
   if (!$14_1) {
    $13_1 = $23;
    HEAP32[$13_1 + 24 >> 2] = 0;
    HEAP32[$13_1 + 28 >> 2] = 1079050240;
    HEAP32[$13_1 + 16 >> 2] = 0;
    HEAP32[$13_1 + 20 >> 2] = 1078788096;
    HEAP32[$13_1 + 8 >> 2] = 0;
    HEAP32[$13_1 + 12 >> 2] = 1078460416;
    HEAP32[$13_1 >> 2] = 0;
    HEAP32[$13_1 + 4 >> 2] = 0;
    HEAPF64[$6_1 + 232 >> 3] = HEAPF64[($3_1 << 3) + $13_1 >> 3];
    $12_1 = HEAPU8[$6_1 + 421 | 0];
    HEAP8[$6_1 + 421 | 0] = $12_1 >>> 0 >= 2 ? 2 : $12_1;
    break block45;
   }
   HEAP8[$6_1 + 421 | 0] = 3;
   HEAPF64[$6_1 + 232 >> 3] = $11_1 > 1500.0 ? 100.0 : 134.0;
  }
  HEAP8[$6_1 + 438 | 0] = 0;
  HEAP8[$6_1 + 434 | 0] = $4_1;
  HEAP8[$6_1 + 416 | 0] = 14;
  HEAP8[$6_1 + 423 | 0] = 0;
  HEAP32[$6_1 + 72 >> 2] = 0;
  HEAP32[$6_1 + 76 >> 2] = -1074790400;
  HEAP32[$6_1 + 64 >> 2] = 0;
  HEAP32[$6_1 + 68 >> 2] = 0;
  HEAP32[$6_1 + 248 >> 2] = 0;
  HEAP32[$6_1 + 252 >> 2] = 0;
  block59 : {
   if ($4_1) {
    $5_1 = $19_1 * .1 + 3.0;
    break block59;
   }
   $5_1 = Math_min(+($3_1 >>> 0), 1.9);
  }
  block61 : {
   block63 : {
    block62 : {
     $12_1 = HEAP32[264626];
     if ($12_1 >>> 0 <= 63) {
      $14_1 = HEAPU8[$6_1 + 420 | 0];
      $4_1 = Math_imul($12_1, 80);
      HEAPF64[$4_1 + 1058544 >> 3] = $15_1;
      HEAPF64[$4_1 + 1058536 >> 3] = $11_1;
      HEAPF64[$4_1 + 1058528 >> 3] = $10_1;
      HEAP32[$4_1 + 1058520 >> 2] = $1_1;
      HEAP32[$4_1 + 1058516 >> 2] = $0_1;
      HEAP32[$4_1 + 1058512 >> 2] = 4;
      $6_1 = $6_1 + 152 | 0;
      $2_1 = HEAP32[$6_1 >> 2];
      $13_1 = HEAP32[$6_1 + 4 >> 2];
      HEAP32[$4_1 + 1058552 >> 2] = $2_1;
      HEAP32[$4_1 + 1058556 >> 2] = $13_1;
      $2_1 = HEAP32[$6_1 + 12 >> 2];
      HEAP32[$4_1 + 1058560 >> 2] = HEAP32[$6_1 + 8 >> 2];
      HEAP32[$4_1 + 1058564 >> 2] = $2_1;
      $13_1 = HEAP32[$6_1 + 20 >> 2];
      HEAP32[$4_1 + 1058568 >> 2] = HEAP32[$6_1 + 16 >> 2];
      HEAP32[$4_1 + 1058572 >> 2] = $13_1;
      $7 = +($14_1 >>> 0);
      HEAPF64[$4_1 + 1058584 >> 3] = $7;
      HEAPF64[$4_1 + 1058576 >> 3] = $5_1;
      $14_1 = $12_1 + 1 | 0;
      HEAP32[264626] = $14_1;
      $2_1 = HEAP32[264001];
      $6_1 = $2_1 + 1 | 0;
      HEAP32[$4_1 + 1058524 >> 2] = $6_1;
      HEAP32[264001] = $6_1;
      if (!($24_1 <= 0.0)) {
       break block61
      }
      if (($12_1 | 0) != 63) {
       break block62
      }
      break block63;
     }
     if ($24_1 <= 0.0) {
      break block63
     }
     break block61;
    }
    $6_1 = Math_imul($14_1, 80);
    HEAPF64[$6_1 + 1058584 >> 3] = $7;
    HEAPF64[$6_1 + 1058576 >> 3] = $3_1 >>> 0;
    HEAPF64[$6_1 + 1058568 >> 3] = $17_1;
    HEAPF64[$6_1 + 1058560 >> 3] = $21_1;
    HEAPF64[$6_1 + 1058552 >> 3] = $16_1;
    HEAPF64[$6_1 + 1058544 >> 3] = $15_1;
    HEAPF64[$6_1 + 1058536 >> 3] = $11_1;
    HEAPF64[$6_1 + 1058528 >> 3] = $10_1;
    $4_1 = $2_1 + 2 | 0;
    HEAP32[$6_1 + 1058524 >> 2] = $4_1;
    HEAP32[$6_1 + 1058520 >> 2] = $1_1;
    HEAP32[$6_1 + 1058516 >> 2] = $0_1;
    HEAP32[$6_1 + 1058512 >> 2] = 25;
    HEAP32[264001] = $4_1;
    HEAP32[264626] = $12_1 + 2;
   }
   HEAP32[263970] = $0_1;
   HEAP32[263968] = 0;
   HEAP32[263969] = 0;
   HEAP32[263966] = 2;
  }
  global$0 = $23 + 32 | 0;
 }
 
 function $19($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0.0, $4_1 = 0, $5_1 = 0.0;
  $4_1 = $1_1 ^ 1;
  $4_1 = HEAPF64[($4_1 << 3) + 1056008 >> 3] > 0.0 ? Math_imul($4_1, 24) + 1056024 | 0 : Math_imul($4_1, 456) + 1053376 | 0;
  $1_1 = Math_imul($1_1, 456);
  $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$1_1 + 1053376 >> 3];
  $3_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$1_1 + 1053392 >> 3];
  $5_1 = Math_sqrt($2_1 * $2_1 + $3_1 * $3_1);
  block1 : {
   if ($5_1 > .5) {
    $3_1 = $3_1 / $5_1;
    $2_1 = $2_1 / $5_1;
    break block1;
   }
   $2_1 = HEAPF64[($1_1 + 1053376 | 0) + 48 >> 3];
   $3_1 = $94($2_1);
   $2_1 = $98($2_1);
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
 
 function $20($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0.0, $7 = 0.0, $8_1 = 0;
  $2_1 = Math_imul($0_1, 456);
  $5_1 = HEAPF64[$2_1 + 1053376 >> 3];
  $6_1 = HEAPF64[$2_1 + 1053392 >> 3];
  $7 = $2($5_1, $6_1);
  HEAP32[$2_1 + 1053400 >> 2] = 0;
  HEAP32[$2_1 + 1053404 >> 2] = 0;
  HEAPF64[$2_1 + 1053384 >> 3] = $7;
  HEAP32[$2_1 + 1053408 >> 2] = 0;
  HEAP32[$2_1 + 1053412 >> 2] = 0;
  HEAP32[$2_1 + 1053416 >> 2] = 0;
  HEAP32[$2_1 + 1053420 >> 2] = 0;
  HEAP8[$2_1 + 1053812 | 0] = 0;
  HEAP8[$2_1 + 1053801 | 0] = 1;
  HEAP8[$2_1 + 1053802 | 0] = 0;
  $3_1 = $2_1 + 1053376 | 0;
  $2_1 = $3($5_1, $6_1) & 255;
  if ($2_1) {
   HEAP32[$3_1 + 280 >> 2] = 0;
   HEAP32[$3_1 + 284 >> 2] = 1072693248;
   $8_1 = ($2_1 | 0) == 1 ? 6 : ($2_1 | 0) == 2 ? 8 : 5;
  } else {
   $8_1 = 5
  }
  $4_1 = HEAP32[264626];
  if ($4_1 >>> 0 < 64) {
   $2_1 = Math_imul($4_1, 80);
   HEAP32[$2_1 + 1058584 >> 2] = 0;
   HEAP32[$2_1 + 1058588 >> 2] = 1072693248;
   HEAPF64[$2_1 + 1058576 >> 3] = $1_1;
   HEAP32[$2_1 + 1058568 >> 2] = 0;
   HEAP32[$2_1 + 1058572 >> 2] = 0;
   HEAP32[$2_1 + 1058560 >> 2] = 0;
   HEAP32[$2_1 + 1058564 >> 2] = -1074790400;
   HEAP32[$2_1 + 1058552 >> 2] = 0;
   HEAP32[$2_1 + 1058556 >> 2] = 0;
   HEAPF64[$2_1 + 1058544 >> 3] = $6_1;
   HEAPF64[$2_1 + 1058536 >> 3] = $7;
   HEAPF64[$2_1 + 1058528 >> 3] = $5_1;
   HEAP32[$2_1 + 1058520 >> 2] = $0_1;
   HEAP32[$2_1 + 1058516 >> 2] = $0_1 ^ 1;
   HEAP32[$2_1 + 1058512 >> 2] = $8_1;
   HEAP32[264626] = $4_1 + 1;
   $4_1 = HEAP32[264001] + 1 | 0;
   HEAP32[$2_1 + 1058524 >> 2] = $4_1;
   HEAP32[264001] = $4_1;
  }
  $2_1 = HEAPU8[$3_1 + 438 | 0];
  block3 : {
   if (!($1_1 > 1.6)) {
    break block3
   }
   if ($2_1 & 255) {
    break block3
   }
   $2_1 = 0;
   $3_1 = 0;
   HEAP32[$3_1 + 1055848 >> 2] = -1717986918;
   HEAP32[$3_1 + 1055852 >> 2] = 1069128089;
   HEAP32[0 + 1055840 >> 2] = 0;
   HEAP32[$3_1 + 1055844 >> 2] = 1075838976;
   HEAP32[0 + 1055856 >> 2] = 1889785610;
   HEAP32[$3_1 + 1055860 >> 2] = 1070008893;
   HEAP32[0 + 1055832 >> 2] = -1717986918;
   HEAP32[$3_1 + 1055836 >> 2] = 1069128089;
  }
  $5($0_1, ($2_1 & 255) != 1);
 }
 
 function $21($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = Math_imul($0_1, 456);
  HEAP8[$3_1 + 1053799 | 0] = 0;
  HEAP32[$3_1 + 1053448 >> 2] = 0;
  HEAP32[$3_1 + 1053452 >> 2] = -1074790400;
  HEAP32[$3_1 + 1053440 >> 2] = 0;
  HEAP32[$3_1 + 1053444 >> 2] = 0;
  HEAP8[$3_1 + 1053792 | 0] = 22;
  HEAP32[$3_1 + 1053624 >> 2] = 0;
  HEAP32[$3_1 + 1053628 >> 2] = 0;
  HEAP32[$3_1 + 1053520 >> 2] = 0;
  HEAP32[$3_1 + 1053524 >> 2] = 0;
  HEAP32[$3_1 + 1053480 >> 2] = 0;
  HEAP32[$3_1 + 1053484 >> 2] = 1082081280;
  HEAPF64[$3_1 + 1053416 >> 3] = HEAPF64[$2_1 + 16 >> 3] * 9.0;
  HEAPF64[$3_1 + 1053408 >> 3] = HEAPF64[$2_1 + 8 >> 3] * 9.0;
  HEAPF64[$3_1 + 1053400 >> 3] = HEAPF64[$2_1 >> 3] * 9.0;
  $4_1 = HEAP32[264626];
  if ($4_1 >>> 0 < 64) {
   $3_1 = Math_imul($4_1, 80);
   HEAP32[$3_1 + 1058520 >> 2] = $0_1;
   HEAP32[$3_1 + 1058516 >> 2] = $0_1 ^ 1;
   HEAP32[$3_1 + 1058512 >> 2] = 18;
   $0_1 = HEAP32[$1_1 + 4 >> 2];
   HEAP32[$3_1 + 1058528 >> 2] = HEAP32[$1_1 >> 2];
   HEAP32[$3_1 + 1058532 >> 2] = $0_1;
   $0_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$3_1 + 1058536 >> 2] = HEAP32[$1_1 + 8 >> 2];
   HEAP32[$3_1 + 1058540 >> 2] = $0_1;
   $0_1 = HEAP32[$1_1 + 20 >> 2];
   HEAP32[$3_1 + 1058544 >> 2] = HEAP32[$1_1 + 16 >> 2];
   HEAP32[$3_1 + 1058548 >> 2] = $0_1;
   $1_1 = $2_1;
   $2_1 = HEAP32[$1_1 >> 2];
   $0_1 = HEAP32[$1_1 + 4 >> 2];
   HEAP32[$3_1 + 1058552 >> 2] = $2_1;
   HEAP32[$3_1 + 1058556 >> 2] = $0_1;
   $0_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$3_1 + 1058560 >> 2] = HEAP32[$1_1 + 8 >> 2];
   HEAP32[$3_1 + 1058564 >> 2] = $0_1;
   $0_1 = HEAP32[$1_1 + 20 >> 2];
   HEAP32[$3_1 + 1058568 >> 2] = HEAP32[$1_1 + 16 >> 2];
   HEAP32[$3_1 + 1058572 >> 2] = $0_1;
   $2_1 = HEAP32[264001] + 1 | 0;
   HEAP32[$3_1 + 1058524 >> 2] = $2_1;
   HEAP32[264001] = $2_1;
   HEAP32[$3_1 + 1058584 >> 2] = 0;
   HEAP32[$3_1 + 1058588 >> 2] = 0;
   HEAP32[$3_1 + 1058576 >> 2] = 0;
   HEAP32[$3_1 + 1058580 >> 2] = 1072693248;
   HEAP32[264626] = $4_1 + 1;
  }
 }
 
 function $22($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7 = 0, $8_1 = 0, $9_1 = 0.0;
  $7 = Math_imul($0_1, 456);
  $4_1 = $7;
  HEAP32[$4_1 + 1053624 >> 2] = 0;
  HEAP32[$4_1 + 1053628 >> 2] = 0;
  HEAP32[$4_1 + 1053448 >> 2] = 0;
  HEAP32[$4_1 + 1053452 >> 2] = -1074790400;
  HEAP32[$4_1 + 1053440 >> 2] = 0;
  HEAP32[$4_1 + 1053444 >> 2] = 0;
  HEAP8[$4_1 + 1053799 | 0] = 0;
  $5_1 = Math_imul($1_1, 456);
  $8_1 = HEAPU8[$5_1 + 1053792 | 0];
  HEAP8[$4_1 + 1053792 | 0] = 12;
  HEAP32[$4_1 + 1053632 >> 2] = 0;
  HEAP32[$4_1 + 1053636 >> 2] = 1079558144;
  $4_1 = $5_1;
  HEAP32[$4_1 + 1053624 >> 2] = 0;
  HEAP32[$4_1 + 1053628 >> 2] = 0;
  HEAP32[$4_1 + 1053448 >> 2] = 0;
  HEAP32[$4_1 + 1053452 >> 2] = -1074790400;
  HEAP32[$4_1 + 1053440 >> 2] = 0;
  HEAP32[$4_1 + 1053444 >> 2] = 0;
  HEAP8[$4_1 + 1053799 | 0] = 0;
  HEAP8[$4_1 + 1053792 | 0] = 22;
  HEAPF64[$4_1 + 1053520 >> 3] = ($8_1 | 0) == 3 ? 16.0 : 0.0;
  $6_1 = HEAPF64[$7 + 1053472 >> 3] + 120.0;
  $6_1 = $6_1 != $6_1 ? 1.0e3 : $6_1;
  HEAPF64[$7 + 1053472 >> 3] = $6_1 < 1.0e3 ? $6_1 : 1.0e3;
  $6_1 = HEAPF64[$3_1 >> 3];
  $9_1 = HEAPF64[$3_1 + 8 >> 3];
  HEAPF64[$4_1 + 1053416 >> 3] = HEAPF64[$3_1 + 16 >> 3] * -6.0;
  HEAPF64[$4_1 + 1053408 >> 3] = $9_1 * -6.0;
  HEAPF64[$4_1 + 1053400 >> 3] = $6_1 * -6.0;
  $7 = HEAP32[264626];
  if ($7 >>> 0 < 64) {
   $5_1 = Math_imul($7, 80);
   HEAP32[$5_1 + 1058520 >> 2] = $1_1;
   HEAP32[$5_1 + 1058516 >> 2] = $0_1;
   HEAP32[$5_1 + 1058512 >> 2] = 17;
   $4_1 = HEAP32[$2_1 + 4 >> 2];
   HEAP32[$5_1 + 1058528 >> 2] = HEAP32[$2_1 >> 2];
   HEAP32[$5_1 + 1058532 >> 2] = $4_1;
   $0_1 = HEAP32[$2_1 + 12 >> 2];
   $4_1 = $5_1;
   HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$2_1 + 8 >> 2];
   HEAP32[$4_1 + 1058540 >> 2] = $0_1;
   $4_1 = HEAP32[$2_1 + 20 >> 2];
   HEAP32[$5_1 + 1058544 >> 2] = HEAP32[$2_1 + 16 >> 2];
   HEAP32[$5_1 + 1058548 >> 2] = $4_1;
   $2_1 = $3_1;
   $1_1 = HEAP32[$2_1 >> 2];
   $0_1 = HEAP32[$2_1 + 4 >> 2];
   $4_1 = $5_1;
   HEAP32[$4_1 + 1058552 >> 2] = $1_1;
   HEAP32[$4_1 + 1058556 >> 2] = $0_1;
   $4_1 = HEAP32[$2_1 + 12 >> 2];
   HEAP32[$5_1 + 1058560 >> 2] = HEAP32[$2_1 + 8 >> 2];
   HEAP32[$5_1 + 1058564 >> 2] = $4_1;
   $0_1 = HEAP32[$2_1 + 20 >> 2];
   $4_1 = $5_1;
   HEAP32[$4_1 + 1058568 >> 2] = HEAP32[$2_1 + 16 >> 2];
   HEAP32[$4_1 + 1058572 >> 2] = $0_1;
   $3_1 = HEAP32[264001] + 1 | 0;
   HEAP32[$4_1 + 1058524 >> 2] = $3_1;
   HEAP32[264001] = $3_1;
   HEAP32[$4_1 + 1058584 >> 2] = 0;
   HEAP32[$4_1 + 1058588 >> 2] = 0;
   HEAP32[$4_1 + 1058576 >> 2] = 0;
   HEAP32[$4_1 + 1058580 >> 2] = 1072693248;
   HEAP32[264626] = $7 + 1;
  }
  $4_1 = 0;
  HEAP32[$4_1 + 1055848 >> 2] = -343597384;
  HEAP32[$4_1 + 1055852 >> 2] = 1068415057;
  HEAP32[0 + 1055840 >> 2] = 0;
  HEAP32[$4_1 + 1055844 >> 2] = 1076887552;
  HEAP32[0 + 1055856 >> 2] = 1889785610;
  HEAP32[$4_1 + 1055860 >> 2] = 1070008893;
  HEAP32[0 + 1055832 >> 2] = -343597384;
  HEAP32[$4_1 + 1055836 >> 2] = 1068415057;
 }
 
 function $24($0_1) {
  var $1_1 = 0;
  block : {
   if (!(HEAPF64[Math_imul($0_1, 456) + 1053472 >> 3] >= 1.0e3)) {
    break block
   }
   if (HEAP32[263966] != 1) {
    break block
   }
   if (HEAPU8[1055952]) {
    break block
   }
   $1_1 = 1;
   $0_1 = HEAPU8[Math_imul($0_1 ^ 1, 456) + 1053792 | 0];
   if ($0_1 >>> 0 > 23) {
    break block
   }
   $1_1 = 4833278 >>> $0_1 | 0;
  }
  return $1_1 & 1;
 }
 
 function $25($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0.0, $6_1 = 0, $7 = 0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0.0;
  $10_1 = global$0 - 32 | 0;
  global$0 = $10_1;
  $2_1 = Math_imul($0_1, 456);
  $3_1 = HEAPF64[$2_1 + 1053392 >> 3];
  $4_1 = HEAPF64[$2_1 + 1053384 >> 3];
  $5_1 = HEAPF64[$2_1 + 1053376 >> 3];
  block1 : {
   block4 : {
    block3 : {
     $8_1 = $0_1 ^ 1;
     $7 = $8_1 << 3;
     block2 : {
      if (!(HEAPF64[$7 + 1056008 >> 3] > 0.0)) {
       $2_1 = 0;
       $0_1 = Math_imul($8_1, 456);
       $5_1 = HEAPF64[$0_1 + 1053376 >> 3] - $5_1;
       $4_1 = HEAPF64[$0_1 + 1053384 >> 3] - $4_1;
       $3_1 = HEAPF64[$0_1 + 1053392 >> 3] - $3_1;
       if ($1_1 < Math_sqrt($5_1 * $5_1 + $4_1 * $4_1 + $3_1 * $3_1)) {
        break block1
       }
       $0_1 = $0_1 + 1053376 | 0;
       if (HEAPF64[$0_1 + 112 >> 3] > 0.0) {
        break block1
       }
       $2_1 = 1;
       $8_1 = HEAPU8[$0_1 + 416 | 0];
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
      $13_1 = HEAPF64[$6_1 + 1056024 >> 3];
      $5_1 = $13_1 - $5_1;
      $9_1 = $5_1 * $5_1;
      $5_1 = HEAPF64[$6_1 + 1056032 >> 3];
      $4_1 = $5_1 - $4_1;
      $9_1 = $9_1 + $4_1 * $4_1;
      $4_1 = HEAPF64[$6_1 + 1056040 >> 3];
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
    HEAP8[$0_1 + 439 | 0] = HEAPU8[$0_1 + 439 | 0] + 1;
    $2_1 = 2;
    if (!HEAPU8[$0_1 + 427 | 0]) {
     break block1
    }
    $1_1 = HEAPF64[$0_1 + 360 >> 3];
    $1_1 = $1_1 != $1_1 ? 15.0 : $1_1;
    HEAPF64[$0_1 + 360 >> 3] = $1_1 > 15.0 ? $1_1 : 15.0;
    break block1;
   }
   $7 = $7 + 1056008 | 0;
   HEAP32[$7 >> 2] = 0;
   HEAP32[$7 + 4 >> 2] = 0;
   $15($8_1, $0_1, 44.0);
   $1_1 = 1.0;
   $3_1 = 0.0;
   $2_1 = $2_1 + 1053376 | 0;
   $6_1 = $6_1 + 1056024 | 0;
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
   $6_1 = HEAP32[264626];
   if ($6_1 >>> 0 < 64) {
    $2_1 = Math_imul($6_1, 80);
    HEAP32[$2_1 + 1058584 >> 2] = 0;
    HEAP32[$2_1 + 1058588 >> 2] = 0;
    HEAP32[$2_1 + 1058576 >> 2] = 0;
    HEAP32[$2_1 + 1058580 >> 2] = 1072693248;
    HEAPF64[$2_1 + 1058568 >> 3] = $1_1;
    HEAPF64[$2_1 + 1058560 >> 3] = $15_1;
    HEAPF64[$2_1 + 1058552 >> 3] = $3_1;
    HEAPF64[$2_1 + 1058544 >> 3] = $4_1 + 0.0;
    HEAPF64[$2_1 + 1058536 >> 3] = $5_1 + 1.1;
    HEAPF64[$2_1 + 1058528 >> 3] = $13_1 + 0.0;
    HEAP32[$2_1 + 1058520 >> 2] = $0_1;
    HEAP32[$2_1 + 1058516 >> 2] = $8_1;
    HEAP32[$2_1 + 1058512 >> 2] = 33;
    HEAP32[264626] = $6_1 + 1;
    $6_1 = HEAP32[264001] + 1 | 0;
    HEAP32[$2_1 + 1058524 >> 2] = $6_1;
    HEAP32[264001] = $6_1;
   }
   $7 = 0;
   HEAP32[$7 + 1055848 >> 2] = -343597384;
   HEAP32[$7 + 1055852 >> 2] = 1068415057;
   HEAP32[0 + 1055840 >> 2] = 0;
   HEAP32[$7 + 1055844 >> 2] = 1075970048;
   HEAP32[0 + 1055856 >> 2] = 1889785610;
   HEAP32[$7 + 1055860 >> 2] = 1070008893;
   HEAP32[0 + 1055832 >> 2] = -343597384;
   HEAP32[$7 + 1055836 >> 2] = 1068415057;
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
   $17($8_1, $0_1, 0, 1, $10_1 + 8 | 0);
  }
  global$0 = $10_1 + 32 | 0;
  return $2_1;
 }
 
 function $26($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0.0, $7 = 0.0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0.0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0.0, $15_1 = 0, $16_1 = 0, $17_1 = 0.0, $18 = 0.0, $19_1 = 0.0, $20_1 = 0.0, $21_1 = 0, $22_1 = 0, $23 = 0.0, $24_1 = 0.0, $25_1 = 0.0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29 = 0.0, $30 = 0.0, $31_1 = 0, $32_1 = 0.0, $33_1 = 0.0, $34_1 = 0, $35_1 = 0.0, $36_1 = 0.0, $37_1 = 0.0, wasm2js_i32$0 = 0, wasm2js_f64$0 = 0.0;
  $12_1 = global$0 - 240 | 0;
  global$0 = $12_1;
  $21_1 = $0_1 ^ 1;
  $28_1 = Math_imul($21_1, 24) + 1056024 | 0;
  $15_1 = Math_imul($21_1, 456) + 1053376 | 0;
  $27_1 = $21_1 << 3;
  $26_1 = HEAPF64[$27_1 + 1056008 >> 3] > 0.0 ? $28_1 : $15_1;
  $18 = HEAPF64[$26_1 + 16 >> 3];
  $14_1 = HEAPF64[$26_1 + 8 >> 3];
  $4_1 = Math_imul($0_1, 456);
  $5_1 = HEAPF64[$4_1 + 1053440 >> 3];
  HEAPF64[$4_1 + 1053448 >> 3] = $5_1;
  HEAPF64[$4_1 + 1053440 >> 3] = $2_1 + $5_1;
  $7 = HEAPF64[$4_1 + 1053384 >> 3];
  $22_1 = HEAP32[$4_1 + 1053820 >> 2] ^ -1;
  $8_1 = HEAP32[$4_1 + 1053824 >> 2];
  $3_1 = $4_1 + 1053376 | 0;
  $16_1 = HEAPU8[$4_1 + 1053792 | 0];
  $5_1 = HEAPF64[$4_1 + 1053488 >> 3];
  if ($5_1 > 0.0) {
   HEAPF64[$3_1 + 112 >> 3] = $5_1 - $2_1
  }
  $19_1 = HEAPF64[$26_1 >> 3];
  $6_1 = HEAPF64[$4_1 + 1053376 >> 3];
  $9_1 = HEAPF64[$4_1 + 1053392 >> 3];
  $4_1 = $8_1 & $22_1;
  HEAPF64[$3_1 + 272 >> 3] = $2_1 + HEAPF64[$3_1 + 272 >> 3];
  $5_1 = HEAPF64[$3_1 + 280 >> 3] + $2_1 * -.0016;
  $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
  HEAPF64[$3_1 + 280 >> 3] = $5_1 > 0.0 ? $5_1 : 0.0;
  $5_1 = $2_1 * (($16_1 | 0) == 11 ? 0.0 : 2.0) + HEAPF64[$3_1 + 104 >> 3];
  $5_1 = $5_1 != $5_1 ? 1.0e3 : $5_1;
  HEAPF64[$3_1 + 104 >> 3] = $5_1 < 1.0e3 ? $5_1 : 1.0e3;
  $5_1 = HEAPF64[$3_1 + 88 >> 3] + $2_1 * (($16_1 | 0) == 1 ? 2.6 : 1.2) * (HEAPU8[$3_1 + 432 | 0] ? 1.5 : 1.0);
  $5_1 = $5_1 != $5_1 ? 1.0e3 : $5_1;
  HEAPF64[$3_1 + 88 >> 3] = $5_1 < 1.0e3 ? $5_1 : 1.0e3;
  block1 : {
   if (!($7 < 1.0)) {
    break block1
   }
   if (!($7 > -2.0)) {
    break block1
   }
   if (!($6_1 * $6_1 + $9_1 * $9_1 < 1.0e4)) {
    break block1
   }
   $5_1 = Math_abs($9_1);
   $10_1 = Math_abs($6_1);
   $10_1 = $10_1 != $10_1 ? $5_1 : $10_1;
   $5_1 = $5_1 != $5_1 ? $10_1 : $5_1;
   block3 : {
    if (!(($5_1 < $10_1 ? $10_1 : $5_1) < 1150.0)) {
     $5_1 = $0(1063632, 65536, 256, 14.0e3, $6_1, $9_1);
     break block3;
    }
    $5_1 = $0(1325776, 409600, 640, 1200.0, $6_1, $9_1);
   }
   if (!($5_1 < 0.0)) {
    break block1
   }
   $5_1 = HEAPF64[$3_1 + 280 >> 3];
   $5_1 = $5_1 != $5_1 ? .35 : $5_1;
   HEAPF64[$3_1 + 280 >> 3] = $5_1 > .35 ? $5_1 : .35;
  }
  $11_1 = $4_1 & 8;
  if ($11_1) {
   HEAP32[$3_1 + 400 >> 2] = 0;
   HEAP32[$3_1 + 404 >> 2] = 0;
  }
  $31_1 = $8_1 & 8;
  HEAPF64[$3_1 + 256 >> 3] = $31_1 ? $2_1 + HEAPF64[$3_1 + 256 >> 3] : 0.0;
  HEAPF64[$3_1 + 328 >> 3] = $8_1 & 4 ? HEAPF64[$3_1 + 328 >> 3] + 1.0 : 0.0;
  $5_1 = HEAPF64[$3_1 + 400 >> 3];
  if ($5_1 > 0.0) {
   HEAPF64[$3_1 + 400 >> 3] = $5_1 - $2_1
  }
  block8 : {
   block10 : {
    switch ($16_1 - 13 | 0) {
    default:
     HEAP8[$3_1 + 440 | 0] = 0;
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
  $26_1 = $8_1 << 8;
  $13_1 = HEAPU8[$3_1 + 417 | 0];
  if (!$13_1) {
   $5_1 = HEAPF64[$3_1 + 80 >> 3];
   $5_1 = $5_1 != $5_1 ? 1.0e3 : $5_1;
   HEAPF64[$3_1 + 80 >> 3] = $5_1 < 1.0e3 ? $5_1 : 1.0e3;
  }
  $22_1 = $8_1 >> 24;
  $26_1 = $26_1 >> 24;
  $34_1 = $4_1 & 1;
  block14 : {
   if (!$34_1) {
    if (!($8_1 & 1)) {
     HEAP32[$3_1 + 128 >> 2] = 0;
     HEAP32[$3_1 + 132 >> 2] = 0;
     break block14;
    }
    $17_1 = HEAPF64[$3_1 + 128 >> 3];
    if (!($17_1 > 0.0)) {
     break block14
    }
    $17_1 = $17_1 + 1.0;
    HEAPF64[$3_1 + 128 >> 3] = $17_1;
    break block14;
   }
   HEAP32[$3_1 + 128 >> 2] = -755914244;
   HEAP32[$3_1 + 132 >> 2] = 1062232653;
   $17_1 = .001;
  }
  $5_1 = +($22_1 | 0);
  $10_1 = +($26_1 | 0);
  block17 : {
   if (!($4_1 & 2)) {
    if (!($8_1 & 2)) {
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
  $10_1 = $10_1 / 127.0;
  block19 : {
   if (!($4_1 & 31)) {
    $24_1 = ($2_1 < .4 ? .2 : 1.0) + HEAPF64[$3_1 + 376 >> 3];
    HEAPF64[$3_1 + 376 >> 3] = $24_1;
    if (!($24_1 > 15.0)) {
     break block19
    }
    HEAP8[$3_1 + 422 | 0] = 0;
    break block19;
   }
   HEAPF64[$3_1 + 392 >> 3] = $5_1;
   HEAPF64[$3_1 + 384 >> 3] = $10_1;
   HEAP32[$3_1 + 376 >> 2] = 0;
   HEAP32[$3_1 + 380 >> 2] = 0;
   $22_1 = 16;
   block20 : {
    if ($4_1 & 16) {
     break block20
    }
    $22_1 = 4;
    if ($4_1 & 4) {
     break block20
    }
    $22_1 = $11_1 ? 8 : $34_1 ? 1 : 2;
   }
   HEAP8[$3_1 + 422 | 0] = $22_1;
  }
  block22 : {
   if (!($4_1 & 96)) {
    if (!HEAPU8[$3_1 + 441 | 0]) {
     break block22
    }
    $24_1 = ($2_1 < .4 ? .2 : 1.0) + HEAPF64[$3_1 + 408 >> 3];
    HEAPF64[$3_1 + 408 >> 3] = $24_1;
    if (!($24_1 > 15.0)) {
     break block22
    }
    HEAP8[$3_1 + 441 | 0] = 0;
    break block22;
   }
   HEAP32[$3_1 + 408 >> 2] = 0;
   HEAP32[$3_1 + 412 >> 2] = 0;
   HEAP8[$3_1 + 441 | 0] = $4_1 & 32 ? 1 : 2;
  }
  block46 : {
   block88 : {
    block95 : {
     block97 : {
      block100 : {
       block108 : {
        block105 : {
         block104 : {
          block124 : {
           block125 : {
            block123 : {
             block126 : {
              block42 : {
               block138 : {
                block144 : {
                 block146 : {
                  block151 : {
                   block163 : {
                    block165 : {
                     block167 : {
                      block169 : {
                       block168 : {
                        block195 : {
                         block172 : {
                          block224 : {
                           block225 : {
                            block231 : {
                             block236 : {
                              block241 : {
                               block239 : {
                                block240 : {
                                 block221 : {
                                  block150 : {
                                   block143 : {
                                    block122 : {
                                     block94 : {
                                      block44 : {
                                       block43 : {
                                        block45 : {
                                         block39 : {
                                          block38 : {
                                           block86 : {
                                            block87 : {
                                             block36 : {
                                              block35 : {
                                               block33 : {
                                                block32 : {
                                                 block77 : {
                                                  block71 : {
                                                   block70 : {
                                                    block29 : {
                                                     block66 : {
                                                      block65 : {
                                                       block27 : {
                                                        block61 : {
                                                         block57 : {
                                                          block56 : {
                                                           block41 : {
                                                            block40 : {
                                                             block37 : {
                                                              block34 : {
                                                               block31 : {
                                                                block30 : {
                                                                 block28 : {
                                                                  block26 : {
                                                                   block25 : {
                                                                    block24 : {
                                                                     if (HEAPU8[1056192] != 1) {
                                                                      $26_1 = $27_1 + 1056008 | 0;
                                                                      switch ($16_1 | 0) {
                                                                      case 0:
                                                                       break block24;
                                                                      case 1:
                                                                       break block25;
                                                                      case 2:
                                                                      case 5:
                                                                       break block26;
                                                                      case 3:
                                                                       break block27;
                                                                      case 4:
                                                                       break block28;
                                                                      case 6:
                                                                       break block29;
                                                                      case 7:
                                                                       break block30;
                                                                      case 8:
                                                                       break block31;
                                                                      case 9:
                                                                       break block32;
                                                                      case 10:
                                                                       break block33;
                                                                      case 11:
                                                                       break block34;
                                                                      case 12:
                                                                       break block35;
                                                                      case 13:
                                                                      case 22:
                                                                       break block36;
                                                                      case 14:
                                                                       break block37;
                                                                      case 15:
                                                                       break block38;
                                                                      case 16:
                                                                       break block39;
                                                                      case 17:
                                                                       break block40;
                                                                      case 18:
                                                                       break block41;
                                                                      case 20:
                                                                       break block43;
                                                                      case 21:
                                                                       break block44;
                                                                      case 23:
                                                                       break block45;
                                                                      default:
                                                                       break block42;
                                                                      };
                                                                     }
                                                                     if (HEAPU8[1056193] == ($0_1 | 0)) {
                                                                      break block46
                                                                     }
                                                                     $2_1 = HEAPF64[$3_1 + 16 >> 3] + $1_1 * HEAPF64[$3_1 + 40 >> 3];
                                                                     HEAPF64[$3_1 + 16 >> 3] = $2_1;
                                                                     HEAPF64[$3_1 + 8 >> 3] = HEAPF64[$3_1 + 8 >> 3] + $1_1 * HEAPF64[$3_1 + 32 >> 3];
                                                                     $5_1 = HEAPF64[$3_1 >> 3] + $1_1 * HEAPF64[$3_1 + 24 >> 3];
                                                                     HEAPF64[$3_1 >> 3] = $5_1;
                                                                     $2_1 = $2($5_1, $2_1);
                                                                     $5_1 = HEAPF64[$3_1 + 8 >> 3];
                                                                     if ($2_1 > $5_1) {
                                                                      HEAPF64[$3_1 + 8 >> 3] = $2_1;
                                                                      $5_1 = $2_1;
                                                                     }
                                                                     $4_1 = $5_1 < $2_1 + .05;
                                                                     HEAP8[$3_1 + 425 | 0] = $4_1;
                                                                     HEAP8[$3_1 + 426 | 0] = $4_1 ^ 1;
                                                                     break block46;
                                                                    }
                                                                    $4_1 = HEAPF64[$26_1 >> 3] > 0.0 ? $28_1 : $15_1;
                                                                    $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                                    $5_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                                    $7 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                                    $6_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $7 * $7);
                                                                    if (!($6_1 < .4)) {
                                                                     $2_1 = $101($2_1, $7);
                                                                     $7 = HEAPF64[$3_1 + 48 >> 3];
                                                                     $2_1 = $2_1 - $7;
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
                                                                     HEAPF64[$3_1 + 48 >> 3] = $7 + $2_1 * .2;
                                                                     $2_1 = $99($5_1 / $6_1);
                                                                     $5_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                     HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .2;
                                                                    }
                                                                    HEAP32[$3_1 + 40 >> 2] = 0;
                                                                    HEAP32[$3_1 + 44 >> 2] = 0;
                                                                    HEAP32[$3_1 + 32 >> 2] = 0;
                                                                    HEAP32[$3_1 + 36 >> 2] = 0;
                                                                    HEAP32[$3_1 + 24 >> 2] = 0;
                                                                    HEAP32[$3_1 + 28 >> 2] = 0;
                                                                    break block42;
                                                                   }
                                                                   $4_1 = HEAPF64[$26_1 >> 3] > 0.0 ? $28_1 : $15_1;
                                                                   $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                                   $7 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                                   $6_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                                   $9_1 = Math_sqrt($2_1 * $2_1 + $7 * $7 + $6_1 * $6_1);
                                                                   if (!($9_1 < .4)) {
                                                                    $2_1 = $101($2_1, $6_1);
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
                                                                    $2_1 = $99($7 / $9_1);
                                                                    $7 = HEAPF64[$3_1 + 56 >> 3];
                                                                    HEAPF64[$3_1 + 56 >> 3] = $7 + ($2_1 - $7) * .3;
                                                                   }
                                                                   $27($0_1, $10_1, $5_1, $1_1);
                                                                   if (HEAPF64[$3_1 + 368 >> 3] > 118.0) {
                                                                    $20_1 = $8_1 & 32 ? 1.0 : $8_1 & 64 ? -1.0 : 0.0;
                                                                    $21_1 = 0;
                                                                    $22_1 = 0;
                                                                    $27_1 = 0;
                                                                    $11_1 = global$0 - 96 | 0;
                                                                    global$0 = $11_1;
                                                                    block2 : {
                                                                     block5 : {
                                                                      block310 : {
                                                                       block4 : {
                                                                        block111 : {
                                                                         $16_1 = $0_1;
                                                                         $13_1 = Math_imul($16_1, 456);
                                                                         $6_1 = HEAPF64[$13_1 + 1053384 >> 3];
                                                                         if ($6_1 > 4.0e4) {
                                                                          if (!($20_1 > 0.0)) {
                                                                           break block111
                                                                          }
                                                                          break block2;
                                                                         }
                                                                         $22_1 = $20_1 > 0.0;
                                                                         $4_1 = $6_1 > 1500.0;
                                                                         $34_1 = HEAPU8[Math_imul($16_1 ^ 1, 456) + 1053792 | 0];
                                                                         if ($20_1 < 0.0) {
                                                                          break block310
                                                                         }
                                                                         $27_1 = $4_1 ^ 1;
                                                                         break block4;
                                                                        }
                                                                        $34_1 = HEAPU8[Math_imul($16_1 ^ 1, 456) + 1053792 | 0];
                                                                        if ($20_1 < 0.0) {
                                                                         break block5
                                                                        }
                                                                       }
                                                                       if ($20_1 != 0.0) {
                                                                        break block5
                                                                       }
                                                                       break block2;
                                                                      }
                                                                      if (!$4_1) {
                                                                       break block2
                                                                      }
                                                                     }
                                                                     if (HEAPF64[132016] < 300.0) {
                                                                      break block2
                                                                     }
                                                                     $13_1 = $13_1 + 1053376 | 0;
                                                                     $14_1 = HEAPF64[$13_1 + 88 >> 3];
                                                                     if ($14_1 < 200.0) {
                                                                      break block2
                                                                     }
                                                                     if (HEAP32[263966] != 1) {
                                                                      break block2
                                                                     }
                                                                     if (HEAPU8[1055952] == 1) {
                                                                      break block2
                                                                     }
                                                                     $4_1 = $34_1 - 2 | 0;
                                                                     if (($4_1 & 255) >>> 0 < 19 & (299035 >>> $4_1 & 1)) {
                                                                      break block2
                                                                     }
                                                                     $9_1 = HEAPF64[$13_1 + 16 >> 3];
                                                                     $10_1 = HEAPF64[$13_1 >> 3];
                                                                     block12 : {
                                                                      block912 : {
                                                                       block813 : {
                                                                        if (!$22_1) {
                                                                         $7 = 3100.0;
                                                                         $21_1 = 2;
                                                                         if (!($6_1 > 4.0e4)) {
                                                                          break block813
                                                                         }
                                                                         break block912;
                                                                        }
                                                                        $7 = $27_1 ? 3100.0 : 74.0e3;
                                                                        $21_1 = 1;
                                                                        break block912;
                                                                       }
                                                                       $2_1 = $10_1;
                                                                       $5_1 = $9_1;
                                                                       $14_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1);
                                                                       if ($14_1 > 900.0) {
                                                                        $14_1 = 900.0 / $14_1;
                                                                        $5_1 = $5_1 * $14_1;
                                                                        $2_1 = $2_1 * $14_1;
                                                                       }
                                                                       $14_1 = $2($2_1, $5_1);
                                                                       HEAPF64[$11_1 + 88 >> 3] = $5_1;
                                                                       HEAPF64[$11_1 + 72 >> 3] = $2_1;
                                                                       HEAPF64[$11_1 + 80 >> 3] = $14_1 + 1.0;
                                                                       $6($11_1 - -64 | 0, $11_1 + 72 | 0, 3.0);
                                                                       block11 : {
                                                                        if (HEAP32[$11_1 + 64 >> 2] != 1) {
                                                                         break block11
                                                                        }
                                                                        $2_1 = $2_1 + 23.0;
                                                                        $5_1 = $5_1 + -17.0;
                                                                        $14_1 = $2($2_1, $5_1);
                                                                        HEAPF64[$11_1 + 88 >> 3] = $5_1;
                                                                        HEAPF64[$11_1 + 72 >> 3] = $2_1;
                                                                        HEAPF64[$11_1 + 80 >> 3] = $14_1 + 1.0;
                                                                        $6($11_1 + 56 | 0, $11_1 + 72 | 0, 3.0);
                                                                        if (HEAP32[$11_1 + 56 >> 2] != 1) {
                                                                         break block11
                                                                        }
                                                                        $2_1 = $2_1 + 23.0;
                                                                        $5_1 = $5_1 + -17.0;
                                                                        $14_1 = $2($2_1, $5_1);
                                                                        HEAPF64[$11_1 + 88 >> 3] = $5_1;
                                                                        HEAPF64[$11_1 + 72 >> 3] = $2_1;
                                                                        HEAPF64[$11_1 + 80 >> 3] = $14_1 + 1.0;
                                                                        $6($11_1 + 48 | 0, $11_1 + 72 | 0, 3.0);
                                                                        if (HEAP32[$11_1 + 48 >> 2] != 1) {
                                                                         break block11
                                                                        }
                                                                        $2_1 = $2_1 + 23.0;
                                                                        $5_1 = $5_1 + -17.0;
                                                                        $14_1 = $2($2_1, $5_1);
                                                                        HEAPF64[$11_1 + 88 >> 3] = $5_1;
                                                                        HEAPF64[$11_1 + 72 >> 3] = $2_1;
                                                                        HEAPF64[$11_1 + 80 >> 3] = $14_1 + 1.0;
                                                                        $6($11_1 + 40 | 0, $11_1 + 72 | 0, 3.0);
                                                                        if (HEAP32[$11_1 + 40 >> 2] != 1) {
                                                                         break block11
                                                                        }
                                                                        $2_1 = $2_1 + 23.0;
                                                                        $5_1 = $5_1 + -17.0;
                                                                        $14_1 = $2($2_1, $5_1);
                                                                        HEAPF64[$11_1 + 88 >> 3] = $5_1;
                                                                        HEAPF64[$11_1 + 72 >> 3] = $2_1;
                                                                        HEAPF64[$11_1 + 80 >> 3] = $14_1 + 1.0;
                                                                        $6($11_1 + 32 | 0, $11_1 + 72 | 0, 3.0);
                                                                        if (HEAP32[$11_1 + 32 >> 2] != 1) {
                                                                         break block11
                                                                        }
                                                                        $2_1 = $2_1 + 23.0;
                                                                        $5_1 = $5_1 + -17.0;
                                                                        $14_1 = $2($2_1, $5_1);
                                                                        HEAPF64[$11_1 + 88 >> 3] = $5_1;
                                                                        HEAPF64[$11_1 + 72 >> 3] = $2_1;
                                                                        HEAPF64[$11_1 + 80 >> 3] = $14_1 + 1.0;
                                                                        $6($11_1 + 24 | 0, $11_1 + 72 | 0, 3.0);
                                                                        if (HEAP32[$11_1 + 24 >> 2] != 1) {
                                                                         break block11
                                                                        }
                                                                        $2_1 = $2_1 + 23.0;
                                                                        $5_1 = $5_1 + -17.0;
                                                                        $14_1 = $2($2_1, $5_1);
                                                                        HEAPF64[$11_1 + 88 >> 3] = $5_1;
                                                                        HEAPF64[$11_1 + 72 >> 3] = $2_1;
                                                                        HEAPF64[$11_1 + 80 >> 3] = $14_1 + 1.0;
                                                                        $6($11_1 + 16 | 0, $11_1 + 72 | 0, 3.0);
                                                                        if (HEAP32[$11_1 + 16 >> 2] != 1) {
                                                                         break block11
                                                                        }
                                                                        $2_1 = $2_1 + 23.0;
                                                                        $5_1 = $5_1 + -17.0;
                                                                        $14_1 = $2($2_1, $5_1);
                                                                        HEAPF64[$11_1 + 88 >> 3] = $5_1;
                                                                        HEAPF64[$11_1 + 72 >> 3] = $2_1;
                                                                        HEAPF64[$11_1 + 80 >> 3] = $14_1 + 1.0;
                                                                        $6($11_1 + 8 | 0, $11_1 + 72 | 0, 3.0);
                                                                        if (HEAP32[$11_1 + 8 >> 2] != 1) {
                                                                         break block11
                                                                        }
                                                                        $5_1 = $5_1 + -17.0;
                                                                        $2_1 = $2_1 + 23.0;
                                                                       }
                                                                       $7 = $2($2_1, $5_1);
                                                                       $14_1 = HEAPF64[$13_1 + 88 >> 3];
                                                                       break block12;
                                                                      }
                                                                      $5_1 = $9_1;
                                                                      $2_1 = $10_1;
                                                                     }
                                                                     HEAP8[$13_1 + 420 | 0] = $21_1;
                                                                     HEAPF64[$13_1 + 224 >> 3] = $5_1;
                                                                     HEAPF64[$13_1 + 216 >> 3] = $7;
                                                                     HEAPF64[$13_1 + 208 >> 3] = $2_1;
                                                                     HEAPF64[$13_1 + 200 >> 3] = $9_1;
                                                                     HEAPF64[$13_1 + 192 >> 3] = $6_1;
                                                                     HEAPF64[$13_1 + 184 >> 3] = $10_1;
                                                                     $21_1 = 1;
                                                                     HEAP8[$13_1 + 438 | 0] = 1;
                                                                     HEAP8[$13_1 + 434 | 0] = 1;
                                                                     HEAP32[$13_1 + 168 >> 2] = 0;
                                                                     HEAP32[$13_1 + 172 >> 2] = 0;
                                                                     HEAPF64[$13_1 + 160 >> 3] = $20_1;
                                                                     HEAP32[$13_1 + 152 >> 2] = 0;
                                                                     HEAP32[$13_1 + 156 >> 2] = 0;
                                                                     HEAP8[$13_1 + 431 | 0] = 0;
                                                                     HEAP8[$13_1 + 424 | 0] = 0;
                                                                     HEAP32[$13_1 + 288 >> 2] = 0;
                                                                     HEAP32[$13_1 + 292 >> 2] = 0;
                                                                     HEAP8[$13_1 + 421 | 0] = 2;
                                                                     HEAP8[$13_1 + 422 | 0] = 0;
                                                                     HEAP32[$13_1 + 368 >> 2] = 0;
                                                                     HEAP32[$13_1 + 372 >> 2] = 0;
                                                                     HEAPF64[$13_1 + 88 >> 3] = $14_1 + -200.0;
                                                                     HEAP32[$13_1 + 136 >> 2] = 0;
                                                                     HEAP32[$13_1 + 140 >> 2] = 0;
                                                                     HEAP32[$13_1 + 128 >> 2] = 0;
                                                                     HEAP32[$13_1 + 132 >> 2] = 0;
                                                                     HEAP8[$13_1 + 416 | 0] = 14;
                                                                     HEAP8[$13_1 + 423 | 0] = 0;
                                                                     HEAP32[$13_1 + 72 >> 2] = 0;
                                                                     HEAP32[$13_1 + 76 >> 2] = -1074790400;
                                                                     HEAP32[$13_1 + 64 >> 2] = 0;
                                                                     HEAP32[$13_1 + 68 >> 2] = 0;
                                                                     HEAP32[$13_1 + 248 >> 2] = 0;
                                                                     HEAP32[$13_1 + 252 >> 2] = 0;
                                                                     HEAPF64[$13_1 + 232 >> 3] = Math_abs($7 - $6_1) > 3.0e4 ? 112.0 : 78.0;
                                                                     $4_1 = HEAP32[264626];
                                                                     if ($4_1 >>> 0 > 63) {
                                                                      break block2
                                                                     }
                                                                     $13_1 = Math_imul($4_1, 80);
                                                                     HEAPF64[$13_1 + 1058584 >> 3] = $22_1 ? 1.0 : 2.0;
                                                                     HEAP32[$13_1 + 1058568 >> 2] = 0;
                                                                     HEAP32[$13_1 + 1058572 >> 2] = 0;
                                                                     HEAPF64[$13_1 + 1058560 >> 3] = $20_1;
                                                                     HEAP32[$13_1 + 1058552 >> 2] = 0;
                                                                     HEAP32[$13_1 + 1058556 >> 2] = 0;
                                                                     HEAPF64[$13_1 + 1058544 >> 3] = $9_1;
                                                                     HEAPF64[$13_1 + 1058536 >> 3] = $6_1;
                                                                     HEAPF64[$13_1 + 1058528 >> 3] = $10_1;
                                                                     HEAP32[$13_1 + 1058520 >> 2] = $16_1;
                                                                     HEAP32[$13_1 + 1058516 >> 2] = $16_1;
                                                                     HEAP32[$13_1 + 1058512 >> 2] = 4;
                                                                     HEAP32[264626] = $4_1 + 1;
                                                                     $16_1 = HEAP32[264001] + 1 | 0;
                                                                     HEAP32[$13_1 + 1058524 >> 2] = $16_1;
                                                                     HEAP32[264001] = $16_1;
                                                                     HEAPF64[$13_1 + 1058576 >> 3] = $22_1 ? ($27_1 ? 3.1 : 3.2) : $6_1 > 4.0e4 ? 3.1 : 3.4;
                                                                    }
                                                                    global$0 = $11_1 + 96 | 0;
                                                                    if ($21_1) {
                                                                     break block46
                                                                    }
                                                                   }
                                                                   if ($8_1 & 16) {
                                                                    if ($24($0_1)) {
                                                                     break block56
                                                                    }
                                                                   }
                                                                   if (!$8($0_1, 31)) {
                                                                    break block57
                                                                   }
                                                                   if (HEAPU8[1055952] != 1) {
                                                                    break block42
                                                                   }
                                                                   break block46;
                                                                  }
                                                                  $18 = HEAPF64[$26_1 >> 3];
                                                                  $4_1 = $18 > 0.0 ? $28_1 : $15_1;
                                                                  $6_1 = HEAPF64[$3_1 >> 3];
                                                                  $2_1 = HEAPF64[$4_1 >> 3] - $6_1;
                                                                  $9_1 = HEAPF64[$3_1 + 8 >> 3];
                                                                  $5_1 = HEAPF64[$4_1 + 8 >> 3] - $9_1;
                                                                  $10_1 = HEAPF64[$3_1 + 16 >> 3];
                                                                  $7 = HEAPF64[$4_1 + 16 >> 3] - $10_1;
                                                                  $14_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $7 * $7);
                                                                  if (!($14_1 < .4)) {
                                                                   $2_1 = $101($2_1, $7);
                                                                   $7 = HEAPF64[$3_1 + 48 >> 3];
                                                                   $2_1 = $2_1 - $7;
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
                                                                   HEAPF64[$3_1 + 48 >> 3] = $7 + $2_1 * .6;
                                                                   $2_1 = $99($5_1 / $14_1);
                                                                   $5_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                   HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .6;
                                                                  }
                                                                  if (($16_1 | 0) == 5) {
                                                                   break block61
                                                                  }
                                                                  if (!($17_1 > 10.0)) {
                                                                   break block61
                                                                  }
                                                                  HEAP8[$3_1 + 416 | 0] = 4;
                                                                  HEAP8[$3_1 + 423 | 0] = 0;
                                                                  HEAP32[$3_1 + 72 >> 2] = 0;
                                                                  HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                                  HEAP32[$3_1 + 64 >> 2] = 0;
                                                                  HEAP32[$3_1 + 68 >> 2] = 0;
                                                                  HEAP32[$3_1 + 248 >> 2] = 0;
                                                                  HEAP32[$3_1 + 252 >> 2] = 0;
                                                                  HEAP8[$3_1 + 442 | 0] = 0;
                                                                  HEAP8[$3_1 + 421 | 0] = 0;
                                                                  HEAP8[$3_1 + 422 | 0] = 0;
                                                                  HEAP8[$3_1 + 419 | 0] = 0;
                                                                  HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .5;
                                                                  HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .5;
                                                                  HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .5;
                                                                  HEAPF64[$3_1 + 120 >> 3] = HEAPU8[$3_1 + 427 | 0] ? 0.0 : $17_1;
                                                                  break block46;
                                                                 }
                                                                 $17_1 = $14_1 - $7;
                                                                 $6_1 = $19_1 - $6_1;
                                                                 $4_1 = HEAPF64[$26_1 >> 3] > 0.0 ? $28_1 : $15_1;
                                                                 $7 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                                 $14_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                                 $19_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                                 $24_1 = Math_sqrt($7 * $7 + $14_1 * $14_1 + $19_1 * $19_1);
                                                                 if (!($24_1 < .4)) {
                                                                  $20_1 = $101($7, $19_1);
                                                                  $19_1 = HEAPF64[$3_1 + 48 >> 3];
                                                                  $7 = $20_1 - $19_1;
                                                                  if ($7 > 3.14159265) {
                                                                   while (1) {
                                                                    $7 = $7 + -6.2831853;
                                                                    if ($7 > 3.14159265) {
                                                                     continue
                                                                    }
                                                                    break;
                                                                   }
                                                                  }
                                                                  if ($7 < -3.14159265) {
                                                                   while (1) {
                                                                    $7 = $7 + 6.2831853;
                                                                    if ($7 < -3.14159265) {
                                                                     continue
                                                                    }
                                                                    break;
                                                                   }
                                                                  }
                                                                  HEAPF64[$3_1 + 48 >> 3] = $19_1 + $7 * .4;
                                                                  $7 = $99($14_1 / $24_1);
                                                                  $14_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                  HEAPF64[$3_1 + 56 >> 3] = $14_1 + ($7 - $14_1) * .4;
                                                                 }
                                                                 $17_1 = $17_1 * $17_1;
                                                                 $14_1 = $6_1 * $6_1;
                                                                 $6_1 = $18 - $9_1;
                                                                 HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .86;
                                                                 HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .86;
                                                                 HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .86;
                                                                 $7 = $2_1 + HEAPF64[$3_1 + 120 >> 3];
                                                                 HEAPF64[$3_1 + 120 >> 3] = $7;
                                                                 if ($10_1 * $10_1 + $5_1 * $5_1 < .16) {
                                                                  break block65
                                                                 }
                                                                 HEAP32[$3_1 + 336 >> 2] = 0;
                                                                 HEAP32[$3_1 + 340 >> 2] = 0;
                                                                 HEAP8[$3_1 + 419 | 0] = Math_abs($5_1) >= Math_abs($10_1) ? ($5_1 > 0.0 ? 1 : 2) : $10_1 < 0.0 ? 3 : 4;
                                                                 break block66;
                                                                }
                                                                $4_1 = HEAPF64[$26_1 >> 3] > 0.0 ? $28_1 : $15_1;
                                                                $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                                $7 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                                $6_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                                $9_1 = Math_sqrt($2_1 * $2_1 + $7 * $7 + $6_1 * $6_1);
                                                                if (!($9_1 < .4)) {
                                                                 $2_1 = $101($2_1, $6_1);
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
                                                                 $2_1 = $99($7 / $9_1);
                                                                 $7 = HEAPF64[$3_1 + 56 >> 3];
                                                                 HEAPF64[$3_1 + 56 >> 3] = $7 + ($2_1 - $7) * .5;
                                                                }
                                                                if (HEAPU8[$3_1 + 427 | 0]) {
                                                                 break block70
                                                                }
                                                                $27($0_1, $10_1 * .5, $5_1 * .5, $1_1);
                                                                break block71;
                                                               }
                                                               $4_1 = HEAPF64[$26_1 >> 3] > 0.0 ? $28_1 : $15_1;
                                                               $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                               $5_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                               $7 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                               $6_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $7 * $7);
                                                               if (!($6_1 < .4)) {
                                                                $2_1 = $101($2_1, $7);
                                                                $7 = HEAPF64[$3_1 + 48 >> 3];
                                                                $2_1 = $2_1 - $7;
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
                                                                HEAPF64[$3_1 + 48 >> 3] = $7 + $2_1 * .35;
                                                                $2_1 = $99($5_1 / $6_1);
                                                                $5_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .35;
                                                               }
                                                               HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .86;
                                                               HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .86;
                                                               HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .86;
                                                               $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                               block75 : {
                                                                if (!(HEAPF64[$3_1 + 72 >> 3] < 1.0)) {
                                                                 break block75
                                                                }
                                                                if (!($2_1 >= 1.0)) {
                                                                 break block75
                                                                }
                                                                $16_1 = HEAP32[264626];
                                                                if ($16_1 >>> 0 > 63) {
                                                                 break block75
                                                                }
                                                                $4_1 = Math_imul($16_1, 80);
                                                                HEAP32[$4_1 + 1058520 >> 2] = $21_1;
                                                                HEAP32[$4_1 + 1058516 >> 2] = $0_1;
                                                                HEAP32[$4_1 + 1058512 >> 2] = 21;
                                                                $11_1 = HEAP32[$3_1 + 4 >> 2];
                                                                HEAP32[$4_1 + 1058528 >> 2] = HEAP32[$3_1 >> 2];
                                                                HEAP32[$4_1 + 1058532 >> 2] = $11_1;
                                                                $13_1 = HEAP32[$3_1 + 12 >> 2];
                                                                HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                                HEAP32[$4_1 + 1058540 >> 2] = $13_1;
                                                                $11_1 = HEAP32[$3_1 + 20 >> 2];
                                                                HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                                HEAP32[$4_1 + 1058548 >> 2] = $11_1;
                                                                HEAP32[$4_1 + 1058552 >> 2] = 0;
                                                                HEAP32[$4_1 + 1058556 >> 2] = 0;
                                                                HEAP32[$4_1 + 1058560 >> 2] = 0;
                                                                HEAP32[$4_1 + 1058564 >> 2] = 0;
                                                                HEAP32[$4_1 + 1058568 >> 2] = 0;
                                                                HEAP32[$4_1 + 1058572 >> 2] = 0;
                                                                HEAP32[$4_1 + 1058584 >> 2] = 0;
                                                                HEAP32[$4_1 + 1058588 >> 2] = 0;
                                                                HEAP32[$4_1 + 1058576 >> 2] = 0;
                                                                HEAP32[$4_1 + 1058580 >> 2] = 1074790400;
                                                                HEAP32[264626] = $16_1 + 1;
                                                                $16_1 = HEAP32[264001] + 1 | 0;
                                                                HEAP32[$4_1 + 1058524 >> 2] = $16_1;
                                                                HEAP32[264001] = $16_1;
                                                               }
                                                               if ($2_1 > 32.0) {
                                                                if (!($8_1 & 2)) {
                                                                 break block77
                                                                }
                                                                if ($2_1 > 60.0) {
                                                                 break block77
                                                                }
                                                               }
                                                               if (!($2_1 > 3.0)) {
                                                                break block42
                                                               }
                                                               if (!$8($0_1, 13)) {
                                                                break block42
                                                               }
                                                               HEAP32[$3_1 + 136 >> 2] = 0;
                                                               HEAP32[$3_1 + 140 >> 2] = 0;
                                                               break block42;
                                                              }
                                                              $4_1 = HEAPF64[$26_1 >> 3] > 0.0 ? $28_1 : $15_1;
                                                              $7 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                              $17_1 = $7 * $7;
                                                              $18 = HEAPF64[$3_1 + 8 >> 3];
                                                              $9_1 = HEAPF64[$4_1 + 8 >> 3] - $18;
                                                              $14_1 = HEAPF64[$3_1 + 16 >> 3];
                                                              $2_1 = HEAPF64[$4_1 + 16 >> 3] - $14_1;
                                                              $6_1 = $2_1 * $2_1;
                                                              $19_1 = Math_sqrt($17_1 + $9_1 * $9_1 + $6_1);
                                                              if (!($19_1 < .4)) {
                                                               $2_1 = $101($7, $2_1);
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
                                                               $2_1 = $99($9_1 / $19_1);
                                                               $6_1 = HEAPF64[$3_1 + 56 >> 3];
                                                               HEAPF64[$3_1 + 56 >> 3] = $6_1 + ($2_1 - $6_1) * .4;
                                                               $2_1 = HEAPF64[$4_1 + 16 >> 3] - $14_1;
                                                               $6_1 = $2_1 * $2_1;
                                                              }
                                                              $6_1 = Math_sqrt($17_1 + $6_1);
                                                              block82 : {
                                                               if ($6_1 > .5) {
                                                                $2_1 = $2_1 / $6_1;
                                                                $7 = $7 / $6_1;
                                                                break block82;
                                                               }
                                                               $7 = HEAPF64[$3_1 + 48 >> 3];
                                                               $2_1 = $94($7);
                                                               $7 = $98($7);
                                                              }
                                                              $9_1 = HEAPF64[$3_1 + 40 >> 3] * .9;
                                                              HEAPF64[$3_1 + 40 >> 3] = $9_1;
                                                              $6_1 = HEAPF64[$3_1 + 32 >> 3] * .9;
                                                              HEAPF64[$3_1 + 32 >> 3] = $6_1;
                                                              $17_1 = HEAPF64[$3_1 + 24 >> 3] * .9;
                                                              HEAPF64[$3_1 + 24 >> 3] = $17_1;
                                                              if (!HEAPU8[$3_1 + 427 | 0]) {
                                                               $10_1 = $10_1 * 5.0;
                                                               $5_1 = $5_1 * 5.0;
                                                               HEAPF64[$3_1 + 40 >> 3] = ($10_1 * $7 + $5_1 * $2_1) * .1 + $9_1;
                                                               HEAPF64[$3_1 + 24 >> 3] = $17_1 + ($5_1 * $7 - $10_1 * $2_1) * .1;
                                                              }
                                                              block84 : {
                                                               if (HEAPU8[$3_1 + 425 | 0]) {
                                                                break block84
                                                               }
                                                               if ($18 > 1500.0) {
                                                                break block84
                                                               }
                                                               HEAPF64[$3_1 + 32 >> 3] = $6_1 * .9;
                                                              }
                                                              if (HEAPF64[$3_1 + 64 >> 3] > 2.0) {
                                                               if ($8($0_1, 23)) {
                                                                break block46
                                                               }
                                                              }
                                                              if ($31_1) {
                                                               break block42
                                                              }
                                                              if (!(HEAPF64[$3_1 + 64 >> 3] > HEAPF64[$3_1 + 144 >> 3])) {
                                                               break block42
                                                              }
                                                              $13($0_1);
                                                              break block42;
                                                             }
                                                             $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                             $4_1 = HEAPU8[$3_1 + 434 | 0];
                                                             $8_1 = ($4_1 | 0) == 1;
                                                             if (!($2_1 > ($8_1 ? 12.0 : 10.0))) {
                                                              break block86
                                                             }
                                                             if (HEAPU8[$3_1 + 438 | 0] | HEAPU8[$3_1 + 431 | 0]) {
                                                              break block86
                                                             }
                                                             $5_1 = HEAPF64[$3_1 + 88 >> 3];
                                                             $7 = $8_1 ? 280.0 : 110.0;
                                                             if (!($5_1 > $7)) {
                                                              break block86
                                                             }
                                                             $8_1 = HEAPU8[$3_1 + 422 | 0];
                                                             if (($4_1 | 0) == 1) {
                                                              break block87
                                                             }
                                                             if (!($8_1 & 12)) {
                                                              break block86
                                                             }
                                                             break block88;
                                                            }
                                                            $5_1 = HEAPF64[$3_1 + 64 >> 3];
                                                            $13_1 = HEAP32[$15_1 + 28 >> 2];
                                                            HEAP32[$12_1 + 216 >> 2] = HEAP32[$15_1 + 24 >> 2];
                                                            HEAP32[$12_1 + 220 >> 2] = $13_1;
                                                            $11_1 = HEAP32[$15_1 + 36 >> 2];
                                                            HEAP32[$12_1 + 224 >> 2] = HEAP32[$15_1 + 32 >> 2];
                                                            HEAP32[$12_1 + 228 >> 2] = $11_1;
                                                            $13_1 = HEAP32[$15_1 + 44 >> 2];
                                                            HEAP32[$12_1 + 232 >> 2] = HEAP32[$15_1 + 40 >> 2];
                                                            HEAP32[$12_1 + 236 >> 2] = $13_1;
                                                            if (HEAPU8[$15_1 + 434 | 0] == 1) {
                                                             if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                                                              HEAP8[$3_1 + 436 | 0] = 1
                                                             }
                                                             HEAP8[$3_1 + 423 | 0] = 0;
                                                             HEAP32[$3_1 + 72 >> 2] = 0;
                                                             HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                             HEAP32[$3_1 + 64 >> 2] = 0;
                                                             HEAP32[$3_1 + 68 >> 2] = 0;
                                                             HEAP8[$3_1 + 416 | 0] = 1;
                                                             HEAP32[$3_1 + 248 >> 2] = 0;
                                                             HEAP32[$3_1 + 252 >> 2] = 0;
                                                             break block46;
                                                            }
                                                            $27_1 = HEAPU8[$15_1 + 431 | 0];
                                                            $16_1 = HEAPU8[$15_1 + 420 | 0];
                                                            $2_1 = HEAPF64[$15_1 + 168 >> 3];
                                                            $6_1 = HEAPF64[$15_1 + 160 >> 3];
                                                            $9_1 = HEAPF64[$15_1 + 152 >> 3];
                                                            $17_1 = HEAPF64[$15_1 + 16 >> 3];
                                                            $18 = HEAPF64[$15_1 + 8 >> 3];
                                                            $14_1 = HEAPF64[$15_1 >> 3];
                                                            $4_1 = HEAPU8[$15_1 + 416 | 0];
                                                            block93 : {
                                                             block92 : {
                                                              if ($5_1 < 14.0) {
                                                               if (($4_1 - 14 & 255) >>> 0 > 2) {
                                                                break block92
                                                               }
                                                              }
                                                              switch ($16_1 - 1 | 0) {
                                                              case 0:
                                                               break block93;
                                                              case 1:
                                                               break block94;
                                                              default:
                                                               break block95;
                                                              };
                                                             }
                                                             if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                                                              HEAP8[$3_1 + 436 | 0] = 1
                                                             }
                                                             HEAP8[$3_1 + 423 | 0] = 0;
                                                             HEAP32[$3_1 + 72 >> 2] = 0;
                                                             HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                             HEAP32[$3_1 + 64 >> 2] = 0;
                                                             HEAP32[$3_1 + 68 >> 2] = 0;
                                                             HEAP8[$3_1 + 416 | 0] = 1;
                                                             HEAP32[$3_1 + 248 >> 2] = 0;
                                                             HEAP32[$3_1 + 252 >> 2] = 0;
                                                             break block46;
                                                            }
                                                            $6_1 = 1.0;
                                                            break block97;
                                                           }
                                                           HEAP32[$3_1 + 24 >> 2] = 0;
                                                           HEAP32[$3_1 + 28 >> 2] = 0;
                                                           HEAP32[$3_1 + 32 >> 2] = 0;
                                                           HEAP32[$3_1 + 36 >> 2] = 0;
                                                           HEAP32[$3_1 + 40 >> 2] = 0;
                                                           HEAP32[$3_1 + 44 >> 2] = 0;
                                                           HEAP32[$15_1 + 24 >> 2] = 0;
                                                           HEAP32[$15_1 + 28 >> 2] = 0;
                                                           HEAP32[$15_1 + 32 >> 2] = 0;
                                                           HEAP32[$15_1 + 36 >> 2] = 0;
                                                           HEAP32[$15_1 + 40 >> 2] = 0;
                                                           HEAP32[$15_1 + 44 >> 2] = 0;
                                                           HEAP32[$3_1 + 112 >> 2] = 0;
                                                           HEAP32[$3_1 + 116 >> 2] = 1074266112;
                                                           HEAP32[$15_1 + 112 >> 2] = 0;
                                                           HEAP32[$15_1 + 116 >> 2] = 1074266112;
                                                           $1_1 = HEAPF64[$3_1 + 64 >> 3];
                                                           HEAPF64[131995] = $1_1;
                                                           $26_1 = ($13_1 >>> 0) % 5 | 0;
                                                           if ($1_1 < 52.0) {
                                                            break block46
                                                           }
                                                           $24_1 = HEAPF64[($26_1 << 3) + 1048968 >> 3];
                                                           $25_1 = HEAPF64[$3_1 + 72 >> 3];
                                                           if (!($25_1 < 52.0 & $1_1 >= 52.0)) {
                                                            $5_1 = HEAPF64[132014];
                                                            $17_1 = HEAPF64[132013];
                                                            $7 = HEAPF64[132012];
                                                            $9_1 = HEAPF64[131998];
                                                            $6_1 = HEAPF64[131997];
                                                            $10_1 = HEAPF64[131996];
                                                            break block100;
                                                           }
                                                           $9_1 = HEAPF64[$15_1 + 16 >> 3];
                                                           $10_1 = HEAPF64[$15_1 >> 3];
                                                           $6_1 = HEAPF64[$15_1 + 8 >> 3];
                                                           block103 : {
                                                            if (!($6_1 > 4.0e4)) {
                                                             $4_1 = $6_1 > 1500.0;
                                                             if (($26_1 | 0) != 1) {
                                                              $8_1 = $4_1 ^ 1;
                                                              break block103;
                                                             }
                                                             if ($4_1) {
                                                              break block104
                                                             }
                                                             if ($3($10_1, $9_1) & 255) {
                                                              break block104
                                                             }
                                                             break block105;
                                                            }
                                                            $8_1 = 0;
                                                            if (($26_1 | 0) == 1) {
                                                             break block104
                                                            }
                                                           }
                                                           $4_1 = ($26_1 | 0) == 3;
                                                           block106 : {
                                                            switch ($26_1 - 2 | 0) {
                                                            case 1:
                                                             HEAP32[264020] = 0;
                                                             HEAP32[264021] = 0;
                                                             HEAP32[264018] = 0;
                                                             HEAP32[264019] = 1072693248;
                                                             HEAP32[264022] = 0;
                                                             HEAP32[264023] = 0;
                                                             $10_1 = -820.0;
                                                             $6_1 = -120.0;
                                                             $9_1 = 1340.0;
                                                             $4_1 = 1;
                                                             break block108;
                                                            case 0:
                                                             break block106;
                                                            default:
                                                             break block108;
                                                            };
                                                           }
                                                           $4_1 = 0;
                                                           if (!$8_1) {
                                                            break block108
                                                           }
                                                           if (!(Math_sqrt($10_1 * $10_1 + $9_1 * $9_1) > 700.0)) {
                                                            break block108
                                                           }
                                                           $6_1 = 0.0;
                                                           $9_1 = -20.0;
                                                           $2_1 = (+HEAPF32[532718] * .8249999999999886 + +HEAPF32[532719] * .17500000000001137) * .8249999999999886 + (+HEAPF32[533358] * .8249999999999886 + +HEAPF32[533359] * .17500000000001137) * .17500000000001137;
                                                           if (!($2_1 < 0.0)) {
                                                            $2_1 = $2_1 != $2_1 ? -120.0 : $2_1;
                                                            $6_1 = $2_1 > -120.0 ? $2_1 : -120.0;
                                                           }
                                                           $10_1 = -20.0;
                                                           break block108;
                                                          }
                                                          $10($0_1);
                                                          break block46;
                                                         }
                                                         $2_1 = HEAPF64[$3_1 + 136 >> 3];
                                                         $5_1 = HEAPF64[$3_1 + 88 >> 3];
                                                         block113 : {
                                                          block112 : {
                                                           if (!(($31_1 | 0) != 0 & HEAPF64[$3_1 + 104 >> 3] > 60.0)) {
                                                            $7 = HEAPF64[$3_1 + 128 >> 3];
                                                            if ($7 > 10.0) {
                                                             break block112
                                                            }
                                                            if (!($2_1 > 18.0)) {
                                                             break block42
                                                            }
                                                            HEAP32[$3_1 + 136 >> 2] = 0;
                                                            HEAP32[$3_1 + 140 >> 2] = 0;
                                                            if ($5_1 > 260.0) {
                                                             break block113
                                                            }
                                                            $9($0_1);
                                                            break block42;
                                                           }
                                                           HEAP8[$3_1 + 423 | 0] = 0;
                                                           HEAP32[$3_1 + 72 >> 2] = 0;
                                                           HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                           HEAP32[$3_1 + 64 >> 2] = 0;
                                                           HEAP32[$3_1 + 68 >> 2] = 0;
                                                           HEAP8[$3_1 + 416 | 0] = 11;
                                                           HEAP32[$3_1 + 248 >> 2] = 0;
                                                           HEAP32[$3_1 + 252 >> 2] = 0;
                                                           HEAP32[$3_1 + 144 >> 2] = 0;
                                                           HEAP32[$3_1 + 148 >> 2] = 1075052544;
                                                           if (HEAPU8[$3_1 + 422 | 0] != 8) {
                                                            break block42
                                                           }
                                                           HEAP8[$3_1 + 422 | 0] = 0;
                                                           break block42;
                                                          }
                                                          HEAP8[$3_1 + 416 | 0] = 4;
                                                          HEAP8[$3_1 + 423 | 0] = 0;
                                                          HEAP32[$3_1 + 72 >> 2] = 0;
                                                          HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                          HEAP32[$3_1 + 64 >> 2] = 0;
                                                          HEAP32[$3_1 + 68 >> 2] = 0;
                                                          HEAP32[$3_1 + 248 >> 2] = 0;
                                                          HEAP32[$3_1 + 252 >> 2] = 0;
                                                          HEAP8[$3_1 + 442 | 0] = 0;
                                                          HEAP8[$3_1 + 421 | 0] = 0;
                                                          HEAP8[$3_1 + 422 | 0] = 0;
                                                          HEAP8[$3_1 + 419 | 0] = 0;
                                                          HEAPF64[$3_1 + 120 >> 3] = HEAPU8[$3_1 + 427 | 0] ? 0.0 : $7;
                                                          break block42;
                                                         }
                                                         HEAP8[$3_1 + 423 | 0] = 0;
                                                         HEAP32[$3_1 + 72 >> 2] = 0;
                                                         HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                         HEAP32[$3_1 + 64 >> 2] = 0;
                                                         HEAP32[$3_1 + 68 >> 2] = 0;
                                                         HEAP8[$3_1 + 416 | 0] = 8;
                                                         HEAP32[$3_1 + 248 >> 2] = 0;
                                                         HEAP32[$3_1 + 252 >> 2] = 0;
                                                         break block42;
                                                        }
                                                        if (HEAPF64[$3_1 + 64 >> 3] > 2.0) {
                                                         if ($8($0_1, ($16_1 | 0) != 5 ? 30 : 28)) {
                                                          break block46
                                                         }
                                                         $10_1 = HEAPF64[$3_1 + 16 >> 3];
                                                         $6_1 = HEAPF64[$3_1 >> 3];
                                                         $18 = HEAPF64[$26_1 >> 3];
                                                         $9_1 = HEAPF64[$3_1 + 8 >> 3];
                                                        }
                                                        $14_1 = 9.0;
                                                        $4_1 = $18 > 0.0 ? $28_1 : $15_1;
                                                        $19_1 = HEAPF64[$4_1 >> 3] - $6_1;
                                                        $24_1 = HEAPF64[$4_1 + 8 >> 3] - $9_1;
                                                        $23 = HEAPF64[$4_1 + 16 >> 3] - $10_1;
                                                        $2_1 = Math_sqrt($19_1 * $19_1 + $24_1 * $24_1 + $23 * $23);
                                                        $5_1 = ($2_1 + -250.0) / 2250.0;
                                                        $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
                                                        $5_1 = Math_min($5_1 > 0.0 ? $5_1 : 0.0, 1.0);
                                                        $25_1 = $5_1 * $5_1 * (3.0 - ($5_1 + $5_1));
                                                        $5_1 = $2_1 * 9.0 * $25_1;
                                                        $7 = 0.0;
                                                        $17_1 = 1.0;
                                                        block116 : {
                                                         if (($16_1 | 0) != 5) {
                                                          $14_1 = 7.0;
                                                          $5_1 = $5_1 != $5_1 ? 60.0 : $5_1;
                                                          $20_1 = $5_1 > 60.0 ? $5_1 : 60.0;
                                                          break block116;
                                                         }
                                                         $5_1 = $5_1 != $5_1 ? 98.0 : $5_1;
                                                         $20_1 = $5_1 > 98.0 ? $5_1 : 98.0;
                                                        }
                                                        $5_1 = HEAPF64[$3_1 + 64 >> 3] / $14_1;
                                                        $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
                                                        $5_1 = Math_min($5_1 > 0.0 ? $5_1 : 0.0, 1.0);
                                                        $5_1 = $5_1 * $5_1 * (3.0 - ($5_1 + $5_1));
                                                        $5_1 = $5_1 != $5_1 ? .12 : $5_1;
                                                        $14_1 = $20_1 * ($5_1 > .12 ? $5_1 : .12);
                                                        $5_1 = 1.0;
                                                        block117 : {
                                                         if (($16_1 | 0) == 5) {
                                                          break block117
                                                         }
                                                         $5_1 = 1.0;
                                                         if (!(HEAPF64[$3_1 + 128 >> 3] > 0.0)) {
                                                          break block117
                                                         }
                                                         $5_1 = .45;
                                                        }
                                                        $5_1 = $14_1 * $5_1;
                                                        $18 = 0.0;
                                                        if ($2_1 > 1.0e-09) {
                                                         $18 = 1.0 / $2_1;
                                                         $17_1 = $23 * $18;
                                                         $7 = $24_1 * $18;
                                                         $18 = $19_1 * $18;
                                                        }
                                                        $14_1 = $5_1 * $17_1;
                                                        HEAPF64[$3_1 + 40 >> 3] = $14_1;
                                                        $19_1 = $5_1 * $7;
                                                        HEAPF64[$3_1 + 32 >> 3] = $19_1;
                                                        $24_1 = $5_1 * $18;
                                                        HEAPF64[$3_1 + 24 >> 3] = $24_1;
                                                        $20_1 = $2_1 - $1_1 * $5_1;
                                                        $4_1 = ($16_1 | 0) != 5;
                                                        $5_1 = $4_1 ? 2.5 : 3.0;
                                                        if (!($20_1 < $5_1)) {
                                                         $2_1 = $10_1 + $1_1 * $14_1;
                                                         HEAPF64[$3_1 + 16 >> 3] = $2_1;
                                                         HEAPF64[$3_1 + 8 >> 3] = $9_1 + $1_1 * $19_1;
                                                         $5_1 = $6_1 + $1_1 * $24_1;
                                                         HEAPF64[$3_1 >> 3] = $5_1;
                                                         $2_1 = $2($5_1, $2_1) + .3;
                                                         if ($2_1 > HEAPF64[$3_1 + 8 >> 3]) {
                                                          HEAPF64[$3_1 + 8 >> 3] = $2_1
                                                         }
                                                         HEAP8[$3_1 + 425 | 0] = 0;
                                                         HEAP8[$3_1 + 426 | 0] = 1;
                                                         $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                         if (!($25_1 > 0.0)) {
                                                          if (($16_1 | 0) == 5) {
                                                           break block122
                                                          }
                                                          if ($2_1 > 30.0) {
                                                           break block123
                                                          }
                                                          if (!$31_1) {
                                                           break block46
                                                          }
                                                          break block124;
                                                         }
                                                         if (!($2_1 > 200.0)) {
                                                          break block125
                                                         }
                                                         break block123;
                                                        }
                                                        HEAPF64[$3_1 + 40 >> 3] = $17_1 * 6.0;
                                                        HEAPF64[$3_1 + 32 >> 3] = $7 * 6.0;
                                                        HEAPF64[$3_1 + 24 >> 3] = $18 * 6.0;
                                                        $2_1 = $2_1 - $5_1;
                                                        $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                                        $2_1 = $2_1 > 0.0 ? $2_1 : 0.0;
                                                        HEAPF64[$3_1 + 16 >> 3] = $10_1 + $2_1 * $17_1;
                                                        HEAPF64[$3_1 + 8 >> 3] = $9_1 + $2_1 * $7;
                                                        HEAPF64[$3_1 >> 3] = $6_1 + $2_1 * $18;
                                                        if ($4_1) {
                                                         break block126
                                                        }
                                                        HEAP8[$3_1 + 423 | 0] = 0;
                                                        HEAP32[$3_1 + 72 >> 2] = 0;
                                                        HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                        HEAP32[$3_1 + 64 >> 2] = 0;
                                                        HEAP32[$3_1 + 68 >> 2] = 0;
                                                        HEAP8[$3_1 + 416 | 0] = 6;
                                                        HEAP32[$3_1 + 248 >> 2] = 0;
                                                        HEAP32[$3_1 + 252 >> 2] = 0;
                                                        break block46;
                                                       }
                                                       $16_1 = HEAPU8[$3_1 + 418 | 0];
                                                       block128 : {
                                                        if ($16_1 >>> 0 > 3) {
                                                         $23 = 1.6;
                                                         $25_1 = 56.0;
                                                         $20_1 = 25.0;
                                                         $2_1 = 8.5;
                                                         break block128;
                                                        }
                                                        $4_1 = $16_1 << 3;
                                                        $23 = HEAPF64[$4_1 + 1052792 >> 3];
                                                        $25_1 = HEAPF64[$4_1 + 1052760 >> 3];
                                                        $20_1 = HEAPF64[$4_1 + 1052696 >> 3];
                                                        $2_1 = HEAPF64[$4_1 + 1052728 >> 3];
                                                       }
                                                       if ($2_1 > HEAPF64[$3_1 + 64 >> 3]) {
                                                        $14($0_1, .5)
                                                       }
                                                       $5_1 = 0.0;
                                                       $18 = 1.0;
                                                       $14_1 = 0.0;
                                                       $19_1 = 0.0;
                                                       $4_1 = HEAPF64[$26_1 >> 3] > 0.0 ? $28_1 : $15_1;
                                                       $9_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                       $10_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                       $17_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                       $6_1 = Math_sqrt($9_1 * $9_1 + $10_1 * $10_1 + $17_1 * $17_1);
                                                       if ($6_1 > 1.0e-09) {
                                                        $7 = 1.0 / $6_1;
                                                        $18 = $17_1 * $7;
                                                        $19_1 = $9_1 * $7;
                                                        $14_1 = $10_1 * $7;
                                                       }
                                                       $7 = HEAPF64[$3_1 + 64 >> 3];
                                                       if ($7 < $2_1 + 1.0) {
                                                        $5_1 = ($6_1 + -1.75) * 15.0;
                                                        $5_1 = $5_1 != $5_1 ? -2.0 : $5_1;
                                                        $5_1 = Math_min($5_1 > -2.0 ? $5_1 : -2.0, 36.0);
                                                       }
                                                       $24_1 = HEAPF64[$3_1 + 40 >> 3];
                                                       HEAPF64[$3_1 + 40 >> 3] = $24_1 + ($18 * $5_1 - $24_1) * .5;
                                                       $18 = HEAPF64[$3_1 + 32 >> 3];
                                                       HEAPF64[$3_1 + 32 >> 3] = $18 + ($14_1 * $5_1 - $18) * .5;
                                                       $18 = HEAPF64[$3_1 + 24 >> 3];
                                                       HEAPF64[$3_1 + 24 >> 3] = $18 + ($19_1 * $5_1 - $18) * .5;
                                                       if (HEAPU8[$3_1 + 425 | 0] == 1) {
                                                        HEAP32[$3_1 + 32 >> 2] = 0;
                                                        HEAP32[$3_1 + 36 >> 2] = 0;
                                                       }
                                                       $5_1 = HEAPF64[$3_1 + 72 >> 3];
                                                       $18 = $2_1 + -3.0;
                                                       block133 : {
                                                        if (!($5_1 < $18)) {
                                                         break block133
                                                        }
                                                        if (!($7 >= $18)) {
                                                         break block133
                                                        }
                                                        block135 : {
                                                         if (!($6_1 > 1.0e-09)) {
                                                          $18 = 0.0;
                                                          $14_1 = 1.0;
                                                          $19_1 = 0.0;
                                                          break block135;
                                                         }
                                                         $19_1 = 1.0 / $6_1;
                                                         $14_1 = $17_1 * $19_1;
                                                         $18 = $10_1 * $19_1;
                                                         $19_1 = $9_1 * $19_1;
                                                        }
                                                        $22_1 = HEAP32[264626];
                                                        if ($22_1 >>> 0 > 63) {
                                                         break block133
                                                        }
                                                        $4_1 = Math_imul($22_1, 80);
                                                        HEAP32[$4_1 + 1058520 >> 2] = $21_1;
                                                        HEAP32[$4_1 + 1058516 >> 2] = $0_1;
                                                        HEAP32[$4_1 + 1058512 >> 2] = 1;
                                                        $11_1 = HEAP32[$3_1 + 4 >> 2];
                                                        HEAP32[$4_1 + 1058528 >> 2] = HEAP32[$3_1 >> 2];
                                                        HEAP32[$4_1 + 1058532 >> 2] = $11_1;
                                                        $13_1 = HEAP32[$3_1 + 12 >> 2];
                                                        HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                        HEAP32[$4_1 + 1058540 >> 2] = $13_1;
                                                        $11_1 = HEAP32[$3_1 + 20 >> 2];
                                                        HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                        HEAP32[$4_1 + 1058548 >> 2] = $11_1;
                                                        HEAPF64[$4_1 + 1058584 >> 3] = $16_1 >>> 0;
                                                        HEAPF64[$4_1 + 1058576 >> 3] = $23;
                                                        HEAPF64[$4_1 + 1058568 >> 3] = $14_1;
                                                        HEAPF64[$4_1 + 1058560 >> 3] = $18;
                                                        HEAPF64[$4_1 + 1058552 >> 3] = $19_1;
                                                        HEAP32[264626] = $22_1 + 1;
                                                        $22_1 = HEAP32[264001] + 1 | 0;
                                                        HEAP32[$4_1 + 1058524 >> 2] = $22_1;
                                                        HEAP32[264001] = $22_1;
                                                       }
                                                       if (!($2_1 <= $7 & $2_1 > $5_1)) {
                                                        if (!($2_1 < $7)) {
                                                         break block138
                                                        }
                                                        if (!($2_1 + 3.0 > $7)) {
                                                         break block138
                                                        }
                                                        if (HEAPU8[$3_1 + 423 | 0]) {
                                                         break block138
                                                        }
                                                       }
                                                       $4_1 = $25($0_1, 3.5) & 255;
                                                       if (!$4_1) {
                                                        break block138
                                                       }
                                                       HEAP8[$3_1 + 423 | 0] = 1;
                                                       $5_1 = 1.0;
                                                       $7 = 0.0;
                                                       $18 = 0.0;
                                                       if ($6_1 > 1.0e-09) {
                                                        $7 = 1.0 / $6_1;
                                                        $5_1 = $17_1 * $7;
                                                        $18 = $10_1 * $7;
                                                        $7 = $9_1 * $7;
                                                       }
                                                       HEAPF64[$12_1 + 40 >> 3] = $5_1;
                                                       HEAPF64[$12_1 + 32 >> 3] = $18;
                                                       HEAPF64[$12_1 + 24 >> 3] = $7;
                                                       $6_1 = HEAPF64[$3_1 + 16 >> 3];
                                                       HEAPF64[$12_1 + 64 >> 3] = $6_1 + (HEAPF64[$15_1 + 16 >> 3] - $6_1) * .62 + 0.0;
                                                       $6_1 = HEAPF64[$3_1 + 8 >> 3];
                                                       HEAPF64[$12_1 + 56 >> 3] = (($16_1 | 0) == 3 ? .95 : 1.45) + ($6_1 + (HEAPF64[$15_1 + 8 >> 3] - $6_1) * .62);
                                                       $6_1 = HEAPF64[$3_1 >> 3];
                                                       HEAPF64[$12_1 + 48 >> 3] = $6_1 + (HEAPF64[$15_1 >> 3] - $6_1) * .62 + 0.0;
                                                       block142 : {
                                                        switch ($4_1 - 2 | 0) {
                                                        case 1:
                                                         $22($21_1, $0_1, $12_1 + 48 | 0, $12_1 + 24 | 0);
                                                         break block138;
                                                        case 0:
                                                         HEAPF64[$15_1 + 40 >> 3] = $5_1 * 7.0;
                                                         HEAPF64[$15_1 + 32 >> 3] = $18 * 7.0;
                                                         HEAPF64[$15_1 + 24 >> 3] = $7 * 7.0;
                                                         $8_1 = ($16_1 | 0) == 4;
                                                         $6_1 = HEAPF64[$15_1 + 104 >> 3] - ($8_1 ? 150.0 : 72.0);
                                                         HEAPF64[$15_1 + 104 >> 3] = $6_1;
                                                         $22_1 = HEAP32[264626];
                                                         if ($22_1 >>> 0 < 64) {
                                                          break block143
                                                         }
                                                         break block144;
                                                        default:
                                                         break block142;
                                                        };
                                                       }
                                                       block145 : {
                                                        if (HEAPU8[$15_1 + 417 | 0] != 1) {
                                                         break block145
                                                        }
                                                        if ((HEAPU8[$15_1 + 416 | 0] - 4 & 255) >>> 0 > 2) {
                                                         break block145
                                                        }
                                                        if (!($25_1 < HEAPF64[$15_1 + 80 >> 3])) {
                                                         break block145
                                                        }
                                                        $15($0_1, $21_1, $25_1 * .8);
                                                        $8_1 = HEAP32[264626];
                                                        if ($8_1 >>> 0 >= 64) {
                                                         break block146
                                                        }
                                                        $4_1 = Math_imul($8_1, 80);
                                                        HEAP32[$4_1 + 1058520 >> 2] = $21_1;
                                                        HEAP32[$4_1 + 1058516 >> 2] = $0_1;
                                                        HEAP32[$4_1 + 1058512 >> 2] = 34;
                                                        $13_1 = HEAP32[$12_1 + 52 >> 2];
                                                        HEAP32[$4_1 + 1058528 >> 2] = HEAP32[$12_1 + 48 >> 2];
                                                        HEAP32[$4_1 + 1058532 >> 2] = $13_1;
                                                        $11_1 = HEAP32[$12_1 + 60 >> 2];
                                                        HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$12_1 + 56 >> 2];
                                                        HEAP32[$4_1 + 1058540 >> 2] = $11_1;
                                                        $13_1 = HEAP32[$12_1 + 68 >> 2];
                                                        HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$12_1 + 64 >> 2];
                                                        HEAP32[$4_1 + 1058548 >> 2] = $13_1;
                                                        $11_1 = HEAP32[$12_1 + 28 >> 2];
                                                        HEAP32[$4_1 + 1058552 >> 2] = HEAP32[$12_1 + 24 >> 2];
                                                        HEAP32[$4_1 + 1058556 >> 2] = $11_1;
                                                        $13_1 = HEAP32[$12_1 + 36 >> 2];
                                                        HEAP32[$4_1 + 1058560 >> 2] = HEAP32[$12_1 + 32 >> 2];
                                                        HEAP32[$4_1 + 1058564 >> 2] = $13_1;
                                                        $11_1 = HEAP32[$12_1 + 44 >> 2];
                                                        HEAP32[$4_1 + 1058568 >> 2] = HEAP32[$12_1 + 40 >> 2];
                                                        HEAP32[$4_1 + 1058572 >> 2] = $11_1;
                                                        $21_1 = HEAP32[264001] + 1 | 0;
                                                        HEAP32[$4_1 + 1058524 >> 2] = $21_1;
                                                        HEAP32[264001] = $21_1;
                                                        HEAPF64[$4_1 + 1058584 >> 3] = $16_1 >>> 0;
                                                        HEAPF64[$4_1 + 1058576 >> 3] = $23;
                                                        HEAP32[264626] = $8_1 + 1;
                                                        break block146;
                                                       }
                                                       HEAP32[$15_1 + 264 >> 2] = 0;
                                                       HEAP32[$15_1 + 268 >> 2] = 0;
                                                       if (($16_1 | 0) == 4) {
                                                        HEAP32[$12_1 + 200 >> 2] = 0;
                                                        HEAP32[$12_1 + 204 >> 2] = 1072693248;
                                                        HEAP32[$12_1 + 192 >> 2] = -1374389535;
                                                        HEAP32[$12_1 + 196 >> 2] = 1072357703;
                                                        HEAP32[$12_1 + 184 >> 2] = 1546188227;
                                                        HEAP32[$12_1 + 188 >> 2] = 1072022159;
                                                        HEAP32[$12_1 + 176 >> 2] = -1717986918;
                                                        HEAP32[$12_1 + 180 >> 2] = 1071749529;
                                                        HEAP32[$12_1 + 168 >> 2] = -1717986918;
                                                        HEAP32[$12_1 + 172 >> 2] = 1071749529;
                                                        $13_1 = $12_1 + 168 | 0;
                                                        $6_1 = HEAPF64[$3_1 + 248 >> 3];
                                                        $4_1 = $6_1 >= 0.0;
                                                        $11_1 = ~~$6_1 >>> 0;
                                                        block149 : {
                                                         if ($6_1 < 4294967296.0 & $4_1) {
                                                          break block149
                                                         }
                                                         $11_1 = 0;
                                                        }
                                                        $4_1 = $6_1 > 4294967295.0 ? -1 : $4_1 ? $11_1 : 0;
                                                        $25_1 = $25_1 * HEAPF64[$13_1 + (($4_1 >>> 0 >= 4 ? 4 : $4_1) << 3) >> 3];
                                                       }
                                                       $15($0_1, $21_1, $25_1);
                                                       $27_1 = HEAPU8[$15_1 + 440 | 0] + 1 | 0;
                                                       HEAP8[$15_1 + 440 | 0] = $27_1;
                                                       $9_1 = +($16_1 >>> 0);
                                                       $6_1 = HEAPF64[$15_1 + 80 >> 3];
                                                       $22_1 = HEAP32[264626];
                                                       if ($22_1 >>> 0 < 64) {
                                                        break block150
                                                       }
                                                       break block151;
                                                      }
                                                      $5_1 = $2_1 + HEAPF64[$3_1 + 336 >> 3];
                                                      HEAPF64[$3_1 + 336 >> 3] = $5_1;
                                                      if (!($5_1 > 13.0)) {
                                                       break block66
                                                      }
                                                      HEAP8[$3_1 + 419 | 0] = 0;
                                                     }
                                                     $5_1 = $14_1 + $17_1 + $6_1 * $6_1;
                                                     $22_1 = $7 > 88.0 & HEAPF64[132016] >= 780.0;
                                                     $16_1 = 4;
                                                     block153 : {
                                                      if ($22_1) {
                                                       break block153
                                                      }
                                                      $16_1 = 3;
                                                      if ($7 > 54.0) {
                                                       break block153
                                                      }
                                                      $16_1 = $7 > 24.0 ? 2 : 1;
                                                     }
                                                     block155 : {
                                                      if (($16_1 | 0) == HEAPU8[$3_1 + 421 | 0]) {
                                                       break block155
                                                      }
                                                      HEAP8[$3_1 + 421 | 0] = $16_1;
                                                      $27_1 = HEAP32[264626];
                                                      if ($27_1 >>> 0 > 63) {
                                                       break block155
                                                      }
                                                      $4_1 = Math_imul($27_1, 80);
                                                      HEAP32[$4_1 + 1058520 >> 2] = $21_1;
                                                      HEAP32[$4_1 + 1058516 >> 2] = $0_1;
                                                      HEAP32[$4_1 + 1058512 >> 2] = 21;
                                                      $13_1 = HEAP32[$3_1 + 4 >> 2];
                                                      HEAP32[$4_1 + 1058528 >> 2] = HEAP32[$3_1 >> 2];
                                                      HEAP32[$4_1 + 1058532 >> 2] = $13_1;
                                                      $11_1 = HEAP32[$3_1 + 12 >> 2];
                                                      HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                      HEAP32[$4_1 + 1058540 >> 2] = $11_1;
                                                      $13_1 = HEAP32[$3_1 + 20 >> 2];
                                                      HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                      HEAP32[$4_1 + 1058548 >> 2] = $13_1;
                                                      HEAP32[$4_1 + 1058552 >> 2] = 0;
                                                      HEAP32[$4_1 + 1058556 >> 2] = 0;
                                                      HEAP32[$4_1 + 1058560 >> 2] = 0;
                                                      HEAP32[$4_1 + 1058564 >> 2] = 0;
                                                      HEAP32[$4_1 + 1058568 >> 2] = 0;
                                                      HEAP32[$4_1 + 1058572 >> 2] = 0;
                                                      HEAP32[$4_1 + 1058584 >> 2] = 0;
                                                      HEAP32[$4_1 + 1058588 >> 2] = 0;
                                                      HEAP32[264626] = $27_1 + 1;
                                                      $27_1 = HEAP32[264001] + 1 | 0;
                                                      HEAP32[$4_1 + 1058524 >> 2] = $27_1;
                                                      HEAP32[264001] = $27_1;
                                                      HEAPF64[$4_1 + 1058576 >> 3] = $22_1 ? 5.0 : +($16_1 >>> 0);
                                                     }
                                                     $5_1 = Math_sqrt($5_1);
                                                     $4_1 = HEAPU8[$3_1 + 427 | 0];
                                                     $16_1 = HEAPU8[$15_1 + 416 | 0];
                                                     block161 : {
                                                      block164 : {
                                                       block159 : {
                                                        block162 : {
                                                         block160 : {
                                                          block158 : {
                                                           block156 : {
                                                            $8_1 = $8_1 & 1;
                                                            if ($8_1) {
                                                             break block156
                                                            }
                                                            if (!($5_1 < 6.5)) {
                                                             break block156
                                                            }
                                                            if (!($7 >= 24.0)) {
                                                             break block156
                                                            }
                                                            if ($4_1 & 255) {
                                                             break block156
                                                            }
                                                            if (!(HEAPF64[$3_1 + 64 >> 3] < 200.0)) {
                                                             break block156
                                                            }
                                                            $4_1 = 1;
                                                            block157 : {
                                                             switch ($16_1 - 1 | 0) {
                                                             case 0:
                                                              break block157;
                                                             case 13:
                                                              break block159;
                                                             case 14:
                                                             case 15:
                                                              break block160;
                                                             default:
                                                              break block158;
                                                             };
                                                            }
                                                            $4_1 = HEAPF64[$15_1 + 112 >> 3] > 7.0;
                                                            break block160;
                                                           }
                                                           if (($16_1 | 0) != 14) {
                                                            break block158
                                                           }
                                                           if (!($4_1 & 255)) {
                                                            break block159
                                                           }
                                                           if ($8($0_1, 30)) {
                                                            break block161
                                                           }
                                                           if (!$31_1) {
                                                            break block162
                                                           }
                                                           break block163;
                                                          }
                                                          $4_1 = 0;
                                                         }
                                                         if ($8($0_1, 30)) {
                                                          break block161
                                                         }
                                                         if ($31_1) {
                                                          break block163
                                                         }
                                                         if ($4_1) {
                                                          break block42
                                                         }
                                                        }
                                                        if (!$8_1) {
                                                         break block164
                                                        }
                                                        if (!($7 > 110.0)) {
                                                         break block42
                                                        }
                                                        break block165;
                                                       }
                                                       $5_1 = $7 != $7 ? 100.0 : $7;
                                                       HEAPF64[$3_1 + 120 >> 3] = $5_1 < 100.0 ? $5_1 : 100.0;
                                                       $5_1 = $2_1 * 4.0 + HEAPF64[$3_1 + 88 >> 3];
                                                       $5_1 = $5_1 != $5_1 ? 1.0e3 : $5_1;
                                                       HEAPF64[$3_1 + 88 >> 3] = $5_1 < 1.0e3 ? $5_1 : 1.0e3;
                                                       $2_1 = $2_1 * .7 + HEAPF64[$3_1 + 96 >> 3];
                                                       $2_1 = $2_1 != $2_1 ? 1.0e3 : $2_1;
                                                       HEAPF64[$3_1 + 96 >> 3] = $2_1 < 1.0e3 ? $2_1 : 1.0e3;
                                                       if (HEAPU8[$3_1 + 422 | 0] == 1) {
                                                        HEAP8[$3_1 + 422 | 0] = 0;
                                                        $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                        $2_1 = $2_1 != $2_1 ? 3.0 : $2_1;
                                                        HEAPF64[$3_1 + 64 >> 3] = $2_1 < 3.0 ? $2_1 : 3.0;
                                                       }
                                                       if ($8($0_1, 30)) {
                                                        break block161
                                                       }
                                                       if ($8_1) {
                                                        break block42
                                                       }
                                                       if (!(HEAPF64[$3_1 + 64 >> 3] > 13.0)) {
                                                        break block42
                                                       }
                                                       HEAP32[$3_1 + 128 >> 2] = 0;
                                                       HEAP32[$3_1 + 132 >> 2] = 0;
                                                       $13($0_1);
                                                       break block42;
                                                      }
                                                      if (!($7 < 24.0)) {
                                                       break block165
                                                      }
                                                      if (HEAPU8[$3_1 + 442 | 0] != 1) {
                                                       break block165
                                                      }
                                                      HEAP32[$3_1 + 128 >> 2] = 0;
                                                      HEAP32[$3_1 + 132 >> 2] = 0;
                                                      if (!(HEAPF64[$3_1 + 64 >> 3] > 13.0)) {
                                                       break block42
                                                      }
                                                      $13($0_1);
                                                      break block42;
                                                     }
                                                     HEAP32[$3_1 + 128 >> 2] = 0;
                                                     HEAP32[$3_1 + 132 >> 2] = 0;
                                                     break block42;
                                                    }
                                                    HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .75;
                                                    HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .75;
                                                    HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .75;
                                                    if (!(HEAPF64[$3_1 + 64 >> 3] < 7.0)) {
                                                     break block167
                                                    }
                                                    $14($0_1, .6);
                                                    if ($8_1 >>> 0 <= 65535) {
                                                     break block167
                                                    }
                                                    $4_1 = $12($8_1) & 255;
                                                    if (!$4_1) {
                                                     break block167
                                                    }
                                                    HEAP8[$3_1 + 419 | 0] = $4_1;
                                                    break block167;
                                                   }
                                                   HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .9;
                                                   HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .9;
                                                   HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .9;
                                                  }
                                                  if (!(HEAPF64[$3_1 + 72 >> 3] < 5.0)) {
                                                   break block168
                                                  }
                                                  $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                  if (!($2_1 >= 5.0)) {
                                                   break block169
                                                  }
                                                  $28($12_1 + 168 | 0, $0_1);
                                                  $2_1 = 0.0;
                                                  $5_1 = 0.0;
                                                  $7 = 1.0;
                                                  $6_1 = HEAPF64[$12_1 + 168 >> 3];
                                                  $9_1 = HEAPF64[$12_1 + 176 >> 3];
                                                  $10_1 = HEAPF64[$12_1 + 184 >> 3];
                                                  $17_1 = Math_sqrt($6_1 * $6_1 + $9_1 * $9_1 + $10_1 * $10_1);
                                                  if ($17_1 > 1.0e-09) {
                                                   $2_1 = 1.0 / $17_1;
                                                   $7 = $10_1 * $2_1;
                                                   $5_1 = $9_1 * $2_1;
                                                   $2_1 = $6_1 * $2_1;
                                                  }
                                                  $9_1 = HEAPF64[$12_1 + 192 >> 3];
                                                  $4_1 = HEAPU8[$3_1 + 430 | 0];
                                                  $19($12_1 + 168 | 0, $0_1);
                                                  $8_1 = HEAP32[263957];
                                                  $8_1 = $8_1 << 13 ^ $8_1;
                                                  $8_1 = $8_1 >>> 17 ^ $8_1;
                                                  $8_1 = $8_1 << 5 ^ $8_1;
                                                  $16_1 = $8_1 << 13 ^ $8_1;
                                                  $16_1 = $16_1 >>> 17 ^ $16_1;
                                                  $16_1 = $16_1 << 5 ^ $16_1;
                                                  HEAP32[263957] = $16_1;
                                                  $10_1 = $4_1 ? -1.0 : 1.0;
                                                  $6_1 = $10_1 * .25;
                                                  $19_1 = HEAPF64[$12_1 + 208 >> 3];
                                                  $17_1 = $7 * 1.1 + $6_1 * $19_1 + (HEAPF64[$3_1 + 16 >> 3] + 0.0);
                                                  $24_1 = HEAPF64[$12_1 + 200 >> 3];
                                                  $18 = $5_1 * 1.1 + $6_1 * $24_1 + (HEAPF64[$3_1 + 8 >> 3] + 1.45);
                                                  $23 = HEAPF64[$12_1 + 192 >> 3];
                                                  $14_1 = $2_1 * 1.1 + $23 * $6_1 + (HEAPF64[$3_1 >> 3] + 0.0);
                                                  $22_1 = HEAPU8[$3_1 + 417 | 0];
                                                  if (!HEAPU8[1054344]) {
                                                   $4_1 = 1054288;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1054408]) {
                                                   $4_1 = 1054352;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1054472]) {
                                                   $4_1 = 1054416;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1054536]) {
                                                   $4_1 = 1054480;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1054600]) {
                                                   $4_1 = 1054544;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1054664]) {
                                                   $4_1 = 1054608;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1054728]) {
                                                   $4_1 = 1054672;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1054792]) {
                                                   $4_1 = 1054736;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1054856]) {
                                                   $4_1 = 1054800;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1054920]) {
                                                   $4_1 = 1054864;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1054984]) {
                                                   $4_1 = 1054928;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1055048]) {
                                                   $4_1 = 1054992;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1055112]) {
                                                   $4_1 = 1055056;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1055176]) {
                                                   $4_1 = 1055120;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1055240]) {
                                                   $4_1 = 1055184;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1055304]) {
                                                   $4_1 = 1055248;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1055368]) {
                                                   $4_1 = 1055312;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1055432]) {
                                                   $4_1 = 1055376;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1055496]) {
                                                   $4_1 = 1055440;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1055560]) {
                                                   $4_1 = 1055504;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1055624]) {
                                                   $4_1 = 1055568;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1055688]) {
                                                   $4_1 = 1055632;
                                                   break block172;
                                                  }
                                                  if (!HEAPU8[1055752]) {
                                                   $4_1 = 1055696;
                                                   break block172;
                                                  }
                                                  if (HEAPU8[1055816]) {
                                                   break block195
                                                  }
                                                  $4_1 = 1055760;
                                                  break block172;
                                                 }
                                                 HEAP8[$3_1 + 416 | 0] = 9;
                                                 HEAP32[$3_1 + 136 >> 2] = 0;
                                                 HEAP32[$3_1 + 140 >> 2] = 0;
                                                 HEAP8[$3_1 + 423 | 0] = 0;
                                                 HEAP32[$3_1 + 72 >> 2] = 0;
                                                 HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                 HEAP32[$3_1 + 64 >> 2] = 0;
                                                 HEAP32[$3_1 + 68 >> 2] = 0;
                                                 HEAP32[$3_1 + 248 >> 2] = 0;
                                                 HEAP32[$3_1 + 252 >> 2] = 0;
                                                 HEAPF64[$3_1 + 88 >> 3] = HEAPF64[$3_1 + 88 >> 3] + -260.0;
                                                 $28($12_1 + 168 | 0, $0_1);
                                                 $2_1 = HEAPF64[$12_1 + 168 >> 3];
                                                 $5_1 = HEAPF64[$12_1 + 176 >> 3];
                                                 $7 = HEAPF64[$12_1 + 184 >> 3];
                                                 $6_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $7 * $7);
                                                 block197 : {
                                                  if ($6_1 > 1.0e-09) {
                                                   HEAP32[$3_1 + 176 >> 2] = 0;
                                                   HEAP32[$3_1 + 180 >> 2] = 0;
                                                   $6_1 = 1.0 / $6_1;
                                                   $7 = $7 * $6_1;
                                                   HEAPF64[$3_1 + 168 >> 3] = $7;
                                                   $5_1 = $5_1 * $6_1;
                                                   HEAPF64[$3_1 + 160 >> 3] = $5_1;
                                                   $2_1 = $2_1 * $6_1;
                                                   HEAPF64[$3_1 + 152 >> 3] = $2_1;
                                                   if (HEAPU8[$3_1 + 417 | 0] != 2) {
                                                    break block197
                                                   }
                                                   break block42;
                                                  }
                                                  HEAP32[$3_1 + 160 >> 2] = 0;
                                                  HEAP32[$3_1 + 164 >> 2] = 0;
                                                  HEAP32[$3_1 + 152 >> 2] = 0;
                                                  HEAP32[$3_1 + 156 >> 2] = 0;
                                                  HEAP32[$3_1 + 176 >> 2] = 0;
                                                  HEAP32[$3_1 + 180 >> 2] = 0;
                                                  HEAP32[$3_1 + 168 >> 2] = 0;
                                                  HEAP32[$3_1 + 172 >> 2] = 1072693248;
                                                  if (HEAPU8[$3_1 + 417 | 0] == 2) {
                                                   break block42
                                                  }
                                                  $7 = 1.0;
                                                  $2_1 = 0.0;
                                                  $5_1 = 0.0;
                                                 }
                                                 $8_1 = HEAP32[264626];
                                                 if ($8_1 >>> 0 > 63) {
                                                  break block42
                                                 }
                                                 $4_1 = Math_imul($8_1, 80);
                                                 HEAP32[$4_1 + 1058520 >> 2] = $21_1;
                                                 HEAP32[$4_1 + 1058516 >> 2] = $0_1;
                                                 HEAP32[$4_1 + 1058512 >> 2] = 14;
                                                 $11_1 = HEAP32[$3_1 + 4 >> 2];
                                                 HEAP32[$4_1 + 1058528 >> 2] = HEAP32[$3_1 >> 2];
                                                 HEAP32[$4_1 + 1058532 >> 2] = $11_1;
                                                 $13_1 = HEAP32[$3_1 + 12 >> 2];
                                                 HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                 HEAP32[$4_1 + 1058540 >> 2] = $13_1;
                                                 $11_1 = HEAP32[$3_1 + 20 >> 2];
                                                 HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                 HEAP32[$4_1 + 1058548 >> 2] = $11_1;
                                                 HEAP32[$4_1 + 1058584 >> 2] = 0;
                                                 HEAP32[$4_1 + 1058588 >> 2] = 0;
                                                 HEAP32[$4_1 + 1058576 >> 2] = 0;
                                                 HEAP32[$4_1 + 1058580 >> 2] = 1072693248;
                                                 HEAPF64[$4_1 + 1058568 >> 3] = $7;
                                                 HEAPF64[$4_1 + 1058560 >> 3] = $5_1;
                                                 HEAPF64[$4_1 + 1058552 >> 3] = $2_1;
                                                 HEAP32[264626] = $8_1 + 1;
                                                 $8_1 = HEAP32[264001] + 1 | 0;
                                                 HEAP32[$4_1 + 1058524 >> 2] = $8_1;
                                                 HEAP32[264001] = $8_1;
                                                 break block42;
                                                }
                                                block198 : {
                                                 if (!(HEAPF64[$3_1 + 64 >> 3] > 22.0)) {
                                                  break block198
                                                 }
                                                 if (HEAPU8[1056e3]) {
                                                  break block198
                                                 }
                                                 if (!(HEAPU8[$3_1 + 422 | 0] & 12)) {
                                                  break block198
                                                 }
                                                 if ($8($0_1, 12)) {
                                                  break block46
                                                 }
                                                 $13_1 = HEAPU8[$3_1 + 417 | 0];
                                                }
                                                HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .8;
                                                HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .8;
                                                HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .8;
                                                if (($13_1 & 255) == 2) {
                                                 $13_1 = $8_1;
                                                 $16_1 = $0_1;
                                                 $8_1 = Math_imul($16_1, 456);
                                                 $4_1 = $8_1 + 1053376 | 0;
                                                 $22_1 = $16_1 ^ 1;
                                                 $21_1 = Math_imul($22_1, 456);
                                                 $27_1 = HEAPU8[$21_1 + 1053792 | 0];
                                                 $7 = HEAPF64[$21_1 + 1053488 >> 3];
                                                 $11_1 = $21_1 + 1053376 | 0;
                                                 $21_1 = HEAPF64[($22_1 << 3) + 1056008 >> 3] > 0.0 ? Math_imul($22_1, 24) + 1056024 | 0 : $11_1;
                                                 $5_1 = HEAPF64[$21_1 >> 3] - HEAPF64[$8_1 + 1053376 >> 3];
                                                 $6_1 = HEAPF64[$21_1 + 8 >> 3] - HEAPF64[$8_1 + 1053384 >> 3];
                                                 $17_1 = HEAPF64[$21_1 + 16 >> 3] - HEAPF64[$8_1 + 1053392 >> 3];
                                                 $10_1 = Math_sqrt($5_1 * $5_1 + $6_1 * $6_1 + $17_1 * $17_1);
                                                 if (!($10_1 < .4)) {
                                                  $2_1 = $101($5_1, $17_1);
                                                  $9_1 = HEAPF64[$4_1 + 48 >> 3];
                                                  $2_1 = $2_1 - $9_1;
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
                                                  HEAPF64[$4_1 + 48 >> 3] = $9_1 + $2_1 * .4;
                                                  $2_1 = $99($6_1 / $10_1);
                                                  $9_1 = HEAPF64[$4_1 + 56 >> 3];
                                                  HEAPF64[$4_1 + 56 >> 3] = $9_1 + ($2_1 - $9_1) * .4;
                                                 }
                                                 $2_1 = HEAPF64[$4_1 + 64 >> 3];
                                                 block311 : {
                                                  if (!($2_1 < 2.0)) {
                                                   break block311
                                                  }
                                                  block512 : {
                                                   if (!($10_1 > 1.0e-09)) {
                                                    $9_1 = 0.0;
                                                    $14_1 = 1.0;
                                                    $20_1 = 0.0;
                                                    break block512;
                                                   }
                                                   $20_1 = 1.0 / $10_1;
                                                   $14_1 = $17_1 * $20_1;
                                                   $9_1 = $6_1 * $20_1;
                                                   $20_1 = $5_1 * $20_1;
                                                  }
                                                  $21_1 = HEAP32[264626];
                                                  if ($21_1 >>> 0 > 63) {
                                                   break block311
                                                  }
                                                  $8_1 = Math_imul($21_1, 80);
                                                  HEAP32[$8_1 + 1058520 >> 2] = $22_1;
                                                  HEAP32[$8_1 + 1058516 >> 2] = $16_1;
                                                  HEAP32[$8_1 + 1058512 >> 2] = 32;
                                                  $22_1 = HEAP32[$4_1 + 4 >> 2];
                                                  HEAP32[$8_1 + 1058528 >> 2] = HEAP32[$4_1 >> 2];
                                                  HEAP32[$8_1 + 1058532 >> 2] = $22_1;
                                                  $16_1 = HEAP32[$4_1 + 12 >> 2];
                                                  HEAP32[$8_1 + 1058536 >> 2] = HEAP32[$4_1 + 8 >> 2];
                                                  HEAP32[$8_1 + 1058540 >> 2] = $16_1;
                                                  $22_1 = HEAP32[$4_1 + 20 >> 2];
                                                  HEAP32[$8_1 + 1058544 >> 2] = HEAP32[$4_1 + 16 >> 2];
                                                  HEAP32[$8_1 + 1058548 >> 2] = $22_1;
                                                  HEAP32[$8_1 + 1058584 >> 2] = 0;
                                                  HEAP32[$8_1 + 1058588 >> 2] = 0;
                                                  HEAP32[$8_1 + 1058576 >> 2] = 0;
                                                  HEAP32[$8_1 + 1058580 >> 2] = 1072693248;
                                                  HEAPF64[$8_1 + 1058568 >> 3] = $14_1;
                                                  HEAPF64[$8_1 + 1058560 >> 3] = $9_1;
                                                  HEAPF64[$8_1 + 1058552 >> 3] = $20_1;
                                                  HEAP32[264626] = $21_1 + 1;
                                                  $16_1 = HEAP32[264001] + 1 | 0;
                                                  HEAP32[$8_1 + 1058524 >> 2] = $16_1;
                                                  HEAP32[264001] = $16_1;
                                                 }
                                                 block1213 : {
                                                  block1114 : {
                                                   block7 : {
                                                    if (1 << $27_1 & 1852416 ? $27_1 >>> 0 <= 20 : 0) {
                                                     break block7
                                                    }
                                                    if (!($7 <= 0.0)) {
                                                     break block7
                                                    }
                                                    if (!($10_1 < 75.0)) {
                                                     break block7
                                                    }
                                                    $7 = 1.0;
                                                    $2_1 = $2_1 / 14.0;
                                                    $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                                    $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                                                    $20_1 = (($27_1 | 0) == 11 ? .25 : 1.0) * (($10_1 * .85 + 12.0) * ($2_1 * $2_1 * (3.0 - ($2_1 + $2_1))));
                                                    $9_1 = 0.0;
                                                    $14_1 = 0.0;
                                                    if ($10_1 > 1.0e-09) {
                                                     $2_1 = 1.0 / $10_1;
                                                     $7 = $17_1 * $2_1;
                                                     $14_1 = $6_1 * $2_1;
                                                     $9_1 = $5_1 * $2_1;
                                                    }
                                                    $2_1 = $10_1 + -2.2;
                                                    $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                                    $2_1 = $2_1 > 0.0 ? $2_1 : 0.0;
                                                    $5_1 = $1_1 * $20_1;
                                                    $5_1 = $5_1 != $5_1 ? $2_1 : $5_1;
                                                    $2_1 = $2_1 > $5_1 ? $5_1 : $2_1;
                                                    $5_1 = HEAPF64[$11_1 + 16 >> 3] - $2_1 * $7;
                                                    HEAPF64[$11_1 + 16 >> 3] = $5_1;
                                                    HEAPF64[$11_1 + 8 >> 3] = HEAPF64[$11_1 + 8 >> 3] - $2_1 * $14_1;
                                                    $6_1 = HEAPF64[$11_1 >> 3] - $2_1 * $9_1;
                                                    HEAPF64[$11_1 >> 3] = $6_1;
                                                    $5_1 = $2($6_1, $5_1);
                                                    if ($5_1 > HEAPF64[$11_1 + 8 >> 3]) {
                                                     HEAPF64[$11_1 + 8 >> 3] = $5_1
                                                    }
                                                    if ($2_1 > .02) {
                                                     HEAPF64[$11_1 + 40 >> 3] = $7 * -8.0;
                                                     HEAPF64[$11_1 + 32 >> 3] = $14_1 * -8.0;
                                                     HEAPF64[$11_1 + 24 >> 3] = $9_1 * -8.0;
                                                    }
                                                    $2_1 = HEAPF64[$4_1 + 64 >> 3];
                                                    if (!($10_1 < 3.4)) {
                                                     break block7
                                                    }
                                                    if (($27_1 | 0) == 11) {
                                                     break block7
                                                    }
                                                    if ($2_1 > 8.0) {
                                                     break block1114
                                                    }
                                                   }
                                                   if (!($2_1 > 66.0)) {
                                                    break block1213
                                                   }
                                                   if (HEAPF64[$4_1 + 8 >> 3] - $2(HEAPF64[$4_1 >> 3], HEAPF64[$4_1 + 16 >> 3]) > 4.0) {
                                                    HEAP8[$4_1 + 436 | 0] = 1
                                                   }
                                                   HEAP8[$4_1 + 423 | 0] = 0;
                                                   HEAP32[$4_1 + 72 >> 2] = 0;
                                                   HEAP32[$4_1 + 76 >> 2] = -1074790400;
                                                   HEAP32[$4_1 + 64 >> 2] = 0;
                                                   HEAP32[$4_1 + 68 >> 2] = 0;
                                                   HEAP8[$4_1 + 416 | 0] = 1;
                                                   HEAP32[$4_1 + 248 >> 2] = 0;
                                                   HEAP32[$4_1 + 252 >> 2] = 0;
                                                   break block42;
                                                  }
                                                  HEAP8[$4_1 + 421 | 0] = 2;
                                                  HEAP8[$4_1 + 416 | 0] = 6;
                                                  HEAP32[$4_1 + 136 >> 2] = 0;
                                                  HEAP32[$4_1 + 140 >> 2] = 0;
                                                  $2_1 = +($13_1 << 8 >> 24) / 127.0;
                                                  $5_1 = +($13_1 >> 24) / 127.0;
                                                  $8_1 = 0;
                                                  block1415 : {
                                                   if ($2_1 * $2_1 + $5_1 * $5_1 < .16) {
                                                    break block1415
                                                   }
                                                   if (!(Math_abs($5_1) >= Math_abs($2_1))) {
                                                    $8_1 = $2_1 < 0.0 ? 3 : 4;
                                                    break block1415;
                                                   }
                                                   $8_1 = $5_1 > 0.0 ? 1 : 2;
                                                  }
                                                  HEAP8[$4_1 + 419 | 0] = $8_1;
                                                  HEAP8[$4_1 + 423 | 0] = 0;
                                                  HEAP32[$4_1 + 72 >> 2] = 0;
                                                  HEAP32[$4_1 + 76 >> 2] = -1074790400;
                                                  HEAP32[$4_1 + 248 >> 2] = 0;
                                                  HEAP32[$4_1 + 252 >> 2] = 0;
                                                  HEAP32[$4_1 + 64 >> 2] = 0;
                                                  HEAP32[$4_1 + 68 >> 2] = 1073741824;
                                                  $4_1 = HEAPU8[$11_1 + 416 | 0];
                                                  if ($4_1 >>> 0 > 8) {
                                                   break block1213
                                                  }
                                                  if (!(1 << $4_1 & 274)) {
                                                   break block1213
                                                  }
                                                  HEAP8[$11_1 + 423 | 0] = 0;
                                                  HEAP32[$11_1 + 72 >> 2] = 0;
                                                  HEAP32[$11_1 + 76 >> 2] = -1074790400;
                                                  HEAP32[$11_1 + 64 >> 2] = 0;
                                                  HEAP32[$11_1 + 68 >> 2] = 0;
                                                  HEAP8[$11_1 + 416 | 0] = 13;
                                                  HEAP32[$11_1 + 248 >> 2] = 0;
                                                  HEAP32[$11_1 + 252 >> 2] = 0;
                                                  HEAP8[$11_1 + 418 | 0] = 3;
                                                  HEAP32[$11_1 + 144 >> 2] = 0;
                                                  HEAP32[$11_1 + 148 >> 2] = 1077542912;
                                                 }
                                                 break block42;
                                                }
                                                $7 = HEAPF64[$3_1 + 8 >> 3];
                                                $6_1 = HEAPF64[$15_1 + 8 >> 3] + 1.1;
                                                HEAPF64[$12_1 + 128 >> 3] = $6_1;
                                                $5_1 = HEAPF64[$3_1 >> 3];
                                                $9_1 = HEAPF64[$15_1 >> 3] + 0.0;
                                                HEAPF64[$12_1 + 120 >> 3] = $9_1;
                                                $24_1 = HEAPF64[$3_1 + 16 >> 3];
                                                $23 = HEAPF64[$15_1 + 16 >> 3] + 0.0;
                                                HEAPF64[$12_1 + 136 >> 3] = $23;
                                                $14_1 = 1.0;
                                                $10_1 = 0.0;
                                                $17_1 = 0.0;
                                                $19_1 = 1.0;
                                                $25_1 = $5_1 + 0.0;
                                                $5_1 = $9_1 - $25_1;
                                                $20_1 = $7 + 1.35;
                                                $7 = $6_1 - $20_1;
                                                $29 = $24_1 + 0.0;
                                                $6_1 = $23 - $29;
                                                $9_1 = Math_sqrt($5_1 * $5_1 + $7 * $7 + $6_1 * $6_1);
                                                if ($9_1 > 1.0e-09) {
                                                 $9_1 = 1.0 / $9_1;
                                                 $19_1 = $6_1 * $9_1;
                                                 $17_1 = $7 * $9_1;
                                                 $10_1 = $5_1 * $9_1;
                                                }
                                                $8_1 = $3_1 + 152 | 0;
                                                $24_1 = 0.0;
                                                $23 = HEAPF64[$3_1 + 152 >> 3];
                                                $9_1 = $2_1 != $2_1 ? 1.0 : $2_1;
                                                $9_1 = ($9_1 < 1.0 ? $9_1 : 1.0) * .05;
                                                $10_1 = $23 + $9_1 * ($10_1 - $23);
                                                $23 = HEAPF64[$3_1 + 160 >> 3];
                                                $17_1 = $23 + $9_1 * ($17_1 - $23);
                                                $23 = HEAPF64[$3_1 + 168 >> 3];
                                                $9_1 = $23 + $9_1 * ($19_1 - $23);
                                                $19_1 = Math_sqrt($10_1 * $10_1 + $17_1 * $17_1 + $9_1 * $9_1);
                                                if ($19_1 > 1.0e-09) {
                                                 $18 = 1.0 / $19_1;
                                                 $14_1 = $9_1 * $18;
                                                 $24_1 = $17_1 * $18;
                                                 $9_1 = $10_1 * $18;
                                                } else {
                                                 $9_1 = 0.0
                                                }
                                                HEAPF64[$3_1 + 152 >> 3] = $9_1;
                                                HEAPF64[$3_1 + 168 >> 3] = $14_1;
                                                HEAPF64[$3_1 + 160 >> 3] = $24_1;
                                                $14_1 = HEAPF64[$3_1 + 64 >> 3];
                                                $9_1 = HEAPF64[$3_1 + 176 >> 3] + $1_1 * 900.0 * ($14_1 * .12 + 1.0);
                                                $9_1 = $9_1 != $9_1 ? 6.0e3 : $9_1;
                                                $24_1 = $9_1 < 6.0e3 ? $9_1 : 6.0e3;
                                                HEAPF64[$3_1 + 176 >> 3] = $24_1;
                                                $13_1 = HEAP32[$8_1 + 4 >> 2];
                                                HEAP32[$12_1 + 144 >> 2] = HEAP32[$8_1 >> 2];
                                                HEAP32[$12_1 + 148 >> 2] = $13_1;
                                                $11_1 = HEAP32[$8_1 + 20 >> 2];
                                                HEAP32[$12_1 + 160 >> 2] = HEAP32[$8_1 + 16 >> 2];
                                                HEAP32[$12_1 + 164 >> 2] = $11_1;
                                                $13_1 = HEAP32[$8_1 + 12 >> 2];
                                                HEAP32[$12_1 + 152 >> 2] = HEAP32[$8_1 + 8 >> 2];
                                                HEAP32[$12_1 + 156 >> 2] = $13_1;
                                                $10_1 = HEAPF64[$12_1 + 144 >> 3];
                                                $17_1 = HEAPF64[$12_1 + 160 >> 3];
                                                (wasm2js_i32$0 = $3_1, wasm2js_f64$0 = $101($10_1, $17_1)), HEAPF64[wasm2js_i32$0 + 48 >> 3] = wasm2js_f64$0;
                                                $18 = HEAPF64[$12_1 + 152 >> 3];
                                                (wasm2js_i32$0 = $3_1, wasm2js_f64$0 = $99($18)), HEAPF64[wasm2js_i32$0 + 56 >> 3] = wasm2js_f64$0;
                                                $9_1 = $6_1 * $17_1 + ($5_1 * $10_1 + $7 * $18);
                                                $19_1 = $6_1 - $17_1 * $9_1;
                                                $23 = $19_1 * $19_1;
                                                $19_1 = $5_1 - $10_1 * $9_1;
                                                $30 = $19_1 * $19_1;
                                                $19_1 = $7 - $18 * $9_1;
                                                $19_1 = Math_sqrt($23 + ($30 + $19_1 * $19_1));
                                                $16_1 = HEAPU8[1056e3];
                                                $22_1 = HEAPU8[$15_1 + 417 | 0];
                                                $30 = HEAPF64[$15_1 + 400 >> 3];
                                                $23 = HEAPF64[$15_1 + 112 >> 3];
                                                block206 : {
                                                 block204 : {
                                                  block205 : {
                                                   block203 : {
                                                    $27_1 = HEAPU8[$15_1 + 416 | 0];
                                                    block202 : {
                                                     if (($27_1 | 0) != 9) {
                                                      break block202
                                                     }
                                                     if (($22_1 & 255) == 2) {
                                                      break block202
                                                     }
                                                     if (!($16_1 & 255)) {
                                                      break block203
                                                     }
                                                    }
                                                    if (($16_1 & 255) != 1) {
                                                     break block204
                                                    }
                                                    $9_1 = HEAPF64[131999];
                                                    break block205;
                                                   }
                                                   if (!($9_1 < $24_1)) {
                                                    break block204
                                                   }
                                                   if (!($19_1 < 3.0)) {
                                                    break block204
                                                   }
                                                   HEAP32[264034] = 0;
                                                   HEAP32[264035] = 0;
                                                   HEAP8[1056e3] = 1;
                                                   $9_1 = 0.0;
                                                   $22_1 = HEAP32[264626];
                                                   if ($22_1 >>> 0 > 63) {
                                                    break block205
                                                   }
                                                   $16_1 = Math_imul($22_1, 80);
                                                   HEAP32[$16_1 + 1058520 >> 2] = $21_1;
                                                   HEAP32[$16_1 + 1058516 >> 2] = $0_1;
                                                   HEAP32[$16_1 + 1058512 >> 2] = 29;
                                                   $11_1 = HEAP32[$8_1 + 4 >> 2];
                                                   $13_1 = $16_1;
                                                   HEAP32[$13_1 + 1058552 >> 2] = HEAP32[$8_1 >> 2];
                                                   HEAP32[$13_1 + 1058556 >> 2] = $11_1;
                                                   $13_1 = HEAP32[$8_1 + 12 >> 2];
                                                   HEAP32[$16_1 + 1058560 >> 2] = HEAP32[$8_1 + 8 >> 2];
                                                   HEAP32[$16_1 + 1058564 >> 2] = $13_1;
                                                   $11_1 = HEAP32[$8_1 + 20 >> 2];
                                                   HEAP32[$16_1 + 1058568 >> 2] = HEAP32[$8_1 + 16 >> 2];
                                                   HEAP32[$16_1 + 1058572 >> 2] = $11_1;
                                                   HEAP32[$16_1 + 1058584 >> 2] = 0;
                                                   HEAP32[$16_1 + 1058588 >> 2] = 0;
                                                   HEAP32[$16_1 + 1058576 >> 2] = 0;
                                                   HEAP32[$16_1 + 1058580 >> 2] = 1072693248;
                                                   HEAP32[264626] = $22_1 + 1;
                                                   HEAPF64[$16_1 + 1058544 >> 3] = $29 + $6_1 * .5;
                                                   HEAPF64[$16_1 + 1058536 >> 3] = $20_1 + $7 * .5;
                                                   HEAPF64[$16_1 + 1058528 >> 3] = $25_1 + $5_1 * .5;
                                                   $8_1 = HEAP32[264001] + 1 | 0;
                                                   HEAP32[$16_1 + 1058524 >> 2] = $8_1;
                                                   HEAP32[264001] = $8_1;
                                                  }
                                                  $2_1 = $14_1 != $14_1 ? 20.0 : $14_1;
                                                  $2_1 = $2_1 < 20.0 ? $2_1 : 20.0;
                                                  HEAPF64[$3_1 + 64 >> 3] = $2_1;
                                                  $5_1 = $4_1 & 3 ? .075 : 0.0;
                                                  HEAPF64[131999] = ($0_1 ? -$5_1 : $5_1) + $9_1;
                                                  break block206;
                                                 }
                                                 block207 : {
                                                  if (!($23 <= 0.0)) {
                                                   break block207
                                                  }
                                                  if (!($9_1 > 0.0) | (!($9_1 < $24_1) | !($19_1 < 2.6))) {
                                                   break block207
                                                  }
                                                  if (1 << $27_1 & 1327104 ? $27_1 >>> 0 <= 20 : 0) {
                                                   break block207
                                                  }
                                                  if (!(($27_1 | 0) == 11 & $30 <= 0.0)) {
                                                   $15($0_1, $21_1, $2_1 * 2.9);
                                                   block211 : {
                                                    if (($27_1 | 0) == 13) {
                                                     break block211
                                                    }
                                                    HEAP8[$15_1 + 423 | 0] = 0;
                                                    HEAP32[$15_1 + 72 >> 2] = 0;
                                                    HEAP32[$15_1 + 76 >> 2] = -1074790400;
                                                    HEAP8[$15_1 + 416 | 0] = 13;
                                                    HEAP8[$15_1 + 418 | 0] = 3;
                                                    HEAP32[$15_1 + 248 >> 2] = 0;
                                                    HEAP32[$15_1 + 252 >> 2] = 0;
                                                    $8_1 = HEAP32[264626];
                                                    if ($8_1 >>> 0 > 63) {
                                                     break block211
                                                    }
                                                    $4_1 = Math_imul($8_1, 80);
                                                    HEAP32[$4_1 + 1058520 >> 2] = $21_1;
                                                    HEAP32[$4_1 + 1058516 >> 2] = $0_1;
                                                    HEAP32[$4_1 + 1058512 >> 2] = 30;
                                                    $13_1 = HEAP32[$12_1 + 124 >> 2];
                                                    HEAP32[$4_1 + 1058528 >> 2] = HEAP32[$12_1 + 120 >> 2];
                                                    HEAP32[$4_1 + 1058532 >> 2] = $13_1;
                                                    $11_1 = HEAP32[$12_1 + 132 >> 2];
                                                    HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$12_1 + 128 >> 2];
                                                    HEAP32[$4_1 + 1058540 >> 2] = $11_1;
                                                    $13_1 = HEAP32[$12_1 + 140 >> 2];
                                                    HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$12_1 + 136 >> 2];
                                                    HEAP32[$4_1 + 1058548 >> 2] = $13_1;
                                                    $11_1 = HEAP32[$12_1 + 148 >> 2];
                                                    HEAP32[$4_1 + 1058552 >> 2] = HEAP32[$12_1 + 144 >> 2];
                                                    HEAP32[$4_1 + 1058556 >> 2] = $11_1;
                                                    $13_1 = HEAP32[$12_1 + 156 >> 2];
                                                    HEAP32[$4_1 + 1058560 >> 2] = HEAP32[$12_1 + 152 >> 2];
                                                    HEAP32[$4_1 + 1058564 >> 2] = $13_1;
                                                    $11_1 = HEAP32[$12_1 + 164 >> 2];
                                                    HEAP32[$4_1 + 1058568 >> 2] = HEAP32[$12_1 + 160 >> 2];
                                                    HEAP32[$4_1 + 1058572 >> 2] = $11_1;
                                                    $16_1 = HEAP32[264001] + 1 | 0;
                                                    HEAP32[$4_1 + 1058524 >> 2] = $16_1;
                                                    HEAP32[264001] = $16_1;
                                                    HEAP32[$4_1 + 1058584 >> 2] = 0;
                                                    HEAP32[$4_1 + 1058588 >> 2] = 0;
                                                    HEAP32[$4_1 + 1058576 >> 2] = 0;
                                                    HEAP32[$4_1 + 1058580 >> 2] = 1072693248;
                                                    HEAP32[264626] = $8_1 + 1;
                                                   }
                                                   HEAP32[$15_1 + 272 >> 2] = 0;
                                                   HEAP32[$15_1 + 276 >> 2] = 0;
                                                   HEAP32[$15_1 + 64 >> 2] = 0;
                                                   HEAP32[$15_1 + 68 >> 2] = 1073741824;
                                                   HEAP32[$15_1 + 144 >> 2] = 0;
                                                   HEAP32[$15_1 + 148 >> 2] = 1077149696;
                                                   HEAP8[$3_1 + 423 | 0] = 1;
                                                   HEAPF64[$15_1 + 40 >> 3] = $17_1 * 22.0;
                                                   HEAPF64[$15_1 + 32 >> 3] = $18 * 22.0;
                                                   HEAPF64[$15_1 + 24 >> 3] = $10_1 * 22.0;
                                                   if (!(HEAPF64[$15_1 + 80 >> 3] <= 0.0)) {
                                                    break block207
                                                   }
                                                   $17($0_1, $21_1, 0, 3, $12_1 + 144 | 0);
                                                   break block207;
                                                  }
                                                  block213 : {
                                                   if (($22_1 & 255) != 4) {
                                                    $8_1 = HEAP32[263956];
                                                    $5_1 = 9.0;
                                                    break block213;
                                                   }
                                                   $15($21_1, $0_1, $2_1 * 2.2);
                                                   $5_1 = 3.0;
                                                   $8_1 = HEAP32[263956];
                                                   if (($8_1 >>> 0) % 6 | 0) {
                                                    break block213
                                                   }
                                                   $16_1 = HEAP32[264626];
                                                   if ($16_1 >>> 0 > 63) {
                                                    break block213
                                                   }
                                                   $4_1 = Math_imul($16_1, 80);
                                                   HEAP32[$4_1 + 1058520 >> 2] = $0_1;
                                                   HEAP32[$4_1 + 1058516 >> 2] = $21_1;
                                                   HEAP32[$4_1 + 1058512 >> 2] = 35;
                                                   $13_1 = HEAP32[$12_1 + 124 >> 2];
                                                   HEAP32[$4_1 + 1058528 >> 2] = HEAP32[$12_1 + 120 >> 2];
                                                   HEAP32[$4_1 + 1058532 >> 2] = $13_1;
                                                   $11_1 = HEAP32[$12_1 + 132 >> 2];
                                                   HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$12_1 + 128 >> 2];
                                                   HEAP32[$4_1 + 1058540 >> 2] = $11_1;
                                                   $13_1 = HEAP32[$12_1 + 140 >> 2];
                                                   HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$12_1 + 136 >> 2];
                                                   HEAP32[$4_1 + 1058548 >> 2] = $13_1;
                                                   $11_1 = HEAP32[$12_1 + 148 >> 2];
                                                   HEAP32[$4_1 + 1058552 >> 2] = HEAP32[$12_1 + 144 >> 2];
                                                   HEAP32[$4_1 + 1058556 >> 2] = $11_1;
                                                   $13_1 = HEAP32[$12_1 + 156 >> 2];
                                                   HEAP32[$4_1 + 1058560 >> 2] = HEAP32[$12_1 + 152 >> 2];
                                                   HEAP32[$4_1 + 1058564 >> 2] = $13_1;
                                                   $11_1 = HEAP32[$12_1 + 164 >> 2];
                                                   HEAP32[$4_1 + 1058568 >> 2] = HEAP32[$12_1 + 160 >> 2];
                                                   HEAP32[$4_1 + 1058572 >> 2] = $11_1;
                                                   $22_1 = HEAP32[264001] + 1 | 0;
                                                   HEAP32[$4_1 + 1058524 >> 2] = $22_1;
                                                   HEAP32[264001] = $22_1;
                                                   HEAP32[$4_1 + 1058584 >> 2] = 0;
                                                   HEAP32[$4_1 + 1058588 >> 2] = 1072693248;
                                                   HEAP32[$4_1 + 1058576 >> 2] = 858993459;
                                                   HEAP32[$4_1 + 1058580 >> 2] = 1071854387;
                                                   HEAP32[264626] = $16_1 + 1;
                                                  }
                                                  HEAPF64[$15_1 + 40 >> 3] = $17_1 * 15.0;
                                                  HEAPF64[$15_1 + 32 >> 3] = $18 * 15.0;
                                                  HEAPF64[$15_1 + 24 >> 3] = $10_1 * 15.0;
                                                  $2_1 = HEAPF64[$15_1 + 104 >> 3] - $2_1 * $5_1;
                                                  HEAPF64[$15_1 + 104 >> 3] = $2_1;
                                                  if (!($8_1 & 3)) {
                                                   $15($0_1, $21_1, 1.6);
                                                   $2_1 = HEAPF64[$15_1 + 104 >> 3];
                                                  }
                                                  if (!($2_1 <= 0.0)) {
                                                   break block207
                                                  }
                                                  $21($21_1, $12_1 + 120 | 0, $12_1 + 144 | 0);
                                                 }
                                                 $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                }
                                                if (!($2_1 > 62.0)) {
                                                 break block42
                                                }
                                                block215 : {
                                                 if (HEAPU8[$3_1 + 423 | 0] != 1) {
                                                  break block215
                                                 }
                                                 if (HEAPU8[$15_1 + 416 | 0] != 13) {
                                                  break block215
                                                 }
                                                 HEAP32[263962] = -343597384;
                                                 HEAP32[263963] = 1068415057;
                                                 HEAP32[263960] = 0;
                                                 HEAP32[263961] = 1075838976;
                                                 HEAP32[263964] = 1889785610;
                                                 HEAP32[263965] = 1070008893;
                                                 HEAP32[263958] = -343597384;
                                                 HEAP32[263959] = 1068415057;
                                                 $8_1 = HEAP32[264626];
                                                 if ($8_1 >>> 0 <= 63) {
                                                  $4_1 = Math_imul($8_1, 80);
                                                  HEAP32[$4_1 + 1058520 >> 2] = $21_1;
                                                  HEAP32[$4_1 + 1058516 >> 2] = $0_1;
                                                  HEAP32[$4_1 + 1058512 >> 2] = 3;
                                                  $13_1 = HEAP32[$12_1 + 148 >> 2];
                                                  HEAP32[$4_1 + 1058552 >> 2] = HEAP32[$12_1 + 144 >> 2];
                                                  HEAP32[$4_1 + 1058556 >> 2] = $13_1;
                                                  $11_1 = HEAP32[$12_1 + 156 >> 2];
                                                  HEAP32[$4_1 + 1058560 >> 2] = HEAP32[$12_1 + 152 >> 2];
                                                  HEAP32[$4_1 + 1058564 >> 2] = $11_1;
                                                  $13_1 = HEAP32[$12_1 + 164 >> 2];
                                                  HEAP32[$4_1 + 1058568 >> 2] = HEAP32[$12_1 + 160 >> 2];
                                                  HEAP32[$4_1 + 1058572 >> 2] = $13_1;
                                                  $16_1 = HEAP32[264001] + 1 | 0;
                                                  HEAP32[264001] = $16_1;
                                                  HEAPF64[$4_1 + 1058544 >> 3] = HEAPF64[$15_1 + 16 >> 3] + 0.0;
                                                  HEAPF64[$4_1 + 1058536 >> 3] = HEAPF64[$15_1 + 8 >> 3] + 1.2;
                                                  HEAPF64[$4_1 + 1058528 >> 3] = HEAPF64[$15_1 >> 3] + 0.0;
                                                  HEAP32[$4_1 + 1058524 >> 2] = $16_1;
                                                  HEAP32[$4_1 + 1058584 >> 2] = 0;
                                                  HEAP32[$4_1 + 1058588 >> 2] = 0;
                                                  HEAP32[$4_1 + 1058576 >> 2] = 0;
                                                  HEAP32[$4_1 + 1058580 >> 2] = 1073741824;
                                                  HEAP32[264626] = $8_1 + 1;
                                                 }
                                                 HEAPF64[$15_1 + 264 >> 3] = HEAPF64[$15_1 + 264 >> 3] + 1.0;
                                                 $17($0_1, $21_1, 0, 2, $12_1 + 144 | 0);
                                                }
                                                $13($0_1);
                                                break block42;
                                               }
                                               block219 : {
                                                switch (HEAPU8[$3_1 + 437 | 0] - 1 | 0) {
                                                case 1:
                                                 $7 = HEAPF64[$3_1 + 168 >> 3];
                                                 $17_1 = HEAPF64[$3_1 + 64 >> 3];
                                                 $2_1 = $17_1 / 9.0;
                                                 $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                                 $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                                                 $6_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
                                                 $2_1 = $6_1 * 3.14159265;
                                                 $5_1 = HEAPU8[$3_1 + 430 | 0] == 1 ? $2_1 : -$2_1;
                                                 $2_1 = $94($5_1);
                                                 $9_1 = HEAPF64[$3_1 + 152 >> 3];
                                                 $10_1 = $98($5_1);
                                                 $18 = HEAPF64[$3_1 + 8 >> 3];
                                                 $14_1 = HEAPF64[$15_1 + 8 >> 3];
                                                 $1_1 = HEAPF64[$3_1 + 192 >> 3];
                                                 $19_1 = HEAPF64[$3_1 >> 3];
                                                 $24_1 = HEAPF64[$3_1 + 16 >> 3];
                                                 $5_1 = HEAPF64[$3_1 + 176 >> 3];
                                                 $23 = $5_1 + (2.2 - $5_1) * $6_1;
                                                 $5_1 = HEAPF64[$15_1 >> 3] + $23 * ($9_1 * $2_1 - $7 * $10_1);
                                                 $7 = HEAPF64[$15_1 + 16 >> 3] + $23 * ($9_1 * $10_1 + $7 * $2_1);
                                                 $2_1 = $2($5_1, $7);
                                                 HEAP32[$3_1 + 112 >> 2] = 0;
                                                 HEAP32[$3_1 + 116 >> 2] = 1073741824;
                                                 HEAPF64[$3_1 + 16 >> 3] = $7;
                                                 HEAPF64[$3_1 >> 3] = $5_1;
                                                 HEAPF64[$3_1 + 40 >> 3] = ($7 - $24_1) * 60.0;
                                                 HEAPF64[$3_1 + 24 >> 3] = ($5_1 - $19_1) * 60.0;
                                                 $6_1 = $1_1 + $6_1 * ($14_1 - $1_1);
                                                 $6_1 = $6_1 != $6_1 ? $2_1 : $6_1;
                                                 $2_1 = $2_1 != $2_1 ? $6_1 : $2_1;
                                                 $2_1 = $2_1 < $6_1 ? $6_1 : $2_1;
                                                 HEAPF64[$3_1 + 8 >> 3] = $2_1;
                                                 HEAPF64[$3_1 + 32 >> 3] = ($2_1 - $18) * 60.0;
                                                 $4_1 = $2($5_1, $7) + .05 > $2_1;
                                                 HEAP8[$3_1 + 425 | 0] = $4_1;
                                                 HEAP8[$3_1 + 426 | 0] = $4_1 ^ 1;
                                                 $14($0_1, .9);
                                                 if (!($17_1 >= 9.0)) {
                                                  break block46
                                                 }
                                                 $4_1 = $3_1 + 24 | 0;
                                                 HEAP32[$4_1 + 16 >> 2] = 0;
                                                 HEAP32[$4_1 + 20 >> 2] = 0;
                                                 HEAP32[$4_1 + 8 >> 2] = 0;
                                                 HEAP32[$4_1 + 12 >> 2] = 0;
                                                 HEAP32[$4_1 >> 2] = 0;
                                                 HEAP32[$4_1 + 4 >> 2] = 0;
                                                 HEAP8[$3_1 + 437 | 0] = 0;
                                                 $13($0_1);
                                                 HEAP32[$15_1 + 400 >> 2] = 0;
                                                 HEAP32[$15_1 + 404 >> 2] = 1077805056;
                                                 $14($0_1, 1.0);
                                                 $8($0_1, 31);
                                                 break block46;
                                                case 0:
                                                 $14($0_1, .7);
                                                 $28($12_1 + 168 | 0, $0_1);
                                                 $5_1 = HEAPF64[$12_1 + 192 >> 3];
                                                 $7 = 0.0;
                                                 $6_1 = 0.0;
                                                 $9_1 = 1.0;
                                                 $2_1 = HEAPF64[$12_1 + 168 >> 3];
                                                 $10_1 = HEAPF64[$12_1 + 176 >> 3];
                                                 $17_1 = HEAPF64[$12_1 + 184 >> 3];
                                                 $18 = Math_sqrt($2_1 * $2_1 + $10_1 * $10_1 + $17_1 * $17_1);
                                                 if ($18 > 1.0e-09) {
                                                  $7 = 1.0 / $18;
                                                  $9_1 = $17_1 * $7;
                                                  $6_1 = $10_1 * $7;
                                                  $7 = $2_1 * $7;
                                                 }
                                                 $2_1 = $5_1 * 8.5;
                                                 $2_1 = $2_1 != $2_1 ? 78.0 : $2_1;
                                                 $14_1 = $2_1 > 78.0 ? $2_1 : 78.0;
                                                 $10_1 = HEAPF64[$3_1 + 64 >> 3];
                                                 $2_1 = ($10_1 + 1.5) / 4.5;
                                                 $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                                 $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                                                 $2_1 = $14_1 * ($2_1 * $2_1 * (3.0 - ($2_1 + $2_1)));
                                                 if ($5_1 - $1_1 * $2_1 <= 2.15) {
                                                  break block221
                                                 }
                                                 block222 : {
                                                  if ($10_1 > 40.0) {
                                                   break block222
                                                  }
                                                  $4_1 = HEAPU8[$15_1 + 416 | 0];
                                                  if (1 << $4_1 & 1327104 ? $4_1 >>> 0 <= 20 : 0) {
                                                   break block222
                                                  }
                                                  if (!($10_1 > 4.0)) {
                                                   break block224
                                                  }
                                                  if (!(HEAPU8[$3_1 + 422 | 0] & 26)) {
                                                   break block224
                                                  }
                                                  HEAP8[$3_1 + 437 | 0] = 0;
                                                  if ($8($0_1, 26)) {
                                                   break block46
                                                  }
                                                  HEAP8[$3_1 + 437 | 0] = 1;
                                                  break block224;
                                                 }
                                                 HEAPF64[$3_1 + 40 >> 3] = $9_1 * 18.0;
                                                 HEAPF64[$3_1 + 32 >> 3] = $6_1 * 18.0;
                                                 HEAPF64[$3_1 + 24 >> 3] = $7 * 18.0;
                                                 $2_1 = HEAPF64[$3_1 + 16 >> 3];
                                                 $5_1 = HEAPF64[$3_1 >> 3];
                                                 break block225;
                                                default:
                                                 break block219;
                                                };
                                               }
                                               $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                               $7 = ($2_1 + -8.0) / 7.0;
                                               $7 = $7 != $7 ? 0.0 : $7;
                                               $7 = Math_min($7 > 0.0 ? $7 : 0.0, 1.0);
                                               $7 = $7 * $7 * (3.0 - ($7 + $7));
                                               $9_1 = $8_1 & 32 ? 1.0 : $8_1 & 64 ? -1.0 : 0.0;
                                               $4_1 = 0;
                                               block227 : {
                                                if (HEAPU8[$3_1 + 427 | 0]) {
                                                 break block227
                                                }
                                                $4_1 = 1;
                                                if ($10_1 * $10_1 + $5_1 * $5_1 > .05) {
                                                 break block227
                                                }
                                                $4_1 = $9_1 != 0.0;
                                               }
                                               $7 = 1.0 - $7;
                                               $19($12_1 + 168 | 0, $0_1);
                                               if (!($4_1 ? $2_1 < 10.0 : 0)) {
                                                $6_1 = HEAPF64[$3_1 + 168 >> 3];
                                                $9_1 = HEAPF64[$3_1 + 160 >> 3];
                                                $17_1 = HEAPF64[$3_1 + 152 >> 3];
                                                break block231;
                                               }
                                               $18 = HEAPF64[$3_1 + 168 >> 3];
                                               $14_1 = HEAPF64[$3_1 + 160 >> 3];
                                               $19_1 = HEAPF64[$3_1 + 152 >> 3];
                                               $6_1 = 1.0;
                                               $17_1 = 0.0;
                                               $24_1 = 0.0;
                                               $25_1 = 1.0;
                                               $20_1 = $5_1 * HEAPF64[$12_1 + 168 >> 3] + $10_1 * HEAPF64[$12_1 + 192 >> 3];
                                               $5_1 = $5_1 * HEAPF64[$12_1 + 184 >> 3] + $10_1 * HEAPF64[$12_1 + 208 >> 3];
                                               $10_1 = Math_sqrt($9_1 * $9_1 + $20_1 * $20_1 + $5_1 * $5_1);
                                               if ($10_1 > 1.0e-09) {
                                                $10_1 = 1.0 / $10_1;
                                                $25_1 = $5_1 * $10_1;
                                                $24_1 = $20_1 * $10_1;
                                                $23 = $9_1 * $10_1;
                                               }
                                               $9_1 = 0.0;
                                               $5_1 = $19_1 + ($24_1 - $19_1) * .1;
                                               $10_1 = $14_1 + ($23 - $14_1) * .1;
                                               $18 = $18 + ($25_1 - $18) * .1;
                                               $14_1 = Math_sqrt($5_1 * $5_1 + $10_1 * $10_1 + $18 * $18);
                                               if ($14_1 > 1.0e-09) {
                                                $17_1 = 1.0 / $14_1;
                                                $6_1 = $18 * $17_1;
                                                $9_1 = $10_1 * $17_1;
                                                $17_1 = $5_1 * $17_1;
                                               }
                                               HEAPF64[$3_1 + 168 >> 3] = $6_1;
                                               HEAPF64[$3_1 + 160 >> 3] = $9_1;
                                               HEAPF64[$3_1 + 152 >> 3] = $17_1;
                                               break block231;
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
                                                break block46
                                               }
                                               $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                              }
                                              if (!($2_1 > 26.0)) {
                                               break block42
                                              }
                                              $13($0_1);
                                              break block42;
                                             }
                                             $2_1 = HEAPU8[$3_1 + 425 | 0] == 1 ? .86 : .92;
                                             HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * $2_1;
                                             HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * $2_1;
                                             HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * $2_1;
                                             $2_1 = HEAPF64[$3_1 + 144 >> 3];
                                             if (($16_1 | 0) == 22) {
                                              $2_1 = 46.0 - $2_1;
                                              break block236;
                                             }
                                             if (($16_1 | 0) != 13) {
                                              break block236
                                             }
                                             block238 : {
                                              switch (HEAPU8[$3_1 + 422 | 0] - 4 | 0) {
                                              case 0:
                                               $5_1 = HEAPF64[$3_1 + 88 >> 3];
                                               if (!($5_1 > 360.0)) {
                                                break block240
                                               }
                                               if (!(HEAPF64[$3_1 + 64 >> 3] > 2.0)) {
                                                break block240
                                               }
                                               HEAP8[$3_1 + 422 | 0] = 0;
                                               HEAPF64[$3_1 + 88 >> 3] = $5_1 + -360.0;
                                               $11($0_1);
                                               break block42;
                                              case 4:
                                               break block239;
                                              default:
                                               break block238;
                                              };
                                             }
                                             if ($31_1) {
                                              break block239
                                             }
                                             break block241;
                                            }
                                            if (!($2_1 < 54.0)) {
                                             break block86
                                            }
                                            if ($8_1 & 12) {
                                             break block88
                                            }
                                           }
                                           $22_1 = 0;
                                           $13_1 = global$0 - 48 | 0;
                                           global$0 = $13_1;
                                           $16_1 = $0_1;
                                           $11_1 = Math_imul($16_1, 456);
                                           $24_1 = HEAPF64[$11_1 + 1053440 >> 3];
                                           $32_1 = HEAPF64[$11_1 + 1053608 >> 3];
                                           $7 = $24_1 / $32_1;
                                           $7 = $7 != $7 ? 0.0 : $7;
                                           $23 = Math_min($7 > 0.0 ? $7 : 0.0, 1.0);
                                           $21_1 = $16_1 ^ 1;
                                           $3_1 = $11_1 + 1053376 | 0;
                                           $9_1 = HEAPF64[$11_1 + 1053600 >> 3];
                                           $10_1 = HEAPF64[$11_1 + 1053592 >> 3];
                                           $14_1 = HEAPF64[$11_1 + 1053584 >> 3];
                                           $30 = HEAPF64[$11_1 + 1053576 >> 3];
                                           $5_1 = HEAPF64[$11_1 + 1053568 >> 3];
                                           $33_1 = HEAPF64[$11_1 + 1053560 >> 3];
                                           $7 = HEAPF64[$11_1 + 1053392 >> 3];
                                           $17_1 = HEAPF64[$11_1 + 1053376 >> 3];
                                           $2_1 = HEAPF64[$11_1 + 1053384 >> 3];
                                           block58 : {
                                            block814 : {
                                             block13 : {
                                              block18 : {
                                               block141516 : {
                                                block916 : {
                                                 block317 : {
                                                  block518 : {
                                                   block419 : {
                                                    block120 : {
                                                     switch (HEAPU8[$11_1 + 1053796 | 0] - 1 | 0) {
                                                     default:
                                                      $8_1 = HEAPU8[$11_1 + 1053810 | 0];
                                                      $4_1 = HEAPU8[$11_1 + 1053797 | 0];
                                                      $10_1 = HEAPF64[$11_1 + 1053416 >> 3];
                                                      $5_1 = HEAPF64[$11_1 + 1053408 >> 3];
                                                      $20_1 = HEAPF64[$11_1 + 1053400 >> 3];
                                                      if (!($24_1 > 6.0)) {
                                                       break block317
                                                      }
                                                      if ((HEAPU8[$3_1 + 431 | 0] | $8_1) & 255) {
                                                       break block317
                                                      }
                                                      $11_1 = HEAP32[$11_1 + 1053824 >> 2];
                                                      $18 = +($11_1 >> 24) / 127.0;
                                                      $6_1 = +($11_1 << 8 >> 24) / 127.0;
                                                      $11_1 = HEAPF64[($21_1 << 3) + 1056008 >> 3] > 0.0 ? Math_imul($21_1, 24) + 1056024 | 0 : Math_imul($21_1, 456) + 1053376 | 0;
                                                      $25_1 = HEAPF64[$11_1 >> 3] - $17_1;
                                                      $19_1 = HEAPF64[$11_1 + 16 >> 3] - $7;
                                                      $29 = Math_sqrt($25_1 * $25_1 + $19_1 * $19_1);
                                                      if (!($29 > .5)) {
                                                       break block419
                                                      }
                                                      $19_1 = $19_1 / $29;
                                                      $25_1 = $25_1 / $29;
                                                      break block518;
                                                     case 0:
                                                      $18 = 1.0 - $23;
                                                      $20_1 = 1.0 - $97($18, 1.7);
                                                      $10_1 = $10_1 - $5_1;
                                                      block717 : {
                                                       if (!($10_1 > 300.0)) {
                                                        $10_1 = $10_1 * (1.0 - $18 * ($18 * $18));
                                                        break block717;
                                                       }
                                                       $18 = $95(($102($10_1) + -2.1972245773362196) * $20_1 + 2.1972245773362196) + (1.0 - $20_1) * -9.0;
                                                       $18 = $18 != $18 ? $10_1 : $18;
                                                       $10_1 = $10_1 != $10_1 ? $18 : $10_1;
                                                       $10_1 = $10_1 > $18 ? $18 : $10_1;
                                                      }
                                                      HEAP8[$3_1 + 425 | 0] = 0;
                                                      HEAP8[$3_1 + 426 | 0] = 1;
                                                      $10_1 = $5_1 + $10_1;
                                                      HEAPF64[$3_1 + 8 >> 3] = $10_1;
                                                      HEAPF64[$3_1 + 288 >> 3] = $10_1 - $5_1;
                                                      $5_1 = $30 + ($9_1 - $30) * $20_1;
                                                      HEAPF64[$3_1 + 16 >> 3] = $5_1;
                                                      $9_1 = $33_1 + ($14_1 - $33_1) * $20_1;
                                                      HEAPF64[$3_1 >> 3] = $9_1;
                                                      $1_1 = $1_1 != $1_1 ? 1.0e-05 : $1_1;
                                                      $1_1 = 1.0 / ($1_1 > 1.0e-05 ? $1_1 : 1.0e-05);
                                                      HEAPF64[$3_1 + 40 >> 3] = $1_1 * ($5_1 - $7);
                                                      HEAPF64[$3_1 + 32 >> 3] = $1_1 * ($10_1 - $2_1);
                                                      HEAPF64[$3_1 + 24 >> 3] = $1_1 * ($9_1 - $17_1);
                                                      $3_1 = HEAP32[264626];
                                                      if (!($2_1 < 1230.0)) {
                                                       break block814
                                                      }
                                                      if (!($10_1 >= 1230.0)) {
                                                       break block814
                                                      }
                                                      if ($3_1 >>> 0 < 64) {
                                                       break block916
                                                      }
                                                      break block814;
                                                     case 1:
                                                      break block120;
                                                     };
                                                    }
                                                    $8_1 = HEAPU8[$11_1 + 1053814 | 0];
                                                    $20_1 = $5_1 - $10_1;
                                                    $20_1 = $20_1 != $20_1 ? .01 : $20_1;
                                                    $6_1 = $20_1 > .01 ? $20_1 : .01;
                                                    block1124 : {
                                                     if (!($6_1 > 300.0)) {
                                                      $20_1 = $6_1 * (1.0 - $23 * $23);
                                                      break block1124;
                                                     }
                                                     if (!($23 < .86)) {
                                                      $20_1 = (($23 + -.86) / -.14 + 1.0) * 165.0;
                                                      break block1124;
                                                     }
                                                     $20_1 = $102($6_1);
                                                     $20_1 = $95($20_1 + (5.10594547390058 - $20_1) * $97($23 / .86, 1.12));
                                                    }
                                                    HEAP8[$3_1 + 425 | 0] = 0;
                                                    HEAP8[$3_1 + 426 | 0] = 1;
                                                    $20_1 = $10_1 + $20_1;
                                                    HEAPF64[$3_1 + 8 >> 3] = $20_1;
                                                    HEAPF64[$3_1 + 288 >> 3] = $5_1 - $20_1;
                                                    $18 = $30 + ($9_1 - $30) * $23;
                                                    HEAPF64[$3_1 + 16 >> 3] = $18;
                                                    $24_1 = $33_1 + ($14_1 - $33_1) * $23;
                                                    HEAPF64[$3_1 >> 3] = $24_1;
                                                    $5_1 = $1_1 != $1_1 ? 1.0e-05 : $1_1;
                                                    $5_1 = 1.0 / ($5_1 > 1.0e-05 ? $5_1 : 1.0e-05);
                                                    HEAPF64[$3_1 + 40 >> 3] = $5_1 * ($18 - $7);
                                                    HEAPF64[$3_1 + 32 >> 3] = $5_1 * ($20_1 - $2_1);
                                                    HEAPF64[$3_1 + 24 >> 3] = $5_1 * ($24_1 - $17_1);
                                                    if (!($2_1 > 1880.0)) {
                                                     break block13
                                                    }
                                                    if (!($20_1 <= 1880.0)) {
                                                     break block13
                                                    }
                                                    $3_1 = HEAP32[264626];
                                                    if ($3_1 >>> 0 < 64) {
                                                     break block141516
                                                    }
                                                    break block13;
                                                   }
                                                   $25_1 = HEAPF64[$3_1 + 48 >> 3];
                                                   $19_1 = $94($25_1);
                                                   $25_1 = $98($25_1);
                                                  }
                                                  $29 = $1_1 * 46.0;
                                                  $10_1 = $10_1 + $29 * ($6_1 * $25_1 + $18 * $19_1);
                                                  $5_1 = $5_1 + $29 * ($18 * 0.0 + $6_1 * 0.0);
                                                  $20_1 = $20_1 + $29 * ($18 * $25_1 - $6_1 * $19_1);
                                                 }
                                                 block1725 : {
                                                  block16 : {
                                                   $11_1 = $2_1 > 1500.0;
                                                   $27_1 = !$11_1 & ($8_1 & 255) == 1;
                                                   if (!$27_1) {
                                                    if ($11_1) {
                                                     break block16
                                                    }
                                                    if (($4_1 & 255) >>> 0 > 2) {
                                                     break block1725
                                                    }
                                                    $9_1 = $95(($23 * ($23 * 1.15) + .16) * -$1_1);
                                                    $5_1 = $9_1 * ($5_1 - $1_1 * ($23 * 10.0 + 16.0));
                                                    $10_1 = $9_1 * $10_1;
                                                    $9_1 = $9_1 * $20_1;
                                                    break block18;
                                                   }
                                                   $18 = 1.0 - $95($1_1 * -9.0);
                                                   $25_1 = $9_1 - $7;
                                                   $9_1 = ($32_1 - $24_1) / 60.0;
                                                   $9_1 = $9_1 != $9_1 ? .1 : $9_1;
                                                   $6_1 = $9_1 > .1 ? $9_1 : .1;
                                                   $9_1 = $25_1 / $6_1 * 1.22;
                                                   $25_1 = $9_1;
                                                   $14_1 = ($14_1 - $17_1) / $6_1 * 1.22;
                                                   $9_1 = Math_sqrt($14_1 * $14_1 + $9_1 * $9_1);
                                                   $9_1 = $9_1 != $9_1 ? 1.0 : $9_1;
                                                   $9_1 = 560.0 / ($9_1 > 1.0 ? $9_1 : 1.0);
                                                   $9_1 = $9_1 != $9_1 ? 1.0 : $9_1;
                                                   $9_1 = $9_1 < 1.0 ? $9_1 : 1.0;
                                                   $10_1 = $10_1 + $18 * ($25_1 * $9_1 - $10_1);
                                                   $9_1 = $20_1 + $18 * ($14_1 * $9_1 - $20_1);
                                                   if ($32_1 + -14.0 < $24_1) {
                                                    $14_1 = 420.0
                                                   } else {
                                                    $14_1 = ($3($17_1, $7) & 255) == 2 ? 120.0 : 42.0
                                                   }
                                                   $5_1 = $5_1 - $1_1 * $14_1;
                                                   $5_1 = $5_1 != $5_1 ? 62.0 : $5_1;
                                                   $5_1 = $5_1 < 62.0 ? $5_1 : 62.0;
                                                   break block18;
                                                  }
                                                  $9_1 = $95(($23 * ($23 * 2.6) + .4) * -$1_1);
                                                  $10_1 = $9_1 * $10_1;
                                                  $5_1 = $9_1 * $5_1;
                                                  $9_1 = $9_1 * $20_1;
                                                  break block18;
                                                 }
                                                 $5_1 = $5_1 - $1_1 * (($3($17_1, $7) & 255) == 2 ? 130.0 : $24_1 > 110.0 ? 60.0 : 16.0);
                                                 $9_1 = $95($1_1 * -.2);
                                                 $10_1 = $9_1 * $10_1;
                                                 $9_1 = $9_1 * $20_1;
                                                 break block18;
                                                }
                                                $11_1 = Math_imul($3_1, 80);
                                                HEAP32[$11_1 + 1058584 >> 2] = 0;
                                                HEAP32[$11_1 + 1058588 >> 2] = 0;
                                                HEAP32[$11_1 + 1058576 >> 2] = 0;
                                                HEAP32[$11_1 + 1058580 >> 2] = 1072693248;
                                                HEAP32[$11_1 + 1058568 >> 2] = 0;
                                                HEAP32[$11_1 + 1058572 >> 2] = 0;
                                                HEAP32[$11_1 + 1058560 >> 2] = 0;
                                                HEAP32[$11_1 + 1058564 >> 2] = 1072693248;
                                                HEAP32[$11_1 + 1058552 >> 2] = 0;
                                                HEAP32[$11_1 + 1058556 >> 2] = 0;
                                                HEAPF64[$11_1 + 1058544 >> 3] = $5_1;
                                                HEAP32[$11_1 + 1058536 >> 2] = 0;
                                                HEAP32[$11_1 + 1058540 >> 2] = 1084106752;
                                                HEAPF64[$11_1 + 1058528 >> 3] = $9_1;
                                                HEAP32[$11_1 + 1058520 >> 2] = $16_1;
                                                HEAP32[$11_1 + 1058516 >> 2] = $21_1;
                                                HEAP32[$11_1 + 1058512 >> 2] = 10;
                                                $3_1 = $3_1 + 1 | 0;
                                                HEAP32[264626] = $3_1;
                                                $8_1 = HEAP32[264001] + 1 | 0;
                                                HEAP32[$11_1 + 1058524 >> 2] = $8_1;
                                                HEAP32[264001] = $8_1;
                                                break block814;
                                               }
                                               $11_1 = Math_imul($3_1, 80);
                                               HEAP32[$11_1 + 1058584 >> 2] = 0;
                                               HEAP32[$11_1 + 1058588 >> 2] = 0;
                                               HEAP32[$11_1 + 1058576 >> 2] = 0;
                                               HEAP32[$11_1 + 1058580 >> 2] = 1072693248;
                                               HEAP32[$11_1 + 1058568 >> 2] = 0;
                                               HEAP32[$11_1 + 1058572 >> 2] = 0;
                                               HEAP32[$11_1 + 1058560 >> 2] = 0;
                                               HEAP32[$11_1 + 1058564 >> 2] = -1074790400;
                                               HEAP32[$11_1 + 1058552 >> 2] = 0;
                                               HEAP32[$11_1 + 1058556 >> 2] = 0;
                                               HEAPF64[$11_1 + 1058544 >> 3] = $18;
                                               HEAP32[$11_1 + 1058536 >> 2] = 0;
                                               HEAP32[$11_1 + 1058540 >> 2] = 1084055552;
                                               HEAPF64[$11_1 + 1058528 >> 3] = $24_1;
                                               HEAP32[$11_1 + 1058520 >> 2] = $16_1;
                                               HEAP32[$11_1 + 1058516 >> 2] = $21_1;
                                               HEAP32[$11_1 + 1058512 >> 2] = 10;
                                               HEAP32[264626] = $3_1 + 1;
                                               $3_1 = HEAP32[264001] + 1 | 0;
                                               HEAP32[$11_1 + 1058524 >> 2] = $3_1;
                                               HEAP32[264001] = $3_1;
                                               break block13;
                                              }
                                              $14_1 = Math_ceil($1_1 * Math_sqrt($9_1 * $9_1 + $5_1 * $5_1 + $10_1 * $10_1) / 3.0);
                                              $14_1 = $14_1 != $14_1 ? 1.0 : $14_1;
                                              $14_1 = $14_1 > 1.0 ? $14_1 : 1.0;
                                              $8_1 = $14_1 >= -2147483648.0;
                                              $35_1 = +(($4_1 & 255) >>> 0);
                                              $8_1 = $14_1 == $14_1 ? ($14_1 > 2147483647.0 ? 2147483647 : $8_1 ? (Math_abs($14_1) < 2147483648.0 ? ~~$14_1 : -2147483648) : -2147483648) : 0;
                                              $18 = $1_1 / +($8_1 | 0);
                                              $1_1 = $18 * $10_1;
                                              $14_1 = $18 * $5_1;
                                              $20_1 = $18 * $9_1;
                                              block23 : {
                                               if (!($2_1 > 1500.0)) {
                                                $28_1 = $4_1 & 255;
                                                $31_1 = $28_1 >>> 0 > 2 & $24_1 < 135.0;
                                                $11_1 = ($8_1 | 0) > 0 ? $8_1 : 0;
                                                $36_1 = $35_1 * .15 + .55;
                                                $34_1 = $27_1 & $32_1 + -8.0 > $24_1;
                                                while (1) {
                                                 if (!$11_1) {
                                                  break block23
                                                 }
                                                 $17_1 = $17_1 + $20_1;
                                                 $7 = $7 + $1_1;
                                                 $20_1 = $2($17_1, $7);
                                                 $4_1 = $3($17_1, $7);
                                                 HEAPF64[$13_1 + 32 >> 3] = $7;
                                                 $1_1 = $2_1 + $14_1;
                                                 HEAPF64[$13_1 + 24 >> 3] = $1_1;
                                                 HEAPF64[$13_1 + 16 >> 3] = $17_1;
                                                 $6($13_1 + 8 | 0, $13_1 + 16 | 0, .4);
                                                 block2427 : {
                                                  if (!(HEAP32[$13_1 + 8 >> 2] & 1)) {
                                                   break block2427
                                                  }
                                                  $26_1 = HEAP32[$13_1 + 12 >> 2];
                                                  HEAP8[$26_1 + 1055884 | 0] = 0;
                                                  $2_1 = Math_sqrt($9_1 * $9_1 + $5_1 * $5_1 + $10_1 * $10_1);
                                                  block2628 : {
                                                   if (!($2_1 > 1.0e-09)) {
                                                    $2_1 = 1.0;
                                                    $6_1 = 0.0;
                                                    $14_1 = 0.0;
                                                    break block2628;
                                                   }
                                                   $14_1 = 1.0 / $2_1;
                                                   $2_1 = $10_1 * $14_1;
                                                   $6_1 = $5_1 * $14_1;
                                                   $14_1 = $9_1 * $14_1;
                                                  }
                                                  $15_1 = HEAP32[264626];
                                                  if ($15_1 >>> 0 < 64) {
                                                   $8_1 = Math_imul($15_1, 80);
                                                   HEAP32[$8_1 + 1058584 >> 2] = 0;
                                                   HEAP32[$8_1 + 1058588 >> 2] = 0;
                                                   HEAPF64[$8_1 + 1058576 >> 3] = $26_1 >>> 0;
                                                   HEAPF64[$8_1 + 1058568 >> 3] = $2_1;
                                                   HEAPF64[$8_1 + 1058560 >> 3] = $6_1;
                                                   HEAPF64[$8_1 + 1058552 >> 3] = $14_1;
                                                   HEAPF64[$8_1 + 1058544 >> 3] = $7;
                                                   HEAPF64[$8_1 + 1058536 >> 3] = $1_1;
                                                   HEAPF64[$8_1 + 1058528 >> 3] = $17_1;
                                                   HEAP32[$8_1 + 1058520 >> 2] = $16_1;
                                                   HEAP32[$8_1 + 1058516 >> 2] = $21_1;
                                                   HEAP32[$8_1 + 1058512 >> 2] = 9;
                                                   HEAP32[264626] = $15_1 + 1;
                                                   $15_1 = HEAP32[264001] + 1 | 0;
                                                   HEAP32[$8_1 + 1058524 >> 2] = $15_1;
                                                   HEAP32[264001] = $15_1;
                                                  }
                                                  $10_1 = $10_1 * .8;
                                                  $5_1 = $5_1 * .8;
                                                  $9_1 = $9_1 * .8;
                                                  if (!(HEAPF64[131979] > .3)) {
                                                   break block2427
                                                  }
                                                  HEAP32[263962] = -1030792151;
                                                  HEAP32[263963] = 1070344437;
                                                  HEAP32[263960] = 0;
                                                  HEAP32[263961] = 1075052544;
                                                  HEAP32[263964] = 1889785610;
                                                  HEAP32[263965] = 1070008893;
                                                  HEAP32[263958] = -1030792151;
                                                  HEAP32[263959] = 1070344437;
                                                 }
                                                 block3229 : {
                                                  block55 : {
                                                   block54 : {
                                                    block52 : {
                                                     block53 : {
                                                      block3630 : {
                                                       block3731 : {
                                                        block4032 : {
                                                         block3033 : {
                                                          block3134 : {
                                                           $2_1 = $20_1 + .35;
                                                           if (!($24_1 < 8.0 & $2_1 > $1_1)) {
                                                            $8_1 = $4_1 & 255;
                                                            $4_1 = $1_1 < $2_1;
                                                            if ($4_1 & $34_1) {
                                                             break block3033
                                                            }
                                                            if ($4_1) {
                                                             break block3134
                                                            }
                                                            $2_1 = $1_1;
                                                            break block3229;
                                                           }
                                                           $5_1 = $5_1 != $5_1 ? 5.0 : $5_1;
                                                           $5_1 = $5_1 > 5.0 ? $5_1 : 5.0;
                                                           break block3229;
                                                          }
                                                          $1_1 = Math_sqrt($9_1 * $9_1 + $10_1 * $10_1);
                                                          block3535 : {
                                                           if (!(($8_1 | 0) == 2 & $28_1 >>> 0 >= 3)) {
                                                            if (!$8_1) {
                                                             break block3535
                                                            }
                                                            if (!($1_1 > 34.0)) {
                                                             break block3535
                                                            }
                                                            $4_1 = HEAPU8[$3_1 + 424 | 0];
                                                            break block3630;
                                                           }
                                                           $4_1 = HEAPU8[$3_1 + 424 | 0];
                                                           if (!($1_1 > 60.0)) {
                                                            break block3731
                                                           }
                                                           $15_1 = $4_1 & 255;
                                                           if ($15_1 >>> 0 > 13) {
                                                            break block3731
                                                           }
                                                           $8_1 = $15_1 >>> 0 <= 10 ? 10 : $15_1;
                                                           HEAP8[$3_1 + 424 | 0] = $8_1 + 1;
                                                           HEAP32[$13_1 + 40 >> 2] = 0;
                                                           HEAP32[$13_1 + 44 >> 2] = 1076363264;
                                                           HEAP32[$13_1 + 32 >> 2] = 0;
                                                           HEAP32[$13_1 + 36 >> 2] = 1077018624;
                                                           HEAP32[$13_1 + 24 >> 2] = 0;
                                                           HEAP32[$13_1 + 28 >> 2] = 1077411840;
                                                           HEAP32[$13_1 + 16 >> 2] = 0;
                                                           HEAP32[$13_1 + 20 >> 2] = 1077805056;
                                                           $5_1 = HEAPF64[($13_1 + ($8_1 << 3) | 0) + -64 >> 3];
                                                           HEAP32[$3_1 + 280 >> 2] = 0;
                                                           HEAP32[$3_1 + 284 >> 2] = 1072693248;
                                                           $10_1 = $10_1 * .7;
                                                           $9_1 = $9_1 * .7;
                                                           $14_1 = Math_sqrt($10_1 * $10_1 + ($9_1 * $9_1 + $5_1 * $5_1));
                                                           block3936 : {
                                                            if (!($14_1 > 1.0e-09)) {
                                                             $14_1 = 1.0;
                                                             $19_1 = 0.0;
                                                             $6_1 = 0.0;
                                                             break block3936;
                                                            }
                                                            $6_1 = 1.0 / $14_1;
                                                            $14_1 = $10_1 * $6_1;
                                                            $19_1 = $5_1 * $6_1;
                                                            $6_1 = $9_1 * $6_1;
                                                           }
                                                           $4_1 = HEAP32[264626];
                                                           if ($4_1 >>> 0 > 63) {
                                                            break block3229
                                                           }
                                                           $8_1 = Math_imul($4_1, 80);
                                                           HEAP32[$8_1 + 1058584 >> 2] = 0;
                                                           HEAP32[$8_1 + 1058588 >> 2] = 1073741824;
                                                           HEAPF64[$8_1 + 1058568 >> 3] = $14_1;
                                                           HEAPF64[$8_1 + 1058560 >> 3] = $19_1;
                                                           HEAPF64[$8_1 + 1058552 >> 3] = $6_1;
                                                           HEAPF64[$8_1 + 1058544 >> 3] = $7;
                                                           HEAPF64[$8_1 + 1058536 >> 3] = $20_1;
                                                           HEAPF64[$8_1 + 1058528 >> 3] = $17_1;
                                                           HEAP32[$8_1 + 1058520 >> 2] = $16_1;
                                                           HEAP32[$8_1 + 1058516 >> 2] = $21_1;
                                                           HEAP32[$8_1 + 1058512 >> 2] = 7;
                                                           HEAP32[264626] = $4_1 + 1;
                                                           $4_1 = HEAP32[264001] + 1 | 0;
                                                           HEAP32[$8_1 + 1058524 >> 2] = $4_1;
                                                           HEAP32[264001] = $4_1;
                                                           $1_1 = $1_1 / 130.0;
                                                           $1_1 = $1_1 != $1_1 ? .8 : $1_1;
                                                           HEAPF64[$8_1 + 1058576 >> 3] = Math_min($1_1 > .8 ? $1_1 : .8, 3.0);
                                                           break block3229;
                                                          }
                                                          $5_1 = 0.0;
                                                          if ($8_1) {
                                                           break block4032
                                                          }
                                                          block4537 : {
                                                           block4438 : {
                                                            block4339 : {
                                                             block4240 : {
                                                              $8_1 = $1_1 > 40.0;
                                                              if (!($8_1 & $31_1)) {
                                                               if (!$8_1) {
                                                                break block4032
                                                               }
                                                               $8_1 = HEAPU8[$3_1 + 424 | 0];
                                                               if ($8_1 >>> 0 > 5) {
                                                                break block4032
                                                               }
                                                               HEAP8[$3_1 + 424 | 0] = $8_1 + 1;
                                                               $10_1 = $10_1 * .8;
                                                               $9_1 = $9_1 * .8;
                                                               $5_1 = $1_1 * .06;
                                                               $5_1 = $5_1 != $5_1 ? 11.0 : $5_1;
                                                               $5_1 = $5_1 < 11.0 ? $5_1 : 11.0;
                                                               $1_1 = Math_sqrt($10_1 * $10_1 + ($9_1 * $9_1 + $5_1 * $5_1));
                                                               if ($1_1 > 1.0e-09) {
                                                                break block4240
                                                               }
                                                               $1_1 = 1.0;
                                                               $6_1 = 0.0;
                                                               $14_1 = 0.0;
                                                               break block4339;
                                                              }
                                                              $5_1 = $1_1 * .8;
                                                              $1_1 = $2($17_1 + $9_1 * .22, $7 + $10_1 * .22) - $20_1;
                                                              $1_1 = $1_1 != $1_1 ? 0.0 : $1_1;
                                                              $1_1 = ($1_1 > 0.0 ? $1_1 : 0.0) / .22 * 1.1 + 12.0;
                                                              $1_1 = $1_1 != $1_1 ? $5_1 : $1_1;
                                                              $5_1 = $5_1 != $5_1 ? $1_1 : $5_1;
                                                              $5_1 = $1_1 < $5_1 ? $1_1 : $5_1;
                                                              $10_1 = $10_1 * .95;
                                                              $9_1 = $9_1 * .95;
                                                              if (!($24_1 - HEAPF64[$3_1 + 120 >> 3] > 9.0)) {
                                                               break block3229
                                                              }
                                                              HEAPF64[$3_1 + 120 >> 3] = $24_1;
                                                              $1_1 = Math_sqrt($10_1 * $10_1 + ($9_1 * $9_1 + $5_1 * $5_1));
                                                              if ($1_1 > 1.0e-09) {
                                                               break block4438
                                                              }
                                                              $1_1 = 1.0;
                                                              $6_1 = 0.0;
                                                              $14_1 = 0.0;
                                                              break block4537;
                                                             }
                                                             $14_1 = 1.0 / $1_1;
                                                             $1_1 = $10_1 * $14_1;
                                                             $6_1 = $5_1 * $14_1;
                                                             $14_1 = $9_1 * $14_1;
                                                            }
                                                            $4_1 = HEAP32[264626];
                                                            if ($4_1 >>> 0 > 63) {
                                                             break block3229
                                                            }
                                                            $8_1 = Math_imul($4_1, 80);
                                                            HEAP32[$8_1 + 1058584 >> 2] = 0;
                                                            HEAP32[$8_1 + 1058588 >> 2] = 0;
                                                            HEAPF64[$8_1 + 1058576 >> 3] = $36_1;
                                                            HEAPF64[$8_1 + 1058568 >> 3] = $1_1;
                                                            HEAPF64[$8_1 + 1058560 >> 3] = $6_1;
                                                            HEAPF64[$8_1 + 1058552 >> 3] = $14_1;
                                                            HEAPF64[$8_1 + 1058544 >> 3] = $7;
                                                            HEAPF64[$8_1 + 1058536 >> 3] = $20_1;
                                                            HEAPF64[$8_1 + 1058528 >> 3] = $17_1;
                                                            HEAP32[$8_1 + 1058520 >> 2] = $16_1;
                                                            HEAP32[$8_1 + 1058516 >> 2] = $21_1;
                                                            HEAP32[$8_1 + 1058512 >> 2] = 5;
                                                            HEAP32[264626] = $4_1 + 1;
                                                            $4_1 = HEAP32[264001] + 1 | 0;
                                                            HEAP32[$8_1 + 1058524 >> 2] = $4_1;
                                                            HEAP32[264001] = $4_1;
                                                            break block3229;
                                                           }
                                                           $14_1 = 1.0 / $1_1;
                                                           $1_1 = $10_1 * $14_1;
                                                           $6_1 = $5_1 * $14_1;
                                                           $14_1 = $9_1 * $14_1;
                                                          }
                                                          $4_1 = HEAP32[264626];
                                                          if ($4_1 >>> 0 > 63) {
                                                           break block3229
                                                          }
                                                          $8_1 = Math_imul($4_1, 80);
                                                          HEAP32[$8_1 + 1058584 >> 2] = 0;
                                                          HEAP32[$8_1 + 1058588 >> 2] = 0;
                                                          HEAPF64[$8_1 + 1058576 >> 3] = $36_1;
                                                          HEAPF64[$8_1 + 1058568 >> 3] = $1_1;
                                                          HEAPF64[$8_1 + 1058560 >> 3] = $6_1;
                                                          HEAPF64[$8_1 + 1058552 >> 3] = $14_1;
                                                          HEAPF64[$8_1 + 1058544 >> 3] = $7;
                                                          HEAPF64[$8_1 + 1058536 >> 3] = $20_1;
                                                          HEAPF64[$8_1 + 1058528 >> 3] = $17_1;
                                                          HEAP32[$8_1 + 1058520 >> 2] = $16_1;
                                                          HEAP32[$8_1 + 1058516 >> 2] = $21_1;
                                                          HEAP32[$8_1 + 1058512 >> 2] = 5;
                                                          HEAP32[264626] = $4_1 + 1;
                                                          $4_1 = HEAP32[264001] + 1 | 0;
                                                          HEAP32[$8_1 + 1058524 >> 2] = $4_1;
                                                          HEAP32[264001] = $4_1;
                                                          break block3229;
                                                         }
                                                         block4641 : {
                                                          if (!($24_1 - HEAPF64[$3_1 + 120 >> 3] > 9.0)) {
                                                           break block4641
                                                          }
                                                          $1_1 = $10_1 * $10_1;
                                                          $14_1 = $9_1 * $9_1;
                                                          HEAPF64[$3_1 + 120 >> 3] = $24_1;
                                                          block49 : {
                                                           if (!$8_1) {
                                                            $29 = 1.0;
                                                            $37_1 = 0.0;
                                                            $6_1 = 0.0;
                                                            $19_1 = 0.0;
                                                            $25_1 = 1.0;
                                                            $1_1 = Math_sqrt($14_1 + $5_1 * $5_1 + $1_1);
                                                            if ($1_1 > 1.0e-09) {
                                                             $1_1 = 1.0 / $1_1;
                                                             $25_1 = $10_1 * $1_1;
                                                             $19_1 = $5_1 * $1_1;
                                                             $6_1 = $9_1 * $1_1;
                                                            }
                                                            $15_1 = HEAP32[264626];
                                                            $26_1 = 5;
                                                            if ($15_1 >>> 0 < 64) {
                                                             break block49
                                                            }
                                                            break block4641;
                                                           }
                                                           HEAP32[$3_1 + 280 >> 2] = 0;
                                                           HEAP32[$3_1 + 284 >> 2] = 1072693248;
                                                           $6_1 = Math_sqrt($14_1 + $5_1 * $5_1 + $1_1);
                                                           block51 : {
                                                            if (!($6_1 > 1.0e-09)) {
                                                             $25_1 = 1.0;
                                                             $19_1 = 0.0;
                                                             $6_1 = 0.0;
                                                             break block51;
                                                            }
                                                            $6_1 = 1.0 / $6_1;
                                                            $25_1 = $10_1 * $6_1;
                                                            $19_1 = $5_1 * $6_1;
                                                            $6_1 = $9_1 * $6_1;
                                                           }
                                                           $15_1 = HEAP32[264626];
                                                           if ($15_1 >>> 0 > 63) {
                                                            break block4641
                                                           }
                                                           $5_1 = Math_sqrt($14_1 + $1_1) / 130.0;
                                                           $5_1 = $5_1 != $5_1 ? .8 : $5_1;
                                                           $29 = Math_min($5_1 > .8 ? $5_1 : .8, 3.0);
                                                           $37_1 = +($8_1 >>> 0);
                                                           $26_1 = 7;
                                                          }
                                                          $4_1 = Math_imul($15_1, 80);
                                                          HEAPF64[$4_1 + 1058584 >> 3] = $37_1;
                                                          HEAPF64[$4_1 + 1058576 >> 3] = $29;
                                                          HEAPF64[$4_1 + 1058568 >> 3] = $25_1;
                                                          HEAPF64[$4_1 + 1058560 >> 3] = $19_1;
                                                          HEAPF64[$4_1 + 1058552 >> 3] = $6_1;
                                                          HEAPF64[$4_1 + 1058544 >> 3] = $7;
                                                          HEAPF64[$4_1 + 1058536 >> 3] = $20_1;
                                                          HEAPF64[$4_1 + 1058528 >> 3] = $17_1;
                                                          HEAP32[$4_1 + 1058520 >> 2] = $16_1;
                                                          HEAP32[$4_1 + 1058516 >> 2] = $21_1;
                                                          HEAP32[$4_1 + 1058512 >> 2] = $26_1;
                                                          HEAP32[264626] = $15_1 + 1;
                                                          $15_1 = HEAP32[264001] + 1 | 0;
                                                          HEAP32[$4_1 + 1058524 >> 2] = $15_1;
                                                          HEAP32[264001] = $15_1;
                                                         }
                                                         $5_1 = 26.0;
                                                         $1_1 = $2($17_1 + $9_1 * .22, $7 + $10_1 * .22);
                                                         if (($8_1 | 0) == 2) {
                                                          break block3229
                                                         }
                                                         $5_1 = $1_1 != $1_1 ? -120.0 : $1_1;
                                                         $5_1 = ($5_1 > -120.0 ? $5_1 : -120.0) - $20_1;
                                                         $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
                                                         $5_1 = ($5_1 > 0.0 ? $5_1 : 0.0) / .22 * 1.05 + 9.0;
                                                         $5_1 = $5_1 != $5_1 ? 62.0 : $5_1;
                                                         $5_1 = $5_1 < 62.0 ? $5_1 : 62.0;
                                                         break block3229;
                                                        }
                                                        $22_1 = 1;
                                                        $9_1 = 0.0;
                                                        break block52;
                                                       }
                                                       if (!($1_1 > 34.0)) {
                                                        break block53
                                                       }
                                                      }
                                                      if (($4_1 & 255) >>> 0 >= 9) {
                                                       break block53
                                                      }
                                                      HEAP32[$3_1 + 280 >> 2] = 0;
                                                      HEAP32[$3_1 + 284 >> 2] = 1072693248;
                                                      HEAP8[$3_1 + 424 | 0] = $4_1 + 1;
                                                      $10_1 = $10_1 * .86;
                                                      $9_1 = $9_1 * .86;
                                                      $5_1 = $1_1 * .085;
                                                      $5_1 = $5_1 != $5_1 ? 15.0 : $5_1;
                                                      $5_1 = $5_1 < 15.0 ? $5_1 : 15.0;
                                                      $14_1 = Math_sqrt($10_1 * $10_1 + ($9_1 * $9_1 + $5_1 * $5_1));
                                                      if ($14_1 > 1.0e-09) {
                                                       break block54
                                                      }
                                                      $14_1 = 1.0;
                                                      $19_1 = 0.0;
                                                      $6_1 = 0.0;
                                                      break block55;
                                                     }
                                                     $22_1 = 1;
                                                     $5_1 = 0.0;
                                                     $9_1 = 0.0;
                                                    }
                                                    $10_1 = 0.0;
                                                    break block23;
                                                   }
                                                   $6_1 = 1.0 / $14_1;
                                                   $14_1 = $10_1 * $6_1;
                                                   $19_1 = $5_1 * $6_1;
                                                   $6_1 = $9_1 * $6_1;
                                                  }
                                                  $15_1 = HEAP32[264626];
                                                  if ($15_1 >>> 0 > 63) {
                                                   break block3229
                                                  }
                                                  $4_1 = Math_imul($15_1, 80);
                                                  HEAPF64[$4_1 + 1058584 >> 3] = $8_1 >>> 0;
                                                  HEAPF64[$4_1 + 1058568 >> 3] = $14_1;
                                                  HEAPF64[$4_1 + 1058560 >> 3] = $19_1;
                                                  HEAPF64[$4_1 + 1058552 >> 3] = $6_1;
                                                  HEAPF64[$4_1 + 1058544 >> 3] = $7;
                                                  HEAPF64[$4_1 + 1058536 >> 3] = $20_1;
                                                  HEAPF64[$4_1 + 1058528 >> 3] = $17_1;
                                                  HEAP32[$4_1 + 1058520 >> 2] = $16_1;
                                                  HEAP32[$4_1 + 1058516 >> 2] = $21_1;
                                                  HEAP32[$4_1 + 1058512 >> 2] = 7;
                                                  HEAP32[264626] = $15_1 + 1;
                                                  $8_1 = HEAP32[264001] + 1 | 0;
                                                  HEAP32[$4_1 + 1058524 >> 2] = $8_1;
                                                  HEAP32[264001] = $8_1;
                                                  $1_1 = $1_1 / 150.0;
                                                  $1_1 = $1_1 != $1_1 ? .4 : $1_1;
                                                  HEAPF64[$4_1 + 1058576 >> 3] = Math_min($1_1 > .4 ? $1_1 : .4, 2.0);
                                                 }
                                                 $11_1 = $11_1 - 1 | 0;
                                                 $1_1 = $18 * $10_1;
                                                 $14_1 = $18 * $5_1;
                                                 $20_1 = $18 * $9_1;
                                                 continue;
                                                };
                                               }
                                               if (($8_1 | 0) <= 0) {
                                                break block23
                                               }
                                               $11_1 = $8_1 & 3;
                                               if ($8_1 >>> 0 >= 4) {
                                                $8_1 = $8_1 & 2147483644;
                                                while (1) {
                                                 $7 = $7 + $1_1 + $1_1 + $1_1 + $1_1;
                                                 $2_1 = $2_1 + $14_1 + $14_1 + $14_1 + $14_1;
                                                 $17_1 = $17_1 + $20_1 + $20_1 + $20_1 + $20_1;
                                                 $8_1 = $8_1 - 4 | 0;
                                                 if ($8_1) {
                                                  continue
                                                 }
                                                 break;
                                                };
                                                if (!$11_1) {
                                                 break block23
                                                }
                                               }
                                               while (1) {
                                                $7 = $7 + $1_1;
                                                $2_1 = $2_1 + $14_1;
                                                $17_1 = $17_1 + $20_1;
                                                $11_1 = $11_1 - 1 | 0;
                                                if ($11_1) {
                                                 continue
                                                }
                                                break;
                                               };
                                              }
                                              HEAPF64[$3_1 + 40 >> 3] = $10_1;
                                              HEAPF64[$3_1 + 32 >> 3] = $5_1;
                                              HEAPF64[$3_1 + 24 >> 3] = $9_1;
                                              HEAP8[$3_1 + 425 | 0] = 0;
                                              HEAP8[$3_1 + 426 | 0] = 1;
                                              HEAPF64[$3_1 + 16 >> 3] = $7;
                                              HEAPF64[$3_1 + 8 >> 3] = $2_1;
                                              HEAPF64[$3_1 >> 3] = $17_1;
                                              $17_1 = $17_1 - $33_1;
                                              $7 = $7 - $30;
                                              HEAPF64[$3_1 + 288 >> 3] = Math_sqrt($17_1 * $17_1 + $7 * $7);
                                              if (!$22_1) {
                                               if (!($23 >= 1.0)) {
                                                break block58
                                               }
                                               if ($27_1 & ($32_1 + 45.0 < $24_1 ^ -1)) {
                                                break block58
                                               }
                                               $5($16_1, 0);
                                               break block58;
                                              }
                                              $20($16_1, $35_1 * .35 + .7);
                                              break block58;
                                             }
                                             if (!($23 >= 1.0)) {
                                              break block58
                                             }
                                             block60 : {
                                              if (!($2($14_1, $9_1) + 4.0 < $10_1)) {
                                               if (($8_1 & 255) != 1) {
                                                break block60
                                               }
                                               $20($16_1, 1.4);
                                               break block58;
                                              }
                                              $5($16_1, 0);
                                              break block58;
                                             }
                                             if ($6_1 > 3.0e4) {
                                              $20($16_1, 3.0);
                                              break block58;
                                             }
                                             if ($6_1 > 1.0e3) {
                                              $20($16_1, 2.2);
                                              break block58;
                                             }
                                             $20($16_1, $6_1 * .02 + 1.0);
                                             break block58;
                                            }
                                            block63 : {
                                             if (!($2_1 < 3.0e4)) {
                                              break block63
                                             }
                                             if (!($10_1 >= 3.0e4)) {
                                              break block63
                                             }
                                             if ($3_1 >>> 0 >= 64) {
                                              break block63
                                             }
                                             $11_1 = Math_imul($3_1, 80);
                                             HEAP32[$11_1 + 1058584 >> 2] = 0;
                                             HEAP32[$11_1 + 1058588 >> 2] = 0;
                                             HEAP32[$11_1 + 1058576 >> 2] = 0;
                                             HEAP32[$11_1 + 1058580 >> 2] = 1072693248;
                                             HEAP32[$11_1 + 1058568 >> 2] = 0;
                                             HEAP32[$11_1 + 1058572 >> 2] = 0;
                                             HEAP32[$11_1 + 1058560 >> 2] = 0;
                                             HEAP32[$11_1 + 1058564 >> 2] = 1072693248;
                                             HEAP32[$11_1 + 1058552 >> 2] = 0;
                                             HEAP32[$11_1 + 1058556 >> 2] = 0;
                                             HEAPF64[$11_1 + 1058544 >> 3] = $5_1;
                                             HEAPF64[$11_1 + 1058536 >> 3] = $10_1;
                                             HEAPF64[$11_1 + 1058528 >> 3] = $9_1;
                                             HEAP32[$11_1 + 1058520 >> 2] = $16_1;
                                             HEAP32[$11_1 + 1058516 >> 2] = $21_1;
                                             HEAP32[$11_1 + 1058512 >> 2] = 11;
                                             HEAP32[264626] = $3_1 + 1;
                                             $3_1 = HEAP32[264001] + 1 | 0;
                                             HEAP32[$11_1 + 1058524 >> 2] = $3_1;
                                             HEAP32[264001] = $3_1;
                                            }
                                            if (!($23 >= 1.0)) {
                                             break block58
                                            }
                                            $5($16_1, 0);
                                           }
                                           global$0 = $13_1 + 48 | 0;
                                           break block46;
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
                                            break block42
                                           }
                                           if (!HEAPU8[$3_1 + 422 | 0]) {
                                            break block42
                                           }
                                          }
                                          HEAP8[$3_1 + 422 | 0] = 0;
                                          $19($12_1 + 168 | 0, $0_1);
                                          $7 = HEAPF64[$12_1 + 168 >> 3];
                                          $6_1 = HEAPF64[$12_1 + 192 >> 3];
                                          $9_1 = HEAPF64[$12_1 + 176 >> 3];
                                          $17_1 = HEAPF64[$12_1 + 200 >> 3];
                                          $18 = HEAPF64[$12_1 + 184 >> 3];
                                          $14_1 = HEAPF64[$12_1 + 208 >> 3];
                                          HEAP8[$3_1 + 423 | 0] = 0;
                                          HEAP32[$3_1 + 72 >> 2] = 0;
                                          HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                          HEAP32[$3_1 + 64 >> 2] = 0;
                                          HEAP32[$3_1 + 68 >> 2] = 0;
                                          HEAP8[$3_1 + 416 | 0] = 16;
                                          HEAP32[$3_1 + 248 >> 2] = 0;
                                          HEAP32[$3_1 + 252 >> 2] = 0;
                                          $2_1 = $5_1 * 19.0;
                                          $5_1 = $10_1 * 19.0;
                                          HEAPF64[$3_1 + 40 >> 3] = $18 * $2_1 + $14_1 * $5_1;
                                          HEAPF64[$3_1 + 32 >> 3] = $2_1 * $9_1 + $5_1 * $17_1;
                                          HEAPF64[$3_1 + 24 >> 3] = $2_1 * $7 + $5_1 * $6_1;
                                          $8_1 = HEAP32[264626];
                                          if ($8_1 >>> 0 > 63) {
                                           break block42
                                          }
                                          $4_1 = Math_imul($8_1, 80);
                                          HEAP32[$4_1 + 1058520 >> 2] = $21_1;
                                          HEAP32[$4_1 + 1058516 >> 2] = $0_1;
                                          HEAP32[$4_1 + 1058512 >> 2] = 26;
                                          $11_1 = HEAP32[$3_1 + 4 >> 2];
                                          HEAP32[$4_1 + 1058528 >> 2] = HEAP32[$3_1 >> 2];
                                          HEAP32[$4_1 + 1058532 >> 2] = $11_1;
                                          $13_1 = HEAP32[$3_1 + 12 >> 2];
                                          HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                          HEAP32[$4_1 + 1058540 >> 2] = $13_1;
                                          $11_1 = HEAP32[$3_1 + 20 >> 2];
                                          HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                          HEAP32[$4_1 + 1058548 >> 2] = $11_1;
                                          HEAP32[$4_1 + 1058552 >> 2] = 0;
                                          HEAP32[$4_1 + 1058556 >> 2] = 0;
                                          HEAP32[$4_1 + 1058560 >> 2] = 0;
                                          HEAP32[$4_1 + 1058564 >> 2] = 0;
                                          HEAP32[$4_1 + 1058568 >> 2] = 0;
                                          HEAP32[$4_1 + 1058572 >> 2] = 0;
                                          HEAP32[$4_1 + 1058584 >> 2] = 0;
                                          HEAP32[$4_1 + 1058588 >> 2] = 0;
                                          HEAP32[$4_1 + 1058576 >> 2] = 0;
                                          HEAP32[$4_1 + 1058580 >> 2] = 1072693248;
                                          HEAP32[264626] = $8_1 + 1;
                                          $8_1 = HEAP32[264001] + 1 | 0;
                                          HEAP32[$4_1 + 1058524 >> 2] = $8_1;
                                          HEAP32[264001] = $8_1;
                                          break block42;
                                         }
                                         HEAP32[$3_1 + 112 >> 2] = 0;
                                         HEAP32[$3_1 + 116 >> 2] = 1074266112;
                                         HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .9;
                                         HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .9;
                                         HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .9;
                                         $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                         if (!($2_1 > 14.0)) {
                                          if (!($2_1 > 7.0)) {
                                           break block42
                                          }
                                          if (!HEAPU8[$3_1 + 422 | 0]) {
                                           break block42
                                          }
                                         }
                                         $13($0_1);
                                         HEAP32[$3_1 + 112 >> 2] = 0;
                                         HEAP32[$3_1 + 116 >> 2] = 1077280768;
                                         $2_1 = HEAPF64[$15_1 + 312 >> 3];
                                         $2_1 = $2_1 != $2_1 ? 20.0 : $2_1;
                                         HEAPF64[$15_1 + 312 >> 3] = $2_1 > 20.0 ? $2_1 : 20.0;
                                         $8($0_1, 31);
                                         break block42;
                                        }
                                        if (HEAPU8[$15_1 + 416 | 0] == 18) {
                                         break block46
                                        }
                                        $13($0_1);
                                        break block46;
                                       }
                                       HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .9;
                                       HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .9;
                                       HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .9;
                                       break block42;
                                      }
                                      HEAP32[$3_1 + 40 >> 2] = 0;
                                      HEAP32[$3_1 + 44 >> 2] = 0;
                                      HEAP32[$3_1 + 32 >> 2] = 0;
                                      HEAP32[$3_1 + 36 >> 2] = 0;
                                      HEAP32[$3_1 + 24 >> 2] = 0;
                                      HEAP32[$3_1 + 28 >> 2] = 0;
                                      break block42;
                                     }
                                     $6_1 = -1.0;
                                     break block97;
                                    }
                                    if ($2_1 > 52.0) {
                                     break block123
                                    }
                                    break block46;
                                   }
                                   $4_1 = Math_imul($22_1, 80);
                                   HEAP32[$4_1 + 1058520 >> 2] = $21_1;
                                   HEAP32[$4_1 + 1058516 >> 2] = $0_1;
                                   HEAP32[$4_1 + 1058512 >> 2] = 16;
                                   $13_1 = HEAP32[$12_1 + 52 >> 2];
                                   HEAP32[$4_1 + 1058528 >> 2] = HEAP32[$12_1 + 48 >> 2];
                                   HEAP32[$4_1 + 1058532 >> 2] = $13_1;
                                   $11_1 = HEAP32[$12_1 + 60 >> 2];
                                   HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$12_1 + 56 >> 2];
                                   HEAP32[$4_1 + 1058540 >> 2] = $11_1;
                                   $13_1 = HEAP32[$12_1 + 68 >> 2];
                                   HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$12_1 + 64 >> 2];
                                   HEAP32[$4_1 + 1058548 >> 2] = $13_1;
                                   $11_1 = HEAP32[$12_1 + 28 >> 2];
                                   HEAP32[$4_1 + 1058552 >> 2] = HEAP32[$12_1 + 24 >> 2];
                                   HEAP32[$4_1 + 1058556 >> 2] = $11_1;
                                   $13_1 = HEAP32[$12_1 + 36 >> 2];
                                   HEAP32[$4_1 + 1058560 >> 2] = HEAP32[$12_1 + 32 >> 2];
                                   HEAP32[$4_1 + 1058564 >> 2] = $13_1;
                                   $11_1 = HEAP32[$12_1 + 44 >> 2];
                                   HEAP32[$4_1 + 1058568 >> 2] = HEAP32[$12_1 + 40 >> 2];
                                   HEAP32[$4_1 + 1058572 >> 2] = $11_1;
                                   $27_1 = HEAP32[264001] + 1 | 0;
                                   HEAP32[$4_1 + 1058524 >> 2] = $27_1;
                                   HEAP32[264001] = $27_1;
                                   HEAP32[$4_1 + 1058584 >> 2] = 0;
                                   HEAP32[$4_1 + 1058588 >> 2] = 0;
                                   HEAPF64[$4_1 + 1058576 >> 3] = $23 * .6;
                                   HEAP32[264626] = $22_1 + 1;
                                   break block144;
                                  }
                                  $4_1 = Math_imul($22_1, 80);
                                  HEAP32[$4_1 + 1058520 >> 2] = $21_1;
                                  HEAP32[$4_1 + 1058516 >> 2] = $0_1;
                                  HEAP32[$4_1 + 1058512 >> 2] = 2;
                                  $13_1 = HEAP32[$12_1 + 52 >> 2];
                                  HEAP32[$4_1 + 1058528 >> 2] = HEAP32[$12_1 + 48 >> 2];
                                  HEAP32[$4_1 + 1058532 >> 2] = $13_1;
                                  $11_1 = HEAP32[$12_1 + 60 >> 2];
                                  HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$12_1 + 56 >> 2];
                                  HEAP32[$4_1 + 1058540 >> 2] = $11_1;
                                  $13_1 = HEAP32[$12_1 + 68 >> 2];
                                  HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$12_1 + 64 >> 2];
                                  HEAP32[$4_1 + 1058548 >> 2] = $13_1;
                                  $11_1 = HEAP32[$12_1 + 28 >> 2];
                                  HEAP32[$4_1 + 1058552 >> 2] = HEAP32[$12_1 + 24 >> 2];
                                  HEAP32[$4_1 + 1058556 >> 2] = $11_1;
                                  $13_1 = HEAP32[$12_1 + 36 >> 2];
                                  HEAP32[$4_1 + 1058560 >> 2] = HEAP32[$12_1 + 32 >> 2];
                                  HEAP32[$4_1 + 1058564 >> 2] = $13_1;
                                  $11_1 = HEAP32[$12_1 + 44 >> 2];
                                  HEAP32[$4_1 + 1058568 >> 2] = HEAP32[$12_1 + 40 >> 2];
                                  HEAP32[$4_1 + 1058572 >> 2] = $11_1;
                                  $11_1 = HEAP32[264001] + 1 | 0;
                                  HEAP32[$4_1 + 1058524 >> 2] = $11_1;
                                  HEAP32[264001] = $11_1;
                                  HEAPF64[$4_1 + 1058584 >> 3] = $9_1;
                                  HEAPF64[$4_1 + 1058576 >> 3] = $23;
                                  HEAP32[264626] = $22_1 + 1;
                                  break block151;
                                 }
                                 HEAPF64[$3_1 + 40 >> 3] = $9_1 * 3.0;
                                 HEAPF64[$3_1 + 32 >> 3] = $6_1 * 3.0;
                                 HEAPF64[$3_1 + 24 >> 3] = $7 * 3.0;
                                 $2_1 = $5_1 + -2.15;
                                 $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                 $5_1 = $2_1 > 0.0 ? $2_1 : 0.0;
                                 $2_1 = $5_1 * $9_1 + HEAPF64[$3_1 + 16 >> 3];
                                 HEAPF64[$3_1 + 16 >> 3] = $2_1;
                                 HEAPF64[$3_1 + 8 >> 3] = $5_1 * $6_1 + HEAPF64[$3_1 + 8 >> 3];
                                 $5_1 = $5_1 * $7 + HEAPF64[$3_1 >> 3];
                                 HEAPF64[$3_1 >> 3] = $5_1;
                                 break block225;
                                }
                                if (!$31_1) {
                                 break block241
                                }
                               }
                               if (!(HEAPF64[$3_1 + 64 >> 3] > 5.0)) {
                                break block241
                               }
                               $5_1 = HEAPF64[$3_1 + 88 >> 3];
                               if (!($5_1 > 50.0)) {
                                break block241
                               }
                               if (!(HEAPF64[$3_1 + 104 >> 3] > 120.0)) {
                                break block241
                               }
                               HEAP32[$3_1 + 256 >> 2] = 0;
                               HEAP32[$3_1 + 260 >> 2] = 1078198272;
                               HEAP8[$3_1 + 416 | 0] = 11;
                               HEAP16[$3_1 + 422 >> 1] = 0;
                               HEAP32[$3_1 + 72 >> 2] = 0;
                               HEAP32[$3_1 + 76 >> 2] = -1074790400;
                               HEAP32[$3_1 + 64 >> 2] = 0;
                               HEAP32[$3_1 + 68 >> 2] = 0;
                               HEAP32[$3_1 + 248 >> 2] = 0;
                               HEAP32[$3_1 + 252 >> 2] = 0;
                               HEAP32[$3_1 + 144 >> 2] = 0;
                               HEAP32[$3_1 + 148 >> 2] = 1076625408;
                               HEAPF64[$3_1 + 88 >> 3] = $5_1 + -50.0;
                               break block42;
                              }
                              if (!($4_1 & 3)) {
                               break block236
                              }
                              if (HEAPU8[$3_1 + 427 | 0]) {
                               break block236
                              }
                              HEAPF64[$3_1 + 144 >> 3] = $2_1 + -2.0;
                             }
                             if (!($2_1 < HEAPF64[$3_1 + 64 >> 3])) {
                              break block42
                             }
                             $13($0_1);
                             HEAP32[$3_1 + 112 >> 2] = 0;
                             HEAP32[$3_1 + 116 >> 2] = 1075314688;
                             $8($0_1, 31);
                             break block42;
                            }
                            $10_1 = HEAPF64[$3_1 + 176 >> 3];
                            $5_1 = (1.0 - $7) * ($4_1 ? 15.0 : 3.0) + $7 * $10_1;
                            HEAPF64[$3_1 + 40 >> 3] = $6_1 * $5_1;
                            HEAPF64[$3_1 + 32 >> 3] = $9_1 * $5_1;
                            HEAPF64[$3_1 + 24 >> 3] = $17_1 * $5_1;
                            block244 : {
                             if (!($2_1 < 9.0)) {
                              break block244
                             }
                             if (!($10_1 > 50.0)) {
                              break block244
                             }
                             $5_1 = HEAPF64[$3_1 + 112 >> 3];
                             $5_1 = $5_1 != $5_1 ? 1.0 : $5_1;
                             HEAPF64[$3_1 + 112 >> 3] = $5_1 > 1.0 ? $5_1 : 1.0;
                            }
                            if ($2_1 > 7.0) {
                             if ($8($0_1, 27)) {
                              break block46
                             }
                            }
                            if ($2_1 > 9.0) {
                             if ($8($0_1, 4)) {
                              break block46
                             }
                            }
                            if (!($2_1 > 15.0)) {
                             break block42
                            }
                            $13($0_1);
                            break block42;
                           }
                           $2_1 = $2($5_1, $2_1);
                           if ($2_1 > HEAPF64[$3_1 + 8 >> 3]) {
                            HEAPF64[$3_1 + 8 >> 3] = $2_1
                           }
                           HEAP8[$3_1 + 437 | 0] = 0;
                           $13($0_1);
                           $8($0_1, 31);
                           break block46;
                          }
                          block248 : {
                           if (!($10_1 > 7.0)) {
                            break block248
                           }
                           if (HEAPU8[$3_1 + 422 | 0] != 4) {
                            break block248
                           }
                           HEAP8[$3_1 + 437 | 0] = 0;
                           $8($0_1, 4);
                           break block46;
                          }
                          $5_1 = $9_1 * $2_1;
                          HEAPF64[$3_1 + 40 >> 3] = $5_1;
                          $6_1 = $6_1 * $2_1;
                          HEAPF64[$3_1 + 32 >> 3] = $6_1;
                          $2_1 = $7 * $2_1;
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
                          HEAP8[$3_1 + 425 | 0] = 0;
                          HEAP8[$3_1 + 426 | 0] = 1;
                          if (!$31_1) {
                           break block46
                          }
                          if (!($10_1 > 5.0)) {
                           break block46
                          }
                          HEAP8[$3_1 + 416 | 0] = 11;
                          HEAP8[$3_1 + 437 | 0] = 0;
                          HEAP8[$3_1 + 423 | 0] = 0;
                          HEAP32[$3_1 + 72 >> 2] = 0;
                          HEAP32[$3_1 + 76 >> 2] = -1074790400;
                          HEAP32[$3_1 + 64 >> 2] = 0;
                          HEAP32[$3_1 + 68 >> 2] = 0;
                          HEAP32[$3_1 + 248 >> 2] = 0;
                          HEAP32[$3_1 + 252 >> 2] = 0;
                          HEAP32[$3_1 + 144 >> 2] = 0;
                          HEAP32[$3_1 + 148 >> 2] = 1075052544;
                          if (HEAPU8[$3_1 + 422 | 0] != 8) {
                           break block46
                          }
                          HEAP8[$3_1 + 422 | 0] = 0;
                          break block46;
                         }
                         HEAP8[$4_1 + 59 | 0] = $22_1;
                         HEAP8[$4_1 + 58 | 0] = 0;
                         HEAP8[$4_1 + 57 | 0] = $0_1;
                         HEAP8[$4_1 + 56 | 0] = 1;
                         HEAP32[$4_1 + 48 >> 2] = 0;
                         HEAP32[$4_1 + 52 >> 2] = 1080213504;
                         HEAPF64[$4_1 + 16 >> 3] = $17_1;
                         HEAPF64[$4_1 + 8 >> 3] = $18;
                         HEAPF64[$4_1 >> 3] = $14_1;
                         $6_1 = $9_1 * .5 + 120.0;
                         $9_1 = $10_1 * 10.0 + (+($8_1 >>> 8 >>> 0) * 5.9604644775390625e-08 + -.5) * 26.0;
                         HEAPF64[$4_1 + 40 >> 3] = $6_1 * $7 + ($19_1 * $9_1 + 0.0);
                         HEAPF64[$4_1 + 32 >> 3] = $6_1 * $5_1 + ($24_1 * $9_1 + ((+($16_1 >>> 8 >>> 0) * 5.9604644775390625e-08 + -.5) * 16.0 + 4.0));
                         HEAPF64[$4_1 + 24 >> 3] = $6_1 * $2_1 + ($23 * $9_1 + 0.0);
                        }
                        $8_1 = HEAP32[264626];
                        if ($8_1 >>> 0 > 63) {
                         break block168
                        }
                        $4_1 = Math_imul($8_1, 80);
                        HEAPF64[$4_1 + 1058584 >> 3] = $10_1;
                        HEAP32[$4_1 + 1058576 >> 2] = 0;
                        HEAP32[$4_1 + 1058580 >> 2] = 1072693248;
                        HEAPF64[$4_1 + 1058568 >> 3] = $7;
                        HEAPF64[$4_1 + 1058560 >> 3] = $5_1;
                        HEAPF64[$4_1 + 1058552 >> 3] = $2_1;
                        HEAPF64[$4_1 + 1058544 >> 3] = $17_1;
                        HEAPF64[$4_1 + 1058536 >> 3] = $18;
                        HEAPF64[$4_1 + 1058528 >> 3] = $14_1;
                        HEAP32[$4_1 + 1058520 >> 2] = $21_1;
                        HEAP32[$4_1 + 1058516 >> 2] = $0_1;
                        HEAP32[$4_1 + 1058512 >> 2] = 12;
                        HEAP32[264626] = $8_1 + 1;
                        $8_1 = HEAP32[264001] + 1 | 0;
                        HEAP32[$4_1 + 1058524 >> 2] = $8_1;
                        HEAP32[264001] = $8_1;
                       }
                       $2_1 = HEAPF64[$3_1 + 64 >> 3];
                      }
                      block250 : {
                       if (!($2_1 > 8.0)) {
                        break block250
                       }
                       if (!(HEAPF64[$3_1 + 136 >> 3] > 18.0 & HEAPF64[$3_1 + 88 >> 3] > 260.0)) {
                        if (!$8($0_1, 2)) {
                         break block250
                        }
                        break block46;
                       }
                       HEAP8[$3_1 + 416 | 0] = 8;
                       HEAP32[$3_1 + 136 >> 2] = 0;
                       HEAP32[$3_1 + 140 >> 2] = 0;
                       HEAP8[$3_1 + 423 | 0] = 0;
                       HEAP32[$3_1 + 72 >> 2] = 0;
                       HEAP32[$3_1 + 76 >> 2] = -1074790400;
                       HEAP32[$3_1 + 64 >> 2] = 0;
                       HEAP32[$3_1 + 68 >> 2] = 0;
                       HEAP32[$3_1 + 248 >> 2] = 0;
                       HEAP32[$3_1 + 252 >> 2] = 0;
                       break block42;
                      }
                      if ($2_1 > 6.5) {
                       if ($8($0_1, 29)) {
                        break block46
                       }
                      }
                      if (!($2_1 > 14.0)) {
                       break block42
                      }
                      $13($0_1);
                      break block42;
                     }
                     $5_1 = 0.0;
                     $7 = 1.0;
                     $6_1 = 0.0;
                     $4_1 = HEAPF64[$26_1 >> 3] > 0.0 ? $28_1 : $15_1;
                     $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                     $9_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                     $10_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                     $17_1 = Math_sqrt($2_1 * $2_1 + $9_1 * $9_1 + $10_1 * $10_1);
                     if ($17_1 > 1.0e-09) {
                      $5_1 = 1.0 / $17_1;
                      $7 = $10_1 * $5_1;
                      $6_1 = $9_1 * $5_1;
                      $5_1 = $2_1 * $5_1;
                     }
                     HEAPF64[$12_1 + 88 >> 3] = $7;
                     HEAPF64[$12_1 + 80 >> 3] = $6_1;
                     HEAPF64[$12_1 + 72 >> 3] = $5_1;
                     $2_1 = HEAPF64[$3_1 + 64 >> 3];
                     $9_1 = HEAPF64[$3_1 + 72 >> 3];
                     block255 : {
                      if (!($9_1 < 3.0)) {
                       break block255
                      }
                      if (!($2_1 >= 3.0)) {
                       break block255
                      }
                      $8_1 = HEAP32[264626];
                      if ($8_1 >>> 0 > 63) {
                       break block255
                      }
                      $4_1 = Math_imul($8_1, 80);
                      HEAP32[$4_1 + 1058520 >> 2] = $21_1;
                      HEAP32[$4_1 + 1058516 >> 2] = $0_1;
                      HEAP32[$4_1 + 1058512 >> 2] = 1;
                      $13_1 = HEAP32[$3_1 + 4 >> 2];
                      HEAP32[$4_1 + 1058528 >> 2] = HEAP32[$3_1 >> 2];
                      HEAP32[$4_1 + 1058532 >> 2] = $13_1;
                      $11_1 = HEAP32[$3_1 + 12 >> 2];
                      HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$3_1 + 8 >> 2];
                      HEAP32[$4_1 + 1058540 >> 2] = $11_1;
                      $13_1 = HEAP32[$3_1 + 20 >> 2];
                      HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$3_1 + 16 >> 2];
                      HEAP32[$4_1 + 1058548 >> 2] = $13_1;
                      $11_1 = HEAP32[$12_1 + 76 >> 2];
                      HEAP32[$4_1 + 1058552 >> 2] = HEAP32[$12_1 + 72 >> 2];
                      HEAP32[$4_1 + 1058556 >> 2] = $11_1;
                      $13_1 = HEAP32[$12_1 + 84 >> 2];
                      HEAP32[$4_1 + 1058560 >> 2] = HEAP32[$12_1 + 80 >> 2];
                      HEAP32[$4_1 + 1058564 >> 2] = $13_1;
                      $11_1 = HEAP32[$12_1 + 92 >> 2];
                      HEAP32[$4_1 + 1058568 >> 2] = HEAP32[$12_1 + 88 >> 2];
                      HEAP32[$4_1 + 1058572 >> 2] = $11_1;
                      $16_1 = HEAP32[264001] + 1 | 0;
                      HEAP32[$4_1 + 1058524 >> 2] = $16_1;
                      HEAP32[264001] = $16_1;
                      HEAP32[$4_1 + 1058584 >> 2] = 0;
                      HEAP32[$4_1 + 1058588 >> 2] = 1075970048;
                      HEAP32[$4_1 + 1058576 >> 2] = 0;
                      HEAP32[$4_1 + 1058580 >> 2] = 1073741824;
                      HEAP32[264626] = $8_1 + 1;
                     }
                     block258 : {
                      block259 : {
                       if (!($9_1 < 8.0 & $2_1 >= 8.0)) {
                        if (!($2_1 > 8.0)) {
                         break block258
                        }
                        if (!($2_1 < 12.0)) {
                         break block258
                        }
                        if (HEAPU8[$3_1 + 423 | 0]) {
                         break block259
                        }
                       }
                       $4_1 = HEAPU8[$3_1 + 421 | 0];
                       $16_1 = $25($0_1, 5.0) & 255;
                       if (!$16_1) {
                        break block259
                       }
                       $8_1 = $4_1 >>> 0 <= 1 ? 1 : $4_1;
                       HEAP8[$3_1 + 423 | 0] = 1;
                       $2_1 = HEAPF64[$3_1 + 16 >> 3];
                       HEAPF64[$12_1 + 112 >> 3] = $2_1 + (HEAPF64[$15_1 + 16 >> 3] - $2_1) * .66 + 0.0;
                       $2_1 = HEAPF64[$3_1 + 8 >> 3];
                       HEAPF64[$12_1 + 104 >> 3] = $2_1 + (HEAPF64[$15_1 + 8 >> 3] - $2_1) * .66 + 1.35;
                       $2_1 = HEAPF64[$3_1 >> 3];
                       HEAPF64[$12_1 + 96 >> 3] = $2_1 + (HEAPF64[$15_1 >> 3] - $2_1) * .66 + 0.0;
                       block267 : {
                        block269 : {
                         block270 : {
                          block266 : {
                           block261 : {
                            switch ($16_1 - 2 | 0) {
                            case 0:
                             block268 : {
                              if ($4_1 >>> 0 <= 2) {
                               if (!(!HEAPU8[$3_1 + 427 | 0] & ($4_1 | 0) == 2)) {
                                HEAPF64[$15_1 + 104 >> 3] = HEAPF64[$15_1 + 104 >> 3] + +($8_1 >>> 0) * -230.0;
                                $2_1 = +((($8_1 << 4) + 38 & 246) >>> 0);
                                HEAPF64[$15_1 + 40 >> 3] = $7 * $2_1;
                                HEAPF64[$15_1 + 32 >> 3] = $6_1 * $2_1;
                                HEAPF64[$15_1 + 24 >> 3] = $5_1 * $2_1;
                                $15($0_1, $21_1, +((Math_imul($8_1, 18) & 254) >>> 0));
                                $16_1 = HEAP32[264626];
                                if ($16_1 >>> 0 < 64) {
                                 break block266
                                }
                                break block267;
                               }
                               HEAP32[$15_1 + 128 >> 2] = 0;
                               HEAP32[$15_1 + 132 >> 2] = 0;
                               HEAP32[$15_1 + 104 >> 2] = 0;
                               HEAP32[$15_1 + 108 >> 2] = 0;
                               $15($0_1, $21_1, 34.0);
                               $21($21_1, $12_1 + 96 | 0, $12_1 + 72 | 0);
                               if (HEAPF64[$15_1 + 80 >> 3] <= 0.0) {
                                break block268
                               }
                               HEAP32[263962] = -1717986918;
                               HEAP32[263963] = 1068079513;
                               HEAP32[263960] = 0;
                               HEAP32[263961] = 1075838976;
                               HEAP32[263964] = 1889785610;
                               HEAP32[263965] = 1070008893;
                               HEAP32[263958] = -1717986918;
                               HEAP32[263959] = 1068079513;
                               HEAPF64[$15_1 + 40 >> 3] = $7 * 9.0;
                               HEAPF64[$15_1 + 32 >> 3] = $6_1 * 9.0;
                               HEAPF64[$15_1 + 24 >> 3] = $5_1 * 9.0;
                               break block259;
                              }
                              HEAP32[$15_1 + 128 >> 2] = 0;
                              HEAP32[$15_1 + 132 >> 2] = 0;
                              HEAP32[$15_1 + 104 >> 2] = 0;
                              HEAP32[$15_1 + 108 >> 2] = 0;
                              $15($0_1, $21_1, 70.0);
                              $21($21_1, $12_1 + 96 | 0, $12_1 + 72 | 0);
                             }
                             HEAPF64[$15_1 + 264 >> 3] = HEAPF64[$15_1 + 264 >> 3] + 1.0;
                             $8_1 = HEAPU8[$3_1 + 419 | 0];
                             $16_1 = HEAP32[264626];
                             if ($16_1 >>> 0 >= 64) {
                              break block269
                             }
                             $4_1 = Math_imul($16_1, 80);
                             HEAP32[$4_1 + 1058520 >> 2] = $21_1;
                             HEAP32[$4_1 + 1058516 >> 2] = $0_1;
                             HEAP32[$4_1 + 1058512 >> 2] = 3;
                             $13_1 = HEAP32[$12_1 + 100 >> 2];
                             HEAP32[$4_1 + 1058528 >> 2] = HEAP32[$12_1 + 96 >> 2];
                             HEAP32[$4_1 + 1058532 >> 2] = $13_1;
                             $11_1 = HEAP32[$12_1 + 108 >> 2];
                             HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$12_1 + 104 >> 2];
                             HEAP32[$4_1 + 1058540 >> 2] = $11_1;
                             $13_1 = HEAP32[$12_1 + 116 >> 2];
                             HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$12_1 + 112 >> 2];
                             HEAP32[$4_1 + 1058548 >> 2] = $13_1;
                             $11_1 = HEAP32[$12_1 + 76 >> 2];
                             HEAP32[$4_1 + 1058552 >> 2] = HEAP32[$12_1 + 72 >> 2];
                             HEAP32[$4_1 + 1058556 >> 2] = $11_1;
                             $13_1 = HEAP32[$12_1 + 84 >> 2];
                             HEAP32[$4_1 + 1058560 >> 2] = HEAP32[$12_1 + 80 >> 2];
                             HEAP32[$4_1 + 1058564 >> 2] = $13_1;
                             $11_1 = HEAP32[$12_1 + 92 >> 2];
                             HEAP32[$4_1 + 1058568 >> 2] = HEAP32[$12_1 + 88 >> 2];
                             HEAP32[$4_1 + 1058572 >> 2] = $11_1;
                             $22_1 = HEAP32[264001] + 1 | 0;
                             HEAP32[$4_1 + 1058524 >> 2] = $22_1;
                             HEAP32[264001] = $22_1;
                             HEAPF64[$4_1 + 1058584 >> 3] = ($8_1 & 255) >>> 0;
                             HEAP32[$4_1 + 1058576 >> 2] = 0;
                             HEAP32[$4_1 + 1058580 >> 2] = 1073741824;
                             HEAP32[264626] = $16_1 + 1;
                             break block269;
                            default:
                             HEAP32[$12_1 + 200 >> 2] = 0;
                             HEAP32[$12_1 + 204 >> 2] = 1080336384;
                             HEAP32[$12_1 + 192 >> 2] = 0;
                             HEAP32[$12_1 + 196 >> 2] = 1080213504;
                             HEAP32[$12_1 + 184 >> 2] = 0;
                             HEAP32[$12_1 + 188 >> 2] = 1079771136;
                             HEAP32[$12_1 + 176 >> 2] = 0;
                             HEAP32[$12_1 + 180 >> 2] = 1079214080;
                             $15($0_1, $21_1, HEAPF64[($12_1 + 168 | 0) + (($8_1 >>> 0 >= 4 ? 4 : $8_1) << 3) >> 3]);
                             HEAPF64[$15_1 + 264 >> 3] = HEAPF64[$15_1 + 264 >> 3] + 1.0;
                             $16_1 = HEAPU8[$3_1 + 419 | 0];
                             $22_1 = HEAP32[264626];
                             if ($22_1 >>> 0 >= 64) {
                              break block270
                             }
                             $4_1 = Math_imul($22_1, 80);
                             HEAP32[$4_1 + 1058520 >> 2] = $21_1;
                             HEAP32[$4_1 + 1058516 >> 2] = $0_1;
                             HEAP32[$4_1 + 1058512 >> 2] = 3;
                             $13_1 = HEAP32[$12_1 + 100 >> 2];
                             HEAP32[$4_1 + 1058528 >> 2] = HEAP32[$12_1 + 96 >> 2];
                             HEAP32[$4_1 + 1058532 >> 2] = $13_1;
                             $11_1 = HEAP32[$12_1 + 108 >> 2];
                             HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$12_1 + 104 >> 2];
                             HEAP32[$4_1 + 1058540 >> 2] = $11_1;
                             $13_1 = HEAP32[$12_1 + 116 >> 2];
                             HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$12_1 + 112 >> 2];
                             HEAP32[$4_1 + 1058548 >> 2] = $13_1;
                             $11_1 = HEAP32[$12_1 + 76 >> 2];
                             HEAP32[$4_1 + 1058552 >> 2] = HEAP32[$12_1 + 72 >> 2];
                             HEAP32[$4_1 + 1058556 >> 2] = $11_1;
                             $13_1 = HEAP32[$12_1 + 84 >> 2];
                             HEAP32[$4_1 + 1058560 >> 2] = HEAP32[$12_1 + 80 >> 2];
                             HEAP32[$4_1 + 1058564 >> 2] = $13_1;
                             $11_1 = HEAP32[$12_1 + 92 >> 2];
                             HEAP32[$4_1 + 1058568 >> 2] = HEAP32[$12_1 + 88 >> 2];
                             HEAP32[$4_1 + 1058572 >> 2] = $11_1;
                             $27_1 = HEAP32[264001] + 1 | 0;
                             HEAP32[$4_1 + 1058524 >> 2] = $27_1;
                             HEAP32[264001] = $27_1;
                             HEAPF64[$4_1 + 1058584 >> 3] = ($16_1 & 255) >>> 0;
                             HEAPF64[$4_1 + 1058576 >> 3] = ($8_1 >>> 0 >= 3 ? 3 : $8_1) >>> 0;
                             HEAP32[264626] = $22_1 + 1;
                             break block270;
                            case 1:
                             break block261;
                            };
                           }
                           $22($21_1, $0_1, $12_1 + 96 | 0, $12_1 + 72 | 0);
                           break block259;
                          }
                          $4_1 = Math_imul($16_1, 80);
                          HEAP32[$4_1 + 1058520 >> 2] = $21_1;
                          HEAP32[$4_1 + 1058516 >> 2] = $0_1;
                          HEAP32[$4_1 + 1058512 >> 2] = 16;
                          $13_1 = HEAP32[$12_1 + 100 >> 2];
                          HEAP32[$4_1 + 1058528 >> 2] = HEAP32[$12_1 + 96 >> 2];
                          HEAP32[$4_1 + 1058532 >> 2] = $13_1;
                          $11_1 = HEAP32[$12_1 + 108 >> 2];
                          HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$12_1 + 104 >> 2];
                          HEAP32[$4_1 + 1058540 >> 2] = $11_1;
                          $13_1 = HEAP32[$12_1 + 116 >> 2];
                          HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$12_1 + 112 >> 2];
                          HEAP32[$4_1 + 1058548 >> 2] = $13_1;
                          $11_1 = HEAP32[$12_1 + 76 >> 2];
                          HEAP32[$4_1 + 1058552 >> 2] = HEAP32[$12_1 + 72 >> 2];
                          HEAP32[$4_1 + 1058556 >> 2] = $11_1;
                          $13_1 = HEAP32[$12_1 + 84 >> 2];
                          HEAP32[$4_1 + 1058560 >> 2] = HEAP32[$12_1 + 80 >> 2];
                          HEAP32[$4_1 + 1058564 >> 2] = $13_1;
                          $11_1 = HEAP32[$12_1 + 92 >> 2];
                          HEAP32[$4_1 + 1058568 >> 2] = HEAP32[$12_1 + 88 >> 2];
                          HEAP32[$4_1 + 1058572 >> 2] = $11_1;
                          $22_1 = HEAP32[264001] + 1 | 0;
                          HEAP32[$4_1 + 1058524 >> 2] = $22_1;
                          HEAP32[264001] = $22_1;
                          HEAP32[$4_1 + 1058584 >> 2] = 0;
                          HEAP32[$4_1 + 1058588 >> 2] = 1072693248;
                          HEAPF64[$4_1 + 1058576 >> 3] = ($8_1 + 1 & 255) >>> 0;
                          HEAP32[264626] = $16_1 + 1;
                          break block267;
                         }
                         HEAP32[263962] = 515396076;
                         HEAP32[263963] = 1067576197;
                         HEAP32[263964] = 1889785610;
                         HEAP32[263965] = 1070008893;
                         HEAP32[263958] = 515396076;
                         HEAP32[263959] = 1067576197;
                         HEAPF64[131980] = +($8_1 >>> 0) * 3.0 + 7.0;
                         $16($0_1, $21_1, $16_1, $8_1, HEAPF64[$15_1 + 80 >> 3] <= 0.0 ? 68.0 : $16_1 & 255 ? 26.0 : 54.0);
                         break block259;
                        }
                        HEAP32[263962] = 515396076;
                        HEAP32[263963] = 1067576197;
                        HEAP32[263960] = 0;
                        HEAP32[263961] = 1076756480;
                        HEAP32[263964] = 1889785610;
                        HEAP32[263965] = 1070008893;
                        HEAP32[263958] = 515396076;
                        HEAP32[263959] = 1067576197;
                        $16($0_1, $21_1, $8_1, 1, 54.0);
                        break block259;
                       }
                       HEAP32[263962] = 1202590843;
                       HEAP32[263963] = 1067743969;
                       HEAP32[263960] = 0;
                       HEAP32[263961] = 1075970048;
                       HEAP32[263964] = 1889785610;
                       HEAP32[263965] = 1070008893;
                       HEAP32[263958] = 1202590843;
                       HEAP32[263959] = 1067743969;
                       if (!(HEAPF64[$15_1 + 104 >> 3] <= 0.0)) {
                        break block259
                       }
                       $21($21_1, $12_1 + 96 | 0, $12_1 + 72 | 0);
                      }
                      $2_1 = HEAPF64[$3_1 + 64 >> 3];
                     }
                     $7 = HEAPF64[$3_1 + 104 >> 3];
                     block272 : {
                      if (HEAPU8[$3_1 + 423 | 0] == 1) {
                       $5_1 = 13.0;
                       if (!($2_1 > 9.5)) {
                        break block272
                       }
                       if (!$8($0_1, 30)) {
                        break block272
                       }
                       break block46;
                      }
                      $5_1 = 17.0;
                      if (!($2_1 > 17.0)) {
                       break block272
                      }
                      if ($8($0_1, 30)) {
                       break block46
                      }
                     }
                     if ($2_1 > $5_1) {
                      if ($8($0_1, 1)) {
                       break block46
                      }
                     }
                     block275 : {
                      block274 : {
                       if (!$31_1) {
                        break block274
                       }
                       if (!($2_1 > 17.0)) {
                        break block274
                       }
                       if ($7 > 60.0) {
                        break block275
                       }
                      }
                      if (!($2_1 > 27.0)) {
                       break block42
                      }
                      $13($0_1);
                      break block42;
                     }
                     HEAP8[$3_1 + 423 | 0] = 0;
                     HEAP32[$3_1 + 72 >> 2] = 0;
                     HEAP32[$3_1 + 76 >> 2] = -1074790400;
                     HEAP32[$3_1 + 64 >> 2] = 0;
                     HEAP32[$3_1 + 68 >> 2] = 0;
                     HEAP8[$3_1 + 416 | 0] = 11;
                     HEAP32[$3_1 + 248 >> 2] = 0;
                     HEAP32[$3_1 + 252 >> 2] = 0;
                     HEAP32[$3_1 + 144 >> 2] = 0;
                     HEAP32[$3_1 + 148 >> 2] = 1075052544;
                     if (HEAPU8[$3_1 + 422 | 0] != 8) {
                      break block46
                     }
                     HEAP8[$3_1 + 422 | 0] = 0;
                     break block46;
                    }
                    HEAP32[$3_1 + 128 >> 2] = 0;
                    HEAP32[$3_1 + 132 >> 2] = 0;
                    if (!($5_1 < 4.0)) {
                     HEAP8[$3_1 + 423 | 0] = 0;
                     HEAP32[$3_1 + 72 >> 2] = 0;
                     HEAP32[$3_1 + 76 >> 2] = -1074790400;
                     HEAP32[$3_1 + 64 >> 2] = 0;
                     HEAP32[$3_1 + 68 >> 2] = 0;
                     HEAP8[$3_1 + 416 | 0] = 5;
                     HEAP32[$3_1 + 248 >> 2] = 0;
                     HEAP32[$3_1 + 252 >> 2] = 0;
                     if (!($5_1 < 900.0)) {
                      break block42
                     }
                     $8_1 = HEAP32[264626];
                     if ($8_1 >>> 0 > 63) {
                      break block42
                     }
                     $4_1 = Math_imul($8_1, 80);
                     HEAP32[$4_1 + 1058520 >> 2] = $21_1;
                     HEAP32[$4_1 + 1058516 >> 2] = $0_1;
                     HEAP32[$4_1 + 1058512 >> 2] = 28;
                     $13_1 = HEAP32[$3_1 + 4 >> 2];
                     HEAP32[$4_1 + 1058528 >> 2] = HEAP32[$3_1 >> 2];
                     HEAP32[$4_1 + 1058532 >> 2] = $13_1;
                     $11_1 = HEAP32[$3_1 + 12 >> 2];
                     HEAP32[$4_1 + 1058536 >> 2] = HEAP32[$3_1 + 8 >> 2];
                     HEAP32[$4_1 + 1058540 >> 2] = $11_1;
                     $13_1 = HEAP32[$3_1 + 20 >> 2];
                     HEAP32[$4_1 + 1058544 >> 2] = HEAP32[$3_1 + 16 >> 2];
                     HEAP32[$4_1 + 1058548 >> 2] = $13_1;
                     HEAP32[$4_1 + 1058552 >> 2] = 0;
                     HEAP32[$4_1 + 1058556 >> 2] = 0;
                     HEAP32[$4_1 + 1058560 >> 2] = 0;
                     HEAP32[$4_1 + 1058564 >> 2] = 0;
                     HEAP32[$4_1 + 1058568 >> 2] = 0;
                     HEAP32[$4_1 + 1058572 >> 2] = 0;
                     HEAP32[$4_1 + 1058584 >> 2] = 0;
                     HEAP32[$4_1 + 1058588 >> 2] = 1072693248;
                     HEAPF64[$4_1 + 1058576 >> 3] = $5_1;
                     HEAP32[264626] = $8_1 + 1;
                     $8_1 = HEAP32[264001] + 1 | 0;
                     HEAP32[$4_1 + 1058524 >> 2] = $8_1;
                     HEAP32[264001] = $8_1;
                     break block42;
                    }
                    HEAP8[$3_1 + 423 | 0] = 0;
                    HEAP32[$3_1 + 72 >> 2] = 0;
                    HEAP32[$3_1 + 76 >> 2] = -1074790400;
                    HEAP32[$3_1 + 64 >> 2] = 0;
                    HEAP32[$3_1 + 68 >> 2] = 0;
                    HEAP8[$3_1 + 416 | 0] = 6;
                    HEAP32[$3_1 + 248 >> 2] = 0;
                    HEAP32[$3_1 + 252 >> 2] = 0;
                    break block42;
                   }
                   HEAP8[$3_1 + 416 | 0] = 11;
                   HEAP32[$3_1 + 128 >> 2] = 0;
                   HEAP32[$3_1 + 132 >> 2] = 0;
                   HEAP8[$3_1 + 423 | 0] = 0;
                   HEAP32[$3_1 + 72 >> 2] = 0;
                   HEAP32[$3_1 + 76 >> 2] = -1074790400;
                   HEAP32[$3_1 + 64 >> 2] = 0;
                   HEAP32[$3_1 + 68 >> 2] = 0;
                   HEAP32[$3_1 + 248 >> 2] = 0;
                   HEAP32[$3_1 + 252 >> 2] = 0;
                   HEAP32[$3_1 + 144 >> 2] = 0;
                   HEAP32[$3_1 + 148 >> 2] = 1075052544;
                   if (HEAPU8[$3_1 + 422 | 0] != 8) {
                    break block42
                   }
                   HEAP8[$3_1 + 422 | 0] = 0;
                   break block42;
                  }
                  block280 : {
                   block279 : {
                    block278 : {
                     block277 : {
                      if ($6_1 <= 0.0) {
                       break block277
                      }
                      if (($27_1 & 255) >>> 0 > 7) {
                       break block277
                      }
                      if (($16_1 | 0) != 4) {
                       break block278
                      }
                     }
                     HEAP32[263962] = -1717986918;
                     HEAP32[263963] = 1068079513;
                     HEAP32[263960] = 0;
                     HEAP32[263961] = 1075576832;
                     HEAP32[263964] = 1889785610;
                     HEAP32[263965] = 1070008893;
                     HEAP32[263958] = -1717986918;
                     HEAP32[263959] = 1068079513;
                     if (!HEAPU8[$3_1 + 427 | 0]) {
                      break block279
                     }
                     $4_1 = $12($8_1) & 255;
                     break block280;
                    }
                    HEAP32[263962] = -343597384;
                    HEAP32[263963] = 1067366481;
                    HEAP32[263964] = -1717986918;
                    HEAP32[263965] = 1071749529;
                    HEAP32[263958] = -343597384;
                    HEAP32[263959] = 1067366481;
                    HEAP8[$15_1 + 416 | 0] = 13;
                    HEAP8[$15_1 + 423 | 0] = 0;
                    HEAP32[$15_1 + 72 >> 2] = 0;
                    HEAP32[$15_1 + 76 >> 2] = -1074790400;
                    HEAP32[$15_1 + 64 >> 2] = 0;
                    HEAP32[$15_1 + 68 >> 2] = 0;
                    HEAP32[$15_1 + 248 >> 2] = 0;
                    HEAP32[$15_1 + 252 >> 2] = 0;
                    HEAP8[$15_1 + 418 | 0] = $16_1;
                    HEAP32[$15_1 + 144 >> 2] = 0;
                    HEAP32[$15_1 + 148 >> 2] = 1077411840;
                    HEAP32[$15_1 + 272 >> 2] = 0;
                    HEAP32[$15_1 + 276 >> 2] = 0;
                    HEAPF64[131980] = ($16_1 | 0) == 3 ? 4.0 : 3.0;
                    HEAP8[$15_1 + 430 | 0] = ($16_1 ^ -1) & 1;
                    $6_1 = $9_1 * 1.5 + 5.0;
                    HEAPF64[$15_1 + 40 >> 3] = $6_1 * $5_1;
                    HEAPF64[$15_1 + 32 >> 3] = $6_1 * $18;
                    HEAPF64[$15_1 + 24 >> 3] = $6_1 * $7;
                    if (HEAPU8[$3_1 + 426 | 0] != 1) {
                     break block138
                    }
                    $5_1 = HEAPF64[$15_1 + 8 >> 3];
                    HEAPF64[$15_1 + 8 >> 3] = $5_1 + (HEAPF64[$3_1 + 8 >> 3] - $5_1) * .5;
                    break block138;
                   }
                   $4_1 = HEAPU8[$3_1 + 419 | 0];
                  }
                  $16($0_1, $21_1, $4_1, ($4_1 - 1 & 255) >>> 0 < 2 ? 2 : 1, $6_1 <= 0.0 ? 68.0 : $4_1 & 255 ? 20.0 : 54.0);
                  break block138;
                 }
                 HEAP32[263962] = -1717986918;
                 HEAP32[263963] = 1069128089;
                 HEAP32[263960] = 0;
                 HEAP32[263961] = 1074003968;
                 HEAP32[263964] = 1889785610;
                 HEAP32[263965] = 1070008893;
                 HEAP32[263958] = -1717986918;
                 HEAP32[263959] = 1069128089;
                 break block138;
                }
                HEAP32[263962] = -343597384;
                HEAP32[263963] = 1067366481;
                HEAP32[263960] = 0;
                HEAP32[263961] = 1074266112;
                HEAP32[263964] = -1717986918;
                HEAP32[263965] = 1071749529;
                HEAP32[263958] = -343597384;
                HEAP32[263959] = 1067366481;
                if ($8_1) {
                 HEAPF64[$15_1 + 40 >> 3] = $5_1 * 15.0;
                 HEAPF64[$15_1 + 32 >> 3] = $18 * 15.0;
                 HEAPF64[$15_1 + 24 >> 3] = $7 * 15.0;
                }
                if (!($6_1 <= 0.0)) {
                 break block138
                }
                $21($21_1, $12_1 + 48 | 0, $12_1 + 24 | 0);
               }
               $21_1 = HEAPU8[$3_1 + 441 | 0];
               $8_1 = HEAPU8[$3_1 + 423 | 0];
               $22_1 = HEAPU8[$3_1 + 422 | 0];
               $17_1 = HEAPF64[$3_1 + 248 >> 3];
               $6_1 = HEAPF64[$3_1 + 128 >> 3];
               $9_1 = HEAPF64[$3_1 + 104 >> 3];
               $4_1 = HEAPU8[$3_1 + 427 | 0];
               $5_1 = HEAPF64[$3_1 + 64 >> 3];
               HEAP32[$12_1 + 192 >> 2] = 0;
               HEAP32[$12_1 + 196 >> 2] = 1075314688;
               HEAP32[$12_1 + 184 >> 2] = 0;
               HEAP32[$12_1 + 188 >> 2] = 1076494336;
               HEAP32[$12_1 + 176 >> 2] = 0;
               HEAP32[$12_1 + 180 >> 2] = 1076953088;
               HEAP32[$12_1 + 168 >> 2] = 0;
               HEAP32[$12_1 + 172 >> 2] = 0;
               $7 = $2_1 + 1.5;
               $10_1 = HEAPF64[($12_1 + 168 | 0) + (($4_1 >>> 0 >= 3 ? 3 : $4_1) << 3) >> 3];
               block284 : {
                block285 : {
                 block283 : {
                  if (!($2_1 + -2.0 > $5_1)) {
                   if ($5_1 > $7) {
                    break block283
                   }
                   break block284;
                  }
                  if (!($5_1 > $7)) {
                   break block285
                  }
                 }
                 if ($8($0_1, 30)) {
                  break block46
                 }
                 if (!$31_1) {
                  break block284
                 }
                 if (!($9_1 > 60.0)) {
                  break block284
                 }
                 HEAP8[$3_1 + 423 | 0] = 0;
                 HEAP32[$3_1 + 72 >> 2] = 0;
                 HEAP32[$3_1 + 76 >> 2] = -1074790400;
                 HEAP32[$3_1 + 64 >> 2] = 0;
                 HEAP32[$3_1 + 68 >> 2] = 0;
                 HEAP8[$3_1 + 416 | 0] = 11;
                 HEAP32[$3_1 + 248 >> 2] = 0;
                 HEAP32[$3_1 + 252 >> 2] = 0;
                 HEAP32[$3_1 + 144 >> 2] = 0;
                 HEAP32[$3_1 + 148 >> 2] = 1075052544;
                 if (HEAPU8[$3_1 + 422 | 0] != 8) {
                  break block46
                 }
                 HEAP8[$3_1 + 422 | 0] = 0;
                 break block46;
                }
                if ($8($0_1, 28)) {
                 break block46
                }
               }
               $7 = $2_1 + 1.6;
               block286 : {
                $27_1 = $16_1 >>> 0 > 3;
                if ($27_1) {
                 break block286
                }
                if (($8_1 & 255) != 1) {
                 break block286
                }
                if (!($5_1 > $7)) {
                 break block286
                }
                if ($4_1) {
                 break block286
                }
                if (!($21_1 & 255)) {
                 break block286
                }
                if (HEAPU8[$15_1 + 416 | 0] != 13) {
                 break block286
                }
                HEAP8[$3_1 + 441 | 0] = 0;
                HEAP8[$3_1 + 416 | 0] = 3;
                HEAP16[$3_1 + 422 >> 1] = 0;
                HEAP32[$3_1 + 72 >> 2] = 0;
                HEAP32[$3_1 + 76 >> 2] = -1074790400;
                HEAP32[$3_1 + 64 >> 2] = 0;
                HEAP32[$3_1 + 68 >> 2] = 0;
                HEAP8[$3_1 + 418 | 0] = 4;
                HEAP8[$3_1 + 419 | 0] = $21_1;
                HEAPF64[$3_1 + 248 >> 3] = $17_1 + 1.0;
                break block46;
               }
               block289 : {
                block290 : {
                 block291 : {
                  block288 : {
                   block287 : {
                    if ($27_1) {
                     break block287
                    }
                    if (!($2_1 + 2.5 < $5_1)) {
                     break block287
                    }
                    if ($6_1 > 10.0) {
                     break block288
                    }
                   }
                   if (($22_1 & 255) != 1) {
                    break block289
                   }
                   if (($8_1 & 255) != 1) {
                    break block290
                   }
                   if ($16_1 >>> 0 < 4) {
                    break block291
                   }
                   if (!($2_1 + 9.0 < $5_1)) {
                    break block289
                   }
                   if (!$8($0_1, 1)) {
                    break block289
                   }
                   break block46;
                  }
                  $2_1 = HEAPU8[$3_1 + 427 | 0] ? 0.0 : HEAPF64[$3_1 + 128 >> 3];
                  HEAP8[$3_1 + 423 | 0] = 0;
                  HEAP32[$3_1 + 72 >> 2] = 0;
                  HEAP32[$3_1 + 76 >> 2] = -1074790400;
                  HEAP32[$3_1 + 64 >> 2] = 0;
                  HEAP32[$3_1 + 68 >> 2] = 0;
                  HEAP8[$3_1 + 416 | 0] = 4;
                  HEAP32[$3_1 + 248 >> 2] = 0;
                  HEAP32[$3_1 + 252 >> 2] = 0;
                  HEAPF64[$3_1 + 120 >> 3] = $2_1;
                  HEAP8[$3_1 + 442 | 0] = 0;
                  HEAP8[$3_1 + 421 | 0] = 0;
                  HEAP8[$3_1 + 422 | 0] = 0;
                  HEAP8[$3_1 + 419 | 0] = 0;
                  break block46;
                 }
                 if (!($7 + $10_1 < $5_1)) {
                  break block289
                 }
                 HEAP8[$3_1 + 416 | 0] = 3;
                 HEAP16[$3_1 + 422 >> 1] = 0;
                 HEAP32[$3_1 + 72 >> 2] = 0;
                 HEAP32[$3_1 + 76 >> 2] = -1074790400;
                 HEAP32[$3_1 + 64 >> 2] = 0;
                 HEAP32[$3_1 + 68 >> 2] = 0;
                 HEAP8[$3_1 + 419 | 0] = 0;
                 HEAP8[$3_1 + 418 | 0] = $16_1 + 1;
                 HEAPF64[$3_1 + 248 >> 3] = $17_1 + 1.0;
                 break block46;
                }
                if (!($2_1 + 6.0 < $5_1)) {
                 break block289
                }
                if ($8($0_1, 1)) {
                 break block46
                }
               }
               if (!($20_1 + $10_1 <= $5_1)) {
                break block42
               }
               $13($0_1);
              }
              block293 : {
               switch (HEAPU8[$3_1 + 416 | 0] - 14 | 0) {
               case 0:
               case 3:
                break block46;
               default:
                break block293;
               };
              }
              $2_1 = HEAPF64[$3_1 + 16 >> 3] + $1_1 * HEAPF64[$3_1 + 40 >> 3];
              HEAPF64[$3_1 + 16 >> 3] = $2_1;
              HEAPF64[$3_1 + 8 >> 3] = HEAPF64[$3_1 + 8 >> 3] + $1_1 * HEAPF64[$3_1 + 32 >> 3];
              $5_1 = HEAPF64[$3_1 >> 3] + $1_1 * HEAPF64[$3_1 + 24 >> 3];
              HEAPF64[$3_1 >> 3] = $5_1;
              $4_1 = HEAPU8[$3_1 + 425 | 0];
              $2_1 = $2($5_1, $2_1);
              $5_1 = HEAPF64[$3_1 + 8 >> 3];
              block296 : {
               if (!($5_1 <= $2_1 + .02)) {
                $8_1 = 1;
                $16_1 = 0;
                block295 : {
                 if (($4_1 & 255) != 1) {
                  break block295
                 }
                 if (!($2_1 + .9 > $5_1)) {
                  break block295
                 }
                 if (!(HEAPF64[$3_1 + 32 >> 3] <= .5)) {
                  break block295
                 }
                 HEAPF64[$3_1 + 8 >> 3] = $2_1;
                 $16_1 = 1;
                 $8_1 = 0;
                }
                HEAP8[$3_1 + 426 | 0] = $8_1;
                HEAP8[$3_1 + 425 | 0] = $16_1;
                break block296;
               }
               HEAPF64[$3_1 + 8 >> 3] = $2_1;
               $5_1 = HEAPF64[$3_1 + 32 >> 3];
               $4_1 = !($4_1 & 255) & $5_1 < -9.0;
               if ($5_1 < 0.0) {
                HEAP32[$3_1 + 32 >> 2] = 0;
                HEAP32[$3_1 + 36 >> 2] = 0;
               }
               HEAP8[$3_1 + 436 | 0] = 0;
               HEAP8[$3_1 + 425 | 0] = 1;
               HEAP8[$3_1 + 426 | 0] = 0;
               if (!$4_1) {
                break block296
               }
               $5_1 = HEAPF64[$3_1 >> 3];
               $7 = HEAPF64[$3_1 + 16 >> 3];
               $16_1 = $3($5_1, $7);
               $8_1 = HEAP32[264626];
               if ($8_1 >>> 0 > 63) {
                break block296
               }
               $4_1 = Math_imul($8_1, 80);
               HEAPF64[$4_1 + 1058584 >> 3] = ($16_1 & 255) >>> 0;
               HEAP32[$4_1 + 1058576 >> 2] = 858993459;
               HEAP32[$4_1 + 1058580 >> 2] = 1070805811;
               HEAP32[$4_1 + 1058568 >> 2] = 0;
               HEAP32[$4_1 + 1058572 >> 2] = 0;
               HEAP32[$4_1 + 1058560 >> 2] = 0;
               HEAP32[$4_1 + 1058564 >> 2] = -1074790400;
               HEAP32[$4_1 + 1058552 >> 2] = 0;
               HEAP32[$4_1 + 1058556 >> 2] = 0;
               HEAPF64[$4_1 + 1058544 >> 3] = $7;
               HEAPF64[$4_1 + 1058536 >> 3] = $2_1;
               HEAPF64[$4_1 + 1058528 >> 3] = $5_1;
               HEAP32[$4_1 + 1058520 >> 2] = $0_1;
               HEAP32[$4_1 + 1058516 >> 2] = $0_1;
               HEAP32[$4_1 + 1058512 >> 2] = 27;
               HEAP32[264626] = $8_1 + 1;
               $8_1 = HEAP32[264001] + 1 | 0;
               HEAP32[$4_1 + 1058524 >> 2] = $8_1;
               HEAP32[264001] = $8_1;
              }
              $11_1 = HEAP32[$3_1 + 20 >> 2];
              HEAP32[$12_1 + 184 >> 2] = HEAP32[$3_1 + 16 >> 2];
              HEAP32[$12_1 + 188 >> 2] = $11_1;
              $13_1 = HEAP32[$3_1 + 12 >> 2];
              HEAP32[$12_1 + 176 >> 2] = HEAP32[$3_1 + 8 >> 2];
              HEAP32[$12_1 + 180 >> 2] = $13_1;
              $11_1 = HEAP32[$3_1 + 4 >> 2];
              HEAP32[$12_1 + 168 >> 2] = HEAP32[$3_1 >> 2];
              HEAP32[$12_1 + 172 >> 2] = $11_1;
              $6($12_1 + 8 | 0, $12_1 + 168 | 0, .6);
              block299 : {
               if (!(HEAP32[$12_1 + 8 >> 2] & 1)) {
                $2_1 = HEAPF64[$3_1 + 16 >> 3];
                $5_1 = HEAPF64[$3_1 >> 3];
                $7 = HEAPF64[$3_1 + 8 >> 3];
                break block299;
               }
               $4_1 = Math_imul(HEAP32[$12_1 + 12 >> 2], 72);
               $17_1 = HEAPF64[$4_1 + 1056256 >> 3];
               $9_1 = HEAPF64[$4_1 + 1056248 >> 3];
               $18 = HEAPF64[$4_1 + 1056240 >> 3];
               $19_1 = 1.0;
               $5_1 = HEAPF64[$3_1 >> 3];
               $2_1 = $5_1 - HEAPF64[$4_1 + 1056200 >> 3];
               $20_1 = $2_1;
               $10_1 = HEAPF64[$4_1 + 1056216 >> 3];
               $25_1 = $10_1;
               $7 = HEAPF64[$4_1 + 1056232 >> 3];
               $6_1 = -$7;
               $10_1 = $10_1 * $2_1;
               $24_1 = HEAPF64[$4_1 + 1056224 >> 3];
               $2_1 = HEAPF64[$3_1 + 16 >> 3];
               $23 = $2_1 - HEAPF64[$4_1 + 1056208 >> 3];
               $10_1 = $10_1 + $24_1 * $23;
               $10_1 = $10_1 != $10_1 ? $6_1 : $10_1;
               $6_1 = $6_1 != $6_1 ? $10_1 : $6_1;
               $6_1 = $6_1 < $10_1 ? $10_1 : $6_1;
               $6_1 = $6_1 != $6_1 ? $7 : $6_1;
               $7 = $7 != $7 ? $6_1 : $7;
               $6_1 = $6_1 < $7 ? $6_1 : $7;
               $7 = $20_1 - $25_1 * $6_1;
               $6_1 = $23 - $24_1 * $6_1;
               $10_1 = Math_sqrt($7 * $7 + $6_1 * $6_1);
               $14_1 = 0.0;
               block300 : {
                if (!($10_1 > 1.0e-09)) {
                 break block300
                }
                $14_1 = 1.0 / $10_1;
                $19_1 = $6_1 * $14_1;
                $14_1 = $7 * $14_1;
               }
               $7 = HEAPF64[$3_1 + 8 >> 3];
               $6_1 = ($7 - $9_1) / ($17_1 - $9_1);
               $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
               $6_1 = $18 * (Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0) * -.45 + 1.25) + .62 - $10_1;
               if (!($6_1 > 0.0)) {
                break block299
               }
               $9_1 = HEAPF64[$3_1 + 32 >> 3];
               $9_1 = $9_1 != $9_1 ? 16.0 : $9_1;
               HEAPF64[$3_1 + 32 >> 3] = $9_1 > 16.0 ? $9_1 : 16.0;
               $6_1 = $6_1 != $6_1 ? 1.2 : $6_1;
               $6_1 = $6_1 < 1.2 ? $6_1 : 1.2;
               $2_1 = $2_1 + $19_1 * $6_1;
               HEAPF64[$3_1 + 16 >> 3] = $2_1;
               $5_1 = $5_1 + $14_1 * $6_1;
               HEAPF64[$3_1 >> 3] = $5_1;
              }
              if (!($7 > 1500.0)) {
               $6_1 = 0.0;
               $4_1 = HEAPF64[$26_1 >> 3] > 0.0 ? $28_1 : $15_1;
               $24_1 = HEAPF64[$4_1 + 16 >> 3];
               $23 = HEAPF64[$4_1 + 8 >> 3];
               $25_1 = HEAPF64[$4_1 >> 3];
               $9_1 = 0.0;
               $10_1 = $2_1 + 0.0;
               $17_1 = $2($5_1 + 2.7, $10_1) - $7;
               if ($17_1 > 1.5) {
                $6_1 = $17_1 + -1.5;
                $6_1 = $6_1 != $6_1 ? 3.0 : $6_1;
                $6_1 = $6_1 < 3.0 ? $6_1 : 3.0;
                $9_1 = 0.0 - $6_1;
                $6_1 = 0.0 - $6_1 * 0.0;
               }
               $17_1 = $5_1 + 1.9091883092036785;
               $18 = $2_1 + 1.9091883092036785;
               $14_1 = $2($17_1, $18) - $7;
               if ($14_1 > 1.5) {
                $14_1 = $14_1 + -1.5;
                $14_1 = $14_1 != $14_1 ? 3.0 : $14_1;
                $14_1 = ($14_1 < 3.0 ? $14_1 : 3.0) * .7071067811865476;
                $6_1 = $6_1 - $14_1;
                $9_1 = $9_1 - $14_1;
               }
               $14_1 = $5_1 + 0.0;
               $19_1 = $2($14_1, $2_1 + 2.7) - $7;
               if ($19_1 > 1.5) {
                $19_1 = $19_1 + -1.5;
                $19_1 = $19_1 != $19_1 ? 3.0 : $19_1;
                $19_1 = $19_1 < 3.0 ? $19_1 : 3.0;
                $6_1 = $6_1 - $19_1;
                $9_1 = $9_1 + $19_1 * -0.0;
               }
               $19_1 = $5_1 + -1.9091883092036785;
               $18 = $2($19_1, $18) - $7;
               if ($18 > 1.5) {
                $18 = $18 + -1.5;
                $18 = $18 != $18 ? 3.0 : $18;
                $18 = ($18 < 3.0 ? $18 : 3.0) * .7071067811865476;
                $6_1 = $6_1 - $18;
                $9_1 = $9_1 + $18;
               }
               $10_1 = $2($5_1 + -2.7, $10_1) - $7;
               if ($10_1 > 1.5) {
                $10_1 = $10_1 + -1.5;
                $10_1 = $10_1 != $10_1 ? 3.0 : $10_1;
                $10_1 = $10_1 < 3.0 ? $10_1 : 3.0;
                $9_1 = $9_1 + $10_1;
                $6_1 = $6_1 + $10_1 * -0.0;
               }
               $10_1 = $2_1 + -1.9091883092036785;
               $18 = $2($19_1, $10_1) - $7;
               if ($18 > 1.5) {
                $18 = $18 + -1.5;
                $18 = $18 != $18 ? 3.0 : $18;
                $18 = ($18 < 3.0 ? $18 : 3.0) * -.7071067811865476;
                $6_1 = $6_1 - $18;
                $9_1 = $9_1 - $18;
               }
               $18 = $2($14_1, $2_1 + -2.7) - $7;
               if ($18 > 1.5) {
                $18 = $18 + -1.5;
                $18 = $18 != $18 ? 3.0 : $18;
                $18 = $18 < 3.0 ? $18 : 3.0;
                $6_1 = $6_1 + $18;
                $9_1 = $9_1 + $18 * -0.0;
               }
               $10_1 = $2($17_1, $10_1) - $7;
               if ($10_1 > 1.5) {
                $10_1 = $10_1 + -1.5;
                $10_1 = $10_1 != $10_1 ? 3.0 : $10_1;
                $10_1 = ($10_1 < 3.0 ? $10_1 : 3.0) * .7071067811865476;
                $6_1 = $6_1 + $10_1;
                $9_1 = $9_1 - $10_1;
               }
               $10_1 = Math_sqrt($6_1 * $6_1 + $9_1 * $9_1);
               block31044 : {
                if (!($10_1 > 1.0e-06)) {
                 break block31044
                }
                $9_1 = $9_1 / $10_1;
                $18 = HEAPF64[$3_1 + 24 >> 3];
                $17_1 = $6_1 / $10_1;
                $14_1 = HEAPF64[$3_1 + 40 >> 3];
                $6_1 = $9_1 * $18 + $17_1 * $14_1;
                $5_1 = $25_1 - $5_1;
                $20_1 = $5_1 * $5_1;
                $5_1 = $23 - $7;
                $2_1 = $24_1 - $2_1;
                if (!($6_1 < -6.0 & Math_sqrt($20_1 + $5_1 * $5_1 + $2_1 * $2_1) > 40.0)) {
                 $2_1 = $10_1 * .1;
                 $2_1 = $2_1 != $2_1 ? .2 : $2_1;
                 $2_1 = $1_1 * ($2_1 < .2 ? $2_1 : .2) * 60.0;
                 if ($6_1 < 0.0) {
                  HEAPF64[$3_1 + 40 >> 3] = $14_1 - $17_1 * $6_1;
                  HEAPF64[$3_1 + 24 >> 3] = $18 - $9_1 * $6_1;
                  $2_1 = $2_1 - $1_1 * $6_1;
                 } else {
                  $2_1 = $2_1 + 0.0
                 }
                 $5_1 = HEAPF64[$3_1 >> 3] + $9_1 * $2_1;
                 HEAPF64[$3_1 >> 3] = $5_1;
                 $2_1 = $17_1 * $2_1 + HEAPF64[$3_1 + 16 >> 3];
                 HEAPF64[$3_1 + 16 >> 3] = $2_1;
                 $2_1 = $2($5_1, $2_1);
                 if (!($2_1 > HEAPF64[$3_1 + 8 >> 3]) & HEAPU8[$3_1 + 425 | 0] != 1) {
                  break block31044
                 }
                 HEAPF64[$3_1 + 8 >> 3] = $2_1;
                 break block31044;
                }
                HEAP8[$3_1 + 425 | 0] = 0;
                HEAP8[$3_1 + 426 | 0] = 1;
                HEAPF64[$3_1 + 8 >> 3] = HEAPF64[$3_1 + 8 >> 3] + .95;
               }
               $5_1 = HEAPF64[$3_1 >> 3];
               $2_1 = HEAPF64[$3_1 + 16 >> 3];
              }
              $7 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1);
              if (!($7 > 2300.0)) {
               break block46
              }
              $7 = 2300.0 / $7;
              HEAPF64[$3_1 + 16 >> 3] = $2_1 * $7;
              HEAPF64[$3_1 >> 3] = $5_1 * $7;
              break block46;
             }
             HEAP8[$3_1 + 423 | 0] = 0;
             HEAP32[$3_1 + 72 >> 2] = 0;
             HEAP32[$3_1 + 76 >> 2] = -1074790400;
             HEAP32[$3_1 + 64 >> 2] = 0;
             HEAP32[$3_1 + 68 >> 2] = 0;
             HEAP8[$3_1 + 416 | 0] = 3;
             HEAP16[$3_1 + 418 >> 1] = 0;
             break block46;
            }
            HEAPF64[$3_1 + 40 >> 3] = $17_1 * 14.0;
            HEAPF64[$3_1 + 32 >> 3] = $7 * 14.0;
            HEAPF64[$3_1 + 24 >> 3] = $18 * 14.0;
            $13($0_1);
            break block46;
           }
           if (!$31_1) {
            break block46
           }
           if (($16_1 | 0) == 5) {
            break block46
           }
          }
          HEAP8[$3_1 + 423 | 0] = 0;
          HEAP32[$3_1 + 72 >> 2] = 0;
          HEAP32[$3_1 + 76 >> 2] = -1074790400;
          HEAP32[$3_1 + 64 >> 2] = 0;
          HEAP32[$3_1 + 68 >> 2] = 0;
          HEAP8[$3_1 + 416 | 0] = 11;
          HEAP32[$3_1 + 248 >> 2] = 0;
          HEAP32[$3_1 + 252 >> 2] = 0;
          HEAP32[$3_1 + 144 >> 2] = 0;
          HEAP32[$3_1 + 148 >> 2] = 1075052544;
          if (HEAPU8[$3_1 + 422 | 0] != 8) {
           break block46
          }
          HEAP8[$3_1 + 422 | 0] = 0;
          break block46;
         }
         HEAP32[264022] = 1888796506;
         HEAP32[264023] = -1074908138;
         HEAP32[264020] = 0;
         HEAP32[264021] = 0;
         HEAP32[264018] = 463164095;
         HEAP32[264019] = 1070933110;
         $10_1 = 44.0;
         $9_1 = -126.0;
        }
        $4_1 = 0;
        $6_1 = $2($10_1, $9_1);
       }
       $18 = HEAPF64[132009];
       $14_1 = HEAPF64[132010];
       $19_1 = HEAPF64[132011];
       HEAP32[$12_1 + 200 >> 2] = 0;
       HEAP32[$12_1 + 204 >> 2] = 1077542912;
       HEAP32[$12_1 + 192 >> 2] = 0;
       HEAP32[$12_1 + 196 >> 2] = 1078984704;
       HEAP32[$12_1 + 184 >> 2] = 0;
       HEAP32[$12_1 + 188 >> 2] = 1076887552;
       HEAP32[$12_1 + 176 >> 2] = 0;
       HEAP32[$12_1 + 180 >> 2] = 1077805056;
       HEAP32[$12_1 + 168 >> 2] = 0;
       HEAP32[$12_1 + 172 >> 2] = 1076363264;
       $2_1 = HEAPF64[($12_1 + 168 | 0) + ($26_1 << 3) >> 3];
       $5_1 = $9_1 - $19_1 * $2_1;
       $17_1 = $6_1 - $14_1 * $2_1;
       $7 = $10_1 - $18 * $2_1;
       block318 : {
        block31745 : {
         block316 : {
          $8_1 = $6_1 > 1500.0;
          if ($8_1) {
           break block316
          }
          if (!($2_1 > 9.0)) {
           break block316
          }
          while (1) {
           HEAPF64[$12_1 + 184 >> 3] = $5_1;
           HEAPF64[$12_1 + 176 >> 3] = $17_1;
           HEAPF64[$12_1 + 168 >> 3] = $7;
           $6($12_1 + 16 | 0, $12_1 + 168 | 0, 1.5);
           if (HEAP32[$12_1 + 16 >> 2] != 1) {
            break block31745
           }
           $2_1 = $2_1 + -3.0;
           $5_1 = $9_1 - $19_1 * $2_1;
           $17_1 = $6_1 - $14_1 * $2_1;
           $7 = $10_1 - $18 * $2_1;
           if ($2_1 > 9.0) {
            continue
           }
           break;
          };
          break block31745;
         }
         if ($8_1) {
          break block318
         }
        }
        $23 = $2($7, $5_1);
        $20_1 = $23;
        $17_1 = $17_1 != $17_1 ? $20_1 : $17_1;
        $23 = $20_1 != $20_1 ? $17_1 : $20_1;
        $17_1 = $6_1 - $2($10_1, $9_1) < 2.5 ? $20_1 : $17_1 > $23 ? $17_1 : $23;
       }
       HEAPF64[131998] = $9_1;
       HEAPF64[131997] = $6_1;
       HEAPF64[131996] = $10_1;
       HEAPF64[$15_1 + 16 >> 3] = $9_1;
       HEAPF64[$15_1 + 8 >> 3] = $6_1;
       HEAPF64[$15_1 >> 3] = $10_1;
       HEAPF64[$3_1 + 16 >> 3] = $5_1;
       HEAPF64[$3_1 >> 3] = $7;
       HEAPF64[132014] = $5_1;
       HEAPF64[132012] = $7;
       $17_1 = $4_1 ? -84.0 : $17_1;
       HEAPF64[$3_1 + 8 >> 3] = $17_1;
       HEAPF64[132013] = $17_1;
       $8_1 = HEAP32[264626];
       if ($8_1 >>> 0 > 63) {
        break block100
       }
       $4_1 = Math_imul($8_1, 80);
       HEAPF64[$4_1 + 1058584 >> 3] = $26_1 >>> 0;
       HEAPF64[$4_1 + 1058576 >> 3] = $2_1;
       HEAPF64[$4_1 + 1058568 >> 3] = $19_1;
       HEAPF64[$4_1 + 1058560 >> 3] = $14_1;
       HEAPF64[$4_1 + 1058552 >> 3] = $18;
       HEAPF64[$4_1 + 1058544 >> 3] = $9_1;
       HEAPF64[$4_1 + 1058536 >> 3] = $6_1;
       HEAPF64[$4_1 + 1058528 >> 3] = $10_1;
       HEAP32[$4_1 + 1058520 >> 2] = $21_1;
       HEAP32[$4_1 + 1058516 >> 2] = $0_1;
       HEAP32[$4_1 + 1058512 >> 2] = 36;
       HEAP32[264626] = $8_1 + 1;
       $8_1 = HEAP32[264001] + 1 | 0;
       HEAP32[$4_1 + 1058524 >> 2] = $8_1;
       HEAP32[264001] = $8_1;
      }
      $19_1 = HEAPF64[132011];
      $18 = HEAPF64[132010];
      $23 = HEAPF64[132009];
      block325 : {
       block324 : {
        block331 : {
         block328 : {
          block327 : {
           block326 : {
            block319 : {
             switch ($26_1 | 0) {
             default:
              $14_1 = $9_1 + 0.0;
              HEAPF64[131992] = $14_1;
              HEAPF64[131991] = $6_1 + 2.6;
              $20_1 = $10_1 + 0.0;
              HEAPF64[131990] = $20_1;
              $2_1 = ($1_1 + -92.0) / 18.0;
              $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
              $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
              $29 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
              HEAPF64[131993] = $29 * 4.6;
              $2_1 = ($1_1 + -148.0) * .0625;
              $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
              $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
              $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
              $30 = $6_1 - $18 * 4.7;
              $17_1 = ($2_1 * -.5 + 1.0) * ($98($2_1 * 3.14159265) * 5.0) + ($17_1 + $2_1 * ($30 - $17_1));
              $6_1 = $29 * 1.25 + $6_1;
              $9_1 = $9_1 - $19_1 * 4.7;
              $5_1 = $5_1 + $2_1 * ($9_1 - $5_1);
              $10_1 = $10_1 - $23 * 4.7;
              $7 = $7 + $2_1 * ($10_1 - $7);
              if (!($1_1 > 170.0)) {
               break block324
              }
              if (!($1_1 < 232.0)) {
               break block324
              }
              if (Math_floor($25_1 / 7.0) == Math_floor($1_1 / 7.0)) {
               break block324
              }
              $4_1 = HEAP32[263957];
              $4_1 = $4_1 << 13 ^ $4_1;
              $4_1 = $4_1 >>> 17 ^ $4_1;
              $8_1 = $4_1 << 5 ^ $4_1;
              $4_1 = $8_1 << 13 ^ $8_1;
              $4_1 = $4_1 >>> 17 ^ $4_1;
              $22_1 = $4_1 << 5 ^ $4_1;
              HEAP32[263957] = $22_1;
              $16_1 = HEAP32[264626];
              if ($16_1 >>> 0 > 63) {
               break block324
              }
              $4_1 = Math_imul($16_1, 80);
              HEAP32[$4_1 + 1058584 >> 2] = 0;
              HEAP32[$4_1 + 1058588 >> 2] = 1074790400;
              HEAPF64[$4_1 + 1058568 >> 3] = $19_1;
              HEAPF64[$4_1 + 1058560 >> 3] = $18;
              HEAPF64[$4_1 + 1058552 >> 3] = $23;
              HEAP32[$4_1 + 1058520 >> 2] = $21_1;
              HEAP32[$4_1 + 1058516 >> 2] = $0_1;
              HEAP32[$4_1 + 1058512 >> 2] = 37;
              HEAP32[264626] = $16_1 + 1;
              HEAPF64[$4_1 + 1058576 >> 3] = ($1_1 + -170.0) / 62.0;
              $16_1 = HEAP32[264001] + 1 | 0;
              HEAP32[$4_1 + 1058524 >> 2] = $16_1;
              HEAP32[264001] = $16_1;
              $2_1 = +($22_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
              HEAPF64[$4_1 + 1058536 >> 3] = $18 * 1.6 + $30 + ($2_1 + $2_1 + 1.2);
              $2_1 = +($8_1 >>> 8 >>> 0) * 5.9604644775390625e-08 + -.5;
              HEAPF64[$4_1 + 1058544 >> 3] = $19_1 * 1.6 + $9_1 - $2_1 * $23 * 2.4;
              HEAPF64[$4_1 + 1058528 >> 3] = $23 * 1.6 + $10_1 + $19_1 * $2_1 * 2.4;
              break block324;
             case 1:
              $2_1 = ($1_1 + -118.0) / 76.0;
              $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
              $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
              $14_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 21.0;
              HEAPF64[131993] = $14_1;
              $20_1 = $5_1 + 0.0;
              $2_1 = ($1_1 + -208.0) / ($24_1 + -208.0);
              $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
              $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
              $25_1 = $2_1 * $2_1 * ($2_1 * -.5 + 1.5);
              HEAPF64[131992] = $20_1 + $25_1 * ($9_1 + 0.0 - $20_1);
              $20_1 = $7 + 0.0;
              HEAPF64[131990] = $20_1 + $25_1 * ($10_1 + 0.0 - $20_1);
              $20_1 = (1.0 - $2_1) * ($98($2_1 * 3.14159265) * 18.0);
              $2_1 = $14_1 * 1.12 + 3.6 + $17_1;
              HEAPF64[131991] = $20_1 + ($2_1 + $25_1 * ($14_1 * .62 + $6_1 - $2_1));
              break block325;
             case 2:
              $25_1 = $5_1 + 0.0;
              $2_1 = ($1_1 + -80.0) * .03125;
              $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
              $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
              $14_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
              $20_1 = $9_1 + $19_1 * 46.0;
              HEAPF64[131992] = $25_1 + $14_1 * ($20_1 - $25_1);
              $2_1 = $7 + 0.0;
              $25_1 = $10_1 + $23 * 46.0;
              HEAPF64[131990] = $2_1 + $14_1 * ($25_1 - $2_1);
              $2_1 = ($1_1 + -86.0) / 56.0;
              $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
              $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
              $30 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 26.0;
              $29 = $1_1 + -56.0;
              $2_1 = $29 / 22.0;
              $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
              $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
              HEAPF64[131993] = $30 + ($2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 1.5 + .35);
              $2_1 = ($1_1 + -54.0) / 24.0;
              $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
              $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
              $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 5.2 + 1.6 + $17_1;
              $30 = $6_1 + 118.0;
              HEAPF64[131991] = $2_1 + $14_1 * ($30 - $2_1);
              $2_1 = ($1_1 + -126.0) / 78.0;
              $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
              $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
              $33_1 = $98($2_1 * 3.14159265);
              $14_1 = $2_1 * 9.0;
              $32_1 = $98($14_1);
              $14_1 = $94($14_1);
              if ($1_1 >= 206.0) {
               break block326
              }
              $33_1 = $33_1 * 9.0;
              $32_1 = $32_1 * $33_1;
              $2_1 = $2_1 * $2_1 * ($2_1 * .75 + .25);
              $9_1 = $32_1 + ($9_1 + $2_1 * ($20_1 - $9_1));
              $6_1 = $32_1 * .5 + ($6_1 + $2_1 * ($30 - $6_1));
              $10_1 = $14_1 * $33_1 + ($10_1 + $2_1 * ($25_1 - $10_1));
              $2_1 = $29 * .015625;
              $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
              $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
              $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 9.0;
              $17_1 = $2_1 + $17_1;
              $2_1 = $2_1 * 0.0;
              $5_1 = $2_1 + $5_1;
              $7 = $2_1 + $7;
              break block325;
             case 3:
              HEAPF64[131992] = $9_1;
              HEAP32[263982] = 0;
              HEAP32[263983] = -1067581440;
              $2_1 = ($1_1 + -100.0) / 100.0;
              $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
              $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
              HEAPF64[131993] = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 132.0;
              $2_1 = ($1_1 + -128.0) / ($24_1 + -128.0);
              $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
              $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
              HEAPF64[131990] = $2_1 * ($2_1 * 640.0) * ($2_1 * -.35 + 1.35) + ($10_1 + -640.0);
              $2_1 = ($1_1 + -52.0) / 158.0;
              $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
              $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
              $25_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 26.0;
              $2_1 = ($1_1 + -214.0) / ($24_1 + -214.0);
              $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
              $14_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0) * 40.0;
              $17_1 = $25_1 + $17_1 + $14_1 * $18;
              $2_1 = ($1_1 + -150.0) / ($24_1 + -150.0);
              $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
              $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
              $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 16.0;
              $9_1 = $9_1 - $2_1 * $19_1;
              $6_1 = $6_1 - $2_1 * $18;
              $10_1 = $10_1 - $2_1 * $23;
              $2_1 = $25_1 * 0.0;
              $5_1 = $2_1 + $5_1 + $14_1 * $19_1;
              $7 = $2_1 + $7 + $14_1 * $23;
              break block325;
             case 0:
              break block319;
             };
            }
            if ($1_1 < 76.0) {
             break block327
            }
            $2_1 = $6_1 + 9.0e3;
            $2_1 = $2_1 != $2_1 ? 74.0e3 : $2_1;
            $17_1 = $2_1 > 74.0e3 ? $2_1 : 74.0e3;
            if ($1_1 < 186.0) {
             break block328
            }
            $5_1 = $17_1 - $6_1;
            $2_1 = ($1_1 + -186.0) / ($24_1 + -186.0);
            $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
            $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
            block330 : {
             if (!($2_1 < .8)) {
              $2_1 = (($2_1 + -.8) / -.19999999999999996 + 1.0) * 420.0;
              break block330;
             }
             $7 = $102($5_1);
             $2_1 = $95($7 + $97($2_1 / .8, 1.15) * (6.040254711277414 - $7));
            }
            $14_1 = $2_1 / $5_1 * 60.0;
            $5_1 = $2_1 != $2_1 ? 3.0e3 : $2_1;
            $7 = $14_1 + ($5_1 < 3.0e3 ? $5_1 : 3.0e3) * .8;
            $5_1 = $9_1 - $19_1 * $7;
            $7 = $10_1 - $23 * $7;
            $17_1 = $6_1 + ($2_1 + 1.0);
            break block331;
           }
           HEAPF64[131992] = $9_1 - $19_1 * 1.5;
           HEAPF64[131990] = $10_1 - $23 * 1.5;
           $2_1 = $6_1 + 9.0e3;
           $2_1 = $2_1 != $2_1 ? 74.0e3 : $2_1;
           $6_1 = $2_1 > 74.0e3 ? $2_1 : 74.0e3;
           HEAPF64[131991] = $6_1 - $18 * 1.5;
           $2_1 = ($1_1 + -206.0) / ($24_1 + -206.0);
           $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
           $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
           HEAPF64[131993] = (1.0 - $2_1 * $2_1 * (3.0 - ($2_1 + $2_1))) * 5.0 + .4;
           $2_1 = ($1_1 + -219.0) / ($24_1 + -1.0 + -219.0);
           $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
           $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
           $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
           $17_1 = (1.0 - $2_1) * 3.4 + $6_1;
           $2_1 = $2_1 * -6.8 + 9.0;
           $5_1 = $9_1 - $2_1 * $19_1;
           $7 = $10_1 - $2_1 * $23;
           break block325;
          }
          $2_1 = ($1_1 + -52.0) / 24.0;
          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
          $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
          $17_1 = $2_1 * ($2_1 * ($2_1 * 2600.0)) + $17_1;
          break block331;
         }
         $5_1 = $9_1 - $19_1 * 60.0;
         $7 = $10_1 - $23 * 60.0;
        }
        HEAPF64[131992] = $5_1;
        HEAPF64[131991] = $17_1;
        HEAPF64[131990] = $7;
        $2_1 = ($1_1 + -96.0) / 54.0;
        $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
        $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
        HEAPF64[131993] = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
        break block325;
       }
       $10_1 = $20_1;
       $9_1 = $14_1;
      }
      if (!($17_1 > 1500.0)) {
       $2_1 = $2($7, $5_1);
       $17_1 = $17_1 != $17_1 ? $2_1 : $17_1;
       $2_1 = $2_1 != $2_1 ? $17_1 : $2_1;
       $17_1 = $2_1 < $17_1 ? $17_1 : $2_1;
      }
      $2_1 = $101($23, $19_1);
      HEAP32[$3_1 + 56 >> 2] = 0;
      HEAP32[$3_1 + 60 >> 2] = 0;
      HEAPF64[$3_1 + 48 >> 3] = $2_1;
      HEAPF64[$3_1 + 16 >> 3] = $5_1;
      HEAPF64[$3_1 + 8 >> 3] = $17_1;
      HEAPF64[$3_1 >> 3] = $7;
      $4_1 = 0;
      $8_1 = 0;
      if (!($17_1 > 1500.0)) {
       $8_1 = $2($7, $5_1) + .05 > $17_1
      }
      HEAP8[$3_1 + 425 | 0] = $8_1;
      HEAP32[$15_1 + 56 >> 2] = 0;
      HEAP32[$15_1 + 60 >> 2] = 0;
      HEAPF64[$15_1 + 16 >> 3] = $9_1;
      HEAPF64[$15_1 + 8 >> 3] = $6_1;
      HEAPF64[$15_1 >> 3] = $10_1;
      HEAP8[$3_1 + 426 | 0] = $8_1 ^ 1;
      HEAPF64[$15_1 + 48 >> 3] = $2_1 + 3.14159265;
      if (!($6_1 > 1500.0)) {
       $4_1 = $2($10_1, $9_1) + .05 > $6_1
      }
      HEAP8[$15_1 + 425 | 0] = $4_1;
      HEAP8[$15_1 + 426 | 0] = $4_1 ^ 1;
      block335 : {
       if (!($24_1 + -34.0 < $1_1)) {
        break block335
       }
       if (!(HEAPU8[$15_1 + 448 | 0] & 8)) {
        break block335
       }
       if (!(HEAPF64[$15_1 + 256 >> 3] < 30.0)) {
        break block335
       }
       HEAP8[1056120] = 1;
      }
      if (!($1_1 >= $24_1)) {
       break block46
      }
      $6_1 = HEAPF64[$15_1 >> 3];
      $2_1 = HEAPF64[$15_1 + 8 >> 3];
      $9_1 = HEAPF64[$15_1 + 16 >> 3];
      HEAP8[1055952] = 0;
      HEAP32[$12_1 + 200 >> 2] = -1717986918;
      HEAP32[$12_1 + 204 >> 2] = 1072273817;
      HEAP32[$12_1 + 192 >> 2] = 0;
      HEAP32[$12_1 + 196 >> 2] = 1072693248;
      HEAP32[$12_1 + 184 >> 2] = 0;
      HEAP32[$12_1 + 188 >> 2] = 1072693248;
      HEAP32[$12_1 + 176 >> 2] = 1717986918;
      HEAP32[$12_1 + 180 >> 2] = 1072850534;
      HEAP32[$12_1 + 168 >> 2] = 0;
      HEAP32[$12_1 + 172 >> 2] = 1072693248;
      $5_1 = HEAPF64[($12_1 + 168 | 0) + ($26_1 << 3) >> 3];
      $28_1 = HEAPU8[1056120];
      if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
       HEAP8[$3_1 + 436 | 0] = 1
      }
      HEAP8[$3_1 + 423 | 0] = 0;
      HEAP32[$3_1 + 72 >> 2] = 0;
      HEAP32[$3_1 + 76 >> 2] = -1074790400;
      HEAP32[$3_1 + 64 >> 2] = 0;
      HEAP32[$3_1 + 68 >> 2] = 0;
      HEAP8[$3_1 + 416 | 0] = 1;
      HEAP32[$3_1 + 248 >> 2] = 0;
      HEAP32[$3_1 + 252 >> 2] = 0;
      HEAP32[$3_1 + 112 >> 2] = 0;
      HEAP32[$3_1 + 116 >> 2] = 1077805056;
      HEAP32[$15_1 + 264 >> 2] = 0;
      HEAP32[$15_1 + 268 >> 2] = 0;
      HEAP32[$15_1 + 112 >> 2] = 0;
      HEAP32[$15_1 + 116 >> 2] = 0;
      $8_1 = 64;
      $4_1 = HEAP32[264626];
      if ($4_1 >>> 0 < 64) {
       $3_1 = Math_imul($4_1, 80);
       HEAPF64[$3_1 + 1058576 >> 3] = $5_1;
       HEAPF64[$3_1 + 1058568 >> 3] = $19_1;
       HEAPF64[$3_1 + 1058560 >> 3] = $18;
       HEAPF64[$3_1 + 1058552 >> 3] = $23;
       HEAPF64[$3_1 + 1058544 >> 3] = $9_1;
       HEAPF64[$3_1 + 1058536 >> 3] = $2_1;
       HEAPF64[$3_1 + 1058528 >> 3] = $6_1;
       HEAP32[$3_1 + 1058520 >> 2] = $21_1;
       HEAP32[$3_1 + 1058516 >> 2] = $0_1;
       HEAP32[$3_1 + 1058512 >> 2] = 24;
       $8_1 = $4_1 + 1 | 0;
       HEAP32[264626] = $8_1;
       $4_1 = HEAP32[264001] + 1 | 0;
       HEAP32[$3_1 + 1058524 >> 2] = $4_1;
       HEAP32[264001] = $4_1;
       HEAPF64[$3_1 + 1058584 >> 3] = +(($28_1 & 255) >>> 0) * 10.0 + +($26_1 >>> 0);
      }
      HEAP32[263962] = 1202590843;
      HEAP32[263963] = 1068792545;
      HEAP32[263960] = 0;
      HEAP32[263961] = 1077411840;
      HEAP32[263964] = 1889785610;
      HEAP32[263965] = 1070008893;
      HEAP32[263958] = 1202590843;
      HEAP32[263959] = 1068792545;
      block338 : {
       if (($26_1 | 0) == 3) {
        break block338
       }
       if ($2_1 > 1500.0) {
        break block338
       }
       HEAP32[$12_1 + 184 >> 2] = 0;
       HEAP32[$12_1 + 188 >> 2] = 0;
       HEAP32[$12_1 + 176 >> 2] = 0;
       HEAP32[$12_1 + 180 >> 2] = 1081180160;
       HEAP32[$12_1 + 168 >> 2] = 0;
       HEAP32[$12_1 + 172 >> 2] = 1080541184;
       HEAP32[$12_1 + 192 >> 2] = 0;
       HEAP32[$12_1 + 196 >> 2] = 0;
       HEAP32[$12_1 + 200 >> 2] = 0;
       HEAP32[$12_1 + 204 >> 2] = 1078394880;
       $22_1 = HEAP32[741044];
       if (!$22_1) {
        break block338
       }
       $14_1 = HEAPF64[($12_1 + 168 | 0) + ($26_1 << 3) >> 3];
       $24_1 = $2_1 + 20.0;
       $2_1 = 0.0;
       $3_1 = -2304;
       $4_1 = 0;
       while (1) {
        $16_1 = $8_1;
        block343 : {
         block340 : {
          if ($3_1) {
           $17_1 = HEAPF64[$3_1 + 1058504 >> 3];
           $5_1 = $17_1 - $6_1;
           $10_1 = $5_1 * $5_1;
           $18 = HEAPF64[$3_1 + 1058512 >> 3];
           $7 = $18 - $9_1;
           $1_1 = $7 * $7;
           if (!($14_1 > Math_sqrt($10_1 + $1_1) - HEAPF64[$3_1 + 1058536 >> 3])) {
            break block340
           }
           $8_1 = $4_1 + 1055884 | 0;
           if (HEAPU8[$8_1 | 0] != 1) {
            break block340
           }
           if (!(HEAPF64[$3_1 + 1058568 >> 3] > .5)) {
            break block340
           }
           HEAP8[$8_1 | 0] = 0;
           $10_1 = Math_sqrt($10_1 + .010000000000000002 + $1_1);
           block342 : {
            if (!($10_1 > 1.0e-09)) {
             $7 = 1.0;
             $10_1 = 0.0;
             $5_1 = 0.0;
             break block342;
            }
            $1_1 = 1.0 / $10_1;
            $7 = $7 * $1_1;
            $10_1 = $1_1 * .1;
            $5_1 = $5_1 * $1_1;
           }
           $8_1 = 64;
           if ($16_1 >>> 0 > 63) {
            break block343
           }
           $27_1 = Math_imul($16_1, 80);
           $13_1 = $27_1;
           HEAP32[$13_1 + 1058584 >> 2] = 0;
           HEAP32[$13_1 + 1058588 >> 2] = 1072693248;
           HEAPF64[$13_1 + 1058576 >> 3] = $2_1;
           HEAPF64[$13_1 + 1058568 >> 3] = $7;
           HEAPF64[$13_1 + 1058560 >> 3] = $10_1;
           HEAPF64[$13_1 + 1058552 >> 3] = $5_1;
           HEAPF64[$13_1 + 1058544 >> 3] = $18;
           HEAPF64[$13_1 + 1058536 >> 3] = $24_1;
           HEAPF64[$13_1 + 1058528 >> 3] = $17_1;
           HEAP32[$13_1 + 1058520 >> 2] = $21_1;
           HEAP32[$13_1 + 1058516 >> 2] = $0_1;
           HEAP32[$13_1 + 1058512 >> 2] = 9;
           $8_1 = $16_1 + 1 | 0;
           HEAP32[264626] = $8_1;
           $16_1 = HEAP32[264001] + 1 | 0;
           HEAP32[$13_1 + 1058524 >> 2] = $16_1;
           HEAP32[264001] = $16_1;
           break block343;
          }
          $1(32, 32, 1049008);
          wasm2js_trap();
         }
         $8_1 = $16_1;
        }
        $2_1 = $2_1 + 1.0;
        $3_1 = $3_1 + 72 | 0;
        $4_1 = $4_1 + 1 | 0;
        if (($4_1 | 0) != ($22_1 | 0)) {
         continue
        }
        break;
       };
      }
      $1_1 = ($28_1 & 255) == 1 ? 165.0 : 330.0;
      $13_1 = global$0 - 80 | 0;
      global$0 = $13_1;
      HEAP32[$13_1 + 24 >> 2] = -1717986918;
      HEAP32[$13_1 + 28 >> 2] = 1072798105;
      HEAP32[$13_1 + 16 >> 2] = -515396076;
      HEAP32[$13_1 + 20 >> 2] = 1072567418;
      HEAP32[$13_1 + 8 >> 2] = -1717986918;
      HEAP32[$13_1 + 12 >> 2] = 1072273817;
      HEAP32[$13_1 >> 2] = -515396076;
      HEAP32[$13_1 + 4 >> 2] = 1072567418;
      $16_1 = Math_imul($0_1, 456);
      $8_1 = HEAPU8[$16_1 + 1053803 | 0];
      $5_1 = HEAPF64[(($8_1 >>> 0 >= 3 ? 3 : $8_1) << 3) + $13_1 >> 3];
      HEAP32[$13_1 + 48 >> 2] = 343597384;
      HEAP32[$13_1 + 52 >> 2] = 1072777134;
      HEAP32[$13_1 + 40 >> 2] = 1717986918;
      HEAP32[$13_1 + 44 >> 2] = 1072850534;
      HEAP32[$13_1 + 32 >> 2] = 0;
      HEAP32[$13_1 + 36 >> 2] = 1072693248;
      block147 : {
       $16_1 = HEAPU8[$16_1 + 1053808 | 0];
       if ($16_1 >>> 0 <= 2) {
        $2_1 = HEAPF64[($13_1 + 32 | 0) + ($16_1 << 3) >> 3];
        HEAP32[$13_1 + 72 >> 2] = -515396076;
        HEAP32[$13_1 + 76 >> 2] = 1072567418;
        HEAP32[$13_1 + 64 >> 2] = -1030792151;
        HEAP32[$13_1 + 68 >> 2] = 1072441589;
        HEAP32[$13_1 + 56 >> 2] = 0;
        HEAP32[$13_1 + 60 >> 2] = 1072693248;
        $16_1 = Math_imul($21_1, 456);
        $8_1 = HEAPU8[$16_1 + 1053808 | 0];
        if ($8_1 >>> 0 < 3) {
         break block147
        }
        $1($8_1, 3, 1049104);
        wasm2js_trap();
       }
       $1($16_1, 3, 1049088);
       wasm2js_trap();
      }
      $16_1 = $16_1 + 1053376 | 0;
      $1_1 = $1_1 * $5_1 * $2_1 * HEAPF64[($13_1 + 56 | 0) + ($8_1 << 3) >> 3];
      HEAPF64[$16_1 + 80 >> 3] = HEAPF64[$16_1 + 80 >> 3] - $1_1;
      $1_1 = $1_1 * .6 + HEAPF64[$16_1 + 96 >> 3];
      $1_1 = $1_1 != $1_1 ? 1.0e3 : $1_1;
      HEAPF64[$16_1 + 96 >> 3] = $1_1 < 1.0e3 ? $1_1 : 1.0e3;
      global$0 = $13_1 + 80 | 0;
      HEAP32[$15_1 + 264 >> 2] = 0;
      HEAP32[$15_1 + 268 >> 2] = 0;
      block348 : {
       block347 : {
        block346 : {
         switch ($26_1 - 1 | 0) {
         default:
          $2_1 = Math_sqrt($23 * $23 + .12249999999999998 + $19_1 * $19_1);
          if ($2_1 > 1.0e-09) {
           break block347
          }
          $2_1 = 1.0;
          $7 = 0.0;
          $5_1 = 0.0;
          break block348;
         case 0:
          $17($0_1, $21_1, 1, 2, 1048832);
          break block46;
         case 2:
          break block346;
         };
        }
        HEAP32[$12_1 + 184 >> 2] = -1308231576;
        HEAP32[$12_1 + 188 >> 2] = 1067723957;
        HEAP32[$12_1 + 176 >> 2] = 220616687;
        HEAP32[$12_1 + 180 >> 2] = 1069903745;
        HEAP32[$12_1 + 168 >> 2] = -433499102;
        HEAP32[$12_1 + 172 >> 2] = 1072661979;
        $17($0_1, $21_1, 0, 3, $12_1 + 168 | 0);
        break block46;
       }
       $5_1 = 1.0 / $2_1;
       $2_1 = $19_1 * $5_1;
       $7 = $5_1 * .35;
       $5_1 = $23 * $5_1;
      }
      HEAPF64[$12_1 + 184 >> 3] = $2_1;
      HEAPF64[$12_1 + 176 >> 3] = $7;
      HEAPF64[$12_1 + 168 >> 3] = $5_1;
      $17($0_1, $21_1, 0, 3, $12_1 + 168 | 0);
      break block46;
     }
     $9_1 = 0.0;
     $2_1 = 0.0;
    }
    $20_1 = $2_1 * 2.7;
    $22_1 = HEAPF64[$26_1 >> 3] > 0.0 ? $28_1 : $15_1;
    $7 = HEAPF64[$22_1 >> 3] - HEAPF64[$3_1 >> 3];
    $10_1 = HEAPF64[$22_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
    $1_1 = Math_sqrt($7 * $7 + $10_1 * $10_1);
    block350 : {
     if ($1_1 > .5) {
      $19_1 = $10_1 / $1_1;
      $1_1 = $7 / $1_1;
      break block350;
     }
     $7 = HEAPF64[$3_1 + 48 >> 3];
     $19_1 = $94($7);
     $1_1 = $98($7);
    }
    $10_1 = $17_1 + ($20_1 + $1_1 * .4);
    $1_1 = $14_1 + ($9_1 * 2.7 - $19_1 * .4);
    $7 = $18 + ($6_1 * 2.7 + 0.0);
    if (!($7 > 1500.0)) {
     $19_1 = $2($1_1, $10_1);
     $7 = $7 != $7 ? $19_1 : $7;
     $19_1 = $19_1 != $19_1 ? $7 : $19_1;
     $7 = $7 > $19_1 ? $7 : $19_1;
    }
    block358 : {
     block359 : {
      if (!($5_1 < 12.0)) {
       block353 : {
        if (!(HEAPF64[$3_1 + 72 >> 3] < 12.0)) {
         break block353
        }
        $11_1 = HEAP32[264626];
        if ($11_1 >>> 0 > 63) {
         break block353
        }
        $22_1 = Math_imul($11_1, 80);
        $13_1 = $22_1;
        HEAP32[$13_1 + 1058584 >> 2] = 0;
        HEAP32[$13_1 + 1058588 >> 2] = 0;
        HEAP32[$13_1 + 1058576 >> 2] = 0;
        HEAP32[$13_1 + 1058580 >> 2] = 1073741824;
        HEAPF64[$13_1 + 1058568 >> 3] = $2_1;
        HEAPF64[$13_1 + 1058560 >> 3] = $6_1;
        HEAPF64[$13_1 + 1058552 >> 3] = $9_1;
        HEAPF64[$13_1 + 1058544 >> 3] = $10_1;
        HEAPF64[$13_1 + 1058536 >> 3] = $7;
        HEAPF64[$13_1 + 1058528 >> 3] = $1_1;
        HEAP32[$13_1 + 1058520 >> 2] = $21_1;
        HEAP32[$13_1 + 1058516 >> 2] = $0_1;
        HEAP32[$13_1 + 1058512 >> 2] = 20;
        HEAP32[264626] = $11_1 + 1;
        $11_1 = HEAP32[264001] + 1 | 0;
        HEAP32[$13_1 + 1058524 >> 2] = $11_1;
        HEAP32[264001] = $11_1;
       }
       $13_1 = HEAP32[$12_1 + 236 >> 2];
       HEAP32[$3_1 + 40 >> 2] = HEAP32[$12_1 + 232 >> 2];
       HEAP32[$3_1 + 44 >> 2] = $13_1;
       $11_1 = HEAP32[$12_1 + 228 >> 2];
       HEAP32[$3_1 + 32 >> 2] = HEAP32[$12_1 + 224 >> 2];
       HEAP32[$3_1 + 36 >> 2] = $11_1;
       $13_1 = HEAP32[$12_1 + 220 >> 2];
       HEAP32[$3_1 + 24 >> 2] = HEAP32[$12_1 + 216 >> 2];
       HEAP32[$3_1 + 28 >> 2] = $13_1;
       HEAPF64[$3_1 + 16 >> 3] = $10_1;
       HEAPF64[$3_1 + 8 >> 3] = $7;
       HEAPF64[$3_1 >> 3] = $1_1;
       HEAP8[$3_1 + 425 | 0] = 0;
       HEAP8[$3_1 + 426 | 0] = 1;
       $26_1 = HEAPF64[$26_1 >> 3] > 0.0 ? $28_1 : $15_1;
       $2_1 = HEAPF64[$26_1 >> 3] - $1_1;
       $6_1 = HEAPF64[$26_1 + 8 >> 3] - $7;
       $9_1 = HEAPF64[$26_1 + 16 >> 3] - $10_1;
       $19_1 = Math_sqrt($2_1 * $2_1 + $6_1 * $6_1 + $9_1 * $9_1);
       if (!($19_1 < .4)) {
        $2_1 = $101($2_1, $9_1);
        $9_1 = HEAPF64[$3_1 + 48 >> 3];
        $2_1 = $2_1 - $9_1;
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
        HEAPF64[$3_1 + 48 >> 3] = $9_1 + $2_1;
        $2_1 = $99($6_1 / $19_1);
        $6_1 = HEAPF64[$3_1 + 56 >> 3];
        HEAPF64[$3_1 + 56 >> 3] = $6_1 + ($2_1 - $6_1);
       }
       if (($4_1 & 255) == 14) {
        if (!($5_1 > 6.0)) {
         break block358
        }
        if (!($5_1 < 30.0)) {
         break block358
        }
        if (!(HEAP32[$15_1 + 448 >> 2] & (HEAP32[$15_1 + 444 >> 2] ^ -1) & 12)) {
         break block358
        }
        if ($27_1 & 255) {
         break block358
        }
        $2_1 = HEAPF64[$15_1 + 88 >> 3];
        if (!($2_1 > 150.0)) {
         break block358
        }
        HEAP8[$15_1 + 422 | 0] = 0;
        HEAPF64[$15_1 + 88 >> 3] = $2_1 + -150.0;
        $11($21_1);
        HEAP8[$3_1 + 423 | 0] = 0;
        HEAP32[$3_1 + 72 >> 2] = 0;
        HEAP32[$3_1 + 76 >> 2] = -1074790400;
        HEAP8[$3_1 + 416 | 0] = 22;
        HEAP32[$3_1 + 248 >> 2] = 0;
        HEAP32[$3_1 + 252 >> 2] = 0;
        HEAP32[$3_1 + 144 >> 2] = 0;
        HEAP32[$3_1 + 148 >> 2] = 0;
        HEAP32[$3_1 + 64 >> 2] = 0;
        HEAP32[$3_1 + 68 >> 2] = 1077149696;
        break block46;
       }
       $2_1 = $2($1_1, $10_1);
       $5_1 = HEAPF64[$3_1 + 8 >> 3];
       if (!($2_1 > $5_1)) {
        break block359
       }
       HEAPF64[$3_1 + 8 >> 3] = $2_1;
       $5_1 = $2_1;
       break block359;
      }
      $6_1 = HEAPF64[$3_1 + 200 >> 3];
      $2_1 = $5_1 / 12.0;
      $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
      $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
      $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
      $5_1 = $2_1 * $2_1;
      $6_1 = $6_1 + $5_1 * ($10_1 - $6_1);
      HEAPF64[$3_1 + 16 >> 3] = $6_1;
      $2_1 = HEAPF64[$3_1 + 192 >> 3];
      $2_1 = $2_1 + $5_1 * ($7 - $2_1);
      HEAPF64[$3_1 + 8 >> 3] = $2_1;
      $7 = HEAPF64[$3_1 + 184 >> 3];
      $5_1 = $7 + $5_1 * ($1_1 - $7);
      HEAPF64[$3_1 >> 3] = $5_1;
      if (!($2_1 > 1500.0)) {
       $5_1 = $2($5_1, $6_1);
       $2_1 = $2_1 != $2_1 ? $5_1 : $2_1;
       $5_1 = $5_1 != $5_1 ? $2_1 : $5_1;
       $2_1 = $2_1 > $5_1 ? $2_1 : $5_1;
       HEAPF64[$3_1 + 8 >> 3] = $2_1;
       $6_1 = HEAPF64[$3_1 + 16 >> 3];
       $5_1 = HEAPF64[$3_1 >> 3];
      }
      HEAP8[$3_1 + 425 | 0] = 0;
      HEAP8[$3_1 + 426 | 0] = 1;
      HEAP32[$3_1 + 112 >> 2] = 0;
      HEAP32[$3_1 + 116 >> 2] = 1073741824;
      $4_1 = HEAPF64[$26_1 >> 3] > 0.0 ? $28_1 : $15_1;
      $5_1 = HEAPF64[$4_1 >> 3] - $5_1;
      $7 = HEAPF64[$4_1 + 8 >> 3] - $2_1;
      $2_1 = HEAPF64[$4_1 + 16 >> 3] - $6_1;
      $6_1 = Math_sqrt($5_1 * $5_1 + $7 * $7 + $2_1 * $2_1);
      if ($6_1 < .4) {
       break block46
      }
      $1_1 = $101($5_1, $2_1);
      $5_1 = HEAPF64[$3_1 + 48 >> 3];
      $2_1 = $1_1 - $5_1;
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
      HEAPF64[$3_1 + 48 >> 3] = $5_1 + $2_1 * .5;
      $2_1 = $99($7 / $6_1);
      $5_1 = HEAPF64[$3_1 + 56 >> 3];
      HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .5;
      break block46;
     }
     if ($5_1 - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
      HEAP8[$3_1 + 436 | 0] = 1
     }
     HEAP8[$3_1 + 423 | 0] = 0;
     HEAP32[$3_1 + 72 >> 2] = 0;
     HEAP32[$3_1 + 76 >> 2] = -1074790400;
     HEAP32[$3_1 + 64 >> 2] = 0;
     HEAP32[$3_1 + 68 >> 2] = 0;
     HEAP8[$3_1 + 416 | 0] = 1;
     HEAP32[$3_1 + 248 >> 2] = 0;
     HEAP32[$3_1 + 252 >> 2] = 0;
     break block46;
    }
    block364 : {
     if (!($5_1 > 18.0)) {
      break block364
     }
     if (HEAPU8[$3_1 + 422 | 0] != 1) {
      if (!($8_1 & 1)) {
       break block364
      }
      if (!(HEAPF64[$3_1 + 128 >> 3] > 4.0)) {
       break block364
      }
     }
     HEAP8[$3_1 + 422 | 0] = 0;
     $4_1 = $12($8_1) & 255;
     block368 : {
      if (!$4_1) {
       HEAP8[$12_1 + 170 | 0] = 1;
       HEAP8[$12_1 + 168 | 0] = 0;
       HEAP8[$12_1 + 169 | 0] = 2;
       if ($16_1 >>> 0 <= 2) {
        HEAP8[$3_1 + 419 | 0] = $16_1 ? HEAPU8[$16_1 + ($12_1 + 168 | 0) | 0] : 1;
        break block368;
       }
       $1($16_1, 3, 1048952);
       wasm2js_trap();
      }
      HEAP8[$3_1 + 419 | 0] = $4_1;
     }
     $4_1 = $3_1 + 24 | 0;
     $2_1 = HEAPF64[$15_1 + 264 >> 3];
     $28($12_1 + 168 | 0, $0_1);
     $8_1 = $2_1 < 2.0 ? 2 : 3;
     $19_1 = 0.0;
     $24_1 = 0.0;
     $23 = 1.0;
     $5_1 = HEAPF64[$12_1 + 168 >> 3];
     $6_1 = HEAPF64[$12_1 + 176 >> 3];
     $9_1 = HEAPF64[$12_1 + 184 >> 3];
     $25_1 = Math_sqrt($5_1 * $5_1 + $6_1 * $6_1 + $9_1 * $9_1);
     if ($25_1 > 1.0e-09) {
      $19_1 = 1.0 / $25_1;
      $23 = $9_1 * $19_1;
      $24_1 = $6_1 * $19_1;
      $19_1 = $5_1 * $19_1;
     }
     $15($0_1, $21_1, 70.0);
     HEAPF64[$15_1 + 264 >> 3] = $2_1 + 1.0;
     HEAP8[$3_1 + 416 | 0] = 6;
     HEAP32[$3_1 + 248 >> 2] = 0;
     HEAP32[$3_1 + 252 >> 2] = 0;
     HEAP8[$3_1 + 423 | 0] = 1;
     HEAP32[$3_1 + 72 >> 2] = 0;
     HEAP32[$3_1 + 76 >> 2] = 1075970048;
     HEAP32[$3_1 + 64 >> 2] = 0;
     HEAP32[$3_1 + 68 >> 2] = 1075970048;
     HEAP8[$3_1 + 421 | 0] = $8_1;
     HEAP32[$3_1 + 128 >> 2] = 0;
     HEAP32[$3_1 + 132 >> 2] = 0;
     HEAP32[$4_1 >> 2] = 0;
     HEAP32[$4_1 + 4 >> 2] = 0;
     HEAP32[$4_1 + 8 >> 2] = 0;
     HEAP32[$4_1 + 12 >> 2] = 0;
     HEAP32[$4_1 + 16 >> 2] = 0;
     HEAP32[$4_1 + 20 >> 2] = 0;
     $16_1 = HEAPU8[$3_1 + 419 | 0];
     $26_1 = HEAP32[264626];
     if ($26_1 >>> 0 < 64) {
      $4_1 = Math_imul($26_1, 80);
      HEAPF64[$4_1 + 1058576 >> 3] = $8_1 >>> 0;
      HEAPF64[$4_1 + 1058568 >> 3] = $23;
      HEAPF64[$4_1 + 1058560 >> 3] = $24_1;
      HEAPF64[$4_1 + 1058552 >> 3] = $19_1;
      HEAP32[$4_1 + 1058520 >> 2] = $21_1;
      HEAP32[$4_1 + 1058516 >> 2] = $0_1;
      HEAP32[$4_1 + 1058512 >> 2] = 3;
      HEAP32[264626] = $26_1 + 1;
      HEAPF64[$4_1 + 1058584 >> 3] = ($16_1 & 255) >>> 0;
      $26_1 = HEAP32[264001] + 1 | 0;
      HEAP32[$4_1 + 1058524 >> 2] = $26_1;
      HEAP32[264001] = $26_1;
      HEAPF64[$4_1 + 1058544 >> 3] = $10_1 + ($17_1 - $10_1) * .66 + 0.0;
      HEAPF64[$4_1 + 1058536 >> 3] = $7 + ($18 - $7) * .66 + 1.2;
      HEAPF64[$4_1 + 1058528 >> 3] = $1_1 + ($14_1 - $1_1) * .66 + 0.0;
     }
     HEAP32[263962] = 515396076;
     HEAP32[263963] = 1067576197;
     HEAP32[263960] = 0;
     HEAP32[263961] = 1076625408;
     HEAP32[263964] = 1889785610;
     HEAP32[263965] = 1070008893;
     HEAP32[263958] = 515396076;
     HEAP32[263959] = 1067576197;
     $16($0_1, $21_1, $16_1, $8_1, HEAPF64[$15_1 + 80 >> 3] <= 0.0 ? 68.0 : 44.0);
     if (!($2_1 >= 2.0)) {
      break block46
     }
     $2_1 = HEAPF64[$3_1 + 88 >> 3];
     $2_1 = $2_1 != $2_1 ? 80.0 : $2_1;
     HEAPF64[$3_1 + 88 >> 3] = $2_1 < 80.0 ? $2_1 : 80.0;
     break block46;
    }
    if (!($5_1 > 46.0)) {
     break block46
    }
    $13($0_1);
    $1_1 = HEAPF64[$3_1 + 8 >> 3];
    $2_1 = $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]);
    if (!($1_1 < $2_1)) {
     break block46
    }
    HEAPF64[$3_1 + 8 >> 3] = $2_1;
    break block46;
   }
   HEAP8[$3_1 + 422 | 0] = 0;
   HEAPF64[$3_1 + 88 >> 3] = $5_1 - $7;
   $16_1 = HEAP32[264626];
   if ($16_1 >>> 0 <= 63) {
    $8_1 = Math_imul($16_1, 80);
    HEAP32[$8_1 + 1058520 >> 2] = $21_1;
    HEAP32[$8_1 + 1058516 >> 2] = $0_1;
    HEAP32[$8_1 + 1058512 >> 2] = 39;
    $11_1 = HEAP32[$3_1 + 4 >> 2];
    HEAP32[$8_1 + 1058528 >> 2] = HEAP32[$3_1 >> 2];
    HEAP32[$8_1 + 1058532 >> 2] = $11_1;
    $13_1 = HEAP32[$3_1 + 12 >> 2];
    HEAP32[$8_1 + 1058536 >> 2] = HEAP32[$3_1 + 8 >> 2];
    HEAP32[$8_1 + 1058540 >> 2] = $13_1;
    $11_1 = HEAP32[$3_1 + 20 >> 2];
    HEAP32[$8_1 + 1058544 >> 2] = HEAP32[$3_1 + 16 >> 2];
    HEAP32[$8_1 + 1058548 >> 2] = $11_1;
    $21_1 = $3_1 + 152 | 0;
    $11_1 = $21_1;
    $15_1 = HEAP32[$11_1 >> 2];
    $13_1 = HEAP32[$11_1 + 4 >> 2];
    HEAP32[$8_1 + 1058552 >> 2] = $15_1;
    HEAP32[$8_1 + 1058556 >> 2] = $13_1;
    $11_1 = HEAP32[$11_1 + 12 >> 2];
    HEAP32[$8_1 + 1058560 >> 2] = HEAP32[$21_1 + 8 >> 2];
    HEAP32[$8_1 + 1058564 >> 2] = $11_1;
    $13_1 = HEAP32[$21_1 + 20 >> 2];
    HEAP32[$8_1 + 1058568 >> 2] = HEAP32[$21_1 + 16 >> 2];
    HEAP32[$8_1 + 1058572 >> 2] = $13_1;
    $21_1 = HEAP32[264001] + 1 | 0;
    HEAP32[$8_1 + 1058524 >> 2] = $21_1;
    HEAP32[264001] = $21_1;
    HEAP32[$8_1 + 1058584 >> 2] = 0;
    HEAP32[$8_1 + 1058588 >> 2] = 0;
    HEAPF64[$8_1 + 1058576 >> 3] = ($4_1 | 0) == 1 ? 1.0 : 0.0;
    HEAP32[264626] = $16_1 + 1;
   }
   HEAP32[$3_1 + 256 >> 2] = 0;
   HEAP32[$3_1 + 260 >> 2] = 1078198272;
   $2_1 = HEAPF64[132016];
   $5($0_1, 0);
   if (($4_1 | 0) != 1) {
    break block46
   }
   $2_1 = $2_1 != $2_1 ? 780.0 : $2_1;
   HEAPF64[132016] = ($2_1 < 780.0 ? $2_1 : 780.0) * .55;
  }
  global$0 = $12_1 + 240 | 0;
 }
 
 function $27($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0, $15_1 = 0.0, $16_1 = 0.0, $17_1 = 0.0, $18 = 0.0, $19_1 = 0.0, $20_1 = 0.0, $21_1 = 0, $22_1 = 0.0, $23 = 0, $24_1 = 0, $25_1 = 0.0, $26_1 = 0.0, $27_1 = 0, $28_1 = 0, $29 = 0, $30 = 0, $31_1 = 0.0, wasm2js_i32$0 = 0, wasm2js_f64$0 = 0.0;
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
  $6_1 = Math_imul($0_1, 456);
  $4_1 = $6_1 + 1053376 | 0;
  $21_1 = $0_1 ^ 1;
  $14_1 = Math_imul($21_1, 456) + 1053376 | 0;
  $10_1 = HEAPF64[($21_1 << 3) + 1056008 >> 3] > 0.0 ? Math_imul($21_1, 24) + 1056024 | 0 : $14_1;
  $22_1 = HEAPF64[$6_1 + 1053376 >> 3];
  $2_1 = HEAPF64[$10_1 >> 3] - $22_1;
  $9_1 = $2_1 * $2_1;
  $26_1 = HEAPF64[$6_1 + 1053392 >> 3];
  $1_1 = HEAPF64[$10_1 + 16 >> 3] - $26_1;
  $7 = $1_1 * $1_1;
  $19_1 = Math_sqrt($9_1 + $7);
  block2 : {
   if ($19_1 > .5) {
    $18 = $1_1 / $19_1;
    $16_1 = $2_1 / $19_1;
    break block2;
   }
   $2_1 = HEAPF64[$4_1 + 48 >> 3];
   $18 = $94($2_1);
   $16_1 = $98($2_1);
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
  $2_1 = HEAPF64[($10_1 + 8 | 0) + (HEAPU8[$4_1 + 417 | 0] % 5 << 3) >> 3] * (HEAPU8[$4_1 + 432 | 0] ? 1.15 : 1.0);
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
  $25_1 = -$18;
  $6_1 = HEAP32[$4_1 + 448 >> 2];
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
    $13_1 = $6_1 ? $9_1 : $8_1;
    $9_1 = $9_1 > $13_1 ? $9_1 : $13_1;
    $13_1 = $1_1 * 1.1 + $2_1;
    $8_1 = $6_1 ? $13_1 : $8_1;
    $13_1 = $13_1 != $13_1 ? $8_1 : $13_1;
    $27_1 = 1;
    $8_1 = $8_1 < $13_1 ? $8_1 : $13_1;
    break block7;
   }
   $8_1 = $2_1 + $2_1;
  }
  $23 = $12_1 > 4.0e4;
  $28_1 = $12_1 > 1500.0;
  $29 = $11_1 > 4.0e4;
  $30 = $11_1 > 1500.0;
  $6_1 = $1_1 < 2.4 & $5_1 > 0.0;
  $13_1 = $5_1 * $9_1;
  $8_1 = $15_1 * $8_1;
  $31_1 = $16_1 * $13_1 - $18 * $8_1;
  $15_1 = $15_1 * $2_1;
  $25_1 = $15_1 * $25_1;
  $8_1 = $16_1 * $8_1 + $18 * $13_1;
  $16_1 = $16_1 * $15_1;
  $15_1 = $2($22_1, $26_1);
  $22_1 = HEAPF64[$4_1 + 8 >> 3];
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
  $23 = $23 ? 2 : $28_1;
  $14_1 = $29 ? 2 : $30;
  $18 = $6_1 ? $25_1 : $31_1;
  $16_1 = $6_1 ? $16_1 : $8_1;
  $12_1 = $22_1 - $15_1;
  block24 : {
   block15 : {
    block11 : {
     if (!HEAPU8[$4_1 + 427 | 0]) {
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
         if (($14_1 | 0) != ($23 | 0)) {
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
       HEAP8[$4_1 + 436 | 0] = 1;
       break block15;
      }
      $5_1 = $3_1 * 60.0 + HEAPF64[$4_1 + 368 >> 3];
      HEAPF64[$4_1 + 368 >> 3] = $5_1;
      $1_1 = 3.0;
      block16 : {
       if ($27_1) {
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
      HEAP8[$4_1 + 436 | 0] = 1;
      break block15;
     }
     block22 : {
      block21 : {
       $0_1 = $10_1 & $12_1 < 14.0;
       if (!$0_1) {
        block19 : {
         if (($14_1 | 0) != ($23 | 0)) {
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
       $1_1 = (HEAPU8[$4_1 + 425 | 0] == 1 ? 0.0 : -0.0) + ($2_1 > -42.0 ? $2_1 : -42.0);
       break block22;
      }
      $1_1 = $11_1 > 1500.0 ? $2_1 : $12_1 < .6 ? ($2_1 < 0.0 ? 0.0 : $2_1) : $2_1;
     }
     $5_1 = HEAPF64[$4_1 + 24 >> 3];
     $2_1 = 1.0 - $95($3_1 * -13.0);
     HEAPF64[$4_1 + 24 >> 3] = $5_1 + $2_1 * ($18 - $5_1);
     $5_1 = HEAPF64[$4_1 + 40 >> 3];
     HEAPF64[$4_1 + 40 >> 3] = $5_1 + $2_1 * ($16_1 - $5_1);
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
    if (HEAPU8[$4_1 + 436 | 0] == 1) {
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
    if (HEAPU8[$4_1 + 425 | 0] != 1) {
     break block31
    }
    if (!($2_1 > 0.0)) {
     break block31
    }
    HEAP32[$4_1 + 32 >> 2] = 0;
    HEAP32[$4_1 + 36 >> 2] = 1075576832;
    $14_1 = HEAP32[264626];
    if ($14_1 >>> 0 > 63) {
     break block31
    }
    $6_1 = Math_imul($14_1, 80);
    HEAP32[$6_1 + 1058520 >> 2] = $21_1;
    HEAP32[$6_1 + 1058516 >> 2] = $0_1;
    HEAP32[$6_1 + 1058512 >> 2] = 41;
    $10_1 = HEAP32[$4_1 + 4 >> 2];
    HEAP32[$6_1 + 1058528 >> 2] = HEAP32[$4_1 >> 2];
    HEAP32[$6_1 + 1058532 >> 2] = $10_1;
    $0_1 = HEAP32[$4_1 + 12 >> 2];
    HEAP32[$6_1 + 1058536 >> 2] = HEAP32[$4_1 + 8 >> 2];
    HEAP32[$6_1 + 1058540 >> 2] = $0_1;
    $10_1 = HEAP32[$4_1 + 20 >> 2];
    HEAP32[$6_1 + 1058544 >> 2] = HEAP32[$4_1 + 16 >> 2];
    HEAP32[$6_1 + 1058548 >> 2] = $10_1;
    HEAP32[$6_1 + 1058584 >> 2] = 0;
    HEAP32[$6_1 + 1058588 >> 2] = 0;
    HEAP32[$6_1 + 1058576 >> 2] = 0;
    HEAP32[$6_1 + 1058580 >> 2] = 1072693248;
    HEAP32[$6_1 + 1058568 >> 2] = 0;
    HEAP32[$6_1 + 1058572 >> 2] = 0;
    HEAP32[$6_1 + 1058560 >> 2] = 0;
    HEAP32[$6_1 + 1058564 >> 2] = 1072693248;
    HEAP32[$6_1 + 1058552 >> 2] = 0;
    HEAP32[$6_1 + 1058556 >> 2] = 0;
    HEAP32[264626] = $14_1 + 1;
    $0_1 = HEAP32[264001] + 1 | 0;
    HEAP32[$6_1 + 1058524 >> 2] = $0_1;
    HEAP32[264001] = $0_1;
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
    $12_1 = $18 * $1_1 + $16_1 * $5_1 < 0.0 ? 28.0 : 20.0;
   }
   $11_1 = 1.0 - $95($12_1 * $11_1);
   HEAPF64[$4_1 + 40 >> 3] = $5_1 + $11_1 * ($16_1 - $5_1);
   HEAPF64[$4_1 + 24 >> 3] = $1_1 + ($18 - $1_1) * $11_1;
   if (!HEAPU8[$4_1 + 436 | 0]) {
    HEAPF64[$4_1 + 32 >> 3] = $2_1;
    break block24;
   }
   $1_1 = HEAPF64[$4_1 + 32 >> 3];
   (wasm2js_i32$0 = $4_1, wasm2js_f64$0 = $1_1 + (1.0 - $95($3_1 * -9.0)) * ($2_1 - $1_1)), HEAPF64[wasm2js_i32$0 + 32 >> 3] = wasm2js_f64$0;
  }
  global$0 = $24_1 + 48 | 0;
 }
 
 function $28($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0.0;
  $2_1 = $1_1 ^ 1;
  $2_1 = HEAPF64[($2_1 << 3) + 1056008 >> 3] > 0.0 ? Math_imul($2_1, 24) + 1056024 | 0 : Math_imul($2_1, 456) + 1053376 | 0;
  $1_1 = Math_imul($1_1, 456);
  $3_1 = HEAPF64[$2_1 + 16 >> 3] - HEAPF64[$1_1 + 1053392 >> 3];
  HEAPF64[$0_1 + 16 >> 3] = $3_1;
  $4_1 = HEAPF64[$2_1 + 8 >> 3] - HEAPF64[$1_1 + 1053384 >> 3];
  HEAPF64[$0_1 + 8 >> 3] = $4_1;
  $5_1 = HEAPF64[$2_1 >> 3] - HEAPF64[$1_1 + 1053376 >> 3];
  HEAPF64[$0_1 >> 3] = $5_1;
  HEAPF64[$0_1 + 24 >> 3] = Math_sqrt($5_1 * $5_1 + $4_1 * $4_1 + $3_1 * $3_1);
 }
 
 function $31($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = +$2_1;
  var $3_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $0_1 = Math_imul($0_1 & 1, 456) + 1053376 | 0;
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
    HEAP8[$0_1 + 427 | 0] = $2_1 > 255.0 ? 255 : $1_1 ? $3_1 : 0;
    $4();
    return;
   case 4:
    $0_1 = 0;
    HEAP32[$0_1 + 1055872 >> 2] = 0;
    HEAP32[$0_1 + 1055876 >> 2] = 1083129856;
    $4();
    return;
   case 8:
    $1_1 = $2_1 >= 0.0;
    if ($1_1 & $2_1 < 4294967296.0) {
     $3_1 = ~~$2_1 >>> 0
    } else {
     $3_1 = 0
    }
    HEAP8[$0_1 + 432 | 0] = $2_1 > 255.0 ? 255 : $1_1 ? $3_1 : 0;
    $4();
    return;
   case 9:
    HEAPF64[132016] = $2_1;
    $4();
    return;
   case 5:
    $1_1 = 256;
    HEAP8[$0_1 + 425 | 0] = $1_1;
    HEAP8[$0_1 + 426 | 0] = $1_1 >>> 8;
    HEAPF64[$0_1 + 8 >> 3] = $2_1;
    (wasm2js_i32$0 = $0_1, wasm2js_i32$1 = $2_1 - $2(HEAPF64[$0_1 >> 3], HEAPF64[$0_1 + 16 >> 3]) > 4.0), HEAP8[wasm2js_i32$0 + 436 | 0] = wasm2js_i32$1;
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
 
 function $32() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = HEAP32[0 + 1053376 >> 2];
  $3_1 = HEAP32[$0_1 + 1053380 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ -2128831035, 16777619);
  $2_1 = HEAP32[0 + 1053384 >> 2];
  $0_1 = $2_1;
  $3_1 = HEAP32[$5_1 + 1053388 >> 2];
  $5_1 = $0_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053392 >> 2];
  $3_1 = HEAP32[$0_1 + 1053396 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053456 >> 2];
  $0_1 = $2_1;
  $3_1 = HEAP32[$5_1 + 1053460 >> 2];
  $5_1 = $0_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053464 >> 2];
  $3_1 = HEAP32[$0_1 + 1053468 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053440 >> 2];
  $0_1 = $2_1;
  $3_1 = HEAP32[$5_1 + 1053444 >> 2];
  $5_1 = $0_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053472 >> 2];
  $3_1 = HEAP32[$0_1 + 1053476 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul(HEAPU8[1053792] ^ Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619), 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053832 >> 2];
  $0_1 = $2_1;
  $3_1 = HEAP32[$5_1 + 1053836 >> 2];
  $5_1 = $0_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053840 >> 2];
  $3_1 = HEAP32[$0_1 + 1053844 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053848 >> 2];
  $0_1 = $2_1;
  $3_1 = HEAP32[$5_1 + 1053852 >> 2];
  $5_1 = $0_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053912 >> 2];
  $3_1 = HEAP32[$0_1 + 1053916 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053920 >> 2];
  $3_1 = HEAP32[$5_1 + 1053924 >> 2];
  $5_1 = $2_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053896 >> 2];
  $3_1 = HEAP32[$0_1 + 1053900 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053928 >> 2];
  $3_1 = HEAP32[$5_1 + 1053932 >> 2];
  $5_1 = $2_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  return HEAP32[263957] ^ Math_imul(HEAPU8[1054248] ^ Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619), 16777619);
 }
 
 function $33($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0;
  $0_1 = Math_imul($0_1 & 63, 2824);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2964192 >> 2];
  $4_1 = HEAP32[$1_1 + 2964196 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7 = Math_imul($1_1 ^ $3_1 ^ -2128831035, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964200 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2964204 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7 = Math_imul($5_1 ^ $3_1 ^ $7, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2964208 >> 2];
  $4_1 = HEAP32[$1_1 + 2964212 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7 = Math_imul($1_1 ^ $3_1 ^ $7, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964272 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2964276 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7 = Math_imul($5_1 ^ $3_1 ^ $7, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2964280 >> 2];
  $4_1 = HEAP32[$1_1 + 2964284 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7 = Math_imul($1_1 ^ $3_1 ^ $7, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964256 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2964260 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7 = Math_imul($5_1 ^ $3_1 ^ $7, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2964288 >> 2];
  $4_1 = HEAP32[$1_1 + 2964292 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7 = Math_imul(HEAPU8[$0_1 + 2964608 | 0] ^ Math_imul($1_1 ^ $3_1 ^ $7, 16777619), 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964648 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2964652 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7 = Math_imul($5_1 ^ $3_1 ^ $7, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2964656 >> 2];
  $4_1 = HEAP32[$1_1 + 2964660 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7 = Math_imul($1_1 ^ $3_1 ^ $7, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964664 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2964668 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7 = Math_imul($5_1 ^ $3_1 ^ $7, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2964728 >> 2];
  $4_1 = HEAP32[$1_1 + 2964732 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7 = Math_imul($1_1 ^ $3_1 ^ $7, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964736 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2964740 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7 = Math_imul($5_1 ^ $3_1 ^ $7, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2964712 >> 2];
  $4_1 = HEAP32[$1_1 + 2964716 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7 = Math_imul($1_1 ^ $3_1 ^ $7, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964744 >> 2];
  $4_1 = HEAP32[$6_1 + 2964748 >> 2];
  $6_1 = $3_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  return HEAP32[$0_1 + 2966644 >> 2] ^ Math_imul(HEAPU8[$0_1 + 2965064 | 0] ^ Math_imul($5_1 ^ $3_1 ^ $7, 16777619), 16777619);
 }
 
 function $34() {
  HEAP32[264626] = 0;
 }
 
 function $35() {
  return HEAP32[264626];
 }
 
 function $36() {
  return 1058512;
 }
 
 function $37() {
  return 1063632;
 }
 
 function $38($0_1, $1_1) {
  $0_1 = +$0_1;
  $1_1 = +$1_1;
  return +$2($0_1, $1_1);
 }
 
 function $39() {
  return 2964180;
 }
 
 function $40($0_1) {
  $0_1 = $0_1 | 0;
  wasm2js_memory_copy(1053376, Math_imul($0_1 & 63, 2824) + 2964192 | 0, 2824);
  $4();
 }
 
 function $41() {
  return 1325776;
 }
 
 function $42() {
  return 1056200;
 }
 
 function $43($0_1) {
  $0_1 = $0_1 | 0;
  wasm2js_memory_copy(Math_imul($0_1 & 63, 2824) + 2964192 | 0, 1053376, 2824);
 }
 
 function $44($0_1) {
  $0_1 = $0_1 | 0;
  HEAP32[741044] = $0_1;
 }
 
 function $45() {
  return 2824;
 }
 
 function $46($0_1) {
  $0_1 = $0_1 | 0;
  return Math_imul($0_1 & 63, 2824) + 2964192 | 0;
 }
 
 function $47($0_1, $1_1, $2_1, $3_1, $4_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  var $5_1 = 0.0, $6_1 = 0, $7 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0;
  $5_1 = (+HEAPF32[536561] * .230624999999975 + +HEAPF32[536562] * .769375000000025) * .7012500000000159 + (+HEAPF32[537201] * .230624999999975 + +HEAPF32[537202] * .769375000000025) * .2987499999999841;
  $7 = $5_1 != $5_1 ? -120.0 : $5_1;
  $12_1 = $5_1 < 0.0 ? 0.0 : $7 > -120.0 ? $7 : -120.0;
  $5_1 = (+HEAPF32[535285] * .769375000000025 + +HEAPF32[535286] * .230624999999975) * .2987499999999841 + (+HEAPF32[535925] * .769375000000025 + +HEAPF32[535926] * .230624999999975) * .7012500000000159;
  $7 = $5_1 != $5_1 ? -120.0 : $5_1;
  $13_1 = $5_1 < 0.0 ? 0.0 : $7 > -120.0 ? $7 : -120.0;
  $5_1 = $12_1 - $13_1;
  $7 = Math_sqrt($5_1 * $5_1 + 169.0 + 36.0);
  $15_1 = $5_1 / $7;
  $5_1 = $13_1 - $12_1;
  $8_1 = Math_sqrt($5_1 * $5_1 + 169.0 + 36.0);
  block2 : {
   if ($8_1 < .4) {
    $8_1 = 2.0;
    if ($7 < .4) {
     $9_1 = -1.1;
     break block2;
    }
    $9_1 = -1.1;
    $7 = $99($15_1);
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
   $16_1 = $5_1 / $8_1;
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
     $14_1 = $99($16_1) - $11_1;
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
     $10_1 = $10_1 + ($99($15_1) - $10_1) * .3;
     $6_1 = $6_1 + 1 | 0;
     if (($6_1 | 0) != 40) {
      continue
     }
     break;
    };
    break block2;
   }
   $8_1 = 2.0;
   $7 = $99($16_1);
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
  HEAP32[263348] = 0;
  HEAP32[263349] = 1074266112;
  HEAPF64[131673] = $12_1;
  HEAP32[263344] = 0;
  HEAP32[263345] = -1072037888;
  HEAPF64[131679] = $11_1;
  HEAPF64[131678] = $8_1;
  $6_1 = HEAP32[262295];
  HEAP32[263350] = HEAP32[262294];
  HEAP32[263351] = $6_1;
  $6_1 = HEAP32[262297];
  HEAP32[263352] = HEAP32[262296];
  HEAP32[263353] = $6_1;
  $6_1 = HEAP32[262299];
  HEAP32[263354] = HEAP32[262298];
  HEAP32[263355] = $6_1;
  wasm2js_memory_copy(1053440, 1049216, 353);
  HEAP8[1053793] = $1_1;
  HEAP8[1053803] = $3_1;
  HEAP32[263462] = 0;
  HEAP32[263463] = -1073217536;
  HEAPF64[131730] = $13_1;
  HEAP32[263458] = 0;
  HEAP32[263459] = 1075445760;
  $6_1 = HEAPU16[524787] | HEAPU16[524788] << 16;
  $1_1 = HEAPU16[524785] | HEAPU16[524786] << 16;
  HEAP16[526897] = $1_1;
  HEAP16[526898] = $1_1 >>> 16;
  HEAP16[526899] = $6_1;
  HEAP16[526900] = $6_1 >>> 16;
  HEAP8[1053802] = HEAPU8[1049578];
  $6_1 = HEAP32[262396];
  HEAP32[263451] = HEAP32[262395];
  HEAP32[263452] = $6_1;
  $6_1 = HEAP32[262398];
  HEAP32[263453] = HEAP32[262397];
  HEAP32[263454] = $6_1;
  $6_1 = HEAP32[262400];
  HEAP32[263455] = HEAP32[262399];
  HEAP32[263456] = $6_1;
  HEAP32[263457] = HEAP32[262401];
  $6_1 = HEAP32[262409];
  HEAP32[263464] = HEAP32[262408];
  HEAP32[263465] = $6_1;
  $6_1 = HEAP32[262411];
  HEAP32[263466] = HEAP32[262410];
  HEAP32[263467] = $6_1;
  $6_1 = HEAP32[262413];
  HEAP32[263468] = HEAP32[262412];
  HEAP32[263469] = $6_1;
  HEAPF64[131736] = $10_1;
  HEAPF64[131735] = $9_1;
  wasm2js_memory_copy(1053896, 1049672, 353);
  HEAP8[1054249] = $2_1;
  HEAP8[1054259] = $4_1;
  $6_1 = HEAPU16[525015] | HEAPU16[525016] << 16;
  $1_1 = HEAPU16[525013] | HEAPU16[525014] << 16;
  HEAP16[527125] = $1_1;
  HEAP16[527126] = $1_1 >>> 16;
  HEAP16[527127] = $6_1;
  HEAP16[527128] = $6_1 >>> 16;
  HEAP8[1054258] = HEAPU8[1050034];
  wasm2js_memory_copy(1054260, 1050036, 1568);
  HEAP32[263957] = $0_1 | 1;
  wasm2js_memory_copy(1055832, 1051608, 176);
  HEAP32[264016] = 0;
  HEAP32[264017] = 0;
  HEAP32[264014] = 0;
  HEAP32[264015] = 0;
  HEAP32[264012] = 0;
  HEAP32[264013] = 0;
  HEAP32[264010] = 0;
  HEAP32[264011] = 0;
  HEAP32[264008] = 0;
  HEAP32[264009] = 0;
  HEAP32[264006] = 0;
  HEAP32[264007] = 0;
  HEAP32[264004] = 0;
  HEAP32[264005] = 0;
  HEAP32[264002] = 0;
  HEAP32[264003] = 0;
  wasm2js_memory_copy(1056072, 1051848, 128);
  HEAP32[264626] = 0;
  $4();
 }
 
 function $48() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0, $17_1 = 0.0, $18 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0.0, $22_1 = 0.0, $23 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29 = 0.0, $30 = 0, $31_1 = 0, $32_1 = 0.0, $33_1 = 0.0, $34_1 = 0, $35_1 = 0.0, $36_1 = 0, $37_1 = 0.0, $38_1 = 0, $39_1 = 0.0, $40_1 = 0.0, $41_1 = 0, $42_1 = 0, $43_1 = 0, $44_1 = 0, $45_1 = 0.0, $46_1 = 0;
  $10_1 = global$0 + -64 | 0;
  global$0 = $10_1;
  HEAP32[263956] = HEAP32[263956] + 1;
  HEAP32[$10_1 + 20 >> 2] = HEAP32[741045];
  HEAP32[$10_1 + 16 >> 2] = HEAP32[741046];
  $2_1 = HEAPF64[131980];
  block1 : {
   if (!($2_1 > 0.0)) {
    $2_1 = HEAPF64[131979];
    $22_1 = $2_1 + (1.0 - $2_1) * HEAPF64[131982];
    if (!($22_1 > .985)) {
     break block1
    }
    $22_1 = 1.0;
    break block1;
   }
   HEAPF64[131980] = $2_1 + -1.0;
   $22_1 = HEAPF64[131981];
  }
  HEAPF64[131979] = $22_1;
  if (HEAPU8[1056192] == 1) {
   $22_1 = HEAPF64[132018] < 4.0 ? .03 : .15;
   HEAPF64[131979] = $22_1;
  }
  $2_1 = HEAPF64[131984] + 1.0;
  HEAPF64[131984] = $2_1;
  $3_1 = HEAP32[263966];
  block3 : {
   if (!($2_1 > 150.0)) {
    break block3
   }
   if ($3_1) {
    break block3
   }
   HEAP32[263968] = 0;
   HEAP32[263969] = 0;
   HEAP32[263966] = 1;
   if (HEAPF64[131673] - $2(HEAPF64[131672], HEAPF64[131674]) > 4.0) {
    HEAP8[1053812] = 1
   }
   HEAP32[263362] = 0;
   HEAP32[263363] = -1074790400;
   HEAP32[263360] = 0;
   HEAP32[263361] = 0;
   HEAP8[1053792] = 1;
   HEAP32[263406] = 0;
   HEAP32[263407] = 0;
   HEAP8[1053799] = 0;
   if (HEAPF64[131730] - $2(HEAPF64[131729], HEAPF64[131731]) > 4.0) {
    HEAP8[1054268] = 1
   }
   HEAP32[263476] = 0;
   HEAP32[263477] = -1074790400;
   HEAP32[263474] = 0;
   HEAP32[263475] = 0;
   HEAP8[1054248] = 1;
   HEAP32[263520] = 0;
   HEAP32[263521] = 0;
   HEAP8[1054255] = 0;
   $3_1 = HEAP32[263966];
  }
  block133 : {
   if (($3_1 | 0) == 1) {
    $4_1 = $10_1 + 20 | 0;
    $25_1 = 1;
    while (1) {
     $0_1 = Math_imul($5_1, 456);
     $3_1 = $0_1 + 1053376 | 0;
     block8 : {
      block10 : {
       block9 : {
        $18 = HEAPU8[$0_1 + 1053803 | 0];
        if ($18) {
         $4_1 = 0;
         if (HEAPU8[1056192] == 1) {
          break block8
         }
         $24_1 = $5_1 ^ 1;
         $0_1 = Math_imul($24_1, 456);
         $12_1 = HEAPF64[($24_1 << 3) + 1056008 >> 3] > 0.0 ? Math_imul($24_1, 24) + 1056024 | 0 : $0_1 + 1053376 | 0;
         $8_1 = HEAPF64[$12_1 + 16 >> 3];
         $9_1 = HEAPF64[$12_1 >> 3];
         $13_1 = HEAPF64[$12_1 + 8 >> 3];
         $30 = HEAPU8[$0_1 + 1053813 | 0];
         $38_1 = HEAPU8[$0_1 + 1053810 | 0];
         $27_1 = HEAPU8[$0_1 + 1053807 | 0];
         $6_1 = HEAPU8[$0_1 + 1053797 | 0];
         $34_1 = HEAPU8[$0_1 + 1053793 | 0];
         $19_1 = HEAPU8[$0_1 + 1053792 | 0];
         $35_1 = HEAPF64[$0_1 + 1053640 >> 3];
         $17_1 = HEAPF64[$0_1 + 1053448 >> 3];
         $7 = HEAPF64[$0_1 + 1053440 >> 3];
         $36_1 = HEAPU8[$3_1 + 439 | 0];
         $41_1 = HEAPU8[$3_1 + 435 | 0];
         $28_1 = HEAPU8[$3_1 + 434 | 0];
         $42_1 = HEAPU8[$3_1 + 430 | 0];
         $43_1 = HEAPU8[$3_1 + 429 | 0];
         $23 = HEAPU8[$3_1 + 428 | 0];
         $46_1 = HEAPU8[$3_1 + 418 | 0];
         $31_1 = HEAPU8[$3_1 + 417 | 0];
         $0_1 = HEAPU8[$3_1 + 416 | 0];
         $2_1 = HEAPF64[$3_1 + 360 >> 3];
         $39_1 = HEAPF64[$3_1 + 320 >> 3];
         $40_1 = HEAPF64[$3_1 + 120 >> 3];
         $32_1 = HEAPF64[$3_1 + 96 >> 3];
         $21_1 = HEAPF64[$3_1 + 88 >> 3];
         $33_1 = HEAPF64[$3_1 + 72 >> 3];
         $16_1 = HEAPF64[$3_1 + 64 >> 3];
         $15_1 = HEAPF64[$3_1 + 16 >> 3];
         $14_1 = HEAPF64[$3_1 >> 3];
         $11_1 = HEAPF64[$3_1 + 8 >> 3];
         $37_1 = HEAPF64[$3_1 + 344 >> 3] - $22_1;
         HEAPF64[$3_1 + 344 >> 3] = $37_1;
         $9_1 = $9_1 - $14_1;
         $29 = $9_1 * $9_1;
         $9_1 = $13_1 - $11_1;
         $8_1 = $8_1 - $15_1;
         $8_1 = $29 + $9_1 * $9_1 + $8_1 * $8_1;
         $20_1 = $18 >>> 0 >= 3 ? 3 : $18;
         $9_1 = HEAPF64[$3_1 + 352 >> 3];
         if ($9_1 > 0.0) {
          break block9
         }
         break block10;
        }
        $4_1 = HEAP32[$4_1 >> 2];
        break block8;
       }
       HEAPF64[$3_1 + 352 >> 3] = $9_1 - $22_1;
      }
      $9_1 = Math_sqrt($8_1);
      $1_1 = $10_1;
      HEAP32[$1_1 + 56 >> 2] = 0;
      HEAP32[$1_1 + 60 >> 2] = 1076494336;
      HEAP32[$1_1 + 48 >> 2] = 0;
      HEAP32[$1_1 + 52 >> 2] = 1077346304;
      HEAP32[$1_1 + 40 >> 2] = 0;
      HEAP32[$1_1 + 44 >> 2] = 1078001664;
      $12_1 = ($1_1 + 32 | 0) + ($20_1 << 3) | 0;
      $29 = HEAPF64[$12_1 >> 3];
      HEAP32[$1_1 + 56 >> 2] = 0;
      HEAP32[$1_1 + 60 >> 2] = 1076887552;
      HEAP32[$1_1 + 48 >> 2] = 0;
      HEAP32[$1_1 + 52 >> 2] = 1078329344;
      HEAP32[$1_1 + 40 >> 2] = 0;
      HEAP32[$1_1 + 44 >> 2] = 1079345152;
      $13_1 = HEAPF64[$12_1 >> 3];
      block19 : {
       block17 : {
        block18 : {
         block16 : {
          block15 : {
           if (!(($19_1 & 255) == 6 & $7 < 8.0)) {
            $1_1 = $19_1 & 255;
            $44_1 = ($1_1 | 0) != 5;
            if (!(!$44_1 & $9_1 < 30.0)) {
             if (($1_1 | 0) != 2) {
              break block15
             }
             if (!($9_1 < 9.0)) {
              break block15
             }
            }
            if (($0_1 | 0) != 1) {
             break block16
            }
            $26_1 = 1;
            if ($44_1) {
             break block17
            }
            if (!($21_1 > 70.0)) {
             break block17
            }
            if ($2_1 != 0.0) {
             break block17
            }
            if (($6_1 & 255) >>> 0 < 2) {
             break block17
            }
            break block18;
           }
           $26_1 = ($0_1 | 0) == 1;
           if ($2_1 != 0.0) {
            break block17
           }
           if (($0_1 | 0) != 1) {
            break block17
           }
           $26_1 = 1;
           if (!($21_1 > 70.0)) {
            break block17
           }
           if (($6_1 & 255) >>> 0 > 1) {
            break block18
           }
           break block17;
          }
          $26_1 = 1;
          if (($0_1 | 0) != 1) {
           break block16
          }
          if (!($7 < 5.0)) {
           break block16
          }
          if (($1_1 | 0) != 3) {
           break block16
          }
          if ($9_1 < 4.5) {
           break block17
          }
         }
         $6_1 = $2_1 <= 0.0;
         $8_1 = $2_1;
         break block19;
        }
        $6_1 = HEAP32[263957];
        $6_1 = $6_1 << 13 ^ $6_1;
        $6_1 = $6_1 >>> 17 ^ $6_1;
        $6_1 = $6_1 << 5 ^ $6_1;
        HEAP32[263957] = $6_1;
        $1_1 = $10_1;
        HEAP32[$1_1 + 56 >> 2] = -1717986918;
        HEAP32[$1_1 + 60 >> 2] = 1071225241;
        HEAP32[$1_1 + 48 >> 2] = -1717986918;
        HEAP32[$1_1 + 52 >> 2] = 1070176665;
        HEAP32[$1_1 + 40 >> 2] = 1202590843;
        HEAP32[$1_1 + 44 >> 2] = 1068792545;
        if (!(HEAPF64[$12_1 >> 3] > +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
         break block17
        }
        $1_1 = $3_1;
        HEAP32[$1_1 + 360 >> 2] = 0;
        HEAP32[$1_1 + 364 >> 2] = -1069940736;
        $0_1 = $6_1 ^ $6_1 << 13;
        $0_1 = $0_1 >>> 17 ^ $0_1;
        $0_1 = $0_1 << 5 ^ $0_1;
        HEAP32[263957] = $0_1;
        $4_1 = +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08 < .5 ? -411107324 : -410976252;
        break block8;
       }
       $6_1 = $2_1 <= 0.0;
       if (!$6_1) {
        $8_1 = $2_1;
        break block19;
       }
       $8_1 = $2_1;
       if (!$26_1) {
        break block19
       }
       $6_1 = HEAP32[263957];
       $6_1 = $6_1 << 13 ^ $6_1;
       $6_1 = $6_1 >>> 17 ^ $6_1;
       $6_1 = $6_1 << 5 ^ $6_1;
       HEAP32[263957] = $6_1;
       $1_1 = $10_1;
       HEAP32[$1_1 + 56 >> 2] = 0;
       HEAP32[$1_1 + 60 >> 2] = 1071644672;
       HEAP32[$1_1 + 48 >> 2] = 858993459;
       HEAP32[$1_1 + 52 >> 2] = 1070805811;
       HEAP32[$1_1 + 40 >> 2] = 1202590843;
       HEAP32[$1_1 + 44 >> 2] = 1069841121;
       $45_1 = +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
       $8_1 = $45_1 < HEAPF64[$12_1 >> 3] ? 26.0 : -40.0;
       HEAPF64[$3_1 + 360 >> 3] = $8_1;
       HEAP32[$1_1 + 56 >> 2] = 1889785610;
       HEAP32[$1_1 + 60 >> 2] = 1067911741;
       HEAP32[$1_1 + 48 >> 2] = -1133871366;
       HEAP32[$1_1 + 52 >> 2] = 1065915252;
       HEAP32[$1_1 + 40 >> 2] = -755914244;
       HEAP32[$1_1 + 44 >> 2] = 1064329805;
       $6_1 = 1;
       if (!(HEAPF64[$12_1 >> 3] < $45_1)) {
        break block19
       }
       $1_1 = $3_1;
       HEAP32[$1_1 + 256 >> 2] = 0;
       HEAP32[$1_1 + 260 >> 2] = 1078198272;
      }
      block31 : {
       block34 : {
        block27 : {
         block33 : {
          block32 : {
           block23 : {
            block24 : {
             block22 : {
              block21 : {
               if (!($7 >= 1.0)) {
                break block21
               }
               if (!($17_1 < 1.0)) {
                break block21
               }
               if (($19_1 & 255) != 10) {
                break block21
               }
               if (($30 & 255) == 2) {
                break block22
               }
              }
              if (($19_1 & 255) != 2) {
               break block23
              }
              if ($9_1 < 6.5) {
               break block24
              }
              break block23;
             }
             block26 : {
              if (($0_1 | 0) == 1) {
               if ($21_1 > 120.0) {
                break block26
               }
               break block27;
              }
              if (!($21_1 > 120.0)) {
               break block23
              }
              if (($0_1 | 0) != 11) {
               break block23
              }
             }
             $6_1 = HEAP32[263957];
             $6_1 = $6_1 << 13 ^ $6_1;
             $6_1 = $6_1 >>> 17 ^ $6_1;
             $6_1 = $6_1 << 5 ^ $6_1;
             HEAP32[263957] = $6_1;
             $1_1 = $10_1;
             HEAP32[$1_1 + 40 >> 2] = 0;
             HEAP32[$1_1 + 44 >> 2] = 0;
             HEAP32[$1_1 + 56 >> 2] = 1546188227;
             HEAP32[$1_1 + 60 >> 2] = 1070973583;
             HEAP32[$1_1 + 48 >> 2] = -343597384;
             HEAP32[$1_1 + 52 >> 2] = 1068415057;
             if (!(HEAPF64[$12_1 >> 3] > +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
              break block27
             }
             $1_1 = $3_1;
             HEAP32[$1_1 + 360 >> 2] = 0;
             HEAP32[$1_1 + 364 >> 2] = -1070333952;
             $0_1 = $6_1 ^ $6_1 << 13;
             $0_1 = $0_1 >>> 17 ^ $0_1;
             $0_1 = $0_1 << 5 ^ $0_1;
             HEAP32[263957] = $0_1;
             $4_1 = +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08 < .5 ? -830537724 : -830406652;
             break block8;
            }
            block30 : {
             switch ($0_1 - 1 | 0) {
             case 0:
              if (!($2_1 < -22.0)) {
               break block27
              }
              $6_1 = HEAP32[263957];
              $6_1 = $6_1 << 13 ^ $6_1;
              $6_1 = $6_1 >>> 17 ^ $6_1;
              $6_1 = $6_1 << 5 ^ $6_1;
              HEAP32[263957] = $6_1;
              $1_1 = $10_1;
              HEAP32[$1_1 + 56 >> 2] = 171798692;
              HEAP32[$1_1 + 60 >> 2] = 1070638039;
              HEAP32[$1_1 + 48 >> 2] = 515396076;
              HEAP32[$1_1 + 52 >> 2] = 1069673349;
              HEAP32[$1_1 + 40 >> 2] = -1717986918;
              HEAP32[$1_1 + 44 >> 2] = 1068079513;
              if (!(HEAPF64[$12_1 >> 3] > +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
               break block27
              }
              break block31;
             case 12:
              if (!($6_1 & ($33_1 < 6.0 & $16_1 >= 6.0))) {
               break block27
              }
              break block32;
             case 15:
              break block30;
             default:
              break block27;
             };
            }
            if (!($9_1 < 9.0) | $6_1 ^ 1) {
             break block27
            }
            break block33;
           }
           if ($6_1 & (($0_1 | 0) == 13 & $33_1 < 6.0 & $16_1 >= 6.0)) {
            break block32
           }
           if ($6_1 & (($0_1 | 0) == 16 & $9_1 < 9.0 & ($19_1 & 255) != 15)) {
            break block33
           }
           break block27;
          }
          $6_1 = HEAP32[263957];
          $6_1 = $6_1 << 13 ^ $6_1;
          $6_1 = $6_1 >>> 17 ^ $6_1;
          $6_1 = $6_1 << 5 ^ $6_1;
          HEAP32[263957] = $6_1;
          $1_1 = $10_1;
          HEAP32[$1_1 + 56 >> 2] = -1030792151;
          HEAP32[$1_1 + 60 >> 2] = 1070344437;
          HEAP32[$1_1 + 48 >> 2] = 1202590843;
          HEAP32[$1_1 + 52 >> 2] = 1068792545;
          HEAP32[$1_1 + 40 >> 2] = -343597384;
          HEAP32[$1_1 + 44 >> 2] = 1067366481;
          $2_1 = 20.0;
          if (!(HEAPF64[$12_1 >> 3] > +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
           break block27
          }
          break block34;
         }
         $6_1 = HEAP32[263957];
         $6_1 = $6_1 << 13 ^ $6_1;
         $6_1 = $6_1 >>> 17 ^ $6_1;
         $6_1 = $6_1 << 5 ^ $6_1;
         HEAP32[263957] = $6_1;
         $1_1 = $10_1;
         HEAP32[$1_1 + 56 >> 2] = -1717986918;
         HEAP32[$1_1 + 60 >> 2] = 1071225241;
         HEAP32[$1_1 + 48 >> 2] = -1030792151;
         HEAP32[$1_1 + 52 >> 2] = 1070344437;
         HEAP32[$1_1 + 40 >> 2] = 1202590843;
         HEAP32[$1_1 + 44 >> 2] = 1068792545;
         $8_1 = HEAPF64[$12_1 >> 3] > +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08 ? 34.0 : -4.0;
         HEAPF64[$3_1 + 360 >> 3] = $8_1;
        }
        if ($8_1 > 0.0) {
         $2_1 = $8_1;
         break block34;
        }
        if ($8_1 < 0.0) {
         $2_1 = $22_1 + $8_1;
         $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
         $8_1 = $2_1 < 0.0 ? $2_1 : 0.0;
         HEAPF64[$3_1 + 360 >> 3] = $8_1;
        }
        $2_1 = +($18 >>> 0);
        HEAP8[$3_1 + 439 | 0] = 0;
        block43 : {
         block55 : {
          block67 : {
           block68 : {
            block44 : {
             block47 : {
              block50 : {
               block49 : {
                block52 : {
                 block51 : {
                  block48 : {
                   block46 : {
                    block40 : {
                     switch ($0_1 - 14 | 0) {
                     case 9:
                      $7 = HEAPF64[((($34_1 & 255) >>> 0) % 5 << 3) + 1048968 >> 3] - $7;
                      if (!($7 < 26.0)) {
                       break block8
                      }
                      if (!($7 > 22.0)) {
                       break block8
                      }
                      $0_1 = HEAP32[263957];
                      $0_1 = $0_1 << 13 ^ $0_1;
                      $0_1 = $0_1 >>> 17 ^ $0_1;
                      $0_1 = $0_1 << 5 ^ $0_1;
                      HEAP32[263957] = $0_1;
                      HEAPF64[$3_1 + 360 >> 3] = $2_1 * .14 + .1 > +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08 ? 12.0 : -40.0;
                      break block8;
                     case 0:
                      if (HEAPU32[263956] % 7 | 0) {
                       break block8
                      }
                      if (!($7 > 8.0)) {
                       break block43
                      }
                      if (($19_1 & 255) == 17) {
                       break block44
                      }
                      break block43;
                     case 1:
                      $4_1 = $16_1 > 34.0 ? (HEAPU32[263956] % 9 | 0 ? 0 : 4) : 0;
                      break block8;
                     default:
                      $18 = $19_1 & 255;
                      if (!($27_1 & 255) & ($18 | 0) == 14) {
                       break block46
                      }
                      switch ($0_1 - 3 | 0) {
                      case 0:
                       break block47;
                      case 1:
                       break block48;
                      case 3:
                       break block50;
                      case 5:
                       break block51;
                      case 6:
                       break block52;
                      default:
                       break block49;
                      };
                     case 3:
                      break block40;
                     };
                    }
                    if (!($16_1 > 22.0)) {
                     break block8
                    }
                    if (HEAPU32[263956] % 3 | 0) {
                     break block8
                    }
                    $0_1 = HEAP32[263957];
                    $0_1 = $0_1 << 13 ^ $0_1;
                    $0_1 = $0_1 >>> 17 ^ $0_1;
                    $0_1 = $0_1 << 5 ^ $0_1;
                    HEAP32[263957] = $0_1;
                    $2_1 = +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
                    if ($2_1 < .34) {
                     $4_1 = 2130706433;
                     break block8;
                    }
                    if ($2_1 < .6) {
                     $4_1 = -2130706431;
                     break block8;
                    }
                    $4_1 = $2_1 < .8 ? 8323073 : 8454145;
                    break block8;
                   }
                   $1_1 = $3_1;
                   HEAP32[$1_1 + 304 >> 2] = 0;
                   HEAP32[$1_1 + 308 >> 2] = 0;
                   if ($38_1) {
                    break block55
                   }
                   block58 : {
                    block57 : {
                     switch ($0_1 - 1 | 0) {
                     case 0:
                      if (!($7 > 14.0)) {
                       break block55
                      }
                      if ($7 < 34.0) {
                       break block58
                      }
                      break block55;
                     case 5:
                      break block57;
                     default:
                      break block55;
                     };
                    }
                    if (!($7 < 34.0)) {
                     break block55
                    }
                    if (!($16_1 > 18.0)) {
                     break block55
                    }
                    if (!($7 > 14.0)) {
                     break block55
                    }
                   }
                   $0_1 = HEAPU32[263956] % 5 | 0;
                   if (!($35_1 < 2.5)) {
                    break block55
                   }
                   if ($0_1) {
                    break block55
                   }
                   $0_1 = HEAP32[263957];
                   $0_1 = $0_1 << 13 ^ $0_1;
                   $0_1 = $0_1 >>> 17 ^ $0_1;
                   $0_1 = $0_1 << 5 ^ $0_1;
                   HEAP32[263957] = $0_1;
                   $1_1 = $10_1;
                   HEAP32[$1_1 + 56 >> 2] = -1717986918;
                   HEAP32[$1_1 + 60 >> 2] = 1070176665;
                   HEAP32[$1_1 + 48 >> 2] = 1889785610;
                   HEAP32[$1_1 + 52 >> 2] = 1068960317;
                   HEAP32[$1_1 + 40 >> 2] = -343597384;
                   HEAP32[$1_1 + 44 >> 2] = 1067366481;
                   if (!(HEAPF64[$12_1 >> 3] > +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
                    break block55
                   }
                   $4_1 = 4;
                   break block8;
                  }
                  $5_1 = $43_1 - 1 & 255;
                  if ($5_1 >>> 0 <= 3) {
                   $1_1 = HEAP32[($5_1 << 2) + 1052824 >> 2]
                  } else {
                   $1_1 = 0
                  }
                  block62 : {
                   if (!(($42_1 | 0) == 1 & HEAPF64[132016] >= 780.0)) {
                    $2_1 = +($41_1 >>> 0) * 5.0 + 26.0;
                    break block62;
                   }
                   block64 : {
                    if ($41_1 >>> 0 <= 2) {
                     if (($31_1 | 0) != 2) {
                      break block64
                     }
                     $2_1 = 92.0;
                     break block62;
                    }
                    if (!$31_1) {
                     break block64
                    }
                    $2_1 = 92.0;
                    break block62;
                   }
                   $2_1 = 58.0;
                  }
                  $4_1 = $1_1 | $2_1 > $40_1;
                  break block8;
                 }
                 $4_1 = $16_1 < 34.0 ? 2 : 0;
                 break block8;
                }
                if (HEAPU8[1056e3] != 1) {
                 break block50
                }
                $0_1 = HEAP32[263956];
                $1_1 = $10_1;
                HEAP32[$1_1 + 40 >> 2] = 10;
                HEAP32[$1_1 + 44 >> 2] = 8;
                HEAP32[$1_1 + 32 >> 2] = 9;
                HEAP32[$1_1 + 36 >> 2] = 13;
                $5_1 = HEAP32[($1_1 + 32 | 0) + ($20_1 << 2) >> 2];
                if ($5_1) {
                 $4_1 = ($0_1 >>> 0) % ($5_1 >>> 0) | 0 ? 0 : 2;
                 break block8;
                }
                $56(1052212, 115, 1049040);
                wasm2js_trap();
               }
               if (($0_1 | 0) == 7 & ($23 & 255) != 2) {
                break block50
               }
               $13_1 = HEAPF64[$3_1 + 312 >> 3];
               break block67;
              }
              $1_1 = $3_1;
              HEAP32[$1_1 + 304 >> 2] = 0;
              HEAP32[$1_1 + 308 >> 2] = 0;
              HEAPF64[$1_1 + 312 >> 3] = $13_1;
              break block67;
             }
             $0_1 = $46_1;
             if ($41_1 >>> 0 > $0_1 >>> 0) {
              break block68
             }
             HEAPF64[$3_1 + 312 >> 3] = $13_1;
             break block8;
            }
            $0_1 = HEAP32[263957];
            $0_1 = $0_1 << 13 ^ $0_1;
            $0_1 = $0_1 >>> 17 ^ $0_1;
            $0_1 = $0_1 << 5 ^ $0_1;
            HEAP32[263957] = $0_1;
            $1_1 = $10_1;
            HEAP32[$1_1 + 56 >> 2] = 858993459;
            HEAP32[$1_1 + 60 >> 2] = 1070805811;
            HEAP32[$1_1 + 48 >> 2] = 1202590843;
            HEAP32[$1_1 + 52 >> 2] = 1069841121;
            HEAP32[$1_1 + 40 >> 2] = -343597384;
            HEAP32[$1_1 + 44 >> 2] = 1068415057;
            $4_1 = 8;
            if (!(HEAPF64[$12_1 >> 3] > +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
             break block43
            }
            break block8;
           }
           $5_1 = $43_1;
           $4_1 = HEAPU32[263956] % 6 >>> 0 < 2 | (($0_1 | 0) == 4 ? (($5_1 | 0) == 1 ? 2130706432 : ($5_1 | 0) == 2 ? -2130706432 : 0) : 0);
           break block8;
          }
          block70 : {
           if (!($13_1 > 0.0)) {
            $19_1 = !$18 | ($19_1 - 15 & 255) >>> 0 < 2;
            break block70;
           }
           $19_1 = 1;
          }
          block98 : {
           block96 : {
            block71 : {
             if (!($37_1 <= 0.0)) {
              break block71
             }
             $4_1 = HEAP32[263957];
             $4_1 = $4_1 << 13 ^ $4_1;
             $4_1 = $4_1 >>> 17 ^ $4_1;
             $6_1 = $4_1 << 5 ^ $4_1;
             $4_1 = $6_1 << 13 ^ $6_1;
             $4_1 = $4_1 >>> 17 ^ $4_1;
             $26_1 = $4_1 << 5 ^ $4_1;
             $4_1 = $26_1 << 13 ^ $26_1;
             $4_1 = $4_1 >>> 17 ^ $4_1;
             $30 = $4_1 << 5 ^ $4_1;
             $4_1 = $30 << 13 ^ $30;
             $4_1 = $4_1 >>> 17 ^ $4_1;
             $4_1 = $4_1 << 5 ^ $4_1;
             HEAP32[263957] = $4_1;
             $16_1 = +($4_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
             $17_1 = +($26_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
             $33_1 = +($6_1 >>> 8 >>> 0);
             $13_1 = +($30 >>> 8 >>> 0) * 5.9604644775390625e-08;
             block75 : {
              if (!($13_1 < .45)) {
               $13_1 = ($13_1 + -.45) / .55 * 5.0;
               $26_1 = $13_1 >= 0.0;
               $1_1 = $13_1 > 255.0 ? 255 : $26_1 ? ($13_1 < 4294967296.0 & $13_1 >= 0.0 ? ~~$13_1 >>> 0 : 0) : 0;
               break block75;
              }
              HEAP8[$10_1 + 36 | 0] = 1;
              HEAP8[$10_1 + 34 | 0] = 1;
              HEAP8[$10_1 + 32 | 0] = 1;
              HEAP8[$10_1 + 33 | 0] = 2;
              HEAP8[$10_1 + 35 | 0] = $17_1 > .5 ? 3 : 4;
              $1_1 = HEAPU8[$10_1 + 32 + ($31_1 >>> 0) % 5 | 0];
             }
             HEAP8[$3_1 + 429 | 0] = $1_1;
             HEAP8[$3_1 + 430 | 0] = $17_1 > .45;
             HEAP8[$10_1 + 24 | 0] = 0;
             HEAP8[$10_1 + 25 | 0] = 1;
             HEAP8[$10_1 + 26 | 0] = 1;
             HEAP8[$10_1 + 27 | 0] = 2;
             $20_1 = HEAPU8[$20_1 + ($10_1 + 24 | 0) | 0];
             $1_1 = $10_1;
             HEAP32[$1_1 + 56 >> 2] = 0;
             HEAP32[$1_1 + 60 >> 2] = 1074266112;
             HEAP32[$1_1 + 48 >> 2] = -1717986918;
             HEAP32[$1_1 + 52 >> 2] = 1073846681;
             HEAP32[$1_1 + 40 >> 2] = -1717986918;
             HEAP32[$1_1 + 44 >> 2] = 1073322393;
             $13_1 = $16_1 * HEAPF64[$12_1 >> 3];
             $6_1 = $13_1 >= 0.0;
             $16_1 = $33_1 * 5.9604644775390625e-08;
             HEAP8[$3_1 + 435 | 0] = $20_1 + ($13_1 > 255.0 ? 255 : $6_1 ? ($13_1 < 4294967296.0 & $13_1 >= 0.0 ? ~~$13_1 >>> 0 : 0) : 0);
             block79 : {
              block78 : {
               if (!(($19_1 ^ 1) & $32_1 >= 1.0e3)) {
                break block78
               }
               if (!($2_1 * .22 + .22 > $16_1)) {
                break block78
               }
               if (!$24($5_1)) {
                break block78
               }
               $23 = 7;
               break block79;
              }
              $23 = 8;
              if ($9_1 > 60.0) {
               break block79
              }
              block83 : {
               block82 : {
                if (!($9_1 > 17.0)) {
                 if (!($16_1 < .38)) {
                  break block82
                 }
                 $23 = 1;
                 break block79;
                }
                if (!($16_1 < .26)) {
                 break block83
                }
                $23 = 1;
                break block79;
               }
               $23 = 3;
               if ($16_1 < .56) {
                break block79
               }
               $23 = 5;
               if ($16_1 < .8) {
                break block79
               }
               $23 = $16_1 < .92 ? 6 : 2;
               break block79;
              }
              $23 = 2;
              if ($16_1 < .46) {
               break block79
              }
              $23 = 3;
              if ($16_1 < .6) {
               break block79
              }
              $23 = $21_1 > 400.0 ? ($16_1 < .68 ? 4 : 5) : 5;
             }
             $1_1 = $3_1;
             HEAP32[$1_1 + 352 >> 2] = 0;
             HEAP32[$1_1 + 356 >> 2] = 0;
             HEAP8[$1_1 + 428 | 0] = $23;
             HEAP32[$1_1 + 304 >> 2] = 0;
             HEAP32[$1_1 + 308 >> 2] = 0;
             $13_1 = ($2_1 * -.2 + 1.35) * ($17_1 * 46.0) + 30.0;
             HEAPF64[$1_1 + 344 >> 3] = $13_1;
             $4_1 = $4_1 ^ $4_1 << 13;
             $4_1 = $4_1 >>> 17 ^ $4_1;
             $4_1 = $4_1 << 5 ^ $4_1;
             HEAP32[263957] = $4_1;
             block88 : {
              if (($23 | 0) == 7 | $19_1) {
               break block88
              }
              if (!($2_1 * .08 + .1 > +($4_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
               break block88
              }
              block94 : {
               block93 : {
                block92 : {
                 switch ($31_1 | 0) {
                 case 0:
                  if (!($9_1 < 60.0)) {
                   break block88
                  }
                  if ($9_1 > 3.0) {
                   break block93
                  }
                  break block88;
                 case 1:
                  if (!($9_1 < 40.0)) {
                   break block88
                  }
                  $23 = 3;
                  break block94;
                 case 2:
                  if (!($39_1 <= 0.0)) {
                   break block88
                  }
                  if (!($21_1 > 420.0)) {
                   break block88
                  }
                  if (!($9_1 > 7.0)) {
                   break block88
                  }
                  if (!($9_1 < 60.0)) {
                   break block88
                  }
                  $23 = 4;
                  break block94;
                 case 3:
                  break block92;
                 default:
                  break block88;
                 };
                }
                if (!($9_1 < 14.0)) {
                 break block88
                }
               }
               $23 = 6;
              }
              HEAP8[$1_1 + 428 | 0] = $23;
             }
             if ($19_1 | ($0_1 | 0) != 1) {
              break block71
             }
             block95 : {
              switch ($23 - 1 | 0) {
              case 2:
              case 6:
               $29 = $29 * .5;
               break;
              case 0:
              case 3:
               break block95;
              default:
               break block96;
              };
             }
             HEAPF64[$3_1 + 304 >> 3] = $29;
             HEAPF64[$3_1 + 344 >> 3] = $13_1 + $29;
             $20_1 = HEAP32[264626];
             if ($20_1 >>> 0 > 63) {
              break block96
             }
             $4_1 = Math_imul($20_1, 80);
             $1_1 = $4_1;
             HEAP32[$1_1 + 1058552 >> 2] = 0;
             HEAP32[$1_1 + 1058556 >> 2] = 0;
             HEAPF64[$1_1 + 1058544 >> 3] = $15_1;
             HEAPF64[$1_1 + 1058536 >> 3] = $11_1;
             HEAPF64[$1_1 + 1058528 >> 3] = $14_1;
             HEAP32[$1_1 + 1058520 >> 2] = $24_1;
             HEAP32[$1_1 + 1058516 >> 2] = $5_1;
             HEAP32[$1_1 + 1058512 >> 2] = 38;
             HEAP32[$1_1 + 1058560 >> 2] = 0;
             HEAP32[$1_1 + 1058564 >> 2] = 0;
             HEAP32[$1_1 + 1058568 >> 2] = 0;
             HEAP32[$1_1 + 1058572 >> 2] = 0;
             HEAPF64[$1_1 + 1058584 >> 3] = $23 >>> 0;
             HEAPF64[$1_1 + 1058576 >> 3] = $29;
             HEAP32[264626] = $20_1 + 1;
             $5_1 = HEAP32[264001] + 1 | 0;
             HEAP32[$1_1 + 1058524 >> 2] = $5_1;
             HEAP32[264001] = $5_1;
             break block96;
            }
            if (($0_1 | 0) == 1) {
             break block96
            }
            $5_1 = 0;
            break block98;
           }
           $4_1 = 1054288;
           $20_1 = 1;
           block102 : {
            block101 : {
             while (1) {
              $5_1 = $4_1;
              $4_1 = $5_1 - -64 | 0;
              block100 : {
               block99 : {
                if (HEAPU8[$5_1 + 56 | 0] != 1) {
                 break block99
                }
                if (HEAPU8[$5_1 + 57 | 0] != ($24_1 | 0)) {
                 break block99
                }
                $13_1 = HEAPF64[$5_1 >> 3] - $14_1;
                $17_1 = $13_1 * $13_1;
                $13_1 = HEAPF64[$5_1 + 8 >> 3] - $11_1;
                $17_1 = $17_1 + $13_1 * $13_1;
                $13_1 = HEAPF64[$5_1 + 16 >> 3] - $15_1;
                if (Math_sqrt($17_1 + $13_1 * $13_1) < 34.0) {
                 break block100
                }
               }
               if (($4_1 | 0) == 1055824) {
                break block101
               }
               continue;
              }
              $20_1 = 0;
              if (($4_1 | 0) != 1055824) {
               continue
              }
              break;
             };
             if ($8_1 <= 0.0) {
              break block102
             }
             $5_1 = 1;
             break block98;
            }
            $5_1 = 1;
            if (($20_1 | $8_1 <= 0.0 ^ -1) & 1) {
             break block98
            }
           }
           $5_1 = HEAP32[263957];
           $5_1 = $5_1 << 13 ^ $5_1;
           $5_1 = $5_1 >>> 17 ^ $5_1;
           $5_1 = $5_1 << 5 ^ $5_1;
           HEAP32[263957] = $5_1;
           $8_1 = +($5_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
           $5_1 = 1;
           block104 : {
            if (($31_1 | 0) == 4) {
             $2_1 = $2_1 * .05 + .05;
             break block104;
            }
            $1_1 = $10_1;
            HEAP32[$1_1 + 56 >> 2] = 515396076;
            HEAP32[$1_1 + 60 >> 2] = 1068624773;
            HEAP32[$1_1 + 48 >> 2] = -343597384;
            HEAP32[$1_1 + 52 >> 2] = 1067366481;
            HEAP32[$1_1 + 40 >> 2] = -755914244;
            HEAP32[$1_1 + 44 >> 2] = 1065378381;
            $2_1 = HEAPF64[$12_1 >> 3];
           }
           if (!($2_1 > $8_1)) {
            break block98
           }
           $1_1 = $3_1;
           HEAP32[$1_1 + 360 >> 2] = 0;
           HEAP32[$1_1 + 364 >> 2] = 1077411840;
          }
          block105 : {
           $4_1 = $5_1 ^ 1;
           if ($4_1 | (!($9_1 < 40.0) | (!($7 > 12.0) | ($18 | 0) != 4)) | $19_1) {
            break block105
           }
           $24_1 = HEAP32[263957];
           $24_1 = $24_1 << 13 ^ $24_1;
           $24_1 = $24_1 >>> 17 ^ $24_1;
           $24_1 = $24_1 << 5 ^ $24_1;
           HEAP32[263957] = $24_1;
           $1_1 = $10_1;
           HEAP32[$1_1 + 56 >> 2] = 515396076;
           HEAP32[$1_1 + 60 >> 2] = 1067576197;
           HEAP32[$1_1 + 48 >> 2] = -1133871366;
           HEAP32[$1_1 + 52 >> 2] = 1065915252;
           HEAP32[$1_1 + 40 >> 2] = -1133871366;
           HEAP32[$1_1 + 44 >> 2] = 1063818100;
           if (!(HEAPF64[$12_1 >> 3] > +($24_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
            break block105
           }
           $1_1 = $3_1;
           HEAP32[$1_1 + 344 >> 2] = 0;
           HEAP32[$1_1 + 348 >> 2] = 1078198272;
           HEAP8[$1_1 + 428 | 0] = 1;
           HEAP32[$1_1 + 304 >> 2] = 0;
           HEAP32[$1_1 + 308 >> 2] = 0;
           $4_1 = $9_1 > 5.0 ? 2130706436 : 2130706433;
           break block8;
          }
          block106 : {
           $24_1 = $21_1 > 200.0;
           if (!$24_1) {
            break block106
           }
           if (!($9_1 < 60.0)) {
            break block106
           }
           if (!($9_1 > 7.0)) {
            break block106
           }
           if ($4_1 | ($18 | 0) != 7 | $19_1) {
            break block106
           }
           $20_1 = HEAP32[263957];
           $20_1 = $20_1 << 13 ^ $20_1;
           $20_1 = $20_1 >>> 17 ^ $20_1;
           $20_1 = $20_1 << 5 ^ $20_1;
           HEAP32[263957] = $20_1;
           $1_1 = $10_1;
           HEAP32[$1_1 + 56 >> 2] = 1202590843;
           HEAP32[$1_1 + 60 >> 2] = 1067743969;
           HEAP32[$1_1 + 48 >> 2] = -755914244;
           HEAP32[$1_1 + 52 >> 2] = 1066426957;
           HEAP32[$1_1 + 40 >> 2] = -755914244;
           HEAP32[$1_1 + 44 >> 2] = 1064329805;
           if (!(HEAPF64[$12_1 >> 3] > +($20_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
            break block106
           }
           $1_1 = $3_1;
           HEAP32[$1_1 + 344 >> 2] = 0;
           HEAP32[$1_1 + 348 >> 2] = 1078198272;
           HEAP8[$1_1 + 428 | 0] = 1;
           HEAP32[$1_1 + 304 >> 2] = 0;
           HEAP32[$1_1 + 308 >> 2] = 0;
           $4_1 = 2130706436;
           break block8;
          }
          block107 : {
           if (!$24_1) {
            break block107
           }
           if ($4_1 | (!($9_1 < 3.8) | (!($7 > 50.0) | ($18 | 0) != 11)) | $19_1) {
            break block107
           }
           $4_1 = HEAP32[263957];
           $4_1 = $4_1 << 13 ^ $4_1;
           $4_1 = $4_1 >>> 17 ^ $4_1;
           $4_1 = $4_1 << 5 ^ $4_1;
           HEAP32[263957] = $4_1;
           $1_1 = $10_1;
           HEAP32[$1_1 + 56 >> 2] = -343597384;
           HEAP32[$1_1 + 60 >> 2] = 1067366481;
           HEAP32[$1_1 + 48 >> 2] = 1202590843;
           HEAP32[$1_1 + 52 >> 2] = 1065646817;
           HEAP32[$1_1 + 40 >> 2] = -1133871366;
           HEAP32[$1_1 + 44 >> 2] = 1063818100;
           if (!(HEAPF64[$12_1 >> 3] > +($4_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
            break block107
           }
           $4_1 = ($42_1 | 0) == 1 ? 2134835204 : 2143354884;
           break block8;
          }
          $8_1 = ($42_1 | 0) == 1 ? 1.0 : -1.0;
          block122 : {
           if (!$19_1) {
            block109 : {
             $2_1 = HEAPF64[$3_1 + 304 >> 3];
             if (!($2_1 > 0.0)) {
              break block109
             }
             $2_1 = $2_1 - $22_1;
             HEAPF64[$3_1 + 304 >> 3] = $2_1;
             if (!($2_1 > 0.0)) {
              break block109
             }
             $4_1 = $9_1 > 26.0 ? 1694498816 : 0;
             break block8;
            }
            $4_1 = 0;
            $2_1 = 0.0;
            $7 = 0.0;
            block121 : {
             block120 : {
              block117 : {
               switch (($23 & 255) - 1 | 0) {
               case 0:
                if ($9_1 < 34.0) {
                 $1_1 = HEAPU32[263956] % 14 >>> 0 < 3
                } else {
                 $1_1 = 0
                }
                $4_1 = $1_1 & $5_1;
                $2_1 = 1.0;
                break block122;
               case 1:
                $7 = $8_1 * .7;
                switch ($0_1 - 1 | 0) {
                case 0:
                case 6:
                 break block120;
                default:
                 break block122;
                };
               case 2:
                $4_1 = $5_1;
                break block122;
               case 3:
                if ($5_1) {
                 break block121
                }
                break block122;
               case 4:
                $2_1 = .35;
                $7 = $8_1;
                break block122;
               case 5:
                $7 = $31_1 ? $8_1 : 0.0;
                $2_1 = $31_1 ? -.4 : 1.0;
                if (!$5_1) {
                 break block122
                }
                $4_1 = HEAPU32[263956] % 40 | 0 ? 0 : 4;
                break block122;
               case 6:
                $4_1 = 16;
                break block122;
               case 7:
                break block117;
               default:
                break block122;
               };
              }
              $2_1 = 1.0;
              if (!($5_1 & $9_1 > 90.0)) {
               break block122
              }
              $4_1 = HEAPU32[263956] % 50 | 0 ? 0 : 4;
              break block122;
             }
             $4_1 = (HEAP32[263956] & 15) >>> 0 < 5 ? 2 : 0;
             break block122;
            }
            $4_1 = 2;
            if (($31_1 | 0) != 2) {
             break block122
            }
            $1_1 = $3_1;
            HEAP32[$1_1 + 320 >> 2] = 0;
            HEAP32[$1_1 + 324 >> 2] = 1082351616;
            break block122;
           }
           $1_1 = $3_1;
           HEAP32[$1_1 + 304 >> 2] = 0;
           HEAP32[$1_1 + 308 >> 2] = 0;
           $2_1 = $8_1 * .55;
           $2_1 = $2_1 != $2_1 ? -1.0 : $2_1;
           $2_1 = Math_min($2_1 > -1.0 ? $2_1 : -1.0, 1.0) * 127.0;
           $0_1 = $2_1 >= -2147483648.0;
           $4_1 = ($2_1 == $2_1 ? ($2_1 > 2147483647.0 ? 2147483647 : $0_1 ? (Math_abs($2_1) < 2147483648.0 ? ~~$2_1 : -2147483648) : -2147483648) : 0) << 16 & 16711680 | ($9_1 < 9.0 ? -1157627904 : $9_1 > 24.0 ? 1157627904 : 0);
           break block8;
          }
          $2_1 = $2_1 != $2_1 ? -1.0 : $2_1;
          $2_1 = Math_min($2_1 > -1.0 ? $2_1 : -1.0, 1.0) * 127.0;
          $0_1 = $2_1 >= -2147483648.0;
          $0_1 = ($2_1 == $2_1 ? ($2_1 > 2147483647.0 ? 2147483647 : $0_1 ? (Math_abs($2_1) < 2147483648.0 ? ~~$2_1 : -2147483648) : -2147483648) : 0) << 24;
          $2_1 = $7 != $7 ? -1.0 : $7;
          $2_1 = Math_min($2_1 > -1.0 ? $2_1 : -1.0, 1.0) * 127.0;
          $5_1 = $2_1 >= -2147483648.0;
          $4_1 = $0_1 | (($2_1 == $2_1 ? ($2_1 > 2147483647.0 ? 2147483647 : $5_1 ? (Math_abs($2_1) < 2147483648.0 ? ~~$2_1 : -2147483648) : -2147483648) : 0) << 16 & 16711680 | $4_1);
          break block8;
         }
         $4_1 = $7 > 24.0 ? ($9_1 > 14.0 ? 1476395008 : 0) : 0;
         break block8;
        }
        block131 : {
         if (!(($28_1 & 255) == 1 & $16_1 > 14.0)) {
          if ($16_1 > 12.0) {
           break block131
          }
          $4_1 = 0;
          break block8;
         }
         $0_1 = HEAP32[263957];
         $0_1 = $0_1 << 13 ^ $0_1;
         $0_1 = $0_1 >>> 17 ^ $0_1;
         $0_1 = $0_1 << 5 ^ $0_1;
         HEAP32[263957] = $0_1;
         $1_1 = $10_1;
         HEAP32[$1_1 + 56 >> 2] = -343597384;
         HEAP32[$1_1 + 60 >> 2] = 1067366481;
         HEAP32[$1_1 + 48 >> 2] = 824633721;
         HEAP32[$1_1 + 52 >> 2] = 1066183688;
         HEAP32[$1_1 + 40 >> 2] = -1133871366;
         HEAP32[$1_1 + 44 >> 2] = 1064866676;
         $4_1 = HEAPF64[$12_1 >> 3] > +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08 ? 8 : 0;
         break block8;
        }
        $4_1 = 0;
        if ($28_1 & 255) {
         break block8
        }
        $0_1 = HEAP32[263957];
        $0_1 = $0_1 << 13 ^ $0_1;
        $0_1 = $0_1 >>> 17 ^ $0_1;
        $0_1 = $0_1 << 5 ^ $0_1;
        HEAP32[263957] = $0_1;
        $1_1 = $10_1;
        HEAP32[$1_1 + 56 >> 2] = -1717986918;
        HEAP32[$1_1 + 60 >> 2] = 1068079513;
        HEAP32[$1_1 + 48 >> 2] = 1202590843;
        HEAP32[$1_1 + 52 >> 2] = 1066695393;
        HEAP32[$1_1 + 40 >> 2] = 1202590843;
        HEAP32[$1_1 + 44 >> 2] = 1064598241;
        $4_1 = HEAPF64[$12_1 >> 3] > +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08 ? 8 : 0;
        break block8;
       }
       HEAPF64[$3_1 + 360 >> 3] = $2_1 - $22_1;
       $1_1 = $10_1;
       HEAP32[$1_1 + 40 >> 2] = 3;
       HEAP32[$1_1 + 44 >> 2] = 4;
       HEAP32[$1_1 + 32 >> 2] = 0;
       HEAP32[$1_1 + 36 >> 2] = 2;
       if (HEAPU32[($1_1 + 32 | 0) + ($20_1 << 2) >> 2] > $36_1 >>> 0) {
        $4_1 = 8;
        break block8;
       }
       $1_1 = $3_1;
       HEAP32[$1_1 + 360 >> 2] = 0;
       HEAP32[$1_1 + 364 >> 2] = -1069088768;
       HEAP8[$1_1 + 439 | 0] = 0;
       $0_1 = HEAP32[263957];
       $0_1 = $0_1 << 13 ^ $0_1;
       $0_1 = $0_1 >>> 17 ^ $0_1;
       $0_1 = $0_1 << 5 ^ $0_1;
       $5_1 = $0_1 << 13 ^ $0_1;
       $5_1 = $5_1 >>> 17 ^ $5_1;
       $5_1 = $5_1 << 5 ^ $5_1;
       HEAP32[263957] = $5_1;
       $1_1 = $10_1;
       HEAP32[$1_1 + 56 >> 2] = 171798692;
       HEAP32[$1_1 + 60 >> 2] = 1071686615;
       HEAP32[$1_1 + 48 >> 2] = 1546188227;
       HEAP32[$1_1 + 52 >> 2] = 1070973583;
       HEAP32[$1_1 + 40 >> 2] = -343597384;
       HEAP32[$1_1 + 44 >> 2] = 1069463633;
       HEAP32[$1_1 + 32 >> 2] = 0;
       HEAP32[$1_1 + 36 >> 2] = 0;
       $2_1 = +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
       if ($2_1 < HEAPF64[$12_1 >> 3]) {
        break block31
       }
       HEAP32[$1_1 + 56 >> 2] = -858993459;
       HEAP32[$1_1 + 60 >> 2] = 1072483532;
       HEAP32[$1_1 + 48 >> 2] = 2061584302;
       HEAP32[$1_1 + 52 >> 2] = 1072147988;
       HEAP32[$1_1 + 40 >> 2] = -1717986918;
       HEAP32[$1_1 + 44 >> 2] = 1071225241;
       $4_1 = HEAPF64[$12_1 >> 3] > $2_1 ? (+($5_1 >>> 8 >>> 0) * 5.9604644775390625e-08 < .5 ? -1048641532 : -1048510460) : 0;
       break block8;
      }
      $4_1 = 1;
     }
     HEAP32[$3_1 + 448 >> 2] = $4_1;
     $5_1 = 1;
     $3_1 = $25_1 & 1;
     $4_1 = $10_1 + 16 | 0;
     $25_1 = 0;
     if ($3_1) {
      continue
     }
     break;
    };
    break block133;
   }
   HEAP32[263570] = 0;
   HEAP32[263456] = 0;
  }
  $2_1 = HEAPF64[132001];
  if ($2_1 > 0.0) {
   HEAPF64[132001] = $2_1 - $22_1
  }
  $0_1 = HEAPU8[1053809];
  $4_1 = HEAPU8[1053793];
  $5_1 = HEAPU8[1053792];
  $9_1 = HEAPF64[131709];
  $7 = HEAPF64[131674];
  $8_1 = HEAPF64[131672];
  $3_1 = 3;
  $2_1 = HEAPF64[131673];
  block135 : {
   if ($2_1 > 4.0e4) {
    break block135
   }
   $3_1 = 2;
   if ($2_1 > 1500.0) {
    break block135
   }
   if ($2_1 - $2($8_1, $7) > 130.0) {
    break block135
   }
   $3_1 = $3($8_1, $7) & 255;
   $3_1 = ($3_1 | 0) == 2 ? 1 : ($3_1 | 0) == 1 ? 4 : 0;
  }
  block138 : {
   block137 : {
    block136 : {
     if (($0_1 & 255) == ($3_1 | 0)) {
      break block136
     }
     switch ($5_1 - 18 | 0) {
     case 0:
     case 5:
      break block136;
     default:
      break block137;
     };
    }
    HEAP32[263418] = 0;
    HEAP32[263419] = 0;
    break block138;
   }
   HEAPF64[131709] = $22_1 + HEAPF64[131709];
   if (!($9_1 > 24.0) & ($0_1 & 255) != 9) {
    break block138
   }
   block145 : {
    block143 : {
     switch ($4_1 | 0) {
     default:
      $4_1 = ($3_1 | 0) != 4 ? 2 : 0;
      break block145;
     case 0:
      $4_1 = ($3_1 | 0) == 2;
      break block145;
     case 1:
      $4_1 = !$3_1;
      break block145;
     case 2:
      $4_1 = ($3_1 | 0) == 3;
      break block145;
     case 3:
      break block143;
     };
    }
    $4_1 = ($3_1 | 0) == 1;
   }
   HEAP32[263418] = 0;
   HEAP32[263419] = 0;
   HEAP8[1053809] = $3_1;
   block146 : {
    if (($5_1 | 0) == 20) {
     break block146
    }
    if (($0_1 & 255) == 9) {
     break block146
    }
    if (!$4_1) {
     break block146
    }
    if (HEAP32[263966] != 1) {
     break block146
    }
    $5_1 = HEAP32[264626];
    if ($5_1 >>> 0 > 63) {
     break block146
    }
    $0_1 = Math_imul($5_1, 80);
    HEAP32[$0_1 + 1058552 >> 2] = 0;
    HEAP32[$0_1 + 1058556 >> 2] = 0;
    HEAPF64[$0_1 + 1058544 >> 3] = $7;
    HEAPF64[$0_1 + 1058536 >> 3] = $2_1;
    HEAPF64[$0_1 + 1058528 >> 3] = $8_1;
    HEAP32[$0_1 + 1058520 >> 2] = 1;
    HEAP32[$0_1 + 1058512 >> 2] = 31;
    HEAP32[$0_1 + 1058516 >> 2] = 0;
    HEAP32[$0_1 + 1058560 >> 2] = 0;
    HEAP32[$0_1 + 1058564 >> 2] = 0;
    HEAP32[$0_1 + 1058568 >> 2] = 0;
    HEAP32[$0_1 + 1058572 >> 2] = 0;
    HEAPF64[$0_1 + 1058584 >> 3] = $4_1 >>> 0;
    HEAPF64[$0_1 + 1058576 >> 3] = $3_1 >>> 0;
    HEAP32[264626] = $5_1 + 1;
    $3_1 = HEAP32[264001] + 1 | 0;
    HEAP32[$0_1 + 1058524 >> 2] = $3_1;
    HEAP32[264001] = $3_1;
   }
   HEAP8[1053808] = $4_1;
  }
  $2_1 = HEAPF64[132002];
  if ($2_1 > 0.0) {
   HEAPF64[132002] = $2_1 - $22_1
  }
  $0_1 = HEAPU8[1054265];
  $4_1 = HEAPU8[1054249];
  $5_1 = HEAPU8[1054248];
  $9_1 = HEAPF64[131766];
  $7 = HEAPF64[131731];
  $8_1 = HEAPF64[131729];
  $3_1 = 3;
  $2_1 = HEAPF64[131730];
  block148 : {
   if ($2_1 > 4.0e4) {
    break block148
   }
   $3_1 = 2;
   if ($2_1 > 1500.0) {
    break block148
   }
   if ($2_1 - $2($8_1, $7) > 130.0) {
    break block148
   }
   $3_1 = $3($8_1, $7) & 255;
   $3_1 = ($3_1 | 0) == 2 ? 1 : ($3_1 | 0) == 1 ? 4 : 0;
  }
  block152 : {
   block149 : {
    if (($0_1 & 255) == ($3_1 | 0)) {
     break block149
    }
    block150 : {
     switch ($5_1 - 18 | 0) {
     case 0:
     case 5:
      break block149;
     default:
      break block150;
     };
    }
    HEAPF64[131766] = $22_1 + HEAPF64[131766];
    if (!($9_1 > 24.0) & ($0_1 & 255) != 9) {
     break block152
    }
    block158 : {
     block157 : {
      switch ($4_1 | 0) {
      case 3:
       $4_1 = ($3_1 | 0) == 1;
       break block158;
      case 2:
       $4_1 = ($3_1 | 0) == 3;
       break block158;
      case 1:
       $4_1 = !$3_1;
       break block158;
      case 0:
       $4_1 = ($3_1 | 0) == 2;
       break block158;
      default:
       break block157;
      };
     }
     $4_1 = ($3_1 | 0) != 4 ? 2 : 0;
    }
    HEAP32[263532] = 0;
    HEAP32[263533] = 0;
    HEAP8[1054265] = $3_1;
    block159 : {
     if (($5_1 | 0) == 20) {
      break block159
     }
     if (($0_1 & 255) == 9) {
      break block159
     }
     if (!$4_1) {
      break block159
     }
     if (HEAP32[263966] != 1) {
      break block159
     }
     $5_1 = HEAP32[264626];
     if ($5_1 >>> 0 > 63) {
      break block159
     }
     $0_1 = Math_imul($5_1, 80);
     HEAP32[$0_1 + 1058552 >> 2] = 0;
     HEAP32[$0_1 + 1058556 >> 2] = 0;
     HEAPF64[$0_1 + 1058544 >> 3] = $7;
     HEAPF64[$0_1 + 1058536 >> 3] = $2_1;
     HEAPF64[$0_1 + 1058528 >> 3] = $8_1;
     HEAP32[$0_1 + 1058520 >> 2] = 0;
     HEAP32[$0_1 + 1058512 >> 2] = 31;
     HEAP32[$0_1 + 1058516 >> 2] = 1;
     HEAP32[$0_1 + 1058560 >> 2] = 0;
     HEAP32[$0_1 + 1058564 >> 2] = 0;
     HEAP32[$0_1 + 1058568 >> 2] = 0;
     HEAP32[$0_1 + 1058572 >> 2] = 0;
     HEAPF64[$0_1 + 1058584 >> 3] = $4_1 >>> 0;
     HEAPF64[$0_1 + 1058576 >> 3] = $3_1 >>> 0;
     HEAP32[264626] = $5_1 + 1;
     $3_1 = HEAP32[264001] + 1 | 0;
     HEAP32[$0_1 + 1058524 >> 2] = $3_1;
     HEAP32[264001] = $3_1;
    }
    HEAP8[1054264] = $4_1;
    break block152;
   }
   HEAP32[263532] = 0;
   HEAP32[263533] = 0;
  }
  block160 : {
   if (HEAP32[263966] != 1) {
    break block160
   }
   if (HEAPU8[1055952]) {
    break block160
   }
   HEAPF64[132016] = $22_1 + HEAPF64[132016];
  }
  $2_1 = HEAPF64[131711];
  block161 : {
   if (!($2_1 > 0.0)) {
    break block161
   }
   block162 : {
    switch (HEAPU8[1053792] - 1 | 0) {
    case 0:
    case 10:
     break block162;
    default:
     break block161;
    };
   }
   HEAPF64[131711] = $2_1 - $22_1;
  }
  $2_1 = HEAPF64[131712];
  if ($2_1 > 0.0) {
   HEAPF64[131712] = $2_1 - $22_1
  }
  $2_1 = HEAPF64[131768];
  block164 : {
   if (!($2_1 > 0.0)) {
    break block164
   }
   block165 : {
    switch (HEAPU8[1054248] - 1 | 0) {
    case 0:
    case 10:
     break block165;
    default:
     break block164;
    };
   }
   HEAPF64[131768] = $2_1 - $22_1;
  }
  $2_1 = HEAPF64[131769];
  if ($2_1 > 0.0) {
   HEAPF64[131769] = $2_1 - $22_1
  }
  block167 : {
   if (HEAPU8[1056192] != 1) {
    break block167
   }
   block170 : {
    block169 : {
     $4_1 = HEAPU8[1056193];
     if ($4_1 >>> 0 <= 1) {
      $5_1 = 1 - $4_1 | 0;
      $25_1 = Math_imul($4_1, 456);
      $3_1 = $25_1 + 1053376 | 0;
      $0_1 = HEAP32[$25_1 + 1053824 >> 2];
      $7 = +($0_1 << 8 >> 24) / 127.0;
      $8_1 = $0_1 & 32 ? 1.0 : $0_1 & 64 ? -1.0 : 0.0;
      if ($8_1 != 0.0) {
       break block169
      }
      $8_1 = +($0_1 >> 24) / 127.0;
      break block170;
     }
     $1($4_1, 2, 1049056);
     wasm2js_trap();
    }
    if (!(Math_abs($7) < .5)) {
     break block170
    }
    $7 = 0.0;
   }
   $25_1 = HEAP32[$25_1 + 1053820 >> 2];
   $2_1 = HEAPF64[$3_1 + 112 >> 3];
   $2_1 = $2_1 != $2_1 ? 2.0 : $2_1;
   HEAPF64[$3_1 + 112 >> 3] = $2_1 > 2.0 ? $2_1 : 2.0;
   block172 : {
    block174 : {
     if ($5_1 >>> 0 < 2) {
      $18 = $25_1 ^ -1;
      $12_1 = Math_imul($5_1, 456);
      $1_1 = $12_1;
      HEAP32[$1_1 + 1053488 >> 2] = 0;
      HEAP32[$1_1 + 1053492 >> 2] = 1073741824;
      $2_1 = HEAPF64[132018] + 1.0;
      HEAPF64[132018] = $2_1;
      $9_1 = HEAPF64[132019];
      $25_1 = $9_1 <= $2_1;
      if (!($0_1 & 128)) {
       break block172
      }
      $15_1 = Math_sqrt($7 * $7 + $8_1 * $8_1);
      if (!($15_1 > .35)) {
       HEAP32[264046] = 0;
       HEAP32[264047] = 0;
       HEAP8[1056196] = 0;
       $25_1 = HEAPU8[1056195] == 1 & $2_1 > 9.0 | $2_1 >= $9_1;
       break block174;
      }
      $14_1 = $101($8_1, $7);
      block176 : {
       if (HEAPU8[1056197]) {
        $19_1 = HEAPU8[1056196];
        $17_1 = HEAPF64[132022];
        break block176;
       }
       HEAPF64[132022] = $14_1;
       $19_1 = 1;
       HEAP8[1056196] = 1;
       $17_1 = $14_1;
      }
      $11_1 = $14_1 - $17_1;
      $11_1 = $11_1 > 3.14159265 ? $11_1 + -6.2831853 : $11_1;
      $11_1 = Math_abs($11_1 < -3.14159265 ? $11_1 + 6.2831853 : $11_1);
      block177 : {
       if (($19_1 & 255) != 1) {
        break block177
       }
       if (!($11_1 > .35)) {
        break block177
       }
       $19_1 = 0;
       HEAP8[1056196] = 0;
      }
      HEAPF64[132021] = $8_1 / $15_1;
      HEAPF64[132020] = $7 / $15_1;
      if ($11_1 > .1) {
       HEAPF64[132022] = $14_1;
       $7 = 0.0;
      } else {
       $7 = HEAPF64[132023] + 1.0
      }
      HEAPF64[132023] = $7;
      if ($19_1 & 255) {
       break block174
      }
      HEAP8[1056195] = 1;
      $25_1 = $2_1 > 12.0 & $7 > 13.0 | $2_1 >= $9_1;
      break block174;
     }
     $1($5_1, 2, 1049072);
     wasm2js_trap();
    }
    HEAP8[1056197] = 1;
   }
   if (!(($0_1 & $18 & 30) != 0 & $2_1 > 5.0 | $25_1)) {
    break block167
   }
   HEAP8[1056192] = 0;
   $2_1 = HEAPF64[132021];
   $18 = $2_1 < -.45 ? 2 : 1;
   $0_1 = HEAPU8[1056194];
   $19_1 = $2_1 > .8;
   $15_1 = $19_1 ? .25 : 1.0;
   $14_1 = HEAPF64[132020];
   $25_1 = $12_1 + 1053376 | 0;
   $12_1 = HEAPF64[($5_1 << 3) + 1056008 >> 3] > 0.0 ? Math_imul($5_1, 24) + 1056024 | 0 : $25_1;
   $7 = HEAPF64[$12_1 >> 3] - HEAPF64[$3_1 >> 3];
   $8_1 = HEAPF64[$12_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
   $9_1 = Math_sqrt($7 * $7 + $8_1 * $8_1);
   block182 : {
    if ($9_1 > .5) {
     $8_1 = $8_1 / $9_1;
     $9_1 = $7 / $9_1;
     break block182;
    }
    $7 = HEAPF64[$3_1 + 48 >> 3];
    $8_1 = $94($7);
    $9_1 = $98($7);
   }
   $18 = $19_1 ? 2 : $18;
   $12_1 = ($0_1 | 0) == 1;
   $7 = $14_1 * $15_1;
   HEAP32[263964] = -1717986918;
   HEAP32[263965] = 1071225241;
   HEAP32[263960] = 0;
   HEAP32[263961] = 0;
   HEAP32[263958] = 0;
   HEAP32[263959] = 1070596096;
   block183 : {
    if ($2_1 < -.45) {
     break block183
    }
    if (!($2_1 < .8)) {
     break block183
    }
    if (!($7 < -.3)) {
     break block183
    }
    HEAPF64[$25_1 >> 3] = HEAPF64[$25_1 >> 3] - $8_1 * 1.3;
    HEAPF64[$25_1 + 16 >> 3] = $9_1 * 1.3 + HEAPF64[$25_1 + 16 >> 3];
   }
   $0_1 = $12_1 ? $18 : $0_1;
   $9_1 = $7 * $9_1;
   $7 = $7 * $8_1;
   $8_1 = Math_sqrt($2_1 * $2_1 + $9_1 * $9_1 + $7 * $7);
   block185 : {
    if (!($8_1 > 1.0e-09)) {
     $7 = 1.0;
     $8_1 = 0.0;
     $2_1 = 0.0;
     break block185;
    }
    $15_1 = 1.0 / $8_1;
    $7 = $7 * $15_1;
    $8_1 = $2_1 * $15_1;
    $2_1 = $9_1 * $15_1;
   }
   HEAPF64[$10_1 + 48 >> 3] = $7;
   HEAPF64[$10_1 + 40 >> 3] = $8_1;
   HEAPF64[$10_1 + 32 >> 3] = $2_1;
   $17($4_1, $5_1, 9, $0_1, $10_1 + 32 | 0);
   if (HEAPU8[$3_1 + 422 | 0] == 1) {
    HEAP8[$3_1 + 422 | 0] = 0
   }
   $1_1 = $3_1;
   HEAP32[$1_1 + 376 >> 2] = 0;
   HEAP32[$1_1 + 380 >> 2] = 0;
   HEAP8[$1_1 + 441 | 0] = 0;
   $2_1 = HEAPF64[$1_1 + 128 >> 3];
   $2_1 = $2_1 != $2_1 ? 1.0 : $2_1;
   HEAPF64[$1_1 + 128 >> 3] = $2_1 < 1.0 ? $2_1 : 1.0;
   $2_1 = HEAPF64[$1_1 + 136 >> 3];
   $2_1 = $2_1 != $2_1 ? 1.0 : $2_1;
   HEAPF64[$1_1 + 136 >> 3] = $2_1 < 1.0 ? $2_1 : 1.0;
   $2_1 = HEAPF64[$1_1 + 64 >> 3];
   block188 : {
    block190 : {
     block189 : {
      switch (HEAPU8[$1_1 + 416 | 0] - 3 | 0) {
      case 0:
       $2_1 = $2_1 != $2_1 ? 20.0 : $2_1;
       $2_1 = $2_1 > 20.0 ? $2_1 : 20.0;
       break block190;
      case 3:
       break block189;
      default:
       break block188;
      };
     }
     $2_1 = $2_1 != $2_1 ? 23.0 : $2_1;
     $2_1 = $2_1 > 23.0 ? $2_1 : 23.0;
    }
    HEAPF64[$1_1 + 64 >> 3] = $2_1;
   }
   HEAPF64[$3_1 + 72 >> 3] = $2_1;
  }
  $3_1 = HEAP32[263956] & 1;
  $9_1 = $22_1 * .016666666666666666;
  $26($3_1, $9_1, $22_1);
  $26($3_1 ^ 1, $9_1, $22_1);
  $35_1 = $22_1 * .1;
  $3_1 = -1536;
  while (1) {
   $25_1 = $3_1 + 1055880 | 0;
   $5_1 = HEAPU8[$25_1 | 0];
   block191 : {
    if (!$5_1) {
     break block191
    }
    block194 : {
     $19_1 = $3_1 + 1055881 | 0;
     $12_1 = HEAPU8[$19_1 | 0];
     $18 = 1 - $12_1 | 0;
     if ($18 >>> 0 <= 1) {
      $4_1 = $3_1 + 1055882 | 0;
      $1_1 = $4_1;
      HEAP32[$10_1 + 24 >> 2] = HEAPU16[$1_1 >> 1] | HEAPU16[$1_1 + 2 >> 1] << 16;
      HEAP16[$10_1 + 28 >> 1] = HEAPU16[$3_1 + 1055886 >> 1];
      $29 = 0.0;
      $24_1 = $3_1 + 1055848 | 0;
      $7 = HEAPF64[$24_1 >> 3];
      $20_1 = $3_1 + 1055856 | 0;
      $8_1 = HEAPF64[$20_1 >> 3];
      $6_1 = $3_1 + 1055864 | 0;
      $2_1 = HEAPF64[$6_1 >> 3];
      $21_1 = $7 * $7 + $8_1 * $8_1 + $2_1 * $2_1;
      $26_1 = $3_1 + 1055872 | 0;
      $13_1 = HEAPF64[$26_1 >> 3];
      $40_1 = 1.0;
      $32_1 = 0.0;
      $0_1 = Math_imul($18, 456);
      $30 = $3_1 + 1055824 | 0;
      $16_1 = HEAPF64[$30 >> 3];
      $15_1 = HEAPF64[$0_1 + 1053376 >> 3] + 0.0 - $16_1;
      $36_1 = $3_1 + 1055832 | 0;
      $33_1 = HEAPF64[$36_1 >> 3];
      $14_1 = HEAPF64[$0_1 + 1053384 >> 3] + 1.1 - $33_1;
      $34_1 = $3_1 + 1055840 | 0;
      $37_1 = HEAPF64[$34_1 >> 3];
      $11_1 = HEAPF64[$0_1 + 1053392 >> 3] + 0.0 - $37_1;
      $17_1 = Math_sqrt($15_1 * $15_1 + $14_1 * $14_1 + $11_1 * $11_1);
      if ($17_1 > 1.0e-09) {
       $32_1 = 1.0 / $17_1;
       $40_1 = $11_1 * $32_1;
       $29 = $14_1 * $32_1;
       $32_1 = $15_1 * $32_1;
      }
      $11_1 = Math_sqrt($21_1);
      $0_1 = $0_1 + 1053376 | 0;
      if (!($13_1 > 90.0)) {
       break block194
      }
      if (HEAPU8[$0_1 + 416 | 0] == 10) {
       break block194
      }
      $15_1 = 1.0;
      $39_1 = 0.0;
      $14_1 = 0.0;
      $21_1 = 0.0;
      if ($11_1 > 1.0e-09) {
       $14_1 = 1.0 / $11_1;
       $15_1 = $2_1 * $14_1;
       $21_1 = $8_1 * $14_1;
       $14_1 = $7 * $14_1;
      }
      $7 = 0.0;
      $2_1 = $11_1;
      $8_1 = $14_1 + $35_1 * ($32_1 - $14_1);
      $14_1 = $21_1 + $35_1 * ($29 - $21_1);
      $15_1 = $15_1 + $35_1 * ($40_1 - $15_1);
      $21_1 = Math_sqrt($8_1 * $8_1 + $14_1 * $14_1 + $15_1 * $15_1);
      if ($21_1 > 1.0e-09) {
       $2_1 = 1.0 / $21_1;
       $7 = $14_1 * $2_1;
       $39_1 = $8_1 * $2_1;
       $2_1 = $11_1 * ($15_1 * $2_1);
      }
      $8_1 = $11_1 * $7;
      $7 = $11_1 * $39_1;
      break block194;
     }
     $1($18, 2, 1049024);
     wasm2js_trap();
    }
    $15_1 = $16_1 + $9_1 * $7;
    $14_1 = $37_1 + $9_1 * $2_1;
    $21_1 = $2($15_1, $14_1);
    $16_1 = $33_1 + $9_1 * $8_1;
    $27_1 = $21_1 > $16_1;
    $21_1 = $27_1 ? $21_1 : $16_1;
    $13_1 = $13_1 - $22_1;
    block210 : {
     block205 : {
      block197 : {
       if (!($9_1 * $11_1 + 1.7 > $17_1)) {
        break block197
       }
       if (!(HEAPF64[$0_1 + 112 >> 3] <= 0.0)) {
        break block197
       }
       block199 : {
        block198 : {
         $28_1 = HEAPU8[$0_1 + 416 | 0];
         switch ($28_1 - 14 | 0) {
         case 6:
          break block197;
         case 0:
          break block198;
         default:
          break block199;
         };
        }
        if (HEAPU8[$0_1 + 434 | 0]) {
         break block197
        }
        if (HEAPU8[$0_1 + 431 | 0]) {
         break block197
        }
        if (!(HEAPF64[$0_1 + 64 >> 3] > 4.0)) {
         break block197
        }
       }
       $11_1 = Math_sqrt($2_1 * $2_1 + ($8_1 * $8_1 + $7 * $7));
       block201 : {
        if (!($11_1 > 1.0e-09)) {
         $11_1 = 1.0;
         $16_1 = 0.0;
         $17_1 = 0.0;
         break block201;
        }
        $17_1 = 1.0 / $11_1;
        $11_1 = $2_1 * $17_1;
        $16_1 = $8_1 * $17_1;
        $17_1 = $7 * $17_1;
       }
       block203 : {
        block202 : {
         switch ($28_1 - 11 | 0) {
         case 3:
          $15($12_1, $18, 19.0);
          HEAP32[$0_1 + 272 >> 2] = 0;
          HEAP32[$0_1 + 276 >> 2] = 0;
          HEAPF64[$0_1 + 40 >> 3] = $11_1 * 9.0 + HEAPF64[$0_1 + 40 >> 3];
          HEAPF64[$0_1 + 32 >> 3] = $16_1 * 9.0 + HEAPF64[$0_1 + 32 >> 3];
          HEAPF64[$0_1 + 24 >> 3] = $17_1 * 9.0 + HEAPF64[$0_1 + 24 >> 3];
          if (!(HEAPF64[$0_1 + 80 >> 3] <= 0.0)) {
           break block205
          }
          $17($12_1, $18, 0, 3, 1048832);
          break block205;
         case 0:
          break block202;
         default:
          break block203;
         };
        }
        if (!(HEAPF64[$0_1 + 400 >> 3] <= 0.0)) {
         break block203
        }
        $28_1 = HEAPU8[$0_1 + 417 | 0];
        block206 : {
         $38_1 = HEAPF64[$0_1 + 256 >> 3] < 10.0;
         if ($38_1) {
          break block206
         }
         if (($28_1 & 255) == 4) {
          break block206
         }
         HEAPF64[$0_1 + 104 >> 3] = HEAPF64[$0_1 + 104 >> 3] + -30.0;
         $5_1 = HEAP32[264626];
         if ($5_1 >>> 0 > 63) {
          break block205
         }
         $0_1 = Math_imul($5_1, 80);
         HEAP32[$0_1 + 1058584 >> 2] = 0;
         HEAP32[$0_1 + 1058588 >> 2] = 1073741824;
         HEAP32[$0_1 + 1058576 >> 2] = 0;
         HEAP32[$0_1 + 1058580 >> 2] = 1071644672;
         HEAPF64[$0_1 + 1058568 >> 3] = $11_1;
         HEAPF64[$0_1 + 1058560 >> 3] = $16_1;
         HEAPF64[$0_1 + 1058552 >> 3] = $17_1;
         HEAPF64[$0_1 + 1058544 >> 3] = $14_1;
         HEAPF64[$0_1 + 1058536 >> 3] = $21_1;
         HEAPF64[$0_1 + 1058528 >> 3] = $15_1;
         HEAP32[$0_1 + 1058520 >> 2] = $18;
         HEAP32[$0_1 + 1058516 >> 2] = $12_1;
         HEAP32[$0_1 + 1058512 >> 2] = 16;
         HEAP32[264626] = $5_1 + 1;
         $5_1 = HEAP32[264001] + 1 | 0;
         HEAP32[$0_1 + 1058524 >> 2] = $5_1;
         HEAP32[264001] = $5_1;
         break block205;
        }
        $27_1 = HEAP32[264626];
        block207 : {
         if (($38_1 ^ 1 | ($28_1 & 255) == 4) != 1) {
          break block207
         }
         if ($27_1 >>> 0 > 63) {
          break block207
         }
         $0_1 = Math_imul($27_1, 80);
         HEAP32[$0_1 + 1058584 >> 2] = 0;
         HEAP32[$0_1 + 1058588 >> 2] = 0;
         HEAP32[$0_1 + 1058576 >> 2] = 0;
         HEAP32[$0_1 + 1058580 >> 2] = 1072693248;
         HEAPF64[$0_1 + 1058568 >> 3] = $11_1;
         HEAPF64[$0_1 + 1058560 >> 3] = $16_1;
         HEAPF64[$0_1 + 1058552 >> 3] = $17_1;
         HEAPF64[$0_1 + 1058544 >> 3] = $14_1;
         HEAPF64[$0_1 + 1058536 >> 3] = $21_1;
         HEAPF64[$0_1 + 1058528 >> 3] = $15_1;
         HEAP32[$0_1 + 1058520 >> 2] = $12_1;
         HEAP32[$0_1 + 1058516 >> 2] = $18;
         HEAP32[$0_1 + 1058512 >> 2] = 35;
         $27_1 = $27_1 + 1 | 0;
         HEAP32[264626] = $27_1;
         $28_1 = HEAP32[264001] + 1 | 0;
         HEAP32[$0_1 + 1058524 >> 2] = $28_1;
         HEAP32[264001] = $28_1;
        }
        $1_1 = HEAP32[$10_1 + 24 >> 2];
        HEAP16[$4_1 >> 1] = $1_1;
        HEAP16[$4_1 + 2 >> 1] = $1_1 >>> 16;
        HEAP16[$4_1 + 4 >> 1] = HEAPU16[$10_1 + 28 >> 1];
        HEAP8[$19_1 | 0] = $18;
        HEAP8[$25_1 | 0] = $5_1;
        $1_1 = $26_1;
        HEAP32[$1_1 >> 2] = 0;
        HEAP32[$1_1 + 4 >> 2] = 1080213504;
        HEAPF64[$6_1 >> 3] = $2_1 * -1.25;
        HEAPF64[$20_1 >> 3] = $8_1 * -1.25;
        HEAPF64[$24_1 >> 3] = $7 * -1.25;
        HEAPF64[$34_1 >> 3] = $14_1;
        HEAPF64[$36_1 >> 3] = $21_1;
        HEAPF64[$30 >> 3] = $15_1;
        if ($27_1 >>> 0 > 63) {
         break block191
        }
        $0_1 = Math_imul($27_1, 80);
        HEAP32[$0_1 + 1058584 >> 2] = 0;
        HEAP32[$0_1 + 1058588 >> 2] = 1072693248;
        HEAP32[$0_1 + 1058576 >> 2] = 858993459;
        HEAP32[$0_1 + 1058580 >> 2] = 1070805811;
        HEAPF64[$0_1 + 1058568 >> 3] = $11_1;
        HEAPF64[$0_1 + 1058560 >> 3] = $16_1;
        HEAPF64[$0_1 + 1058552 >> 3] = $17_1;
        HEAPF64[$0_1 + 1058544 >> 3] = $14_1;
        HEAPF64[$0_1 + 1058536 >> 3] = $21_1;
        HEAPF64[$0_1 + 1058528 >> 3] = $15_1;
        HEAP32[$0_1 + 1058520 >> 2] = $12_1;
        HEAP32[$0_1 + 1058516 >> 2] = $18;
        HEAP32[$0_1 + 1058512 >> 2] = 17;
        HEAP32[264626] = $27_1 + 1;
        $5_1 = HEAP32[264001] + 1 | 0;
        HEAP32[$0_1 + 1058524 >> 2] = $5_1;
        HEAP32[264001] = $5_1;
        break block191;
       }
       HEAP32[$0_1 + 264 >> 2] = 0;
       HEAP32[$0_1 + 268 >> 2] = 0;
       $15($12_1, $18, 19.0);
       block208 : {
        block209 : {
         $5_1 = HEAPU8[$0_1 + 416 | 0];
         switch ($5_1 - 4 | 0) {
         case 0:
         case 9:
          break block208;
         default:
          break block209;
         };
        }
        if (($5_1 & 254) == 8) {
         break block208
        }
        if (HEAPU8[$0_1 + 417 | 0] == 1 & ($5_1 - 5 & 255) >>> 0 < 2) {
         break block208
        }
        HEAP8[$0_1 + 423 | 0] = 0;
        HEAP32[$0_1 + 72 >> 2] = 0;
        HEAP32[$0_1 + 76 >> 2] = -1074790400;
        HEAP32[$0_1 + 64 >> 2] = 0;
        HEAP32[$0_1 + 68 >> 2] = 0;
        HEAP8[$0_1 + 416 | 0] = 13;
        HEAP32[$0_1 + 248 >> 2] = 0;
        HEAP32[$0_1 + 252 >> 2] = 0;
        HEAP8[$0_1 + 418 | 0] = 0;
        HEAP32[$0_1 + 144 >> 2] = 0;
        HEAP32[$0_1 + 148 >> 2] = 1076494336;
        HEAP8[$0_1 + 430 | 0] = HEAPU8[$0_1 + 430 | 0] ^ 1;
       }
       HEAP32[$0_1 + 272 >> 2] = 0;
       HEAP32[$0_1 + 276 >> 2] = 0;
       HEAPF64[$0_1 + 40 >> 3] = $11_1 * 6.0;
       HEAPF64[$0_1 + 32 >> 3] = $16_1 * 6.0;
       HEAPF64[$0_1 + 24 >> 3] = $17_1 * 6.0;
       if (!(HEAPF64[$0_1 + 80 >> 3] <= 0.0)) {
        break block205
       }
       $17($12_1, $18, 0, 3, 1048832);
       break block205;
      }
      if ($13_1 <= 0.0 | $27_1) {
       break block205
      }
      HEAPF64[$10_1 + 48 >> 3] = $14_1;
      HEAPF64[$10_1 + 40 >> 3] = $21_1;
      HEAPF64[$10_1 + 32 >> 3] = $15_1;
      $6($10_1 + 8 | 0, $10_1 + 32 | 0, .2);
      if (HEAP32[$10_1 + 8 >> 2] != 1) {
       break block210
      }
     }
     $11_1 = Math_sqrt($2_1 * $2_1 + ($8_1 * $8_1 + $7 * $7));
     block212 : {
      if (!($11_1 > 1.0e-09)) {
       $11_1 = 1.0;
       $16_1 = 0.0;
       $17_1 = 0.0;
       break block212;
      }
      $17_1 = 1.0 / $11_1;
      $11_1 = $2_1 * $17_1;
      $16_1 = $8_1 * $17_1;
      $17_1 = $7 * $17_1;
     }
     $28_1 = $3($15_1, $14_1);
     $5_1 = 0;
     $27_1 = HEAP32[264626];
     if ($27_1 >>> 0 > 63) {
      break block210
     }
     $0_1 = Math_imul($27_1, 80);
     HEAPF64[$0_1 + 1058584 >> 3] = ($28_1 & 255) >>> 0;
     HEAP32[$0_1 + 1058576 >> 2] = 0;
     HEAP32[$0_1 + 1058580 >> 2] = 1072693248;
     HEAPF64[$0_1 + 1058568 >> 3] = $11_1;
     HEAPF64[$0_1 + 1058560 >> 3] = $16_1;
     HEAPF64[$0_1 + 1058552 >> 3] = $17_1;
     HEAPF64[$0_1 + 1058544 >> 3] = $14_1;
     HEAPF64[$0_1 + 1058536 >> 3] = $21_1;
     HEAPF64[$0_1 + 1058528 >> 3] = $15_1;
     HEAP32[$0_1 + 1058520 >> 2] = $18;
     HEAP32[$0_1 + 1058516 >> 2] = $12_1;
     HEAP32[$0_1 + 1058512 >> 2] = 13;
     HEAP32[264626] = $27_1 + 1;
     $18 = HEAP32[264001] + 1 | 0;
     HEAP32[$0_1 + 1058524 >> 2] = $18;
     HEAP32[264001] = $18;
    }
    $1_1 = HEAP32[$10_1 + 24 >> 2];
    HEAP16[$4_1 >> 1] = $1_1;
    HEAP16[$4_1 + 2 >> 1] = $1_1 >>> 16;
    HEAP16[$4_1 + 4 >> 1] = HEAPU16[$10_1 + 28 >> 1];
    HEAP8[$19_1 | 0] = $12_1;
    HEAP8[$25_1 | 0] = $5_1;
    HEAPF64[$26_1 >> 3] = $13_1;
    HEAPF64[$6_1 >> 3] = $2_1;
    HEAPF64[$20_1 >> 3] = $8_1;
    HEAPF64[$24_1 >> 3] = $7;
    HEAPF64[$34_1 >> 3] = $14_1;
    HEAPF64[$36_1 >> 3] = $21_1;
    HEAPF64[$30 >> 3] = $15_1;
   }
   $3_1 = $3_1 - -64 | 0;
   if ($3_1) {
    continue
   }
   break;
  };
  $0_1 = HEAPU8[1054248];
  $3_1 = HEAPU8[1053792];
  block213 : {
   if (HEAPU8[1056e3] != 1) {
    break block213
   }
   $7 = $22_1 + HEAPF64[132017];
   HEAPF64[132017] = $7;
   $5_1 = HEAP32[263957];
   $5_1 = $5_1 << 13 ^ $5_1;
   $5_1 = $5_1 >>> 17 ^ $5_1;
   $5_1 = $5_1 << 5 ^ $5_1;
   HEAP32[263957] = $5_1;
   $2_1 = HEAPF64[131999] + (+($5_1 >>> 8 >>> 0) * 5.9604644775390625e-08 + -.5) * .03;
   HEAPF64[131999] = $2_1;
   if (!(($3_1 & 255) == 9 & ($0_1 & 255) == 9)) {
    HEAP8[1056e3] = 0;
    break block213;
   }
   if (!($7 > 150.0)) {
    $0_1 = 9;
    $3_1 = 9;
    if (!(Math_abs($2_1) >= 1.0)) {
     break block213
    }
   }
   HEAP8[1056e3] = 0;
   $5_1 = $2_1 > 0.0;
   $4_1 = !$5_1;
   $3_1 = Math_imul($4_1, 456);
   $0_1 = HEAP32[$3_1 + 1053528 >> 2];
   $1_1 = HEAP32[$3_1 + 1053532 >> 2];
   HEAP32[$10_1 + 32 >> 2] = $0_1;
   HEAP32[$10_1 + 36 >> 2] = $1_1;
   $26_1 = HEAP32[$3_1 + 1053540 >> 2];
   $1_1 = $10_1;
   HEAP32[$1_1 + 40 >> 2] = HEAP32[$3_1 + 1053536 >> 2];
   HEAP32[$1_1 + 44 >> 2] = $26_1;
   $1_1 = HEAP32[$3_1 + 1053548 >> 2];
   HEAP32[$10_1 + 48 >> 2] = HEAP32[$3_1 + 1053544 >> 2];
   HEAP32[$10_1 + 52 >> 2] = $1_1;
   $0_1 = $3_1 + 1053376 | 0;
   if (HEAPF64[$3_1 + 1053384 >> 3] - $2(HEAPF64[$3_1 + 1053376 >> 3], HEAPF64[$3_1 + 1053392 >> 3]) > 4.0) {
    HEAP8[$0_1 + 436 | 0] = 1
   }
   HEAP8[$0_1 + 423 | 0] = 0;
   HEAP32[$0_1 + 72 >> 2] = 0;
   HEAP32[$0_1 + 76 >> 2] = -1074790400;
   HEAP32[$0_1 + 64 >> 2] = 0;
   HEAP32[$0_1 + 68 >> 2] = 0;
   HEAP8[$0_1 + 416 | 0] = 1;
   HEAP32[$0_1 + 248 >> 2] = 0;
   HEAP32[$0_1 + 252 >> 2] = 0;
   $3_1 = Math_imul($5_1, 456);
   $2_1 = HEAPF64[$3_1 + 1053376 >> 3];
   $7 = HEAPF64[$3_1 + 1053384 >> 3];
   $8_1 = HEAPF64[$3_1 + 1053392 >> 3];
   $15($4_1, $5_1, 170.0);
   $0_1 = HEAP32[264626];
   if ($0_1 >>> 0 < 64) {
    $3_1 = Math_imul($0_1, 80);
    HEAPF64[$3_1 + 1058544 >> 3] = $8_1 + 0.0;
    HEAPF64[$3_1 + 1058536 >> 3] = $7 + 1.2;
    HEAPF64[$3_1 + 1058528 >> 3] = $2_1 + 0.0;
    HEAP32[$3_1 + 1058520 >> 2] = $5_1;
    HEAP32[$3_1 + 1058516 >> 2] = $4_1;
    HEAP32[$3_1 + 1058512 >> 2] = 3;
    $26_1 = HEAP32[$10_1 + 36 >> 2];
    $1_1 = $3_1;
    HEAP32[$1_1 + 1058552 >> 2] = HEAP32[$10_1 + 32 >> 2];
    HEAP32[$1_1 + 1058556 >> 2] = $26_1;
    $1_1 = HEAP32[$10_1 + 44 >> 2];
    HEAP32[$3_1 + 1058560 >> 2] = HEAP32[$10_1 + 40 >> 2];
    HEAP32[$3_1 + 1058564 >> 2] = $1_1;
    $26_1 = HEAP32[$10_1 + 52 >> 2];
    $1_1 = $3_1;
    HEAP32[$1_1 + 1058568 >> 2] = HEAP32[$10_1 + 48 >> 2];
    HEAP32[$1_1 + 1058572 >> 2] = $26_1;
    HEAP32[$1_1 + 1058584 >> 2] = 0;
    HEAP32[$1_1 + 1058588 >> 2] = 0;
    HEAP32[$1_1 + 1058576 >> 2] = 0;
    HEAP32[$1_1 + 1058580 >> 2] = 1074266112;
    HEAP32[264626] = $0_1 + 1;
    $0_1 = HEAP32[264001] + 1 | 0;
    HEAP32[$1_1 + 1058524 >> 2] = $0_1;
    HEAP32[264001] = $0_1;
   }
   HEAP32[263962] = 1202590843;
   HEAP32[263963] = 1067743969;
   HEAP32[263960] = 0;
   HEAP32[263961] = 1077018624;
   HEAP32[263964] = 1889785610;
   HEAP32[263965] = 1070008893;
   HEAP32[263958] = 1202590843;
   HEAP32[263959] = 1067743969;
   $17($4_1, $5_1, 0, 3, $10_1 + 32 | 0);
   $0_1 = HEAPU8[1054248];
   $3_1 = HEAPU8[1053792];
  }
  $9_1 = HEAPF64[131729];
  $15_1 = HEAPF64[131672];
  $2_1 = $9_1 - $15_1;
  $7 = HEAPF64[131730] - HEAPF64[131673];
  $8_1 = $2_1 * $2_1 + $7 * $7;
  $14_1 = HEAPF64[131731];
  $11_1 = HEAPF64[131674];
  $7 = $14_1 - $11_1;
  $8_1 = Math_sqrt($8_1 + $7 * $7);
  block219 : {
   if (!($8_1 < 1.25)) {
    break block219
   }
   if (($3_1 & 255) == 17) {
    break block219
   }
   if (($0_1 & 255) == 17) {
    break block219
   }
   if (($3_1 & 255) == 14) {
    break block219
   }
   if (($0_1 & 255) == 14) {
    break block219
   }
   if (HEAPU8[1055952]) {
    break block219
   }
   block221 : {
    if (!($8_1 > .05)) {
     $7 = 0.0;
     $2_1 = 1.0;
     break block221;
    }
    $13_1 = 1.0 / $8_1;
    $7 = $7 * $13_1;
    $2_1 = $2_1 * $13_1;
   }
   $8_1 = (1.25 - $8_1) * .5;
   $7 = $8_1 * $7;
   HEAPF64[131731] = $14_1 + $7;
   $2_1 = $8_1 * $2_1;
   HEAPF64[131729] = $9_1 + $2_1;
   HEAPF64[131674] = $11_1 - $7;
   HEAPF64[131672] = $15_1 - $2_1;
  }
  HEAP32[263455] = HEAP32[263456];
  HEAP32[263569] = HEAP32[263570];
  block223 : {
   block222 : {
    if (HEAP32[263966] != 2) {
     break block222
    }
    $3_1 = HEAP32[263970];
    if (($3_1 | 0) < 0) {
     break block222
    }
    $0_1 = 1 - $3_1 | 0;
    if ($0_1 >>> 0 > 1) {
     break block223
    }
    $0_1 = Math_imul($0_1, 456);
    if (HEAPU8[$0_1 + 1053792 | 0] != 20) {
     break block222
    }
    if (!(HEAPF64[($0_1 + 1053376 | 0) + 64 >> 3] > 50.0)) {
     break block222
    }
    $3_1 = Math_imul($3_1, 456);
    if (HEAPU8[$3_1 + 1053792 | 0] != 1) {
     break block222
    }
    $3_1 = $3_1 + 1053376 | 0;
    HEAP8[$3_1 + 423 | 0] = 0;
    $1_1 = $3_1;
    HEAP32[$1_1 + 72 >> 2] = 0;
    HEAP32[$1_1 + 76 >> 2] = -1074790400;
    HEAP32[$1_1 + 64 >> 2] = 0;
    HEAP32[$1_1 + 68 >> 2] = 0;
    HEAP8[$1_1 + 416 | 0] = 21;
    HEAP32[$1_1 + 248 >> 2] = 0;
    HEAP32[$1_1 + 252 >> 2] = 0;
   }
   $4();
   global$0 = $10_1 - -64 | 0;
   return;
  }
  $1($0_1, 2, 1048920);
  wasm2js_trap();
 }
 
 function $50() {
  return 3144928;
 }
 
 function $51($0_1, $1_1) {
  $0_1 = +$0_1;
  $1_1 = +$1_1;
  return $3($0_1, $1_1) & 255;
 }
 
 function $52($0_1, $1_1) {
  if ($0_1) {
   $53($0_1, $1_1);
   wasm2js_trap();
  }
  $56(1051976, 35, 1051996);
  wasm2js_trap();
 }
 
 function $53($0_1, $1_1) {
  HEAP8[3149496] = 1;
  wasm2js_trap();
 }
 
 function $56($0_1, $1_1, $2_1) {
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
   $64($1_1, 1052296, HEAPU8[HEAP32[$0_1 + 8 >> 2] + 8 | 0]);
   wasm2js_trap();
  }
  HEAP32[$1_1 >> 2] = -1;
  HEAP32[$1_1 + 12 >> 2] = $0_1;
  $64($1_1, 1052324, HEAPU8[HEAP32[$0_1 + 8 >> 2] + 8 | 0]);
  wasm2js_trap();
 }
 
 function $57($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0;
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
        $13_1 = $10_1 << 2;
        $0_1 = $13_1 & 1008;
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
          $16_1 = (($3_1 ^ -1) >>> 7 | $3_1 >>> 6) & 16843009;
          $3_1 = HEAP32[$0_1 >> 2];
          $2_1 = $14_1 + ($15_1 + ($16_1 + ($2_1 + ((($3_1 ^ -1) >>> 7 | $3_1 >>> 6) & 16843009) | 0) | 0) | 0) | 0;
          $0_1 = $0_1 + 16 | 0;
          if (($7 | 0) != ($0_1 | 0)) {
           continue
          }
          break;
         };
        }
        $6_1 = $6_1 - $10_1 | 0;
        $3_1 = $5_1 + $13_1 | 0;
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
 
 function $59($0_1, $1_1, $2_1, $3_1) {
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
 
 function $60($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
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
    $8_1 = HEAPU8[$8_1 + 1052012 | 0] | HEAPU8[$8_1 + 1052013 | 0] << 8;
    HEAP8[$6_1 | 0] = $8_1;
    HEAP8[$6_1 + 1 | 0] = $8_1 >>> 8;
    $6_1 = $5_1 - 2 | 0;
    $4_1 = ($7 - Math_imul($4_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1052012 | 0] | HEAPU8[$4_1 + 1052013 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1052012 | 0] | HEAPU8[$2_1 + 1052013 | 0] << 8;
   HEAP8[$4_1 | 0] = $2_1;
   HEAP8[$4_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!(!$0_1 & ($10_1 | 0) != 0)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($9_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1052013 | 0];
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
      $13_1 = HEAP32[$1_1 + 8 >> 2];
      HEAP32[$1_1 + 8 >> 2] = $13_1 & -1612709888 | 536870960;
      $0_1 = 1;
      $2_1 = HEAP32[$1_1 >> 2];
      $5_1 = HEAP32[$1_1 + 4 >> 2];
      if ($61($2_1, $5_1, $10_1, $8_1)) {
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
     if ($61($2_1, $5_1, $10_1, $8_1)) {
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
    HEAP32[$1_1 + 8 >> 2] = $13_1;
    HEAP32[$1_1 + 12 >> 2] = $6_1;
    $0_1 = 0;
    break block11;
   }
   $0_1 = 1;
   $3_1 = HEAP32[$1_1 >> 2];
   $2_1 = HEAP32[$1_1 + 4 >> 2];
   if ($61($3_1, $2_1, $10_1, $8_1)) {
    break block11
   }
   $0_1 = FUNCTION_TABLE[HEAP32[$2_1 + 12 >> 2]]($3_1, $12_1, $11_1) | 0;
  }
  global$0 = $9_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $61($0_1, $1_1, $2_1, $3_1) {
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
 
 function $62($0_1, $1_1) {
  $56($0_1, 93, $1_1);
  wasm2js_trap();
 }
 
 function $64($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  $3_1 = HEAP32[787260];
  HEAP32[787260] = $3_1 + 1;
  block4 : {
   block3 : {
    block : {
     if (($3_1 | 0) < 0) {
      break block
     }
     block2 : {
      if (!HEAPU8[3149032]) {
       HEAP8[3149032] = 1;
       HEAP32[787257] = HEAP32[787257] + 1;
       $3_1 = HEAP32[787259];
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
       HEAP32[$0_1 >> 2] = 1052512;
       HEAP32[$0_1 + 8 >> 2] = $0_1;
       HEAP32[$0_1 + 12 >> 2] = 2;
       $56(1048629, $0_1 + 8 | 0, 1052540);
       wasm2js_trap();
      }
      FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($4_1 + 8 | 0, $0_1);
      wasm2js_trap();
     }
     HEAP32[787259] = $1_1 - 1;
     if (($1_1 | 0) <= 0) {
      break block3
     }
     HEAP8[3149032] = 0;
     if ($2_1) {
      break block4
     }
    }
    wasm2js_trap();
   }
   $56(1052588, 77, 1052628);
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $66($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0, $8_1 = 0, $9_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  block26 : {
   block2 : {
    if ($0_1 >>> 0 <= 244) {
     block8 : {
      block12 : {
       block3 : {
        $3_1 = HEAP32[787363];
        $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
        $1_1 = $5_1 >>> 3 | 0;
        $0_1 = $3_1 >>> $1_1 | 0;
        if (!($0_1 & 3)) {
         if (HEAPU32[787365] >= $5_1 >>> 0) {
          break block2
         }
         if ($0_1) {
          break block3
         }
         $0_1 = HEAP32[787364];
         if (!$0_1) {
          break block2
         }
         $2_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 3149044 >> 2];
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
           $2_1 = (HEAP32[$3_1 + 28 >> 2] << 2) + 3149044 | 0;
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
        $5_1 = $0_1 + 3149188 | 0;
        $1_1 = HEAP32[$0_1 + 3149196 >> 2];
        $2_1 = HEAP32[$1_1 + 8 >> 2];
        block15 : {
         if (($5_1 | 0) != ($2_1 | 0)) {
          HEAP32[$2_1 + 12 >> 2] = $5_1;
          HEAP32[$5_1 + 8 >> 2] = $2_1;
          break block15;
         }
         (wasm2js_i32$0 = 3149452, wasm2js_i32$1 = __wasm_rotl_i32($4_1) & $3_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
       $2_1 = $1_1 + 3149188 | 0;
       $0_1 = HEAP32[$1_1 + 3149196 >> 2];
       $4_1 = HEAP32[$0_1 + 8 >> 2];
       block17 : {
        if (($2_1 | 0) != ($4_1 | 0)) {
         HEAP32[$4_1 + 12 >> 2] = $2_1;
         HEAP32[$2_1 + 8 >> 2] = $4_1;
         break block17;
        }
        (wasm2js_i32$0 = 3149452, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $3_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
       }
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $3_1 = $0_1 + $5_1 | 0;
       $5_1 = $1_1 - $5_1 | 0;
       HEAP32[$3_1 + 4 >> 2] = $5_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $5_1;
       $2_1 = HEAP32[787365];
       if ($2_1) {
        $1_1 = HEAP32[787367];
        $4_1 = HEAP32[787363];
        $6_1 = 1 << ($2_1 >>> 3);
        block20 : {
         if (!($4_1 & $6_1)) {
          HEAP32[787363] = $4_1 | $6_1;
          $2_1 = ($2_1 & -8) + 3149188 | 0;
          $4_1 = $2_1;
          break block20;
         }
         $2_1 = $2_1 & -8;
         $4_1 = $2_1 + 3149188 | 0;
         $2_1 = HEAP32[$2_1 + 3149196 >> 2];
        }
        HEAP32[$4_1 + 8 >> 2] = $1_1;
        HEAP32[$2_1 + 12 >> 2] = $1_1;
        HEAP32[$1_1 + 12 >> 2] = $4_1;
        HEAP32[$1_1 + 8 >> 2] = $2_1;
       }
       HEAP32[787367] = $3_1;
       HEAP32[787365] = $5_1;
       return $0_1 + 8 | 0;
      }
      (wasm2js_i32$0 = 3149456, wasm2js_i32$1 = HEAP32[787364] & __wasm_rotl_i32(HEAP32[$3_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block25 : {
      block22 : {
       if ($1_1 >>> 0 >= 16) {
        HEAP32[$3_1 + 4 >> 2] = $5_1 | 3;
        $2_1 = $3_1 + $5_1 | 0;
        HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
        HEAP32[$1_1 + $2_1 >> 2] = $1_1;
        $4_1 = HEAP32[787365];
        if (!$4_1) {
         break block22
        }
        $0_1 = HEAP32[787367];
        $6_1 = HEAP32[787363];
        $7 = 1 << ($4_1 >>> 3);
        block24 : {
         if (!($6_1 & $7)) {
          HEAP32[787363] = $6_1 | $7;
          $4_1 = ($4_1 & -8) + 3149188 | 0;
          $6_1 = $4_1;
          break block24;
         }
         $4_1 = $4_1 & -8;
         $6_1 = $4_1 + 3149188 | 0;
         $4_1 = HEAP32[$4_1 + 3149196 >> 2];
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
      HEAP32[787367] = $2_1;
      HEAP32[787365] = $1_1;
     }
     $0_1 = $3_1 + 8 | 0;
     if (!$0_1) {
      break block2
     }
     break block26;
    }
    $1_1 = $0_1 + 11 | 0;
    $5_1 = $1_1 & -8;
    $8_1 = HEAP32[787364];
    if (!$8_1) {
     break block2
    }
    $7 = 31;
    if ($0_1 >>> 0 < 16777205) {
     $0_1 = Math_clz32($1_1 >>> 8 | 0);
     $7 = (($5_1 >>> 38 - $0_1 & 1) - ($0_1 << 1) | 0) + 62 | 0;
    }
    $1_1 = 0 - $5_1 | 0;
    $3_1 = HEAP32[($7 << 2) + 3149044 >> 2];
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
       $0_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 3149044 >> 2];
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
    $0_1 = HEAP32[787365];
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
      $3_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 3149044 | 0;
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
     (wasm2js_i32$0 = 3149456, wasm2js_i32$1 = HEAP32[787364] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
        $0_1 = HEAP32[787363];
        $4_1 = 1 << ($1_1 >>> 3);
        block50 : {
         if (!($0_1 & $4_1)) {
          HEAP32[787363] = $0_1 | $4_1;
          $0_1 = ($1_1 & 248) + 3149188 | 0;
          $1_1 = $0_1;
          break block50;
         }
         $0_1 = $1_1 & 248;
         $1_1 = $0_1 + 3149188 | 0;
         $0_1 = HEAP32[$0_1 + 3149196 >> 2];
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
     $4_1 = ($0_1 << 2) + 3149044 | 0;
     $6_1 = 1 << $0_1;
     if (!($6_1 & HEAP32[787364])) {
      HEAP32[$4_1 >> 2] = $3_1;
      HEAP32[$3_1 + 24 >> 2] = $4_1;
      HEAP32[$3_1 + 12 >> 2] = $3_1;
      HEAP32[$3_1 + 8 >> 2] = $3_1;
      HEAP32[787364] = $6_1 | HEAP32[787364];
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
        $0_1 = HEAP32[787365];
        if ($0_1 >>> 0 < $5_1 >>> 0) {
         $0_1 = HEAP32[787366];
         if ($0_1 >>> 0 <= $5_1 >>> 0) {
          $0_1 = 0;
          $2_1 = HEAPU8[3149024];
          HEAP8[3149024] = 1;
          $3_1 = 3149504;
          block59 : {
           block58 : {
            $4_1 = $5_1 + 65583 | 0;
            $1_1 = $4_1 & -65536;
            if ($1_1 >>> 0 > 61760) {
             break block58
            }
            if ($2_1 & 255) {
             break block58
            }
            $6_1 = 61760;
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
          $0_1 = $6_1 + HEAP32[787369] | 0;
          HEAP32[787369] = $0_1;
          $1_1 = HEAP32[787370];
          HEAP32[787370] = $0_1 >>> 0 > $1_1 >>> 0 ? $0_1 : $1_1;
          block62 : {
           block61 : {
            $1_1 = HEAP32[787368];
            if ($1_1) {
             $0_1 = 3149172;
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
            $0_1 = HEAP32[787372];
            if (!(($0_1 | 0) != 0 & $0_1 >>> 0 <= $3_1 >>> 0)) {
             HEAP32[787372] = $3_1
            }
            HEAP32[787373] = 4095;
            HEAP32[787294] = $6_1;
            HEAP32[787293] = $3_1;
            HEAP32[787300] = 3149188;
            HEAP32[787302] = 3149196;
            HEAP32[787299] = 3149188;
            HEAP32[787304] = 3149204;
            HEAP32[787301] = 3149196;
            HEAP32[787306] = 3149212;
            HEAP32[787303] = 3149204;
            HEAP32[787308] = 3149220;
            HEAP32[787305] = 3149212;
            HEAP32[787310] = 3149228;
            HEAP32[787307] = 3149220;
            HEAP32[787312] = 3149236;
            HEAP32[787309] = 3149228;
            HEAP32[787314] = 3149244;
            HEAP32[787311] = 3149236;
            HEAP32[787296] = 0;
            HEAP32[787316] = 3149252;
            HEAP32[787313] = 3149244;
            HEAP32[787315] = 3149252;
            HEAP32[787318] = 3149260;
            HEAP32[787317] = 3149260;
            HEAP32[787320] = 3149268;
            HEAP32[787319] = 3149268;
            HEAP32[787322] = 3149276;
            HEAP32[787321] = 3149276;
            HEAP32[787324] = 3149284;
            HEAP32[787323] = 3149284;
            HEAP32[787326] = 3149292;
            HEAP32[787325] = 3149292;
            HEAP32[787328] = 3149300;
            HEAP32[787327] = 3149300;
            HEAP32[787330] = 3149308;
            HEAP32[787329] = 3149308;
            HEAP32[787332] = 3149316;
            HEAP32[787334] = 3149324;
            HEAP32[787331] = 3149316;
            HEAP32[787336] = 3149332;
            HEAP32[787333] = 3149324;
            HEAP32[787338] = 3149340;
            HEAP32[787335] = 3149332;
            HEAP32[787340] = 3149348;
            HEAP32[787337] = 3149340;
            HEAP32[787342] = 3149356;
            HEAP32[787339] = 3149348;
            HEAP32[787344] = 3149364;
            HEAP32[787341] = 3149356;
            HEAP32[787346] = 3149372;
            HEAP32[787343] = 3149364;
            HEAP32[787348] = 3149380;
            HEAP32[787345] = 3149372;
            HEAP32[787350] = 3149388;
            HEAP32[787347] = 3149380;
            HEAP32[787352] = 3149396;
            HEAP32[787349] = 3149388;
            HEAP32[787354] = 3149404;
            HEAP32[787351] = 3149396;
            HEAP32[787356] = 3149412;
            HEAP32[787353] = 3149404;
            HEAP32[787358] = 3149420;
            HEAP32[787355] = 3149412;
            HEAP32[787360] = 3149428;
            HEAP32[787357] = 3149420;
            HEAP32[787362] = 3149436;
            HEAP32[787359] = 3149428;
            $0_1 = $3_1 + 15 & -8;
            $1_1 = $0_1 - 8 | 0;
            HEAP32[787368] = $1_1;
            HEAP32[787361] = 3149436;
            $2_1 = $3_1 - $0_1 | 0;
            $0_1 = $6_1 - 40 | 0;
            $2_1 = ($2_1 + $0_1 | 0) + 8 | 0;
            HEAP32[787366] = $2_1;
            HEAP32[$1_1 + 4 >> 2] = $2_1 | 1;
            HEAP32[($0_1 + $3_1 | 0) + 4 >> 2] = 40;
            HEAP32[787371] = 2097152;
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
          $0_1 = HEAP32[787372];
          HEAP32[787372] = $0_1 >>> 0 < $3_1 >>> 0 ? $0_1 : $3_1;
          $2_1 = $3_1 + $6_1 | 0;
          $0_1 = 3149172;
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
           $0_1 = 3149172;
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
           HEAP32[787368] = $4_1;
           $7 = $3_1 - $0_1 | 0;
           $0_1 = $6_1 - 40 | 0;
           $7 = ($7 + $0_1 | 0) + 8 | 0;
           HEAP32[787366] = $7;
           HEAP32[$4_1 + 4 >> 2] = $7 | 1;
           HEAP32[($0_1 + $3_1 | 0) + 4 >> 2] = 40;
           HEAP32[787371] = 2097152;
           $0_1 = ($2_1 - 32 & -8) - 8 | 0;
           $4_1 = $1_1 + 16 >>> 0 > $0_1 >>> 0 ? $1_1 : $0_1;
           HEAP32[$4_1 + 4 >> 2] = 27;
           $7 = 0;
           $9_1 = HEAP32[$7 + 3149172 >> 2];
           $8_1 = HEAP32[$7 + 3149176 >> 2];
           $7 = HEAP32[$7 + 3149184 >> 2];
           $0_1 = $4_1 + 16 | 0;
           HEAP32[$0_1 >> 2] = HEAP32[0 + 3149180 >> 2];
           HEAP32[$0_1 + 4 >> 2] = $7;
           $0_1 = $4_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $9_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[787294] = $6_1;
           HEAP32[787293] = $3_1;
           HEAP32[787295] = $0_1;
           HEAP32[787296] = 0;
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
            $90($1_1, $0_1);
            break block65;
           }
           $2_1 = HEAP32[787363];
           $3_1 = 1 << ($0_1 >>> 3);
           block74 : {
            if (!($2_1 & $3_1)) {
             HEAP32[787363] = $2_1 | $3_1;
             $0_1 = ($0_1 & 248) + 3149188 | 0;
             $2_1 = $0_1;
             break block74;
            }
            $0_1 = $0_1 & 248;
            $2_1 = $0_1 + 3149188 | 0;
            $0_1 = HEAP32[$0_1 + 3149196 >> 2];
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
          if (HEAP32[787368] == ($2_1 | 0)) {
           break block75
          }
          if (HEAP32[787367] == ($2_1 | 0)) {
           break block76
          }
          $5_1 = HEAP32[$2_1 + 4 >> 2];
          if (($5_1 & 3) == 1) {
           $5_1 = $5_1 & -8;
           $81($2_1, $5_1);
           $1_1 = $1_1 + $5_1 | 0;
           $2_1 = $2_1 + $5_1 | 0;
           $5_1 = HEAP32[$2_1 + 4 >> 2];
          }
          HEAP32[$2_1 + 4 >> 2] = $5_1 & -2;
          HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $1_1;
          if ($1_1 >>> 0 >= 256) {
           $90($0_1, $1_1);
           break block79;
          }
          $5_1 = HEAP32[787363];
          $2_1 = 1 << ($1_1 >>> 3);
          block81 : {
           if (!($5_1 & $2_1)) {
            HEAP32[787363] = $2_1 | $5_1;
            $1_1 = ($1_1 & 248) + 3149188 | 0;
            $5_1 = $1_1;
            break block81;
           }
           $1_1 = $1_1 & 248;
           $5_1 = $1_1 + 3149188 | 0;
           $1_1 = HEAP32[$1_1 + 3149196 >> 2];
          }
          HEAP32[$5_1 + 8 >> 2] = $0_1;
          HEAP32[$1_1 + 12 >> 2] = $0_1;
          HEAP32[$0_1 + 12 >> 2] = $5_1;
          HEAP32[$0_1 + 8 >> 2] = $1_1;
          break block79;
         }
         $1_1 = $0_1 - $5_1 | 0;
         HEAP32[787366] = $1_1;
         $0_1 = HEAP32[787368];
         $2_1 = $5_1 + $0_1 | 0;
         HEAP32[787368] = $2_1;
         HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
         $0_1 = $0_1 + 8 | 0;
         break block26;
        }
        $1_1 = HEAP32[787367];
        $2_1 = $0_1 - $5_1 | 0;
        block83 : {
         if ($2_1 >>> 0 <= 15) {
          HEAP32[787367] = 0;
          HEAP32[787365] = 0;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 3;
          $0_1 = $0_1 + $1_1 | 0;
          HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
          break block83;
         }
         HEAP32[787365] = $2_1;
         $3_1 = $1_1 + $5_1 | 0;
         HEAP32[787367] = $3_1;
         HEAP32[$3_1 + 4 >> 2] = $2_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $2_1;
         HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
        }
        return $1_1 + 8 | 0;
       }
       HEAP32[$0_1 + 4 >> 2] = $4_1 + $6_1;
       $0_1 = HEAP32[787368];
       $1_1 = $0_1 + 15 & -8;
       $2_1 = $1_1 - 8 | 0;
       HEAP32[787368] = $2_1;
       $3_1 = $0_1 - $1_1 | 0;
       $1_1 = $6_1 + HEAP32[787366] | 0;
       $3_1 = ($3_1 + $1_1 | 0) + 8 | 0;
       HEAP32[787366] = $3_1;
       HEAP32[$2_1 + 4 >> 2] = $3_1 | 1;
       HEAP32[($0_1 + $1_1 | 0) + 4 >> 2] = 40;
       HEAP32[787371] = 2097152;
       break block65;
      }
      HEAP32[787368] = $0_1;
      $1_1 = $1_1 + HEAP32[787366] | 0;
      HEAP32[787366] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      break block79;
     }
     HEAP32[787367] = $0_1;
     $1_1 = $1_1 + HEAP32[787365] | 0;
     HEAP32[787365] = $1_1;
     HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $1_1;
    }
    return $3_1 + 8 | 0;
   }
   $0_1 = 0;
   $1_1 = HEAP32[787366];
   if ($5_1 >>> 0 >= $1_1 >>> 0) {
    break block26
   }
   $1_1 = $1_1 - $5_1 | 0;
   HEAP32[787366] = $1_1;
   $0_1 = HEAP32[787368];
   $2_1 = $5_1 + $0_1 | 0;
   HEAP32[787368] = $2_1;
   HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
   HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
   return $0_1 + 8 | 0;
  }
  return $0_1;
 }
 
 function $67($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $68($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $1_1 = 0;
  $2_1 = HEAP32[$1_1 + 1052360 >> 2];
  $1_1 = HEAP32[$1_1 + 1052364 >> 2];
  HEAP32[$0_1 + 8 >> 2] = $2_1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = 0;
  $2_1 = HEAP32[$1_1 + 1052352 >> 2];
  $1_1 = HEAP32[$1_1 + 1052356 >> 2];
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $72($0_1) {
  $0_1 = $0_1 | 0;
  wasm2js_trap();
 }
 
 function $74($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $59(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $75($0_1, $1_1) {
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
   $59($2_1 + 16 | 0, 1052272, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  $1_1 = $66(12);
  if (!$1_1) {
   $53(4, 12);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $4_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = 1052572;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $76($0_1, $1_1) {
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
   $59($2_1 + 20 | 0, 1052272, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  HEAP32[$0_1 + 4 >> 2] = 1052572;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $77($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  $10_1 = global$0 - 16 | 0;
  global$0 = $10_1;
  $1_1 = $1_1 + $2_1 | 0;
  if ($1_1 >>> 0 < $2_1 >>> 0) {
   $52(0, 0);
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
              if (HEAP32[787368] == ($3_1 | 0)) {
               break block10
              }
              if (($3_1 | 0) != HEAP32[787367]) {
               $9_1 = HEAP32[$3_1 + 4 >> 2];
               if ($9_1 & 2) {
                break block7
               }
               $9_1 = $9_1 & -8;
               $5_1 = $5_1 + $9_1 | 0;
               if ($6_1 >>> 0 > $5_1 >>> 0) {
                break block7
               }
               $81($3_1, $9_1);
               $3_1 = $5_1 - $6_1 | 0;
               if ($3_1 >>> 0 >= 16) {
                HEAP32[$8_1 >> 2] = HEAP32[$8_1 >> 2] & 1 | $6_1 | 2;
                $6_1 = $4_1 + $6_1 | 0;
                HEAP32[$6_1 + 4 >> 2] = $3_1 | 3;
                $5_1 = $4_1 + $5_1 | 0;
                HEAP32[$5_1 + 4 >> 2] = HEAP32[$5_1 + 4 >> 2] | 1;
                $82($6_1, $3_1);
                break block13;
               }
               HEAP32[$8_1 >> 2] = HEAP32[$8_1 >> 2] & 1 | $5_1 | 2;
               $6_1 = $4_1 + $5_1 | 0;
               HEAP32[$6_1 + 4 >> 2] = HEAP32[$6_1 + 4 >> 2] | 1;
               break block13;
              }
              $5_1 = $5_1 + HEAP32[787365] | 0;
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
              HEAP32[787367] = $6_1;
              HEAP32[787365] = $3_1;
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
             $82($6_1, $5_1);
             break block13;
            }
            $5_1 = $5_1 + HEAP32[787366] | 0;
            if ($6_1 >>> 0 < $5_1 >>> 0) {
             break block16
            }
            break block7;
           }
           $6_1 = $66($1_1);
           if ($6_1) {
            break block8
           }
           break block17;
          }
          $62(1052384, 1052432);
          wasm2js_trap();
         }
         $62(1052448, 1052496);
         wasm2js_trap();
        }
        HEAP32[$8_1 >> 2] = $9_1 & 1 | $6_1 | 2;
        $3_1 = $4_1 + $6_1 | 0;
        $6_1 = $5_1 - $6_1 | 0;
        HEAP32[$3_1 + 4 >> 2] = $6_1 | 1;
        HEAP32[787366] = $6_1;
        HEAP32[787368] = $3_1;
       }
       if (!$4_1) {
        break block7
       }
       $6_1 = $7;
       break block8;
      }
      $6_1 = $66($1_1);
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
      __inlined_func$73$101 : {
       block : {
        if ($8_1 & 1) {
         break block
        }
        if (!($8_1 & 2)) {
         break __inlined_func$73$101
        }
        $8_1 = HEAP32[$4_1 >> 2];
        $3_1 = $3_1 + $8_1 | 0;
        $4_1 = $4_1 - $8_1 | 0;
        if (($4_1 | 0) == HEAP32[787367]) {
         if ((HEAP32[$7 + 4 >> 2] & 3) != 3) {
          break block
         }
         HEAP32[787365] = $3_1;
         HEAP32[$7 + 4 >> 2] = HEAP32[$7 + 4 >> 2] & -2;
         HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
         HEAP32[$7 >> 2] = $3_1;
         break __inlined_func$73$101;
        }
        $81($4_1, $8_1);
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
               if (HEAP32[787368] == ($7 | 0)) {
                break block4
               }
               if (HEAP32[787367] == ($7 | 0)) {
                break block55
               }
               $8_1 = $8_1 & -8;
               $81($7, $8_1);
               $3_1 = $3_1 + $8_1 | 0;
               HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
               HEAP32[$3_1 + $4_1 >> 2] = $3_1;
               if (HEAP32[787367] != ($4_1 | 0)) {
                break block6
               }
               HEAP32[787365] = $3_1;
               break __inlined_func$73$101;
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
            HEAP32[787368] = $4_1;
            $3_1 = $3_1 + HEAP32[787366] | 0;
            HEAP32[787366] = $3_1;
            HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
            if (($4_1 | 0) == HEAP32[787367]) {
             HEAP32[787365] = 0;
             HEAP32[787367] = 0;
            }
            $8_1 = HEAP32[787371];
            if ($8_1 >>> 0 >= $3_1 >>> 0) {
             break __inlined_func$73$101
            }
            $3_1 = HEAP32[787368];
            if (!$3_1) {
             break __inlined_func$73$101
            }
            $5_1 = HEAP32[787366];
            if ($5_1 >>> 0 < 41) {
             break block112
            }
            $4_1 = 3149172;
            while (1) {
             $7 = HEAP32[$4_1 >> 2];
             if ($7 >>> 0 <= $3_1 >>> 0 & HEAP32[$4_1 + 4 >> 2] + $7 >>> 0 > $3_1 >>> 0) {
              break block112
             }
             $4_1 = HEAP32[$4_1 + 8 >> 2];
             continue;
            };
           }
           HEAP32[787367] = $4_1;
           $3_1 = $3_1 + HEAP32[787365] | 0;
           HEAP32[787365] = $3_1;
           HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
           HEAP32[$3_1 + $4_1 >> 2] = $3_1;
           break __inlined_func$73$101;
          }
          $7 = HEAP32[787363];
          $8_1 = 1 << ($3_1 >>> 3);
          block14 : {
           if (!($7 & $8_1)) {
            HEAP32[787363] = $7 | $8_1;
            $3_1 = ($3_1 & 248) + 3149188 | 0;
            $7 = $3_1;
            break block14;
           }
           $3_1 = $3_1 & 248;
           $7 = $3_1 + 3149188 | 0;
           $3_1 = HEAP32[$3_1 + 3149196 >> 2];
          }
          HEAP32[$7 + 8 >> 2] = $4_1;
          HEAP32[$3_1 + 12 >> 2] = $4_1;
          HEAP32[$4_1 + 12 >> 2] = $7;
          HEAP32[$4_1 + 8 >> 2] = $3_1;
          break __inlined_func$73$101;
         }
         $7 = Math_clz32($3_1 >>> 8 | 0);
         $7 = ($3_1 >>> 38 - $7 & 1 | $7 << 1) ^ 62;
         break block9;
        }
        $3_1 = HEAP32[787295];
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
        HEAP32[787373] = $7;
        if ($5_1 >>> 0 <= $8_1 >>> 0) {
         break __inlined_func$73$101
        }
        HEAP32[787371] = -1;
        break __inlined_func$73$101;
       }
       HEAP32[$4_1 + 16 >> 2] = 0;
       HEAP32[$4_1 + 20 >> 2] = 0;
       HEAP32[$4_1 + 28 >> 2] = $7;
       $8_1 = ($7 << 2) + 3149044 | 0;
       $5_1 = 1 << $7;
       block18 : {
        if (!($5_1 & HEAP32[787364])) {
         HEAP32[$8_1 >> 2] = $4_1;
         HEAP32[$4_1 + 24 >> 2] = $8_1;
         HEAP32[$4_1 + 12 >> 2] = $4_1;
         HEAP32[$4_1 + 8 >> 2] = $4_1;
         HEAP32[787364] = $5_1 | HEAP32[787364];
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
       $4_1 = HEAP32[787373] - 1 | 0;
       HEAP32[787373] = $4_1;
       if ($4_1) {
        break __inlined_func$73$101
       }
       $3_1 = HEAP32[787295];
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
       HEAP32[787373] = $7;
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
   $52(HEAP32[$10_1 + 8 >> 2], HEAP32[$10_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$10_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $10_1 + 16 | 0;
 }
 
 function $80($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $1_1 = 0;
  $2_1 = HEAP32[$1_1 + 1052376 >> 2];
  $1_1 = HEAP32[$1_1 + 1052380 >> 2];
  HEAP32[$0_1 + 8 >> 2] = $2_1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = 0;
  $2_1 = HEAP32[$1_1 + 1052368 >> 2];
  $1_1 = HEAP32[$1_1 + 1052372 >> 2];
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $81($0_1, $1_1) {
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
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 3149044 | 0;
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
     (wasm2js_i32$0 = 3149452, wasm2js_i32$1 = HEAP32[787363] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
  (wasm2js_i32$0 = 3149456, wasm2js_i32$1 = HEAP32[787364] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $82($0_1, $1_1) {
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
       if (($0_1 | 0) == HEAP32[787367]) {
        if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
         break block
        }
        HEAP32[787365] = $1_1;
        HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
        HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
        HEAP32[$2_1 >> 2] = $1_1;
        return;
       }
       $81($0_1, $3_1);
      }
      block4 : {
       $3_1 = HEAP32[$2_1 + 4 >> 2];
       block6 : {
        if (!($3_1 & 2)) {
         if (HEAP32[787368] == ($2_1 | 0)) {
          break block4
         }
         if (HEAP32[787367] == ($2_1 | 0)) {
          break block5
         }
         $3_1 = $3_1 & -8;
         $81($2_1, $3_1);
         $1_1 = $1_1 + $3_1 | 0;
         HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $1_1;
         if (HEAP32[787367] != ($0_1 | 0)) {
          break block6
         }
         HEAP32[787365] = $1_1;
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
       $2_1 = HEAP32[787363];
       $3_1 = 1 << ($1_1 >>> 3);
       block11 : {
        if (!($2_1 & $3_1)) {
         HEAP32[787363] = $2_1 | $3_1;
         $1_1 = ($1_1 & 248) + 3149188 | 0;
         $2_1 = $1_1;
         break block11;
        }
        $1_1 = $1_1 & 248;
        $2_1 = $1_1 + 3149188 | 0;
        $1_1 = HEAP32[$1_1 + 3149196 >> 2];
       }
       HEAP32[$2_1 + 8 >> 2] = $0_1;
       HEAP32[$1_1 + 12 >> 2] = $0_1;
       HEAP32[$0_1 + 12 >> 2] = $2_1;
       HEAP32[$0_1 + 8 >> 2] = $1_1;
       return;
      }
      HEAP32[787368] = $0_1;
      $1_1 = $1_1 + HEAP32[787366] | 0;
      HEAP32[787366] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      if (HEAP32[787367] != ($0_1 | 0)) {
       break block1
      }
      HEAP32[787365] = 0;
      HEAP32[787367] = 0;
     }
     return;
    }
    HEAP32[787367] = $0_1;
    $1_1 = $1_1 + HEAP32[787365] | 0;
    HEAP32[787365] = $1_1;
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
  $3_1 = ($2_1 << 2) + 3149044 | 0;
  $4_1 = 1 << $2_1;
  if (!($4_1 & HEAP32[787364])) {
   HEAP32[$3_1 >> 2] = $0_1;
   HEAP32[$0_1 + 24 >> 2] = $3_1;
   HEAP32[$0_1 + 12 >> 2] = $0_1;
   HEAP32[$0_1 + 8 >> 2] = $0_1;
   HEAP32[787364] = $4_1 | HEAP32[787364];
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
 
 function $83($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block2 : {
   block1 : {
    if ($2_1 >>> 0 > HEAP32[$0_1 >> 2] - $3_1 >>> 0) {
     $77($0_1, $3_1, $2_1);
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
 
 function $84($0_1, $1_1) {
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
   $77($0_1, $5_1, $3_1)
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
 
 function $85($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $59($0_1, 1052272, $1_1, $2_1) | 0;
 }
 
 function $86($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $87($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $66(8);
  if (!$1_1) {
   $53(4, 8);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1052556;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $88($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1052556;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $89($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $2_1;
 }
 
 function $90($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = 31;
  HEAP32[$0_1 + 16 >> 2] = 0;
  HEAP32[$0_1 + 20 >> 2] = 0;
  if ($1_1 >>> 0 < 16777216) {
   $2_1 = Math_clz32($1_1 >>> 8 | 0);
   $2_1 = ($1_1 >>> 38 - $2_1 & 1 | $2_1 << 1) ^ 62;
  }
  HEAP32[$0_1 + 28 >> 2] = $2_1;
  $3_1 = ($2_1 << 2) + 3149044 | 0;
  $4_1 = 1 << $2_1;
  if (!($4_1 & HEAP32[787364])) {
   HEAP32[$3_1 >> 2] = $0_1;
   HEAP32[$0_1 + 24 >> 2] = $3_1;
   HEAP32[$0_1 + 12 >> 2] = $0_1;
   HEAP32[$0_1 + 8 >> 2] = $0_1;
   HEAP32[787364] = $4_1 | HEAP32[787364];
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
 
 function $93($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0, $7 = 0.0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29 = 0, $30 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0;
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
         $13_1 = $14_1;
         $27_1 = $14_1 + 24 | 0;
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
         $16_1 = HEAP32[263211];
         $3_1 = $1_1 != 0.0 ? 3 : $5_1 ? 2 : 1;
         $12_1 = $3_1 - 1 | 0;
         $8_1 = $16_1 + $12_1 | 0;
         $5_1 = ($6_1 >>> 20 | 0) - 1046 | 0;
         $6_1 = ($5_1 - 3 | 0) / 24 | 0;
         $18 = ($6_1 | 0) > 0 ? $6_1 : 0;
         $6_1 = $18 - $12_1 | 0;
         $10_1 = (($18 << 2) - ($3_1 << 2) | 0) + 1052860 | 0;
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
            $1_1 = $1_1 + HEAPF64[($3_1 << 3) + $13_1 >> 3] * HEAPF64[($8_1 - $3_1 << 3) + $2_1 >> 3];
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
          if ($6_1 >>> 0 < $16_1 >>> 0) {
           $6_1 = ($6_1 >>> 0 < $16_1 >>> 0) + $6_1 | 0;
           if ($16_1 >>> 0 >= $6_1 >>> 0) {
            continue
           }
          }
          break;
         };
         $19_1 = Math_imul($18, -24) + $5_1 | 0;
         $11_1 = $19_1 - 24 | 0;
         $23 = $11_1 >>> 0 > 2046;
         $24_1 = $11_1 >>> 0 < 4294965305;
         $25_1 = ($11_1 | 0) < -1022;
         $26_1 = ($11_1 | 0) > 1023;
         wasm2js_scratch_store_i32(0, 0);
         $28_1 = $23 ? ($11_1 >>> 0 >= 3069 ? 3069 : $11_1) - 2046 | 0 : $19_1 - 1047 | 0;
         $29 = $24_1 ? ($11_1 >>> 0 <= 4294964336 ? -2960 : $11_1) + 1938 | 0 : $19_1 + 945 | 0;
         wasm2js_scratch_store_i32(1, ($26_1 ? $28_1 : $25_1 ? $29 : $11_1) + 1023 << 20);
         $7 = ($26_1 ? ($23 ? Infinity : 8988465674311579538646525.0e283) : $25_1 ? ($24_1 ? 0.0 : 2.004168360008973e-292) : 1.0) * +wasm2js_scratch_load_f64();
         $32_1 = ($2_1 + ($16_1 << 2) | 0) + 476 | 0;
         $33_1 = 47 - $19_1 & 31;
         $30 = 48 - $19_1 & 31;
         $31_1 = ($11_1 | 0) > 0;
         $34_1 = $11_1 - 1 | 0;
         $6_1 = $16_1;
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
             $1_1 = $23 ? $1_1 * 8988465674311579538646525.0e283 : $1_1;
             $3_1 = $28_1;
             break block8;
            }
            $1_1 = $1_1 * 2.004168360008973e-292;
            $1_1 = $24_1 ? $1_1 * 2.004168360008973e-292 : $1_1;
            $3_1 = $29;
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
                $3_1 = $3_1 >> $30;
                $8_1 = $17_1 - ($3_1 << $30) | 0;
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
                 $22_1 = $3_1 + 4 | 0;
                 $8_1 = HEAP32[$22_1 >> 2];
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
                   HEAP32[$22_1 >> 2] = $10_1 - $8_1;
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
             if ($8_1 >>> 0 < $16_1 >>> 0) {
              break block32
             }
             $10_1 = 0;
             while (1) {
              block33 : {
               $10_1 = $10_1 | HEAP32[($2_1 + 480 | 0) + ($8_1 << 2) >> 2];
               if ($8_1 >>> 0 <= $16_1 >>> 0) {
                break block33
               }
               $8_1 = $8_1 - ($8_1 >>> 0 > $16_1 >>> 0) | 0;
               if ($8_1 >>> 0 >= $16_1 >>> 0) {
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
             HEAPF64[($8_1 << 3) + $2_1 >> 3] = HEAP32[($10_1 + $18 << 2) + 1052856 >> 2];
             $3_1 = 0;
             $1_1 = 0.0;
             while (1) {
              block35 : {
               $1_1 = $1_1 + HEAPF64[($3_1 << 3) + $13_1 >> 3] * HEAPF64[($8_1 - $3_1 << 3) + $2_1 >> 3];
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
          $13_1 = $5_1
         } else {
          HEAPF64[($2_1 + 320 | 0) + ($5_1 << 3) >> 3] = $1_1 * +HEAP32[($2_1 + 480 | 0) + ($5_1 << 2) >> 2];
          $1_1 = $1_1 * 5.9604644775390625e-08;
          $13_1 = $5_1 - 1 | 0;
         }
         if ($5_1) {
          $3_1 = ($2_1 + ($13_1 << 3) | 0) + 312 | 0;
          $12_1 = ($2_1 + ($13_1 << 2) | 0) + 476 | 0;
          while (1) {
           $4_1 = $1_1 * 5.9604644775390625e-08;
           HEAPF64[$3_1 >> 3] = $4_1 * +HEAP32[$12_1 >> 2];
           HEAPF64[$3_1 + 8 >> 3] = $1_1 * +HEAP32[$12_1 + 4 >> 2];
           $3_1 = $3_1 - 16 | 0;
           $12_1 = $12_1 - 8 | 0;
           $1_1 = $4_1 * 5.9604644775390625e-08;
           $8_1 = ($13_1 | 0) != 1;
           $13_1 = $13_1 - 2 | 0;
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
          $18 = $5_1 - $3_1 | 0;
          $3_1 = $16_1 >>> 0 < $18 >>> 0 ? $16_1 : $18;
          block52 : {
           block514 : {
            if (!$3_1) {
             $1_1 = 0.0;
             $12_1 = 0;
             break block514;
            }
            $3_1 = $3_1 + 1 | 0;
            $22_1 = $3_1 & 1;
            $6_1 = $3_1 & -2;
            $1_1 = 0.0;
            $3_1 = 0;
            $12_1 = 0;
            while (1) {
             $13_1 = $3_1 + $8_1 | 0;
             $1_1 = $1_1 + HEAPF64[$3_1 + 1053120 >> 3] * HEAPF64[$13_1 >> 3] + HEAPF64[$3_1 + 1053128 >> 3] * HEAPF64[$13_1 + 8 >> 3];
             $3_1 = $3_1 + 16 | 0;
             $12_1 = $12_1 + 2 | 0;
             if (($12_1 | 0) != ($6_1 | 0)) {
              continue
             }
             break;
            };
            if (!$22_1) {
             break block52
            }
           }
           $1_1 = $1_1 + HEAPF64[($12_1 << 3) + 1053120 >> 3] * HEAPF64[($2_1 + 320 | 0) + ($12_1 + $10_1 << 3) >> 3];
          }
          HEAPF64[($2_1 + 160 | 0) + ($18 << 3) >> 3] = $1_1;
          $8_1 = $8_1 - 8 | 0;
          $3_1 = $10_1 - 1 | 0;
          if ($10_1) {
           continue
          }
          break;
         };
         $13_1 = $17_1 & 3;
         block65 : {
          if (!$13_1) {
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
           $13_1 = $13_1 - 1 | 0;
           if ($13_1) {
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
           $13_1 = ($12_1 | 0) != 3;
           $12_1 = $12_1 - 4 | 0;
           if ($13_1) {
            continue
           }
           break;
          };
         }
         HEAPF64[$27_1 >> 3] = $21_1 ? -$1_1 : $1_1;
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
         HEAPF64[$27_1 + 8 >> 3] = $21_1 ? -$1_1 : $1_1;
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
 
 function $94($0_1) {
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
         $93($5_1 + 8 | 0, $0_1);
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
 
 function $95($0_1) {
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
        $1_1 = ~~($0_1 * 1.4426950408889634 + HEAPF64[($4_1 << 3) + 1053184 >> 3]);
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
 
 function $97($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0, $13_1 = 0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0, $17_1 = 0.0, $18 = 0.0, $19_1 = 0.0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0, wasm2js_i32$2 = 0;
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
         $13_1 = $5_1 & 2147483647;
         if ($13_1 >>> 0 > 2146435072) {
          break block2
         }
         block4 : {
          if (($13_1 | 0) == 2146435072) {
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
       $16_1 = 2;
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
       $16_1 = 0;
       if (($8_1 | 0) != $10_1 << $9_1) {
        break block8
       }
       $16_1 = 2 - ($10_1 & 1) | 0;
       break block8;
      }
      $16_1 = 0;
     }
     $10_1 = $16_1;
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
          if (!($7 | $13_1 - 1072693248)) {
           break block
          }
          if ($13_1 >>> 0 > 1072693247) {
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
      $7 = $13_1 >>> 0 < 1048576;
      $5_1 = (wasm2js_i32$0 = $5_1, wasm2js_i32$1 = wasm2js_scratch_load_i32(0) | 0, wasm2js_i32$2 = $7, wasm2js_i32$2 ? wasm2js_i32$0 : wasm2js_i32$1);
      $12_1 = $7 ? $10_1 : $13_1;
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
      $19_1 = HEAPF64[$8_1 + 1053216 >> 3];
      $0_1 = HEAPF64[$8_1 + 1053200 >> 3];
      wasm2js_scratch_store_i32(0, $5_1 | 0);
      wasm2js_scratch_store_i32(1, $4_1 | 0);
      $11_1 = +wasm2js_scratch_load_f64();
      $2_1 = 1.0 / ($0_1 + $11_1);
      $15_1 = $2_1;
      wasm2js_scratch_store_i32(0, 0);
      wasm2js_scratch_store_i32(1, (($7 << 18) + ($4_1 >>> 1 | 0) | 0) + 537395200 | 0);
      $6_1 = $11_1 - $0_1;
      $18 = $6_1;
      $17_1 = +wasm2js_scratch_load_f64();
      $6_1 = $6_1 * $2_1;
      wasm2js_scratch_store_f64(+$6_1);
      $5_1 = wasm2js_scratch_load_i32(1) | 0;
      wasm2js_scratch_load_i32(0) | 0;
      wasm2js_scratch_store_i32(0, 0);
      wasm2js_scratch_store_i32(1, $5_1 | 0);
      $2_1 = +wasm2js_scratch_load_f64();
      $0_1 = $15_1 * ($18 - $17_1 * $2_1 - ($0_1 - $17_1 + $11_1) * $2_1);
      $15_1 = $0_1;
      $11_1 = $2_1 * $2_1;
      $18 = $0_1 * ($6_1 + $2_1);
      $0_1 = $6_1 * $6_1;
      $17_1 = $18 + $0_1 * $0_1 * ($0_1 * ($0_1 * ($0_1 * ($0_1 * ($0_1 * .20697501780033842 + .23066074577556175) + .272728123808534) + .33333332981837743) + .4285714285785502) + .5999999999999946);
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
      $6_1 = HEAPF64[$8_1 + 1053232 >> 3];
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
        if ($13_1 >>> 0 < 1072693247) {
         break block29
        }
        if ($13_1 >>> 0 > 1072693248) {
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
       if ($13_1 >>> 0 <= 1072693247) {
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
   if (!($13_1 - 1072693248 | $10_1)) {
    $1_1 = $2_1 - $2_1;
    return $1_1 / $1_1;
   }
   return ($10_1 | 0) == 1 ? -$2_1 : $2_1;
  }
  return $2_1;
 }
 
 function $98($0_1) {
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
         $93($4_1 + 8 | 0, $0_1);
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
 
 function $99($0_1) {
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
 
 function $100($0_1) {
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
    $0_1 = HEAPF64[$2_1 + 1053248 >> 3] - ($0_1 * ($8_1 + $3_1) - HEAPF64[$2_1 + 1053280 >> 3] - $0_1);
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
 
 function $101($0_1, $1_1) {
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
      return $100($0_1)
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
        return HEAPF64[($3_1 << 3) + 1053312 >> 3];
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
        $9_1 = $100(Math_abs($0_1 / $1_1));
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
      $1_1 = HEAPF64[($3_1 << 3) + 1053344 >> 3];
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
 
 function $102($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7 = 0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0;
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
    $13_1 = $6_1;
    $9_1 = $0_1 * ($0_1 * .5);
    $6_1 = $6_1 * $6_1;
    $0_1 = $6_1 * $6_1;
    return $10_1 + ($11_1 + ($12_1 + $13_1 * ($9_1 + ($0_1 * ($0_1 * ($0_1 * .15313837699209373 + .22222198432149784) + .3999999999940942) + $6_1 * ($0_1 * ($0_1 * ($0_1 * .14798198605116586 + .1818357216161805) + .2857142874366239) + .6666666666666735))) - $9_1));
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
 var FUNCTION_TABLE = [null, $60, $57, $72, $83, $84, $85, $86, $87, $88, $89, $72, $74, $75, $76, $67, $68, $80];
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
  "cheat": $31, 
  "checksum": $32, 
  "checksum_at": $33, 
  "clear_events": $34, 
  "event_count": $35, 
  "events": $36, 
  "far_ptr": $37, 
  "floor_at": $38, 
  "inputs": $39, 
  "load": $40, 
  "near_ptr": $41, 
  "rocks_ptr": $42, 
  "save": $43, 
  "set_rocks": $44, 
  "size": $45, 
  "slot_ptr": $46, 
  "start": $47, 
  "step": $48, 
  "view": $50, 
  "water_at": $51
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
