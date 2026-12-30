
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
  base64DecodeToExistingUint8Array(bufferView, 1048856, "ewAQAAsAAABCAAAAWQAAAHsAEAALAAAARAAAAJoAAAB7ABAACwAAAEQAAAC5AAAAewAQAAsAAABEAAAA8QAAAHsAEAALAAAAQAEAAE8AAAB7ABAACwAAAPYAAACkAAAAAAAAAABAb0AAAAAAAIBvQAAAAAAAgG1AAAAAAAAAcEAAAAAAACBwQHsAEAALAAAA4QAAAHYAAAB7ABAACwAAABYBAACBAAAAewAQAAsAAAApAQAAewAAAHsAEAALAAAAOQAAAEoAAAB7ABAACwAAADkAAACU");
  base64DecodeToExistingUint8Array(bufferView, 1049157, "QI9AAAAAAABAj0A=");
  base64DecodeToExistingUint8Array(bufferView, 1049181, "QI9A");
  base64DecodeToExistingUint8Array(bufferView, 1049310, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1049349, "OI9A");
  base64DecodeToExistingUint8Array(bufferView, 1049390, "TkAAAAAAAEBwQA==");
  base64DecodeToExistingUint8Array(bufferView, 1049457, "AQAAAAAAAAAJAAM=");
  base64DecodeToExistingUint8Array(bufferView, 1049565, "QI9AAAAAAABAj0A=");
  base64DecodeToExistingUint8Array(bufferView, 1049589, "QI9A");
  base64DecodeToExistingUint8Array(bufferView, 1049718, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1049757, "OI9A");
  base64DecodeToExistingUint8Array(bufferView, 1049798, "TkAAAAAAAEBwQA==");
  base64DecodeToExistingUint8Array(bufferView, 1049865, "AQAAAAAAAAAJAAM=");
  base64DecodeToExistingUint8Array(bufferView, 1051428, "AQ==");
  base64DecodeToExistingUint8Array(bufferView, 1051438, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1051454, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1051472, "/////wEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB");
  base64DecodeToExistingUint8Array(bufferView, 1051736, "Y2FwYWNpdHkgb3ZlcmZsb3cAAACHABAANgAAABwAAAAFAAAAMDAwMTAyMDMwNDA1MDYwNzA4MDkxMDExMTIxMzE0MTUxNjE3MTgxOTIwMjEyMjIzMjQyNTI2MjcyODI5MzAzMTMyMzMzNDM1MzYzNzM4Mzk0MDQxNDI0MzQ0NDU0NjQ3NDg0OTUwNTE1MjUzNTQ1NTU2NTc1ODU5NjA2MTYyNjM2NDY1NjY2NzY4Njk3MDcxNzI3Mzc0NzU3Njc3Nzg3OTgwODE4MjgzODQ4NTg2ODc4ODg5OTA5MTkyOTM5NDk1OTY5Nzk4OTlhdHRlbXB0IHRvIGNhbGN1bGF0ZSB0aGUgcmVtYWluZGVyIHdpdGggYSBkaXZpc29yIG9mIHplcm8AAAADAAAADAAAAAQAAAAEAAAABQAAAAYAAAAAAAAACAAAAAQAAAAHAAAACAAAAAkAAAAKAAAACwAAABAAAAAEAAAADAAAAA0AAAAOAAAADwAAAFz26V/cAva58cFwbPJhwSQDMRnZpd2K6TVT7POjf38BYXNzZXJ0aW9uIGZhaWxlZDogcHNpemUgPj0gc2l6ZSArIG1pbl9vdmVyaGVhZAAAvgAQACoAAACxBAAACQAAAGFzc2VydGlvbiBmYWlsZWQ6IHBzaXplIDw9IHNpemUgKyBtYXhfb3ZlcmhlYWQAAL4AEAAqAAAAtwQAAA0AAAByd2xvY2sgb3ZlcmZsb3dlZCByZWFkIGxvY2tzNwAQAEMAAAAVAAAALAAAAAAAAAAIAAAABAAAABAAAAADAAAADAAAAAQAAAARAAAAcndsb2NrIGhhcyBub3QgYmVlbiBsb2NrZWQgZm9yIHJlYWRpbmcAADcAEABDAAAAPgAAAAk=");
  base64DecodeToExistingUint8Array(bufferView, 1052414, "MUAAAAAAAAAyQAAAAAAAADRAAAAAAAAANUAAAAAAAAAYQAAAAAAAABpAAAAAAAAAHkAAAAAAAAAeQAAAAAAAADpAAAAAAAAAPkAAAAAAAABBQAAAAAAAAENAzczMzMzM7D8AAAAAAADwP5qZmZmZmfE/MzMzMzMz8z8AAAB/AAAAgQAAgQAAAH8AAwAAAAQAAAAEAAAABgAAAIP5ogBETm4A/CkVANFXJwDdNPUAYtvAADyZlQBBkEMAY1H+ALveqwC3YcUAOm4kANJNQgBJBuAACeouAByS0QDrHf4AKbEcAOg+pwD1NYIARLsuAJzphAC0JnAAQX5fANaROQBTgzkAnPQ5AItfhAAo+b0A+B87AN7/lwAPmAUAES/vAApaiwBtH20Az342AAnLJwBGT7cAnmY/AC3qXwC6J3UA5evHAD178QD3OQcAklKKAPtr6gAfsV8ACF2NADADVgB7/EYA8KtrACC8zwA29JoA46kdAF5hkQAIG+YAhZllAKAUXwCNQGgAgNj/ACdzTQAGBjEAylYVAMmocwB74mAAa4zAAAAAAED7Ifk/AAAAAC1EdD4AAACAmEb4PAAAAGBRzHg7AAAAgIMb8DkAAABAICV6OAAAAIAiguM2AAAAAB3zaTUAAAAAAADgPwAAAAAAAOC/AAAAAAAA8D8AAAAAAAD4PwAAAAAAAAAABtDPQ+v9TD4=");
  base64DecodeToExistingUint8Array(bufferView, 1052955, "QAO44j9Pu2EFZ6zdPxgtRFT7Iek/m/aB0gtz7z8YLURU+yH5P+JlLyJ/K3o8B1wUMyamgTy9y/B6iAdwPAdcFDMmppE8GC1EVPsh6T8YLURU+yHpv9IhM3982QJA0iEzf3zZAsA=");
  base64DecodeToExistingUint8Array(bufferView, 1053071, "gBgtRFT7IQlAGC1EVPshCcA=");
  base64DecodeToExistingUint8Array(bufferView, 1053173, "QI9AAAAAAABAj0A=");
  base64DecodeToExistingUint8Array(bufferView, 1053197, "QI9A");
  base64DecodeToExistingUint8Array(bufferView, 1053326, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1053365, "OI9A");
  base64DecodeToExistingUint8Array(bufferView, 1053406, "TkAAAAAAAEBwQA==");
  base64DecodeToExistingUint8Array(bufferView, 1053473, "AQAAAAAAAAAJAAM=");
  base64DecodeToExistingUint8Array(bufferView, 1053581, "QI9AAAAAAABAj0A=");
  base64DecodeToExistingUint8Array(bufferView, 1053605, "QI9A");
  base64DecodeToExistingUint8Array(bufferView, 1053734, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1053773, "OI9A");
  base64DecodeToExistingUint8Array(bufferView, 1053814, "TkAAAAAAAEBwQA==");
  base64DecodeToExistingUint8Array(bufferView, 1053881, "AQAAAAAAAAAJAAM=");
  base64DecodeToExistingUint8Array(bufferView, 1055444, "AQ==");
  base64DecodeToExistingUint8Array(bufferView, 1055454, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1055470, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1055488, "/////wEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB");
  base64DecodeToExistingUint8Array(bufferView, 1055774, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1055846, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1055918, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1055990, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056062, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056134, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056206, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056278, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056350, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056422, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056494, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056566, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056638, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056710, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056782, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056854, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056926, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056998, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057070, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057142, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057214, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057286, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057358, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057430, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057502, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057574, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057646, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057718, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057790, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057862, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057934, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058006, "8D8=");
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
  var $6_1 = 0.0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0.0, $13 = 0;
  $11_1 = +($2_1 - 1 >>> 0);
  $4_1 = ($4_1 / $3_1 * .5 + .5) * $11_1;
  $4_1 = $4_1 != $4_1 ? 0.0 : $4_1;
  $6_1 = $4_1 > 0.0 ? $4_1 : 0.0;
  $4_1 = +($2_1 >>> 0) + -1.001;
  $7_1 = $4_1 != $4_1;
  $12_1 = $7_1 ? $6_1 : $4_1;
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
  $4_1 = $7_1 ? $3_1 : $4_1;
  $4_1 = $3_1 < $4_1 ? $3_1 : $4_1;
  $7_1 = $4_1 >= 0.0;
  block7 : {
   block6 : {
    block5 : {
     if ($4_1 < 4294967296.0 & $4_1 >= 0.0) {
      $8_1 = ~~$4_1 >>> 0
     } else {
      $8_1 = 0
     }
     $13 = $4_1 > 4294967295.0 ? -1 : $7_1 ? $8_1 : 0;
     $7_1 = $9_1 + Math_imul($2_1, $13) | 0;
     if ($7_1 >>> 0 < $1_1 >>> 0) {
      $8_1 = $7_1 + 1 | 0;
      if ($1_1 >>> 0 <= $8_1 >>> 0) {
       break block5
      }
      $2_1 = $2_1 + $7_1 | 0;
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
     $1($7_1, $1_1, 1048812);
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
  return (1.0 - $3_1) * ($6_1 * +HEAPF32[($7_1 << 2) + $0_1 >> 2] + $4_1 * +HEAPF32[($8_1 << 2) + $0_1 >> 2]) + $3_1 * ($6_1 * +HEAPF32[($2_1 << 2) + $0_1 >> 2] + $4_1 * +HEAPF32[($10_1 << 2) + $0_1 >> 2]);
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
  $48(1048576, $3_1 + 16 | 0, $2_1);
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
     $2_1 = $0(1325328, 409600, 640, 1200.0, $0_1, $1_1);
     if (!($4_1 < 1.0e4)) {
      break block1
     }
     $0_1 = $0(1325328, 409600, 640, 1200.0, $0_1, $1_1);
     break block2;
    }
    $2_1 = $0(1063184, 65536, 256, 14.0e3, $0_1, $1_1);
    if (!($4_1 < 1.0e4)) {
     break block1
    }
    $0_1 = $0(1063184, 65536, 256, 14.0e3, $0_1, $1_1);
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
      $3_1 = $0(1063184, 65536, 256, 14.0e3, $0_1, $1_1);
      break block2;
     }
     $3_1 = $0(1325328, 409600, 640, 1200.0, $0_1, $1_1);
    }
    $4_1 = 1;
    if ($3_1 < 0.0) {
     break block3
    }
   }
   block5 : {
    if (!($2_1 < 1150.0)) {
     $0_1 = $0(1063184, 65536, 256, 14.0e3, $0_1, $1_1);
     break block5;
    }
    $0_1 = $0(1325328, 409600, 640, 1200.0, $0_1, $1_1);
   }
   $4_1 = $0_1 < -120.0 ? 2 : 0;
  }
  return $4_1;
 }
 
 function $4() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0, $17_1 = 0.0, $18 = 0.0, $19_1 = 0.0, $20_1 = 0.0, $21_1 = 0.0, $22 = 0.0, $23_1 = 0.0, $24_1 = 0.0, $25_1 = 0.0, $26_1 = 0.0, $27_1 = 0.0, $28_1 = 0.0, $29_1 = 0.0, $30_1 = 0.0, $31_1 = 0.0, $32_1 = 0.0, $33_1 = 0.0, $34_1 = 0.0, $35_1 = 0.0, $36_1 = 0.0, $37_1 = 0.0, $38_1 = 0.0, $39_1 = 0.0, $40_1 = 0, $41 = 0, $42_1 = 0, $43_1 = 0, $44_1 = 0, $45_1 = 0, $46 = 0, $47 = 0, $48_1 = 0, $49_1 = 0, $50 = 0, $51_1 = 0, $52_1 = 0, $53_1 = 0, $54_1 = 0, $55 = 0, $56_1 = 0, $57 = 0, $58_1 = 0, $59_1 = 0, $60_1 = 0, $61 = 0;
  HEAPF64[391781] = HEAPF64[131931];
  HEAPF64[391783] = HEAPF64[131935];
  HEAPF64[391786] = HEAPF64[131941];
  HEAPF64[391787] = HEAPF64[131942];
  HEAPF64[391788] = HEAPF64[131943];
  HEAPF64[391780] = HEAPU32[263860];
  HEAPF64[391782] = HEAPU32[263868];
  HEAPF64[391784] = HEAP32[263872];
  HEAPF64[391785] = HEAPU8[1055560];
  HEAPF64[391789] = HEAPF64[131944];
  HEAPF64[391792] = HEAPF64[131950];
  HEAPF64[391790] = HEAPU8[1055561];
  HEAPF64[391791] = HEAPU8[1055608];
  $1_1 = HEAPU8[1055523];
  $2_1 = HEAPU8[1055522];
  $5_1 = HEAPU8[1055521];
  $6_1 = HEAPU8[1055520];
  $7_1 = HEAPU8[1055519];
  $8_1 = HEAPU8[1055518];
  $9_1 = HEAPU8[1055517];
  $10_1 = HEAPU8[1055516];
  $11_1 = HEAPU8[1055515];
  $12_1 = HEAPU8[1055514];
  $40_1 = HEAPU8[1055513];
  $41 = HEAPU8[1055512];
  $42_1 = HEAPU8[1055511];
  $43_1 = HEAPU8[1055510];
  $44_1 = HEAPU8[1055509];
  $45_1 = HEAPU8[1055508];
  $46 = HEAPU8[1055507];
  $47 = HEAPU8[1055506];
  $48_1 = HEAPU8[1055505];
  $49_1 = HEAPU8[1055504];
  $50 = HEAPU8[1055503];
  $51_1 = HEAPU8[1055502];
  $52_1 = HEAPU8[1055501];
  $53_1 = HEAPU8[1055500];
  $54_1 = HEAPU8[1055499];
  $55 = HEAPU8[1055498];
  $56_1 = HEAPU8[1055497];
  $57 = HEAPU8[1055496];
  $58_1 = HEAPU8[1055495];
  $59_1 = HEAPU8[1055494];
  $60_1 = HEAPU8[1055492];
  $61 = HEAPU8[1055493];
  HEAPF64[392260] = HEAPF64[131952];
  HEAPF64[392261] = HEAPF64[131954];
  HEAPF64[392262] = HEAPF64[131955];
  HEAPF64[392263] = HEAPF64[131956];
  HEAPF64[392264] = HEAPF64[131953];
  HEAPF64[392265] = HEAPF64[131957];
  HEAPF64[392266] = HEAPF64[131958];
  HEAPF64[392267] = HEAPF64[131959];
  HEAPF64[392281] = HEAPF64[131967] / 780.0;
  HEAPF64[391793] = (($60_1 | 0) == 1 | (($61 | 0) == 1 ? 2 : 0) | (($59_1 | 0) == 1 ? 4 : 0) | (($58_1 | 0) == 1 ? 8 : 0) | (($57 | 0) == 1 ? 16 : 0) | (($56_1 | 0) == 1 ? 32 : 0) | (($55 | 0) == 1 ? 64 : 0) | (($54_1 | 0) == 1 ? 128 : 0) | (($53_1 | 0) == 1 ? 256 : 0) | (($52_1 | 0) == 1 ? 512 : 0) | (($51_1 | 0) == 1 ? 1024 : 0) | (($50 | 0) == 1 ? 2048 : 0) | (($49_1 | 0) == 1 ? 4096 : 0) | (($48_1 | 0) == 1 ? 8192 : 0) | (($47 | 0) == 1 ? 16384 : 0) | (($46 | 0) == 1 ? 32768 : 0) | (($45_1 | 0) == 1 ? 65536 : 0) | (($44_1 | 0) == 1 ? 131072 : 0) | (($43_1 | 0) == 1 ? 262144 : 0) | (($42_1 | 0) == 1 ? 524288 : 0) | (($41 | 0) == 1 ? 1048576 : 0) | (($40_1 | 0) == 1 ? 2097152 : 0) | (($12_1 | 0) == 1 ? 4194304 : 0) | (($11_1 | 0) == 1 ? 8388608 : 0) | (($10_1 | 0) == 1 ? 16777216 : 0) | (($9_1 | 0) == 1 ? 33554432 : 0) | (($8_1 | 0) == 1 ? 67108864 : 0) | (($7_1 | 0) == 1 ? 134217728 : 0) | (($6_1 | 0) == 1 ? 268435456 : 0) | (($5_1 | 0) == 1 ? 536870912 : 0) | (($2_1 | 0) == 1 ? 1073741824 : 0) | (($1_1 | 0) == 1 ? -2147483648 : 0)) >>> 0;
  HEAPF64[392282] = HEAPF64[131674];
  HEAPF64[392283] = HEAPF64[131725];
  $2_1 = HEAP32[263373];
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
  HEAPF64[392286] = $1_1 >>> 0;
  $1_1 = HEAP32[263475];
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
  HEAPF64[392287] = $0_1 >>> 0;
  HEAPF64[392270] = HEAPF64[131946];
  $2_1 = HEAP32[263894];
  $0_1 = 0;
  $1_1 = HEAP32[$0_1 + 1055580 >> 2];
  HEAP32[$0_1 + 3138176 >> 2] = $2_1;
  HEAP32[$0_1 + 3138180 >> 2] = $1_1;
  $2_1 = HEAP32[0 + 1055584 >> 2];
  $0_1 = HEAP32[$0_1 + 1055588 >> 2];
  $1_1 = 0;
  HEAP32[$1_1 + 3138184 >> 2] = $2_1;
  HEAP32[$1_1 + 3138188 >> 2] = $0_1;
  $2_1 = HEAP32[263898];
  $0_1 = 0;
  $1_1 = HEAP32[$0_1 + 1055596 >> 2];
  HEAP32[$0_1 + 3138192 >> 2] = $2_1;
  HEAP32[$0_1 + 3138196 >> 2] = $1_1;
  HEAPF64[392284] = HEAPU8[1053482];
  HEAPF64[392285] = HEAPU8[1053890];
  HEAPF64[392271] = HEAPU8[1055728];
  $3_1 = +HEAPU8[1053484];
  HEAPF64[392288] = +HEAPU8[1053485] * 4.0 + ($3_1 + $3_1 + +HEAPU8[1053486]);
  $3_1 = +HEAPU8[1053892];
  HEAPF64[392289] = +HEAPU8[1053893] * 4.0 + ($3_1 + $3_1 + +HEAPU8[1053894]);
  $2_1 = HEAP32[0 + 1055696 >> 2];
  $0_1 = HEAP32[$0_1 + 1055700 >> 2];
  $1_1 = 0;
  HEAP32[$1_1 + 3138216 >> 2] = $2_1;
  HEAP32[$1_1 + 3138220 >> 2] = $0_1;
  $2_1 = HEAP32[263922];
  $0_1 = 0;
  $1_1 = HEAP32[$0_1 + 1055692 >> 2];
  HEAP32[$0_1 + 3138208 >> 2] = $2_1;
  HEAP32[$0_1 + 3138212 >> 2] = $1_1;
  $2_1 = HEAP32[0 + 1055680 >> 2];
  $0_1 = HEAP32[$0_1 + 1055684 >> 2];
  $1_1 = 0;
  HEAP32[$1_1 + 3138200 >> 2] = $2_1;
  HEAP32[$1_1 + 3138204 >> 2] = $0_1;
  $2_1 = HEAP32[263926];
  $0_1 = 0;
  $1_1 = HEAP32[$0_1 + 1055708 >> 2];
  HEAP32[$0_1 + 3138224 >> 2] = $2_1;
  HEAP32[$0_1 + 3138228 >> 2] = $1_1;
  $2_1 = HEAP32[0 + 1055712 >> 2];
  $0_1 = HEAP32[$0_1 + 1055716 >> 2];
  $1_1 = 0;
  HEAP32[$1_1 + 3138232 >> 2] = $2_1;
  HEAP32[$1_1 + 3138236 >> 2] = $0_1;
  $2_1 = HEAP32[263930];
  $0_1 = 0;
  $1_1 = HEAP32[$0_1 + 1055724 >> 2];
  HEAP32[$0_1 + 3138240 >> 2] = $2_1;
  HEAP32[$0_1 + 3138244 >> 2] = $1_1;
  $0_1 = HEAPU8[1053480];
  $1_1 = HEAPU8[1053481];
  $3_1 = HEAPF64[131636];
  $4_1 = HEAPF64[131637];
  $13 = HEAPF64[131638];
  $14_1 = HEAPF64[131639];
  $15_1 = HEAPF64[131640];
  $16_1 = HEAPF64[131641];
  $17_1 = HEAPF64[131642];
  $18 = HEAPF64[131643];
  $2_1 = HEAPU8[1053464];
  $19_1 = HEAPF64[131644];
  $5_1 = HEAPU8[1053466];
  $20_1 = HEAPF64[131646];
  $21_1 = HEAPF64[131647];
  $22 = HEAPF64[131648];
  $23_1 = HEAPF64[131649];
  $24_1 = HEAPF64[131651];
  $6_1 = HEAPU8[1053469];
  $7_1 = HEAPU8[1053467];
  $25_1 = HEAPF64[131655];
  $26_1 = HEAPF64[131656];
  $27_1 = HEAPF64[131657];
  $8_1 = HEAPU8[1053468];
  $28_1 = HEAPF64[131665];
  $29_1 = HEAPF64[131672];
  $9_1 = HEAPU8[1053473];
  $30_1 = HEAPF64[131650];
  $31_1 = HEAPF64[131671];
  $10_1 = HEAPU8[1053465];
  $11_1 = HEAPU8[1053478];
  $32_1 = HEAPF64[131658];
  $33_1 = HEAPF64[131667];
  $34_1 = HEAPF64[131652];
  $35_1 = HEAPF64[131653];
  $12_1 = HEAPU8[1053479];
  $36_1 = HEAPF64[131668];
  $37_1 = HEAPF64[131669];
  $38_1 = HEAPF64[131659];
  $39_1 = HEAPF64[131660];
  HEAPF64[391835] = HEAPF64[131661];
  HEAPF64[391834] = $39_1;
  HEAPF64[391833] = $38_1;
  HEAPF64[391831] = $37_1;
  HEAPF64[391830] = $36_1;
  HEAPF64[391829] = $12_1 >>> 0;
  HEAPF64[391828] = $35_1;
  HEAPF64[391827] = $34_1;
  HEAPF64[391826] = $33_1;
  HEAPF64[391825] = $32_1;
  HEAPF64[391824] = $11_1 >>> 0;
  HEAPF64[391823] = $10_1 >>> 0;
  HEAPF64[391822] = $31_1;
  HEAPF64[391821] = $30_1;
  HEAPF64[391820] = $9_1 >>> 0;
  HEAPF64[391819] = $29_1;
  HEAPF64[391818] = $28_1;
  HEAPF64[391817] = $8_1 >>> 0;
  HEAPF64[391816] = $27_1;
  HEAPF64[391815] = $26_1;
  HEAPF64[391814] = $25_1;
  HEAPF64[391813] = $7_1 >>> 0;
  HEAPF64[391812] = $6_1 >>> 0;
  HEAPF64[391811] = $24_1;
  HEAPF64[391810] = $23_1;
  HEAPF64[391809] = $22;
  HEAPF64[391808] = $21_1;
  HEAPF64[391807] = $20_1;
  HEAPF64[391806] = $5_1 >>> 0;
  HEAPF64[391805] = $19_1;
  HEAPF64[391804] = $2_1 >>> 0;
  HEAPF64[391803] = $18;
  HEAPF64[391802] = $17_1;
  HEAPF64[391801] = $16_1;
  HEAPF64[391800] = $15_1;
  HEAPF64[391799] = $14_1;
  HEAPF64[391798] = $13;
  HEAPF64[391797] = $4_1;
  HEAPF64[391796] = $3_1;
  HEAPF64[391832] = +($1_1 >>> 0) * 10.0 + +($0_1 >>> 0);
  $0_1 = HEAPU8[1053888];
  $1_1 = HEAPU8[1053889];
  $2_1 = HEAPU8[1053872];
  $5_1 = HEAPU8[1053874];
  $6_1 = HEAPU8[1053877];
  $7_1 = HEAPU8[1053875];
  $8_1 = HEAPU8[1053876];
  $9_1 = HEAPU8[1053881];
  $10_1 = HEAPU8[1053873];
  $11_1 = HEAPU8[1053886];
  $12_1 = HEAPU8[1053887];
  $3_1 = HEAPF64[131687];
  $4_1 = HEAPF64[131688];
  $13 = HEAPF64[131689];
  $14_1 = HEAPF64[131690];
  $15_1 = HEAPF64[131691];
  $16_1 = HEAPF64[131692];
  $17_1 = HEAPF64[131693];
  $18 = HEAPF64[131694];
  $19_1 = HEAPF64[131695];
  $20_1 = HEAPF64[131697];
  $21_1 = HEAPF64[131698];
  $22 = HEAPF64[131699];
  $23_1 = HEAPF64[131700];
  $24_1 = HEAPF64[131702];
  $25_1 = HEAPF64[131706];
  $26_1 = HEAPF64[131707];
  $27_1 = HEAPF64[131708];
  $28_1 = HEAPF64[131716];
  $29_1 = HEAPF64[131723];
  $30_1 = HEAPF64[131701];
  $31_1 = HEAPF64[131722];
  $32_1 = HEAPF64[131709];
  $33_1 = HEAPF64[131718];
  $34_1 = HEAPF64[131703];
  $35_1 = HEAPF64[131704];
  $36_1 = HEAPF64[131719];
  $37_1 = HEAPF64[131720];
  $38_1 = HEAPF64[131710];
  $39_1 = HEAPF64[131711];
  HEAPF64[391875] = HEAPF64[131712];
  HEAPF64[391874] = $39_1;
  HEAPF64[391873] = $38_1;
  HEAPF64[391871] = $37_1;
  HEAPF64[391870] = $36_1;
  HEAPF64[391868] = $35_1;
  HEAPF64[391867] = $34_1;
  HEAPF64[391866] = $33_1;
  HEAPF64[391865] = $32_1;
  HEAPF64[391862] = $31_1;
  HEAPF64[391861] = $30_1;
  HEAPF64[391859] = $29_1;
  HEAPF64[391858] = $28_1;
  HEAPF64[391856] = $27_1;
  HEAPF64[391855] = $26_1;
  HEAPF64[391854] = $25_1;
  HEAPF64[391851] = $24_1;
  HEAPF64[391850] = $23_1;
  HEAPF64[391849] = $22;
  HEAPF64[391848] = $21_1;
  HEAPF64[391847] = $20_1;
  HEAPF64[391845] = $19_1;
  HEAPF64[391843] = $18;
  HEAPF64[391842] = $17_1;
  HEAPF64[391841] = $16_1;
  HEAPF64[391840] = $15_1;
  HEAPF64[391839] = $14_1;
  HEAPF64[391838] = $13;
  HEAPF64[391837] = $4_1;
  HEAPF64[391836] = $3_1;
  HEAPF64[391869] = $12_1 >>> 0;
  HEAPF64[391864] = $11_1 >>> 0;
  HEAPF64[391863] = $10_1 >>> 0;
  HEAPF64[391860] = $9_1 >>> 0;
  HEAPF64[391857] = $8_1 >>> 0;
  HEAPF64[391853] = $7_1 >>> 0;
  HEAPF64[391852] = $6_1 >>> 0;
  HEAPF64[391846] = $5_1 >>> 0;
  HEAPF64[391844] = $2_1 >>> 0;
  HEAPF64[391872] = +($1_1 >>> 0) * 10.0 + +($0_1 >>> 0);
  $0_1 = -1536;
  while (1) {
   HEAPF64[$0_1 + 3136584 >> 3] = HEAPF64[$0_1 + 1055440 >> 3];
   HEAPF64[$0_1 + 3136592 >> 3] = HEAPF64[$0_1 + 1055448 >> 3];
   HEAPF64[$0_1 + 3136600 >> 3] = HEAPF64[$0_1 + 1055456 >> 3];
   HEAPF64[$0_1 + 3136608 >> 3] = HEAPF64[$0_1 + 1055464 >> 3];
   HEAPF64[$0_1 + 3136616 >> 3] = HEAPF64[$0_1 + 1055472 >> 3];
   HEAPF64[$0_1 + 3136624 >> 3] = HEAPF64[$0_1 + 1055480 >> 3];
   HEAPF64[$0_1 + 3136576 >> 3] = HEAPU8[$0_1 + 1055496 | 0];
   HEAPF64[$0_1 + 3136632 >> 3] = HEAPU8[$0_1 + 1055499 | 0];
   $0_1 = $0_1 - -64 | 0;
   if ($0_1) {
    continue
   }
   break;
  };
 }
 
 function $5($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0.0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0.0, $13 = 0.0, $14_1 = 0.0, $15_1 = 0, $16_1 = 0, $17_1 = 0.0, $18 = 0.0;
  $6_1 = global$0 - 80 | 0;
  global$0 = $6_1;
  $4_1 = Math_imul($0_1, 408);
  HEAP32[$4_1 + 1053456 >> 2] = 0;
  HEAP32[$4_1 + 1053460 >> 2] = 0;
  $2_1 = $4_1 + 1053088 | 0;
  block1 : {
   if (HEAPU8[$4_1 + 1053479 | 0] == 1) {
    HEAP32[$2_1 + 72 >> 2] = 0;
    HEAP32[$2_1 + 76 >> 2] = -1074790400;
    HEAP32[$2_1 + 64 >> 2] = 0;
    HEAP32[$2_1 + 68 >> 2] = 0;
    HEAP8[$2_1 + 376 | 0] = 20;
    HEAP16[$2_1 + 382 >> 1] = 0;
    HEAP32[$2_1 + 248 >> 2] = 0;
    HEAP32[$2_1 + 252 >> 2] = 0;
    break block1;
   }
   block3 : {
    if ($1_1) {
     HEAP32[$2_1 + 72 >> 2] = 0;
     HEAP32[$2_1 + 76 >> 2] = -1074790400;
     HEAP32[$2_1 + 64 >> 2] = 0;
     HEAP32[$2_1 + 68 >> 2] = 0;
     HEAP8[$2_1 + 376 | 0] = 15;
     HEAP16[$2_1 + 382 >> 1] = 0;
     HEAP32[$2_1 + 248 >> 2] = 0;
     HEAP32[$2_1 + 252 >> 2] = 0;
     $15_1 = HEAPU8[$2_1 + 394 | 0];
     break block3;
    }
    $3_1 = HEAPF64[$2_1 + 24 >> 3];
    $11_1 = HEAPF64[$2_1 + 32 >> 3];
    $7_1 = HEAPF64[$2_1 + 40 >> 3];
    $5_1 = Math_sqrt($3_1 * $3_1 + $11_1 * $11_1 + $7_1 * $7_1);
    $15_1 = HEAPU8[$2_1 + 394 | 0];
    $9_1 = ($15_1 | 0) == 1 ? 0.0 : 16.0;
    if ($5_1 > $9_1) {
     $5_1 = $9_1 / $5_1;
     HEAPF64[$2_1 + 40 >> 3] = $7_1 * $5_1;
     HEAPF64[$2_1 + 32 >> 3] = $11_1 * $5_1;
     HEAPF64[$2_1 + 24 >> 3] = $3_1 * $5_1;
    }
    HEAP32[$2_1 + 72 >> 2] = 0;
    HEAP32[$2_1 + 76 >> 2] = -1074790400;
    HEAP32[$2_1 + 64 >> 2] = 0;
    HEAP32[$2_1 + 68 >> 2] = 0;
    HEAP8[$2_1 + 376 | 0] = 16;
    HEAP16[$2_1 + 382 >> 1] = 0;
    HEAP32[$2_1 + 248 >> 2] = 0;
    HEAP32[$2_1 + 252 >> 2] = 0;
    $1_1 = HEAP32[264514];
    if ($1_1 >>> 0 < 64) {
     $4_1 = Math_imul($1_1, 80);
     HEAP32[$4_1 + 1058072 >> 2] = $0_1 ^ 1;
     HEAP32[$4_1 + 1058068 >> 2] = $0_1;
     HEAP32[$4_1 + 1058064 >> 2] = 26;
     $10_1 = HEAP32[$2_1 + 4 >> 2];
     HEAP32[$4_1 + 1058080 >> 2] = HEAP32[$2_1 >> 2];
     HEAP32[$4_1 + 1058084 >> 2] = $10_1;
     $10_1 = HEAP32[$2_1 + 12 >> 2];
     HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$2_1 + 8 >> 2];
     HEAP32[$4_1 + 1058092 >> 2] = $10_1;
     $10_1 = HEAP32[$2_1 + 20 >> 2];
     HEAP32[$4_1 + 1058096 >> 2] = HEAP32[$2_1 + 16 >> 2];
     HEAP32[$4_1 + 1058100 >> 2] = $10_1;
     HEAP32[$4_1 + 1058104 >> 2] = 0;
     HEAP32[$4_1 + 1058108 >> 2] = 0;
     HEAP32[$4_1 + 1058112 >> 2] = 0;
     HEAP32[$4_1 + 1058116 >> 2] = 0;
     HEAP32[$4_1 + 1058120 >> 2] = 0;
     HEAP32[$4_1 + 1058124 >> 2] = 0;
     HEAP32[$4_1 + 1058136 >> 2] = 0;
     HEAP32[$4_1 + 1058140 >> 2] = 1072693248;
     HEAP32[$4_1 + 1058128 >> 2] = 858993459;
     HEAP32[$4_1 + 1058132 >> 2] = 1071854387;
     HEAP32[264514] = $1_1 + 1;
     $1_1 = HEAP32[263903] + 1 | 0;
     HEAP32[$4_1 + 1058076 >> 2] = $1_1;
     HEAP32[263903] = $1_1;
    }
    if (HEAPU8[$2_1 + 398 | 0] != 1) {
     break block3
    }
    HEAP32[$2_1 + 64 >> 2] = 0;
    HEAP32[$2_1 + 68 >> 2] = 1076363264;
   }
   HEAP8[$2_1 + 398 | 0] = 0;
   HEAP8[$2_1 + 394 | 0] = 0;
   $3_1 = HEAPF64[$2_1 + 312 >> 3];
   $3_1 = $3_1 != $3_1 ? 14.0 : $3_1;
   HEAPF64[$2_1 + 312 >> 3] = $3_1 > 14.0 ? $3_1 : 14.0;
   $16_1 = $0_1 ^ 1;
   $4_1 = Math_imul($16_1, 408);
   $1_1 = $4_1 + 1053088 | 0;
   $10_1 = HEAPU8[$4_1 + 1053464 | 0];
   $3_1 = HEAPF64[$4_1 + 1053104 >> 3];
   $11_1 = HEAPF64[$4_1 + 1053088 >> 3];
   block7 : {
    if (($15_1 | 0) != 1) {
     $9_1 = HEAPF64[$2_1 >> 3];
     $7_1 = $11_1 - $9_1;
     $11_1 = HEAPF64[$2_1 + 8 >> 3];
     $5_1 = HEAPF64[$1_1 + 8 >> 3] - $11_1;
     $8_1 = $7_1 * $7_1 + $5_1 * $5_1;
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
    HEAP32[263934] = 0;
    HEAP32[263935] = 0;
    if (1 << $10_1 & 11812864 ? $10_1 >>> 0 <= 23 : 0) {
     break block1
    }
    $5_1 = HEAPF64[$2_1 + 16 >> 3];
    $3_1 = $3_1 - $5_1;
    $9_1 = HEAPF64[$2_1 >> 3];
    $7_1 = $11_1 - $9_1;
    $11_1 = HEAPF64[$2_1 + 8 >> 3];
   }
   $12_1 = 1.0;
   $8_1 = HEAPF64[$2_1 + 152 >> 3];
   $14_1 = -$8_1;
   $18 = $8_1 * $8_1;
   $8_1 = HEAPF64[$2_1 + 168 >> 3];
   $10_1 = Math_sqrt($18 + $8_1 * $8_1) < .2;
   $7_1 = $10_1 ? $7_1 : $14_1;
   $3_1 = $10_1 ? $3_1 : -$8_1;
   $10_1 = Math_sqrt($7_1 * $7_1 + $3_1 * $3_1) < .2;
   $7_1 = $10_1 ? 0.0 : $7_1;
   $3_1 = $10_1 ? 1.0 : $3_1;
   $8_1 = Math_sqrt($7_1 * $7_1 + $3_1 * $3_1);
   if ($8_1 > 1.0e-09) {
    $8_1 = 1.0 / $8_1;
    $12_1 = $3_1 * $8_1;
    $17_1 = $8_1 * 0.0;
    $13 = $7_1 * $8_1;
   }
   $10_1 = $4_1 + 1053216 | 0;
   $4_1 = $4_1 + 1053112 | 0;
   $7_1 = $9_1 + $13 * 12.5;
   $8_1 = $5_1 + $12_1 * 12.5;
   block10 : {
    if ($11_1 > 1500.0) {
     break block10
    }
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    HEAPF64[$6_1 + 56 >> 3] = $7_1;
    HEAPF64[$6_1 + 64 >> 3] = $11_1 + $17_1 * 12.5;
    $6($6_1 + 48 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 48 >> 2] != 1) {
     break block10
    }
    $3_1 = $11_1 + 0.0;
    HEAPF64[$6_1 + 64 >> 3] = $3_1;
    $8_1 = $5_1 + ($13 * .867423225594017 + $12_1 * .49757104789172696) * 12.5;
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    $7_1 = $9_1 + ($13 * .49757104789172696 - $12_1 * .867423225594017) * 12.5;
    HEAPF64[$6_1 + 56 >> 3] = $7_1;
    $6($6_1 + 40 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 40 >> 2] != 1) {
     break block10
    }
    HEAPF64[$6_1 + 64 >> 3] = $3_1;
    $8_1 = $5_1 + ($13 * .8632093666488737 + $12_1 * -.5048461045998576) * 12.5;
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    $7_1 = $9_1 + ($13 * -.5048461045998576 - $12_1 * .8632093666488737) * 12.5;
    HEAPF64[$6_1 + 56 >> 3] = $7_1;
    $6($6_1 + 32 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 32 >> 2] != 1) {
     break block10
    }
    HEAPF64[$6_1 + 64 >> 3] = $3_1;
    $8_1 = $5_1 + ($13 * -.008407247367149063 + $12_1 * -.999964658471342) * 12.5;
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    $7_1 = $9_1 + ($13 * -.999964658471342 + $12_1 * .008407247367149063) * 12.5;
    HEAPF64[$6_1 + 56 >> 3] = $7_1;
    $6($6_1 + 24 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 24 >> 2] != 1) {
     break block10
    }
    HEAPF64[$6_1 + 64 >> 3] = $3_1;
    $8_1 = $5_1 + ($13 * -.8715757724135882 + $12_1 * -.4902608213406994) * 12.5;
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    $7_1 = $9_1 + ($13 * -.4902608213406994 + $12_1 * .8715757724135882) * 12.5;
    HEAPF64[$6_1 + 56 >> 3] = $7_1;
    $6($6_1 + 16 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 16 >> 2] != 1) {
     break block10
    }
    HEAPF64[$6_1 + 64 >> 3] = $3_1;
    $8_1 = $5_1 + ($12_1 * .5120854772418407 - $13 * .858934493426592) * 12.5;
    HEAPF64[$6_1 + 72 >> 3] = $8_1;
    $7_1 = $9_1 + ($13 * .5120854772418407 + $12_1 * .858934493426592) * 12.5;
    HEAPF64[$6_1 + 56 >> 3] = $7_1;
    $6($6_1 + 8 | 0, $6_1 + 56 | 0, 1.0);
    if (HEAP32[$6_1 + 8 >> 2] != 1) {
     break block10
    }
    $7_1 = $9_1 + ($13 * .9998586363834151 - $12_1 * .0168139004843506) * 12.5;
    $8_1 = $5_1 + ($13 * .0168139004843506 + $12_1 * .9998586363834151) * 12.5;
   }
   $3_1 = $2($7_1, $8_1);
   $9_1 = $2($9_1, $5_1);
   HEAPF64[$1_1 + 16 >> 3] = $8_1;
   HEAPF64[$1_1 >> 3] = $7_1;
   HEAP32[$4_1 >> 2] = 0;
   HEAP32[$4_1 + 4 >> 2] = 0;
   HEAP32[$4_1 + 8 >> 2] = 0;
   HEAP32[$4_1 + 12 >> 2] = 0;
   HEAP32[$4_1 + 16 >> 2] = 0;
   HEAP32[$4_1 + 20 >> 2] = 0;
   HEAP8[$1_1 + 382 | 0] = 0;
   HEAP32[$10_1 >> 2] = 0;
   HEAP32[$10_1 + 4 >> 2] = 0;
   HEAP32[$10_1 + 8 >> 2] = 0;
   HEAP32[$10_1 + 12 >> 2] = 0;
   $5_1 = $11_1 != $11_1 ? $3_1 : $11_1;
   $14_1 = $3_1 != $3_1 ? $5_1 : $3_1;
   $11_1 = $11_1 - $9_1 < 3.0 ? $3_1 : $5_1 > $14_1 ? $5_1 : $14_1;
   HEAPF64[$1_1 + 8 >> 3] = $11_1;
   if ($11_1 - $2($7_1, $8_1) > 4.0) {
    HEAP8[$1_1 + 396 | 0] = 1
   }
   HEAP8[$1_1 + 383 | 0] = 0;
   HEAP32[$1_1 + 72 >> 2] = 0;
   HEAP32[$1_1 + 76 >> 2] = -1074790400;
   HEAP32[$1_1 + 64 >> 2] = 0;
   HEAP32[$1_1 + 68 >> 2] = 0;
   HEAP8[$1_1 + 376 | 0] = 1;
   HEAP32[$1_1 + 248 >> 2] = 0;
   HEAP32[$1_1 + 252 >> 2] = 0;
   HEAP32[$1_1 + 312 >> 2] = 0;
   HEAP32[$1_1 + 316 >> 2] = 1078460416;
   HEAP32[$1_1 + 112 >> 2] = 0;
   HEAP32[$1_1 + 116 >> 2] = 1076363264;
   $4_1 = HEAPF64[($0_1 << 3) + 1055616 >> 3] > 0.0 ? Math_imul($0_1, 24) + 1055632 | 0 : $2_1;
   $3_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$1_1 >> 3];
   $5_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$1_1 + 8 >> 3];
   $9_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$1_1 + 16 >> 3];
   $14_1 = Math_sqrt($3_1 * $3_1 + $5_1 * $5_1 + $9_1 * $9_1);
   if (!($14_1 < .4)) {
    $3_1 = $93($3_1, $9_1);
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
    $3_1 = $91($5_1 / $14_1);
    $5_1 = HEAPF64[$1_1 + 56 >> 3];
    HEAPF64[$1_1 + 56 >> 3] = $5_1 + ($3_1 - $5_1);
   }
   $4_1 = HEAPF64[($16_1 << 3) + 1055616 >> 3] > 0.0 ? Math_imul($16_1, 24) + 1055632 | 0 : $1_1;
   $3_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$2_1 >> 3];
   $5_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$2_1 + 8 >> 3];
   $9_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$2_1 + 16 >> 3];
   $14_1 = Math_sqrt($3_1 * $3_1 + $5_1 * $5_1 + $9_1 * $9_1);
   if (!($14_1 < .4)) {
    $3_1 = $93($3_1, $9_1);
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
    $3_1 = $91($5_1 / $14_1);
    $5_1 = HEAPF64[$2_1 + 56 >> 3];
    HEAPF64[$2_1 + 56 >> 3] = $5_1 + ($3_1 - $5_1);
   }
   $4_1 = HEAP32[264514];
   if ($4_1 >>> 0 >= 64) {
    break block1
   }
   $2_1 = Math_imul($4_1, 80);
   HEAP32[$2_1 + 1058136 >> 2] = 0;
   HEAP32[$2_1 + 1058140 >> 2] = 0;
   HEAPF64[$2_1 + 1058120 >> 3] = $12_1;
   HEAPF64[$2_1 + 1058112 >> 3] = $17_1;
   HEAPF64[$2_1 + 1058104 >> 3] = $13;
   HEAPF64[$2_1 + 1058096 >> 3] = $8_1;
   HEAPF64[$2_1 + 1058088 >> 3] = $11_1;
   HEAPF64[$2_1 + 1058080 >> 3] = $7_1;
   HEAP32[$2_1 + 1058072 >> 2] = $0_1;
   HEAP32[$2_1 + 1058068 >> 2] = $16_1;
   HEAP32[$2_1 + 1058064 >> 2] = 40;
   HEAP32[264514] = $4_1 + 1;
   $4_1 = HEAP32[263903] + 1 | 0;
   HEAP32[$2_1 + 1058076 >> 2] = $4_1;
   HEAP32[263903] = $4_1;
   HEAPF64[$2_1 + 1058128 >> 3] = ($15_1 | 0) == 1 ? 1.0 : 0.0;
  }
  global$0 = $6_1 + 80 | 0;
 }
 
 function $6($0_1, $1_1, $2_1) {
  var $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0.0, $6_1 = 0.0, $7_1 = 0, $8_1 = 0.0, $9_1 = 0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0, $17_1 = 0;
  block : {
   $9_1 = HEAP32[740932];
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
      if (!HEAPU8[$7_1 + 1055492 | 0]) {
       break block2
      }
      if (HEAPF64[$1_1 + 1058120 >> 3] < .5) {
       break block2
      }
      $6_1 = HEAPF64[$1_1 + 1058112 >> 3];
      if ($6_1 < $10_1) {
       break block2
      }
      $11_1 = HEAPF64[$1_1 + 1058104 >> 3];
      if ($11_1 + -30.0 > $10_1) {
       break block2
      }
      $5_1 = $14_1 - HEAPF64[$1_1 + 1058056 >> 3];
      $15_1 = $5_1;
      $8_1 = HEAPF64[$1_1 + 1058072 >> 3];
      $16_1 = $8_1;
      $4_1 = HEAPF64[$1_1 + 1058088 >> 3];
      $3_1 = -$4_1;
      $5_1 = $5_1 * $8_1;
      $8_1 = $13 - HEAPF64[$1_1 + 1058064 >> 3];
      $12_1 = HEAPF64[$1_1 + 1058080 >> 3];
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
      if (!(Math_sqrt($3_1 * $3_1 + $4_1 * $4_1) < $2_1 + (Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0) * -.45 + 1.25) * HEAPF64[$1_1 + 1058096 >> 3])) {
       break block2
      }
      $17_1 = 1;
      break block;
     }
     $1_1 = $1_1 + 72 | 0;
     $7_1 = $7_1 + 1 | 0;
     if (($7_1 | 0) != ($9_1 | 0)) {
      continue
     }
     break;
    };
    $7_1 = $9_1;
    break block;
   }
   $1(32, 32, 1048856);
   wasm2js_trap();
  }
  HEAP32[$0_1 + 4 >> 2] = $7_1;
  HEAP32[$0_1 >> 2] = $17_1;
 }
 
 function $7($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0, $9_1 = 0, $10_1 = 0.0, $11_1 = 0, $12_1 = 0.0, $13 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0, $17_1 = 0.0;
  $3_1 = $0_1 ^ 1;
  $9_1 = Math_imul($3_1, 408);
  $11_1 = HEAPF64[($3_1 << 3) + 1055616 >> 3] > 0.0 ? Math_imul($3_1, 24) + 1055632 | 0 : $9_1 + 1053088 | 0;
  $5_1 = HEAPF64[$11_1 + 8 >> 3];
  $4_1 = Math_imul($0_1, 408);
  $15_1 = HEAPF64[$4_1 + 1053096 >> 3];
  $13 = HEAPF64[$11_1 >> 3] - HEAPF64[$4_1 + 1053088 >> 3];
  $7_1 = $13 * $13;
  $14_1 = HEAPF64[$11_1 + 16 >> 3];
  $10_1 = HEAPF64[$4_1 + 1053104 >> 3];
  $3_1 = $4_1 + 1053088 | 0;
  $8_1 = HEAPU8[$9_1 + 1053464 | 0];
  block10 : {
   block8 : {
    block2 : {
     block : {
      if (HEAPU8[$4_1 + 1053475 | 0]) {
       break block
      }
      $4_1 = 0;
      $9_1 = HEAP32[$3_1 + 404 >> 2];
      if ($9_1 & 32) {
       $14_1 = 1.0;
       break block2;
      }
      if (!($9_1 & 64)) {
       break block
      }
      $14_1 = -1.0;
      break block2;
     }
     $5_1 = $5_1 - $15_1;
     $12_1 = $7_1 + $5_1 * $5_1;
     $5_1 = $14_1 - $10_1;
     $12_1 = Math_sqrt($12_1 + $5_1 * $5_1);
     $5_1 = $1_1 * $1_1 + $2_1 * $2_1;
     $6_1 = $5_1 < .1;
     block4 : {
      block3 : {
       if (!($2_1 > .35)) {
        break block3
       }
       if (!(Math_abs($1_1) * .7 < $2_1)) {
        break block3
       }
       $14_1 = 0.0;
       $4_1 = $6_1;
       switch ($8_1 - 14 | 0) {
       case 0:
       case 4:
        break block2;
       default:
        break block4;
       };
      }
      $14_1 = 0.0;
      if (!($5_1 < .1)) {
       $4_1 = $6_1;
       break block2;
      }
      if (!($12_1 > 5.0)) {
       $4_1 = $6_1;
       break block2;
      }
      $4_1 = 1;
      switch ($8_1 - 14 | 0) {
      case 0:
      case 4:
       break block2;
      default:
       break block4;
      };
     }
     HEAP8[$3_1 + 397 | 0] = 0;
     $9_1 = ($8_1 | 0) != 20;
     $16_1 = HEAPU8[$3_1 + 377 | 0];
     if (($8_1 | 0) == 20) {
      $4_1 = $6_1;
      break block8;
     }
     if (!($12_1 < 70.0)) {
      $4_1 = $6_1;
      break block8;
     }
     $4_1 = $6_1;
     if ($16_1 & 255) {
      break block8
     }
     $8($0_1);
     break block10;
    }
    $9_1 = 0;
    HEAP8[$3_1 + 397 | 0] = 0;
    $16_1 = HEAPU8[$3_1 + 377 | 0];
   }
   if (($16_1 & 255) == 3) {
    $8_1 = HEAP32[$3_1 + 20 >> 2];
    $16_1 = Math_imul($0_1, 24);
    $6_1 = $16_1;
    HEAP32[$6_1 + 1055648 >> 2] = HEAP32[$3_1 + 16 >> 2];
    HEAP32[$6_1 + 1055652 >> 2] = $8_1;
    $6_1 = HEAP32[$3_1 + 12 >> 2];
    $8_1 = $16_1;
    HEAP32[$8_1 + 1055640 >> 2] = HEAP32[$3_1 + 8 >> 2];
    HEAP32[$8_1 + 1055644 >> 2] = $6_1;
    $6_1 = $8_1;
    $8_1 = HEAP32[$3_1 + 4 >> 2];
    HEAP32[$6_1 + 1055632 >> 2] = HEAP32[$3_1 >> 2];
    HEAP32[$6_1 + 1055636 >> 2] = $8_1;
    $6_1 = $0_1 << 3;
    HEAP32[$6_1 + 1055616 >> 2] = 0;
    HEAP32[$6_1 + 1055620 >> 2] = 1078263808;
   }
   $10_1 = HEAPF64[$11_1 + 16 >> 3] - $10_1;
   $12_1 = $10_1 * $10_1;
   $5_1 = Math_sqrt($7_1 + $12_1);
   block13 : {
    if ($5_1 > .5) {
     $17_1 = $10_1 / $5_1;
     $5_1 = $13 / $5_1;
     break block13;
    }
    $5_1 = HEAPF64[$3_1 + 48 >> 3];
    $17_1 = $86($5_1);
    $5_1 = $90($5_1);
   }
   block15 : {
    if (!$9_1) {
     $7_1 = $4_1 ? 0.0 : $1_1;
     $2_1 = $4_1 ? -1.0 : $2_1;
     $10_1 = $7_1 * $5_1 + $2_1 * $17_1;
     $12_1 = $10_1 * $10_1;
     $13 = $2_1 * $5_1 - $7_1 * $17_1;
     $7_1 = $13 * $13;
     $2_1 = $14_1;
     break block15;
    }
    $2_1 = HEAPF64[$11_1 + 8 >> 3] - $15_1;
   }
   $1_1 = 1.0;
   $15_1 = 0.0;
   $5_1 = 0.0;
   $7_1 = Math_sqrt($7_1 + $2_1 * $2_1 + $12_1);
   if ($7_1 > 1.0e-09) {
    $7_1 = 1.0 / $7_1;
    $1_1 = $10_1 * $7_1;
    $15_1 = $13 * $7_1;
    $5_1 = $2_1 * $7_1;
   }
   HEAP32[$3_1 + 72 >> 2] = 0;
   HEAP32[$3_1 + 76 >> 2] = -1074790400;
   HEAP32[$3_1 + 64 >> 2] = 0;
   HEAP32[$3_1 + 68 >> 2] = 0;
   HEAP8[$3_1 + 376 | 0] = 10;
   HEAP16[$3_1 + 382 >> 1] = 0;
   HEAP32[$3_1 + 248 >> 2] = 0;
   HEAP32[$3_1 + 252 >> 2] = 0;
   HEAP32[$3_1 + 176 >> 2] = 0;
   HEAP32[$3_1 + 180 >> 2] = 1078919168;
   HEAPF64[$3_1 + 168 >> 3] = $1_1;
   HEAPF64[$3_1 + 160 >> 3] = $5_1;
   HEAPF64[$3_1 + 152 >> 3] = $15_1;
   HEAP8[$3_1 + 397 | 0] = $9_1;
   HEAPF64[$3_1 + 112 >> 3] = $9_1 ? 6.0 : 9.0;
   if ($14_1 > 0.0) {
    HEAP8[$3_1 + 396 | 0] = 1
   }
   $11_1 = HEAP32[264514];
   if ($11_1 >>> 0 > 63) {
    break block10
   }
   $4_1 = Math_imul($11_1, 80);
   HEAP32[$4_1 + 1058072 >> 2] = $0_1;
   HEAP32[$4_1 + 1058068 >> 2] = $0_1;
   HEAP32[$4_1 + 1058064 >> 2] = 19;
   $6_1 = HEAP32[$3_1 + 4 >> 2];
   HEAP32[$4_1 + 1058080 >> 2] = HEAP32[$3_1 >> 2];
   HEAP32[$4_1 + 1058084 >> 2] = $6_1;
   $8_1 = HEAP32[$3_1 + 12 >> 2];
   HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$3_1 + 8 >> 2];
   HEAP32[$4_1 + 1058092 >> 2] = $8_1;
   $6_1 = HEAP32[$3_1 + 20 >> 2];
   HEAP32[$4_1 + 1058096 >> 2] = HEAP32[$3_1 + 16 >> 2];
   HEAP32[$4_1 + 1058100 >> 2] = $6_1;
   HEAP32[$4_1 + 1058136 >> 2] = 0;
   HEAP32[$4_1 + 1058140 >> 2] = 0;
   HEAPF64[$4_1 + 1058128 >> 3] = $9_1 ? 2.0 : 1.0;
   HEAPF64[$4_1 + 1058120 >> 3] = $1_1;
   HEAPF64[$4_1 + 1058112 >> 3] = $5_1;
   HEAPF64[$4_1 + 1058104 >> 3] = $15_1;
   HEAP32[264514] = $11_1 + 1;
   $3_1 = HEAP32[263903] + 1 | 0;
   HEAP32[$4_1 + 1058076 >> 2] = $3_1;
   HEAP32[263903] = $3_1;
  }
 }
 
 function $8($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0.0, $7_1 = 0.0, $8_1 = 0.0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0.0, $13 = 0.0, $14_1 = 0.0, $15_1 = 0, $16_1 = 0, $17_1 = 0.0;
  $2_1 = Math_imul($0_1, 408);
  $1_1 = $2_1 + 1053088 | 0;
  $9_1 = $0_1 ^ 1;
  $15_1 = Math_imul($9_1, 24) + 1055632 | 0;
  $10_1 = Math_imul($9_1, 408) + 1053088 | 0;
  $16_1 = $9_1 << 3;
  $5_1 = HEAPF64[$16_1 + 1055616 >> 3] > 0.0 ? $15_1 : $10_1;
  $3_1 = HEAPF64[$5_1 >> 3] - HEAPF64[$2_1 + 1053088 >> 3];
  $6_1 = HEAPF64[$5_1 + 16 >> 3] - HEAPF64[$2_1 + 1053104 >> 3];
  $7_1 = Math_sqrt($3_1 * $3_1 + $6_1 * $6_1);
  block1 : {
   if ($7_1 > .5) {
    $12_1 = $6_1 / $7_1;
    $13 = $3_1 / $7_1;
    break block1;
   }
   $3_1 = HEAPF64[$1_1 + 48 >> 3];
   $12_1 = $86($3_1);
   $13 = $90($3_1);
  }
  $7_1 = $12_1 * 2.4 + HEAPF64[$10_1 + 16 >> 3];
  $6_1 = HEAPF64[$10_1 + 8 >> 3] + 0.0;
  $14_1 = $13 * 2.4 + HEAPF64[$10_1 >> 3];
  $5_1 = HEAP32[264514];
  if ($5_1 >>> 0 <= 63) {
   $2_1 = Math_imul($5_1, 80);
   HEAP32[$2_1 + 1058072 >> 2] = $9_1;
   HEAP32[$2_1 + 1058068 >> 2] = $0_1;
   HEAP32[$2_1 + 1058064 >> 2] = 20;
   $11_1 = HEAP32[$1_1 + 4 >> 2];
   HEAP32[$2_1 + 1058080 >> 2] = HEAP32[$1_1 >> 2];
   HEAP32[$2_1 + 1058084 >> 2] = $11_1;
   $11_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$2_1 + 1058088 >> 2] = HEAP32[$1_1 + 8 >> 2];
   HEAP32[$2_1 + 1058092 >> 2] = $11_1;
   $11_1 = HEAP32[$1_1 + 20 >> 2];
   HEAP32[$2_1 + 1058096 >> 2] = HEAP32[$1_1 + 16 >> 2];
   HEAP32[$2_1 + 1058100 >> 2] = $11_1;
   HEAP32[$2_1 + 1058128 >> 2] = 0;
   HEAP32[$2_1 + 1058132 >> 2] = 0;
   HEAPF64[$2_1 + 1058120 >> 3] = $12_1;
   HEAP32[$2_1 + 1058112 >> 2] = 0;
   HEAP32[$2_1 + 1058116 >> 2] = 0;
   HEAPF64[$2_1 + 1058104 >> 3] = $13;
   HEAP32[$2_1 + 1058136 >> 2] = 0;
   HEAP32[$2_1 + 1058140 >> 2] = 0;
   HEAP32[264514] = $5_1 + 1;
   $5_1 = HEAP32[263903] + 1 | 0;
   HEAP32[$2_1 + 1058076 >> 2] = $5_1;
   HEAP32[263903] = $5_1;
  }
  $2_1 = $16_1 + 1055616 | 0;
  HEAPF64[$1_1 + 16 >> 3] = $7_1;
  HEAPF64[$1_1 + 8 >> 3] = $6_1;
  HEAPF64[$1_1 >> 3] = $14_1;
  $3_1 = $2($14_1, $7_1);
  HEAP32[$1_1 + 24 >> 2] = 0;
  HEAP32[$1_1 + 28 >> 2] = 0;
  HEAP32[$1_1 + 32 >> 2] = 0;
  HEAP32[$1_1 + 36 >> 2] = 0;
  HEAP32[$1_1 + 40 >> 2] = 0;
  HEAP32[$1_1 + 44 >> 2] = 0;
  $4_1 = $6_1 != $6_1 ? $3_1 : $6_1;
  $3_1 = $3_1 != $3_1 ? $4_1 : $3_1;
  $3_1 = $3_1 < $4_1 ? $4_1 : $3_1;
  HEAPF64[$1_1 + 8 >> 3] = $3_1;
  if ($3_1 - $2(HEAPF64[$1_1 >> 3], HEAPF64[$1_1 + 16 >> 3]) > 4.0) {
   HEAP8[$1_1 + 396 | 0] = 1
  }
  HEAP8[$1_1 + 383 | 0] = 0;
  HEAP32[$1_1 + 72 >> 2] = 0;
  HEAP32[$1_1 + 76 >> 2] = -1074790400;
  HEAP32[$1_1 + 64 >> 2] = 0;
  HEAP32[$1_1 + 68 >> 2] = 0;
  HEAP8[$1_1 + 376 | 0] = 1;
  HEAP32[$1_1 + 248 >> 2] = 0;
  HEAP32[$1_1 + 252 >> 2] = 0;
  HEAP32[$1_1 + 264 >> 2] = 0;
  HEAP32[$1_1 + 268 >> 2] = 0;
  HEAP32[$1_1 + 112 >> 2] = 0;
  HEAP32[$1_1 + 116 >> 2] = 1076625408;
  $2_1 = HEAPF64[$2_1 >> 3] > 0.0 ? $15_1 : $10_1;
  $3_1 = HEAPF64[$2_1 >> 3] - HEAPF64[$1_1 >> 3];
  $4_1 = HEAPF64[$2_1 + 8 >> 3] - HEAPF64[$1_1 + 8 >> 3];
  $8_1 = HEAPF64[$2_1 + 16 >> 3] - HEAPF64[$1_1 + 16 >> 3];
  $17_1 = Math_sqrt($3_1 * $3_1 + $4_1 * $4_1 + $8_1 * $8_1);
  if (!($17_1 < .4)) {
   $3_1 = $93($3_1, $8_1);
   $8_1 = HEAPF64[$1_1 + 48 >> 3];
   $3_1 = $3_1 - $8_1;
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
   HEAPF64[$1_1 + 48 >> 3] = $8_1 + $3_1;
   $3_1 = $91($4_1 / $17_1);
   $4_1 = HEAPF64[$1_1 + 56 >> 3];
   HEAPF64[$1_1 + 56 >> 3] = $4_1 + ($3_1 - $4_1);
  }
  $2_1 = HEAP32[264514];
  if ($2_1 >>> 0 < 64) {
   $1_1 = Math_imul($2_1, 80);
   HEAP32[$1_1 + 1058136 >> 2] = 0;
   HEAP32[$1_1 + 1058140 >> 2] = 0;
   HEAP32[$1_1 + 1058128 >> 2] = 0;
   HEAP32[$1_1 + 1058132 >> 2] = 1073741824;
   HEAPF64[$1_1 + 1058120 >> 3] = $12_1;
   HEAP32[$1_1 + 1058112 >> 2] = 0;
   HEAP32[$1_1 + 1058116 >> 2] = 0;
   HEAPF64[$1_1 + 1058104 >> 3] = $13;
   HEAPF64[$1_1 + 1058096 >> 3] = $7_1;
   HEAPF64[$1_1 + 1058088 >> 3] = $6_1;
   HEAPF64[$1_1 + 1058080 >> 3] = $14_1;
   HEAP32[$1_1 + 1058072 >> 2] = $9_1;
   HEAP32[$1_1 + 1058068 >> 2] = $0_1;
   HEAP32[$1_1 + 1058064 >> 2] = 20;
   HEAP32[264514] = $2_1 + 1;
   $2_1 = HEAP32[263903] + 1 | 0;
   HEAP32[$1_1 + 1058076 >> 2] = $2_1;
   HEAP32[263903] = $2_1;
  }
 }
 
 function $9($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $1_1 = Math_imul($0_1, 408);
  HEAP8[$1_1 + 1053471 | 0] = 0;
  HEAP32[$1_1 + 1053160 >> 2] = 0;
  HEAP32[$1_1 + 1053164 >> 2] = -1074790400;
  HEAP32[$1_1 + 1053152 >> 2] = 0;
  HEAP32[$1_1 + 1053156 >> 2] = 0;
  HEAP8[$1_1 + 1053464 | 0] = 17;
  HEAP8[$1_1 + 1053470 | 0] = 0;
  HEAP32[$1_1 + 1053336 >> 2] = 0;
  HEAP32[$1_1 + 1053340 >> 2] = 0;
  HEAP8[$1_1 + 1053467 | 0] = 0;
  $3_1 = HEAP32[$1_1 + 1053092 >> 2];
  HEAP32[$1_1 + 1053272 >> 2] = HEAP32[$1_1 + 1053088 >> 2];
  HEAP32[$1_1 + 1053276 >> 2] = $3_1;
  $3_1 = HEAP32[$1_1 + 1053100 >> 2];
  HEAP32[$1_1 + 1053280 >> 2] = HEAP32[$1_1 + 1053096 >> 2];
  HEAP32[$1_1 + 1053284 >> 2] = $3_1;
  $3_1 = HEAP32[$1_1 + 1053108 >> 2];
  HEAP32[$1_1 + 1053288 >> 2] = HEAP32[$1_1 + 1053104 >> 2];
  HEAP32[$1_1 + 1053292 >> 2] = $3_1;
  $4_1 = HEAP32[264514];
  if ($4_1 >>> 0 < 64) {
   $2_1 = Math_imul($4_1, 80);
   $5_1 = $0_1 ^ 1;
   HEAP32[$2_1 + 1058072 >> 2] = $5_1;
   HEAP32[$2_1 + 1058068 >> 2] = $0_1;
   HEAP32[$2_1 + 1058064 >> 2] = 20;
   $1_1 = $1_1 + 1053088 | 0;
   $0_1 = HEAP32[$1_1 >> 2];
   $3_1 = HEAP32[$1_1 + 4 >> 2];
   HEAP32[$2_1 + 1058080 >> 2] = $0_1;
   HEAP32[$2_1 + 1058084 >> 2] = $3_1;
   $3_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$2_1 + 1058088 >> 2] = HEAP32[$1_1 + 8 >> 2];
   HEAP32[$2_1 + 1058092 >> 2] = $3_1;
   $3_1 = HEAP32[$1_1 + 20 >> 2];
   HEAP32[$2_1 + 1058096 >> 2] = HEAP32[$1_1 + 16 >> 2];
   HEAP32[$2_1 + 1058100 >> 2] = $3_1;
   $1_1 = HEAP32[263903] + 1 | 0;
   HEAP32[$2_1 + 1058076 >> 2] = $1_1;
   HEAP32[263903] = $1_1;
   $1_1 = Math_imul($5_1, 408);
   $0_1 = HEAP32[$1_1 + 1053240 >> 2];
   $3_1 = HEAP32[$1_1 + 1053244 >> 2];
   HEAP32[$2_1 + 1058104 >> 2] = $0_1;
   HEAP32[$2_1 + 1058108 >> 2] = $3_1;
   $3_1 = HEAP32[$1_1 + 1053252 >> 2];
   HEAP32[$2_1 + 1058112 >> 2] = HEAP32[$1_1 + 1053248 >> 2];
   HEAP32[$2_1 + 1058116 >> 2] = $3_1;
   $3_1 = HEAP32[$1_1 + 1053260 >> 2];
   HEAP32[$2_1 + 1058120 >> 2] = HEAP32[$1_1 + 1053256 >> 2];
   HEAP32[$2_1 + 1058124 >> 2] = $3_1;
   HEAP32[$2_1 + 1058136 >> 2] = 0;
   HEAP32[$2_1 + 1058140 >> 2] = 0;
   HEAP32[$2_1 + 1058128 >> 2] = 0;
   HEAP32[$2_1 + 1058132 >> 2] = 1072693248;
   HEAP32[264514] = $4_1 + 1;
  }
 }
 
 function $10($0_1) {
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
 
 function $11($0_1) {
  var $1_1 = 0;
  $1_1 = Math_imul($0_1, 408);
  $0_1 = $1_1 + 1053088 | 0;
  if (HEAPF64[$1_1 + 1053096 >> 3] - $2(HEAPF64[$1_1 + 1053088 >> 3], HEAPF64[$1_1 + 1053104 >> 3]) > 4.0) {
   HEAP8[$0_1 + 396 | 0] = 1
  }
  HEAP8[$0_1 + 383 | 0] = 0;
  HEAP32[$0_1 + 72 >> 2] = 0;
  HEAP32[$0_1 + 76 >> 2] = -1074790400;
  HEAP32[$0_1 + 64 >> 2] = 0;
  HEAP32[$0_1 + 68 >> 2] = 0;
  HEAP8[$0_1 + 376 | 0] = 1;
  HEAP32[$0_1 + 248 >> 2] = 0;
  HEAP32[$0_1 + 252 >> 2] = 0;
 }
 
 function $12($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0.0, $7_1 = 0.0;
  $3_1 = global$0 + -64 | 0;
  global$0 = $3_1;
  $5_1 = Math_imul($1_1, 408);
  $4_1 = HEAPF64[$5_1 + 1053352 >> 3];
  HEAP32[$3_1 + 32 >> 2] = 171798692;
  HEAP32[$3_1 + 36 >> 2] = 1072735191;
  HEAP32[$3_1 + 24 >> 2] = 171798692;
  HEAP32[$3_1 + 28 >> 2] = 1072735191;
  HEAP32[$3_1 + 16 >> 2] = 2061584302;
  HEAP32[$3_1 + 20 >> 2] = 1072934420;
  HEAP32[$3_1 + 8 >> 2] = -1374389535;
  HEAP32[$3_1 + 12 >> 2] = 1072357703;
  HEAP32[$3_1 >> 2] = -1030792151;
  HEAP32[$3_1 + 4 >> 2] = 1072965877;
  block2 : {
   block1 : {
    if ($0_1 >>> 0 <= 1) {
     $1_1 = Math_imul($0_1, 408);
     $6_1 = HEAPF64[(HEAPU8[$1_1 + 1053465 | 0] % 5 << 3) + $3_1 >> 3];
     HEAP32[$3_1 + 56 >> 2] = 515396076;
     HEAP32[$3_1 + 60 >> 2] = 1072819077;
     HEAP32[$3_1 + 48 >> 2] = 0;
     HEAP32[$3_1 + 52 >> 2] = 1072955392;
     HEAP32[$3_1 + 40 >> 2] = 0;
     HEAP32[$3_1 + 44 >> 2] = 1072693248;
     $0_1 = HEAPU8[$1_1 + 1053480 | 0];
     if ($0_1 >>> 0 >= 3) {
      break block1
     }
     $7_1 = HEAPF64[($3_1 + 40 | 0) + ($0_1 << 3) >> 3];
     HEAP32[$3_1 + 16 >> 2] = 1546188227;
     HEAP32[$3_1 + 20 >> 2] = 1072546447;
     HEAP32[$3_1 + 8 >> 2] = -1202590843;
     HEAP32[$3_1 + 12 >> 2] = 1072399646;
     HEAP32[$3_1 >> 2] = 0;
     HEAP32[$3_1 + 4 >> 2] = 1072693248;
     $0_1 = $5_1 + 1053088 | 0;
     $5_1 = HEAPU8[$0_1 + 392 | 0];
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
  $2_1 = $2_1 * (1.0 / ($4_1 * .35 + 1.0)) * ($6_1 * .6 * $7_1) * HEAPF64[($5_1 << 3) + $3_1 >> 3];
  $1_1 = $1_1 + 1053088 | 0;
  $4_1 = $2_1 * 1.35 + HEAPF64[$1_1 + 96 >> 3];
  $4_1 = $4_1 != $4_1 ? 1.0e3 : $4_1;
  HEAPF64[$1_1 + 96 >> 3] = $4_1 < 1.0e3 ? $4_1 : 1.0e3;
  HEAPF64[$0_1 + 80 >> 3] = HEAPF64[$0_1 + 80 >> 3] - $2_1;
  $4_1 = $2_1 * .5 + HEAPF64[$1_1 + 88 >> 3];
  $4_1 = $4_1 != $4_1 ? 1.0e3 : $4_1;
  HEAPF64[$1_1 + 88 >> 3] = $4_1 < 1.0e3 ? $4_1 : 1.0e3;
  $2_1 = $2_1 + HEAPF64[$0_1 + 96 >> 3];
  $2_1 = $2_1 != $2_1 ? 1.0e3 : $2_1;
  HEAPF64[$0_1 + 96 >> 3] = $2_1 < 1.0e3 ? $2_1 : 1.0e3;
  global$0 = $3_1 - -64 | 0;
 }
 
 function $14($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0.0, $7_1 = 0.0, $8_1 = 0;
  $2_1 = Math_imul($0_1, 408);
  $5_1 = HEAPF64[$2_1 + 1053088 >> 3];
  $6_1 = HEAPF64[$2_1 + 1053104 >> 3];
  $7_1 = $2($5_1, $6_1);
  HEAP32[$2_1 + 1053112 >> 2] = 0;
  HEAP32[$2_1 + 1053116 >> 2] = 0;
  HEAPF64[$2_1 + 1053096 >> 3] = $7_1;
  HEAP32[$2_1 + 1053120 >> 2] = 0;
  HEAP32[$2_1 + 1053124 >> 2] = 0;
  HEAP32[$2_1 + 1053128 >> 2] = 0;
  HEAP32[$2_1 + 1053132 >> 2] = 0;
  HEAP8[$2_1 + 1053484 | 0] = 0;
  HEAP8[$2_1 + 1053473 | 0] = 1;
  HEAP8[$2_1 + 1053474 | 0] = 0;
  $3_1 = $2_1 + 1053088 | 0;
  $2_1 = $3($5_1, $6_1) & 255;
  if ($2_1) {
   HEAP32[$3_1 + 280 >> 2] = 0;
   HEAP32[$3_1 + 284 >> 2] = 1072693248;
   $8_1 = ($2_1 | 0) == 1 ? 6 : ($2_1 | 0) == 2 ? 8 : 5;
  } else {
   $8_1 = 5
  }
  $4_1 = HEAP32[264514];
  if ($4_1 >>> 0 < 64) {
   $2_1 = Math_imul($4_1, 80);
   HEAP32[$2_1 + 1058136 >> 2] = 0;
   HEAP32[$2_1 + 1058140 >> 2] = 1072693248;
   HEAPF64[$2_1 + 1058128 >> 3] = $1_1;
   HEAP32[$2_1 + 1058120 >> 2] = 0;
   HEAP32[$2_1 + 1058124 >> 2] = 0;
   HEAP32[$2_1 + 1058112 >> 2] = 0;
   HEAP32[$2_1 + 1058116 >> 2] = -1074790400;
   HEAP32[$2_1 + 1058104 >> 2] = 0;
   HEAP32[$2_1 + 1058108 >> 2] = 0;
   HEAPF64[$2_1 + 1058096 >> 3] = $6_1;
   HEAPF64[$2_1 + 1058088 >> 3] = $7_1;
   HEAPF64[$2_1 + 1058080 >> 3] = $5_1;
   HEAP32[$2_1 + 1058072 >> 2] = $0_1;
   HEAP32[$2_1 + 1058068 >> 2] = $0_1 ^ 1;
   HEAP32[$2_1 + 1058064 >> 2] = $8_1;
   HEAP32[264514] = $4_1 + 1;
   $4_1 = HEAP32[263903] + 1 | 0;
   HEAP32[$2_1 + 1058076 >> 2] = $4_1;
   HEAP32[263903] = $4_1;
  }
  $2_1 = HEAPU8[$3_1 + 398 | 0];
  block3 : {
   if (!($1_1 > 1.6)) {
    break block3
   }
   if ($2_1 & 255) {
    break block3
   }
   $2_1 = 0;
   $3_1 = 0;
   HEAP32[$3_1 + 1055464 >> 2] = -1717986918;
   HEAP32[$3_1 + 1055468 >> 2] = 1069128089;
   HEAP32[0 + 1055456 >> 2] = 0;
   HEAP32[$3_1 + 1055460 >> 2] = 1075838976;
   HEAP32[0 + 1055448 >> 2] = -1717986918;
   HEAP32[$3_1 + 1055452 >> 2] = 1069128089;
  }
  $5($0_1, ($2_1 & 255) != 1);
 }
 
 function $15($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = Math_imul($0_1, 408);
  HEAP8[$3_1 + 1053471 | 0] = 0;
  HEAP32[$3_1 + 1053160 >> 2] = 0;
  HEAP32[$3_1 + 1053164 >> 2] = -1074790400;
  HEAP32[$3_1 + 1053152 >> 2] = 0;
  HEAP32[$3_1 + 1053156 >> 2] = 0;
  HEAP8[$3_1 + 1053464 | 0] = 22;
  HEAP8[$3_1 + 1053470 | 0] = 0;
  HEAP32[$3_1 + 1053336 >> 2] = 0;
  HEAP32[$3_1 + 1053340 >> 2] = 0;
  HEAP32[$3_1 + 1053192 >> 2] = 0;
  HEAP32[$3_1 + 1053196 >> 2] = 1082081280;
  HEAPF64[$3_1 + 1053128 >> 3] = HEAPF64[$2_1 + 16 >> 3] * 9.0;
  HEAPF64[$3_1 + 1053120 >> 3] = HEAPF64[$2_1 + 8 >> 3] * 9.0;
  HEAPF64[$3_1 + 1053112 >> 3] = HEAPF64[$2_1 >> 3] * 9.0;
  $4_1 = HEAP32[264514];
  if ($4_1 >>> 0 < 64) {
   $3_1 = Math_imul($4_1, 80);
   HEAP32[$3_1 + 1058072 >> 2] = $0_1;
   HEAP32[$3_1 + 1058068 >> 2] = $0_1 ^ 1;
   HEAP32[$3_1 + 1058064 >> 2] = 18;
   $0_1 = HEAP32[$1_1 + 4 >> 2];
   HEAP32[$3_1 + 1058080 >> 2] = HEAP32[$1_1 >> 2];
   HEAP32[$3_1 + 1058084 >> 2] = $0_1;
   $0_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$3_1 + 1058088 >> 2] = HEAP32[$1_1 + 8 >> 2];
   HEAP32[$3_1 + 1058092 >> 2] = $0_1;
   $0_1 = HEAP32[$1_1 + 20 >> 2];
   HEAP32[$3_1 + 1058096 >> 2] = HEAP32[$1_1 + 16 >> 2];
   HEAP32[$3_1 + 1058100 >> 2] = $0_1;
   $1_1 = $2_1;
   $2_1 = HEAP32[$1_1 >> 2];
   $0_1 = HEAP32[$1_1 + 4 >> 2];
   HEAP32[$3_1 + 1058104 >> 2] = $2_1;
   HEAP32[$3_1 + 1058108 >> 2] = $0_1;
   $0_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$3_1 + 1058112 >> 2] = HEAP32[$1_1 + 8 >> 2];
   HEAP32[$3_1 + 1058116 >> 2] = $0_1;
   $0_1 = HEAP32[$1_1 + 20 >> 2];
   HEAP32[$3_1 + 1058120 >> 2] = HEAP32[$1_1 + 16 >> 2];
   HEAP32[$3_1 + 1058124 >> 2] = $0_1;
   $2_1 = HEAP32[263903] + 1 | 0;
   HEAP32[$3_1 + 1058076 >> 2] = $2_1;
   HEAP32[263903] = $2_1;
   HEAP32[$3_1 + 1058136 >> 2] = 0;
   HEAP32[$3_1 + 1058140 >> 2] = 0;
   HEAP32[$3_1 + 1058128 >> 2] = 0;
   HEAP32[$3_1 + 1058132 >> 2] = 1072693248;
   HEAP32[264514] = $4_1 + 1;
  }
 }
 
 function $16($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7_1 = 0, $8_1 = 0.0;
  $4_1 = Math_imul($0_1, 408);
  HEAP32[$4_1 + 1053336 >> 2] = 0;
  HEAP32[$4_1 + 1053340 >> 2] = 0;
  HEAP32[$4_1 + 1053160 >> 2] = 0;
  HEAP32[$4_1 + 1053164 >> 2] = -1074790400;
  HEAP32[$4_1 + 1053152 >> 2] = 0;
  HEAP32[$4_1 + 1053156 >> 2] = 0;
  HEAP8[$4_1 + 1053471 | 0] = 0;
  HEAP8[$4_1 + 1053470 | 0] = 0;
  HEAP8[$4_1 + 1053464 | 0] = 12;
  HEAP32[$4_1 + 1053344 >> 2] = 0;
  HEAP32[$4_1 + 1053348 >> 2] = 1079558144;
  $7_1 = Math_imul($1_1, 408);
  $5_1 = $7_1;
  HEAP32[$5_1 + 1053336 >> 2] = 0;
  HEAP32[$5_1 + 1053340 >> 2] = 0;
  HEAP32[$5_1 + 1053160 >> 2] = 0;
  HEAP32[$5_1 + 1053164 >> 2] = -1074790400;
  HEAP32[$5_1 + 1053152 >> 2] = 0;
  HEAP32[$5_1 + 1053156 >> 2] = 0;
  HEAP8[$5_1 + 1053471 | 0] = 0;
  HEAP8[$5_1 + 1053470 | 0] = 0;
  HEAP8[$5_1 + 1053464 | 0] = 22;
  $6_1 = HEAPF64[$4_1 + 1053184 >> 3] + 120.0;
  $6_1 = $6_1 != $6_1 ? 1.0e3 : $6_1;
  HEAPF64[$4_1 + 1053184 >> 3] = $6_1 < 1.0e3 ? $6_1 : 1.0e3;
  $6_1 = HEAPF64[$3_1 >> 3];
  $8_1 = HEAPF64[$3_1 + 8 >> 3];
  HEAPF64[$5_1 + 1053128 >> 3] = HEAPF64[$3_1 + 16 >> 3] * -6.0;
  HEAPF64[$5_1 + 1053120 >> 3] = $8_1 * -6.0;
  HEAPF64[$5_1 + 1053112 >> 3] = $6_1 * -6.0;
  $7_1 = HEAP32[264514];
  if ($7_1 >>> 0 < 64) {
   $4_1 = Math_imul($7_1, 80);
   HEAP32[$4_1 + 1058072 >> 2] = $1_1;
   HEAP32[$4_1 + 1058068 >> 2] = $0_1;
   HEAP32[$4_1 + 1058064 >> 2] = 17;
   $5_1 = HEAP32[$2_1 + 4 >> 2];
   HEAP32[$4_1 + 1058080 >> 2] = HEAP32[$2_1 >> 2];
   HEAP32[$4_1 + 1058084 >> 2] = $5_1;
   $0_1 = HEAP32[$2_1 + 12 >> 2];
   HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$2_1 + 8 >> 2];
   HEAP32[$4_1 + 1058092 >> 2] = $0_1;
   $5_1 = HEAP32[$2_1 + 20 >> 2];
   HEAP32[$4_1 + 1058096 >> 2] = HEAP32[$2_1 + 16 >> 2];
   HEAP32[$4_1 + 1058100 >> 2] = $5_1;
   $2_1 = $3_1;
   $1_1 = HEAP32[$2_1 >> 2];
   $0_1 = HEAP32[$2_1 + 4 >> 2];
   HEAP32[$4_1 + 1058104 >> 2] = $1_1;
   HEAP32[$4_1 + 1058108 >> 2] = $0_1;
   $5_1 = HEAP32[$2_1 + 12 >> 2];
   HEAP32[$4_1 + 1058112 >> 2] = HEAP32[$2_1 + 8 >> 2];
   HEAP32[$4_1 + 1058116 >> 2] = $5_1;
   $0_1 = HEAP32[$2_1 + 20 >> 2];
   HEAP32[$4_1 + 1058120 >> 2] = HEAP32[$2_1 + 16 >> 2];
   HEAP32[$4_1 + 1058124 >> 2] = $0_1;
   $3_1 = HEAP32[263903] + 1 | 0;
   HEAP32[$4_1 + 1058076 >> 2] = $3_1;
   HEAP32[263903] = $3_1;
   HEAP32[$4_1 + 1058136 >> 2] = 0;
   HEAP32[$4_1 + 1058140 >> 2] = 0;
   HEAP32[$4_1 + 1058128 >> 2] = 0;
   HEAP32[$4_1 + 1058132 >> 2] = 1072693248;
   HEAP32[264514] = $7_1 + 1;
  }
  $5_1 = 0;
  HEAP32[$5_1 + 1055464 >> 2] = -343597384;
  HEAP32[$5_1 + 1055468 >> 2] = 1068415057;
  HEAP32[0 + 1055456 >> 2] = 0;
  HEAP32[$5_1 + 1055460 >> 2] = 1076887552;
  HEAP32[0 + 1055448 >> 2] = -343597384;
  HEAP32[$5_1 + 1055452 >> 2] = 1068415057;
 }
 
 function $17($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0.0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10_1 = 0.0, $11_1 = 0, $12_1 = 0.0, $13 = 0.0, $14_1 = 0, $15_1 = 0.0, $16_1 = 0.0, $17_1 = 0.0, $18 = 0.0, $19_1 = 0.0, $20_1 = 0.0, $21_1 = 0.0, $22 = 0, $23_1 = 0, $24_1 = 0.0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0.0;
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
           $11_1 = Math_imul($0_1, 408);
           $14_1 = $11_1 + 1053088 | 0;
           $6_1 = HEAPF64[($6_1 << 3) + 1055616 >> 3] > 0.0 ? Math_imul($6_1, 24) + 1055632 | 0 : Math_imul($6_1, 408) + 1053088 | 0;
           $10_1 = HEAPF64[$6_1 >> 3] - HEAPF64[$11_1 + 1053088 >> 3];
           $5_1 = HEAPF64[$6_1 + 16 >> 3] - HEAPF64[$11_1 + 1053104 >> 3];
           $7_1 = Math_sqrt($10_1 * $10_1 + $5_1 * $5_1);
           block3 : {
            if ($7_1 > .5) {
             $5_1 = $5_1 / $7_1;
             $7_1 = $10_1 / $7_1;
             break block3;
            }
            $10_1 = HEAPF64[$14_1 + 48 >> 3];
            $5_1 = $86($10_1);
            $7_1 = $90($10_1);
           }
           $10_1 = HEAPF64[$14_1 + 112 >> 3];
           $11_1 = Math_imul($1_1, 408);
           $24_1 = HEAPF64[$11_1 + 1053168 >> 3];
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
            $10_1 = HEAPF64[131967];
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
           $10_1 = HEAPF64[$11_1 + 1053096 >> 3];
           $8_1 = HEAPF64[$4_1 >> 3];
           $9_1 = HEAPF64[$4_1 + 8 >> 3];
           $12_1 = HEAPF64[$4_1 + 16 >> 3];
           $17_1 = Math_sqrt($8_1 * $8_1 + $9_1 * $9_1 + $12_1 * $12_1);
           block14 : {
            block13 : {
             switch (($2_1 & 255) - 1 | 0) {
             case 0:
              $5_1 = $5_1 * .02;
              $7_1 = $7_1 * .02;
              $18 = 1.0;
              break block14;
             case 1:
              $5_1 = $5_1 * .1;
              $7_1 = $7_1 * .1;
              $18 = -1.0;
              break block14;
             case 2:
              $13 = $5_1 * .25 - $7_1;
              $7_1 = $7_1 * .25 + $5_1;
              $5_1 = $13;
              break block14;
             case 3:
              break block13;
             default:
              break block14;
             };
            }
            $13 = $7_1 + $5_1 * .25;
            $7_1 = $7_1 * .25 - $5_1;
            $5_1 = $13;
           }
           $6_1 = $11_1 + 1053088 | 0;
           $16_1 = HEAPF64[$11_1 + 1053104 >> 3];
           $13 = HEAPF64[$11_1 + 1053088 >> 3];
           $19_1 = 1.0;
           $11_1 = $17_1 > .5;
           $5_1 = $11_1 ? $12_1 : $5_1;
           $9_1 = $11_1 ? $9_1 : $18;
           $7_1 = $11_1 ? $8_1 : $7_1;
           $8_1 = Math_sqrt($5_1 * $5_1 + ($9_1 * $9_1 + $7_1 * $7_1));
           if ($8_1 > 1.0e-09) {
            $15_1 = 1.0 / $8_1;
            $19_1 = $5_1 * $15_1;
            $21_1 = $9_1 * $15_1;
            $15_1 = $7_1 * $15_1;
           }
           $26_1 = $10_1 > 1500.0;
           $27_1 = !$26_1;
           HEAP8[$6_1 + 381 | 0] = $14_1;
           HEAPF64[$6_1 + 168 >> 3] = $19_1;
           HEAPF64[$6_1 + 160 >> 3] = $21_1;
           HEAPF64[$6_1 + 152 >> 3] = $15_1;
           $4_1 = 0;
           HEAP8[$6_1 + 384 | 0] = 0;
           HEAPF64[$6_1 + 200 >> 3] = $16_1;
           HEAPF64[$6_1 + 192 >> 3] = $10_1;
           HEAPF64[$6_1 + 184 >> 3] = $13;
           HEAP32[$6_1 + 288 >> 2] = 0;
           HEAP32[$6_1 + 292 >> 2] = 0;
           HEAP32[$6_1 + 120 >> 2] = 0;
           HEAP32[$6_1 + 124 >> 2] = -1070333952;
           HEAP32[$6_1 + 272 >> 2] = 0;
           HEAP32[$6_1 + 276 >> 2] = 0;
           HEAP8[$6_1 + 391 | 0] = $24_1 <= 0.0;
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
                     HEAP8[$6_1 + 380 | 0] = 0;
                     if ($3_1 & $27_1) {
                      break block20
                     }
                     break block21;
                    }
                    $11_1 = $10_1 > 1500.0;
                    if (!($11_1 | $3_1 ^ 1)) {
                     break block23
                    }
                    HEAP8[$6_1 + 380 | 0] = 2;
                    if (!($3_1 & $11_1)) {
                     break block24
                    }
                    $4_1 = 1;
                    $12_1 = 4.0;
                    $5_1 = Math_sqrt($13 * $13 + $16_1 * $16_1);
                    block26 : {
                     if (!($5_1 > 480.0)) {
                      $7_1 = $16_1;
                      $8_1 = $13;
                      if (!($5_1 < 140.0)) {
                       break block26
                      }
                     }
                     $7_1 = -300.0;
                     $8_1 = 0.0;
                     if ($5_1 < 1.0) {
                      break block26
                     }
                     $8_1 = $13 / $5_1 * 260.0;
                    }
                    $5_1 = $2($8_1, $7_1);
                    break block27;
                   }
                   $7_1 = 1500.0;
                   if ($3_1 & $10_1 > 1500.0) {
                    break block28
                   }
                  }
                  HEAP8[$6_1 + 380 | 0] = 0;
                  if (!($3_1 & $27_1)) {
                   break block21
                  }
                  $5_1 = 1.0;
                  $9_1 = 0.0;
                  $8_1 = 0.0;
                  $7_1 = $13 * -.0012;
                  $12_1 = Math_sqrt($7_1 * $7_1 + 1.0);
                  if ($12_1 > 1.0e-09) {
                   $5_1 = 1.0 / $12_1;
                   $9_1 = $5_1 * 0.0;
                   $8_1 = $7_1 * $5_1;
                  }
                  $7_1 = .86;
                  switch ($2_1 & 255) {
                  case 0:
                   break block30;
                  case 2:
                   break block32;
                  default:
                   break block31;
                  };
                 }
                 HEAP8[$6_1 + 380 | 0] = 1;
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
                 $7_1 = $16_1 + $19_1 * 10.0;
                 $5_1 = $2($8_1, $7_1);
                 break block27;
                }
                $5_1 = $10_1 + -70.0 - +((Math_imul($14_1, 40) & 248) >>> 0);
                $7_1 = $16_1 + $19_1 * 60.0;
                $8_1 = $13 + $15_1 * 60.0;
                $12_1 = 0.0;
                break block27;
               }
               HEAP8[$6_1 + 380 | 0] = 2;
               $4_1 = 1;
               $12_1 = 3.0;
               $5_1 = $13 + $15_1 * 700.0;
               $5_1 = $5_1 != $5_1 ? -900.0 : $5_1;
               $8_1 = Math_min($5_1 > -900.0 ? $5_1 : -900.0, 900.0);
               $5_1 = $2($8_1, 1500.0);
               break block27;
              }
              $5_1 = $16_1 + $19_1 * 900.0;
              $8_1 = $5_1;
              $7_1 = $5_1 * $5_1;
              $5_1 = $13 + $15_1 * 900.0;
              $7_1 = Math_sqrt($7_1 + $5_1 * $5_1);
              $7_1 = $7_1 != $7_1 ? 1.0 : $7_1;
              $7_1 = 2.0e3 / ($7_1 > 1.0 ? $7_1 : 1.0);
              $7_1 = $7_1 != $7_1 ? 1.0 : $7_1;
              $7_1 = $7_1 < 1.0 ? $7_1 : 1.0;
              $9_1 = $8_1 * $7_1;
              $8_1 = ($10_1 + $21_1 * 900.0) * $7_1;
              $20_1 = $5_1 * $7_1;
              $12_1 = 3.0;
              $17_1 = $21_1;
              break block37;
             }
             $17_1 = 0.0;
             $7_1 = 0.0;
             $8_1 = $15_1 * .3 + $13 * -.0009;
             $9_1 = Math_sqrt($8_1 * $8_1 + 2.5000000000000005e-03 + 1.0);
             if ($9_1 > 1.0e-09) {
              $5_1 = 1.0 / $9_1;
              $17_1 = $5_1 * .05;
              $7_1 = $8_1 * $5_1;
              $5_1 = -$5_1;
             } else {
              $5_1 = 1.0
             }
             HEAPF64[$6_1 + 168 >> 3] = $5_1;
             HEAPF64[$6_1 + 160 >> 3] = $17_1;
             HEAPF64[$6_1 + 152 >> 3] = $7_1;
             break block39;
            }
            $17_1 = $21_1;
            $7_1 = $15_1;
            if (!($19_1 * $5_1 + ($21_1 * $9_1 + $7_1 * $8_1) > -.4)) {
             break block39
            }
            $7_1 = .6;
           }
           $12_1 = 0.0;
           $17_1 = 0.0;
           $5_1 = $19_1 + ($5_1 - $19_1) * $7_1;
           $9_1 = $5_1 * $5_1;
           $5_1 = $15_1 + ($8_1 - $15_1) * $7_1;
           $7_1 = Math_sqrt($9_1 + ($21_1 * $21_1 + $5_1 * $5_1));
           if ($7_1 > 1.0e-09) {
            $7_1 = 1.0 / $7_1;
            $17_1 = $21_1 * $7_1;
            $12_1 = $5_1 * $7_1;
           }
           HEAPF64[$22 >> 3] = $12_1;
           $5_1 = $16_1 + 700.0;
           $5_1 = $5_1 != $5_1 ? 1080.0 : $5_1;
           $9_1 = Math_min($5_1 > 1080.0 ? $5_1 : 1080.0, 1750.0);
           $5_1 = $13 + $12_1 * 760.0;
           $5_1 = $5_1 != $5_1 ? -900.0 : $5_1;
           $20_1 = Math_min($5_1 > -900.0 ? $5_1 : -900.0, 900.0);
           $12_1 = 3.0;
           $8_1 = -120.0;
           break block37;
          }
          $1($6_1, 2, 1049040);
          wasm2js_trap();
         }
         $1($0_1, 2, 1049056);
         wasm2js_trap();
        }
        $5_1 = $13 * .55 + $7_1 * 240.0;
        $5_1 = $5_1 != $5_1 ? -420.0 : $5_1;
        $20_1 = Math_min($5_1 > -420.0 ? $5_1 : -420.0, 420.0);
        $12_1 = 4.0;
        $9_1 = 330.0;
        $8_1 = 0.0;
        if ($16_1 > 420.0) {
         break block37
        }
        $5_1 = $16_1 + -620.0;
        $5_1 = $5_1 != $5_1 ? -760.0 : $5_1;
        $9_1 = Math_min($5_1 > -760.0 ? $5_1 : -760.0, -230.0);
       }
       HEAPF64[$6_1 + 224 >> 3] = $9_1;
       HEAPF64[$6_1 + 216 >> 3] = $8_1;
       HEAPF64[$6_1 + 208 >> 3] = $20_1;
       $7_1 = 1.0;
       $8_1 = 0.0;
       $5_1 = 0.0;
       $18 = 1.0;
       $20_1 = $20_1 - $13;
       $9_1 = $9_1 - $16_1;
       $28_1 = Math_sqrt($20_1 * $20_1 + $9_1 * $9_1);
       if ($28_1 > 1.0e-09) {
        $5_1 = 1.0 / $28_1;
        $18 = $9_1 * $5_1;
        $5_1 = $20_1 * $5_1;
       }
       $9_1 = 0.0;
       $20_1 = Math_sqrt($17_1 * $17_1 + $5_1 * $5_1 + $18 * $18);
       if ($20_1 > 1.0e-09) {
        $8_1 = 1.0 / $20_1;
        $7_1 = $18 * $8_1;
        $9_1 = $17_1 * $8_1;
        $8_1 = $5_1 * $8_1;
       }
       HEAPF64[$6_1 + 168 >> 3] = $7_1;
       HEAPF64[$6_1 + 160 >> 3] = $9_1;
       HEAPF64[$6_1 + 152 >> 3] = $8_1;
       $4_1 = 1;
       break block43;
      }
      HEAPF64[$6_1 + 224 >> 3] = $7_1;
      HEAPF64[$6_1 + 216 >> 3] = $5_1;
      HEAPF64[$6_1 + 208 >> 3] = $8_1;
      $5_1 = $10_1 - $5_1;
      $7_1 = 122.0;
      block45 : {
       if ($5_1 > 3.0e4) {
        break block45
       }
       $7_1 = 80.0;
       if ($5_1 > 1.0e3) {
        break block45
       }
       $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
       $7_1 = Math_min($5_1 > 0.0 ? $5_1 : 0.0, 260.0) * .26 + 10.0;
      }
      HEAPF64[$6_1 + 232 >> 3] = $7_1;
      $5_1 = +HEAPU8[$6_1 + 380 | 0];
      break block47;
     }
     HEAPF64[$6_1 + 216 >> 3] = $5_1;
     HEAPF64[$6_1 + 224 >> 3] = $16_1 + $19_1 * 60.0;
     HEAPF64[$6_1 + 208 >> 3] = $13 + $15_1 * 60.0;
     $5_1 = $5_1 - $10_1;
     $7_1 = 120.0;
     block49 : {
      if ($5_1 > 3.0e4) {
       break block49
      }
      $7_1 = 84.0;
      if ($5_1 > 1.0e3) {
       break block49
      }
      $7_1 = $5_1 * .08 + 34.0;
     }
     HEAPF64[$6_1 + 232 >> 3] = $7_1;
     $5_1 = 1.0;
     break block47;
    }
    $12_1 = 0.0;
    $7_1 = $19_1;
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
    $9_1 = Math_sqrt(($3_1 ? 2.5000000000000005e-03 : .028900000000000006) + $8_1 * $8_1 + $7_1 * $7_1);
    block54 : {
     if (!($9_1 > 1.0e-09)) {
      $8_1 = 0.0;
      $9_1 = 0.0;
      $7_1 = 1.0;
      break block54;
     }
     $18 = 1.0 / $9_1;
     $9_1 = ($3_1 ? .05 : .17) * $18;
     $8_1 = $8_1 * $18;
     $7_1 = $7_1 * $18;
    }
    HEAPF64[$6_1 + 168 >> 3] = $7_1;
    HEAPF64[$6_1 + 160 >> 3] = $9_1;
    HEAPF64[$6_1 + 152 >> 3] = $8_1;
   }
   HEAPF64[$6_1 + 40 >> 3] = $7_1 * $5_1;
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
     HEAP8[$6_1 + 381 | 0] = $14_1 >>> 0 >= 2 ? 2 : $14_1;
     HEAPF64[$6_1 + 232 >> 3] = $5_1;
     break block56;
    }
    HEAP8[$6_1 + 381 | 0] = 3;
    HEAPF64[$6_1 + 232 >> 3] = $10_1 > 1500.0 ? 100.0 : 134.0;
   }
   $5_1 = 0.0;
  }
  HEAP8[$6_1 + 398 | 0] = 0;
  HEAP8[$6_1 + 394 | 0] = $4_1;
  HEAP8[$6_1 + 376 | 0] = 14;
  HEAP32[$6_1 + 72 >> 2] = 0;
  HEAP32[$6_1 + 76 >> 2] = -1074790400;
  HEAP32[$6_1 + 64 >> 2] = 0;
  HEAP32[$6_1 + 68 >> 2] = 0;
  HEAP16[$6_1 + 382 >> 1] = 0;
  HEAP32[$6_1 + 248 >> 2] = 0;
  HEAP32[$6_1 + 252 >> 2] = 0;
  block58 : {
   if ($4_1) {
    $7_1 = $12_1 * .1 + 3.0;
    break block58;
   }
   $7_1 = Math_min(+($14_1 >>> 0), 1.9);
  }
  block60 : {
   block62 : {
    block61 : {
     $11_1 = HEAP32[264514];
     if ($11_1 >>> 0 <= 63) {
      $6_1 = Math_imul($11_1, 80);
      HEAPF64[$6_1 + 1058096 >> 3] = $16_1;
      HEAPF64[$6_1 + 1058088 >> 3] = $10_1;
      HEAPF64[$6_1 + 1058080 >> 3] = $13;
      HEAP32[$6_1 + 1058072 >> 2] = $1_1;
      HEAP32[$6_1 + 1058068 >> 2] = $0_1;
      HEAP32[$6_1 + 1058064 >> 2] = 4;
      $2_1 = HEAP32[$22 + 4 >> 2];
      HEAP32[$6_1 + 1058104 >> 2] = HEAP32[$22 >> 2];
      HEAP32[$6_1 + 1058108 >> 2] = $2_1;
      $2_1 = HEAP32[$22 + 12 >> 2];
      HEAP32[$6_1 + 1058112 >> 2] = HEAP32[$22 + 8 >> 2];
      HEAP32[$6_1 + 1058116 >> 2] = $2_1;
      $2_1 = HEAP32[$22 + 20 >> 2];
      HEAP32[$6_1 + 1058120 >> 2] = HEAP32[$22 + 16 >> 2];
      HEAP32[$6_1 + 1058124 >> 2] = $2_1;
      HEAPF64[$6_1 + 1058136 >> 3] = $5_1;
      HEAPF64[$6_1 + 1058128 >> 3] = $7_1;
      $3_1 = $11_1 + 1 | 0;
      HEAP32[264514] = $3_1;
      $2_1 = HEAP32[263903];
      $4_1 = $2_1 + 1 | 0;
      HEAP32[$6_1 + 1058076 >> 2] = $4_1;
      HEAP32[263903] = $4_1;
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
    HEAPF64[$6_1 + 1058136 >> 3] = $5_1;
    HEAPF64[$6_1 + 1058128 >> 3] = $14_1 >>> 0;
    HEAPF64[$6_1 + 1058120 >> 3] = $19_1;
    HEAPF64[$6_1 + 1058112 >> 3] = $21_1;
    HEAPF64[$6_1 + 1058104 >> 3] = $15_1;
    HEAPF64[$6_1 + 1058096 >> 3] = $16_1;
    HEAPF64[$6_1 + 1058088 >> 3] = $10_1;
    HEAPF64[$6_1 + 1058080 >> 3] = $13;
    $14_1 = $2_1 + 2 | 0;
    HEAP32[$6_1 + 1058076 >> 2] = $14_1;
    HEAP32[$6_1 + 1058072 >> 2] = $1_1;
    HEAP32[$6_1 + 1058068 >> 2] = $0_1;
    HEAP32[$6_1 + 1058064 >> 2] = 25;
    HEAP32[263903] = $14_1;
    HEAP32[264514] = $11_1 + 2;
   }
   HEAP32[263872] = $0_1;
   HEAP32[263870] = 0;
   HEAP32[263871] = 0;
   HEAP32[263868] = 2;
  }
  global$0 = $23_1 + 32 | 0;
 }
 
 function $19($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0.0, $6_1 = 0, $7_1 = 0, $8_1 = 0.0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0.0, $13 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0;
  $9_1 = global$0 - 32 | 0;
  global$0 = $9_1;
  $2_1 = Math_imul($0_1, 408);
  $3_1 = HEAPF64[$2_1 + 1053104 >> 3];
  $4_1 = HEAPF64[$2_1 + 1053096 >> 3];
  $5_1 = HEAPF64[$2_1 + 1053088 >> 3];
  $10_1 = $0_1 ^ 1;
  $7_1 = $10_1 << 3;
  block1 : {
   if (!(HEAPF64[$7_1 + 1055616 >> 3] > 0.0)) {
    $0_1 = Math_imul($10_1, 408);
    $5_1 = HEAPF64[$0_1 + 1053088 >> 3] - $5_1;
    $4_1 = HEAPF64[$0_1 + 1053096 >> 3] - $4_1;
    $3_1 = HEAPF64[$0_1 + 1053104 >> 3] - $3_1;
    if ($1_1 < Math_sqrt($5_1 * $5_1 + $4_1 * $4_1 + $3_1 * $3_1)) {
     break block1
    }
    $0_1 = $0_1 + 1053088 | 0;
    if (HEAPF64[$0_1 + 112 >> 3] > 0.0) {
     break block1
    }
    $6_1 = 1;
    $2_1 = HEAPU8[$0_1 + 376 | 0];
    if ($2_1 >>> 0 > 23) {
     break block1
    }
    if (!(1 << $2_1 & 9699329)) {
     if (($2_1 | 0) != 11) {
      break block1
     }
     $6_1 = HEAPF64[$0_1 + 256 >> 3] < 10.0 ? 3 : 2;
     break block1;
    }
    $6_1 = 0;
    break block1;
   }
   $11_1 = Math_imul($10_1, 24);
   $14_1 = HEAPF64[$11_1 + 1055632 >> 3];
   $5_1 = $14_1 - $5_1;
   $8_1 = $5_1 * $5_1;
   $5_1 = HEAPF64[$11_1 + 1055640 >> 3];
   $4_1 = $5_1 - $4_1;
   $8_1 = $8_1 + $4_1 * $4_1;
   $4_1 = HEAPF64[$11_1 + 1055648 >> 3];
   $3_1 = $4_1 - $3_1;
   if (!(Math_sqrt($8_1 + $3_1 * $3_1) <= $1_1 + .6)) {
    break block1
   }
   $7_1 = $7_1 + 1055616 | 0;
   HEAP32[$7_1 >> 2] = 0;
   HEAP32[$7_1 + 4 >> 2] = 0;
   $12($10_1, $0_1, 44.0);
   $1_1 = 1.0;
   $3_1 = 0.0;
   $2_1 = $2_1 + 1053088 | 0;
   $6_1 = $11_1 + 1055632 | 0;
   $8_1 = HEAPF64[$2_1 >> 3] - HEAPF64[$6_1 >> 3];
   $12_1 = HEAPF64[$2_1 + 8 >> 3] - HEAPF64[$6_1 + 8 >> 3];
   $13 = HEAPF64[$2_1 + 16 >> 3] - HEAPF64[$6_1 + 16 >> 3];
   $15_1 = Math_sqrt($8_1 * $8_1 + $12_1 * $12_1 + $13 * $13);
   if ($15_1 > 1.0e-09) {
    $3_1 = 1.0 / $15_1;
    $1_1 = $13 * $3_1;
    $16_1 = $12_1 * $3_1;
    $3_1 = $8_1 * $3_1;
   }
   $6_1 = HEAP32[264514];
   if ($6_1 >>> 0 < 64) {
    $2_1 = Math_imul($6_1, 80);
    HEAP32[$2_1 + 1058136 >> 2] = 0;
    HEAP32[$2_1 + 1058140 >> 2] = 0;
    HEAP32[$2_1 + 1058128 >> 2] = 0;
    HEAP32[$2_1 + 1058132 >> 2] = 1072693248;
    HEAPF64[$2_1 + 1058120 >> 3] = $1_1;
    HEAPF64[$2_1 + 1058112 >> 3] = $16_1;
    HEAPF64[$2_1 + 1058104 >> 3] = $3_1;
    HEAPF64[$2_1 + 1058096 >> 3] = $4_1 + 0.0;
    HEAPF64[$2_1 + 1058088 >> 3] = $5_1 + 1.1;
    HEAPF64[$2_1 + 1058080 >> 3] = $14_1 + 0.0;
    HEAP32[$2_1 + 1058072 >> 2] = $0_1;
    HEAP32[$2_1 + 1058068 >> 2] = $10_1;
    HEAP32[$2_1 + 1058064 >> 2] = 33;
    HEAP32[264514] = $6_1 + 1;
    $6_1 = HEAP32[263903] + 1 | 0;
    HEAP32[$2_1 + 1058076 >> 2] = $6_1;
    HEAP32[263903] = $6_1;
   }
   $7_1 = 0;
   HEAP32[$7_1 + 1055464 >> 2] = -343597384;
   HEAP32[$7_1 + 1055468 >> 2] = 1068415057;
   HEAP32[0 + 1055456 >> 2] = 0;
   HEAP32[$7_1 + 1055460 >> 2] = 1075970048;
   HEAP32[0 + 1055448 >> 2] = -343597384;
   HEAP32[$7_1 + 1055452 >> 2] = 1068415057;
   $4_1 = Math_sqrt($3_1 * $3_1 + .0324 + $1_1 * $1_1);
   block6 : {
    if (!($4_1 > 1.0e-09)) {
     $1_1 = 1.0;
     $3_1 = 0.0;
     $4_1 = 0.0;
     break block6;
    }
    $5_1 = 1.0 / $4_1;
    $1_1 = $1_1 * $5_1;
    $3_1 = $3_1 * $5_1;
    $4_1 = $5_1 * .18;
   }
   HEAPF64[$9_1 + 24 >> 3] = $1_1;
   HEAPF64[$9_1 + 16 >> 3] = $4_1;
   HEAPF64[$9_1 + 8 >> 3] = $3_1;
   $6_1 = 0;
   $17($10_1, $0_1, 0, 1, $9_1 + 8 | 0);
  }
  global$0 = $9_1 + 32 | 0;
  return $6_1;
 }
 
 function $20($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0.0, $7_1 = 0.0, $8_1 = 0, $9_1 = 0, $10_1 = 0.0, $11_1 = 0, $12_1 = 0, $13 = 0.0, $14_1 = 0.0, $15_1 = 0, $16_1 = 0.0, $17_1 = 0.0, $18 = 0.0, $19_1 = 0, $20_1 = 0, $21_1 = 0.0, $22 = 0.0, $23_1 = 0, $24_1 = 0.0, $25_1 = 0, $26_1 = 0.0, $27_1 = 0.0, $28_1 = 0.0, $29_1 = 0, $30_1 = 0.0, $31_1 = 0, $32_1 = 0, $33_1 = 0.0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0.0, $38_1 = 0.0, $39_1 = 0.0, wasm2js_i32$0 = 0, wasm2js_f64$0 = 0.0;
  $11_1 = global$0 - 288 | 0;
  global$0 = $11_1;
  $23_1 = $0_1 ^ 1;
  $32_1 = Math_imul($23_1, 24) + 1055632 | 0;
  $19_1 = Math_imul($23_1, 408) + 1053088 | 0;
  $31_1 = $23_1 << 3;
  $12_1 = HEAPF64[$31_1 + 1055616 >> 3] > 0.0 ? $32_1 : $19_1;
  $16_1 = HEAPF64[$12_1 + 16 >> 3];
  $14_1 = HEAPF64[$12_1 + 8 >> 3];
  $9_1 = Math_imul($0_1, 408);
  $5_1 = HEAPF64[$9_1 + 1053152 >> 3];
  HEAPF64[$9_1 + 1053160 >> 3] = $5_1;
  HEAPF64[$9_1 + 1053152 >> 3] = $2_1 + $5_1;
  $5_1 = HEAPF64[$9_1 + 1053096 >> 3];
  $3_1 = $9_1 + 1053088 | 0;
  $15_1 = HEAPU8[$9_1 + 1053464 | 0];
  $13 = HEAPF64[$9_1 + 1053200 >> 3];
  if ($13 > 0.0) {
   HEAPF64[$3_1 + 112 >> 3] = $13 - $2_1
  }
  $17_1 = HEAPF64[$12_1 >> 3];
  $13 = HEAPF64[$9_1 + 1053088 >> 3];
  $7_1 = HEAPF64[$9_1 + 1053104 >> 3];
  $12_1 = HEAP32[$9_1 + 1053492 >> 2];
  $20_1 = HEAP32[$9_1 + 1053488 >> 2];
  HEAPF64[$3_1 + 272 >> 3] = $2_1 + HEAPF64[$3_1 + 272 >> 3];
  $6_1 = HEAPF64[$3_1 + 280 >> 3] + $2_1 * -.0016;
  $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
  HEAPF64[$3_1 + 280 >> 3] = $6_1 > 0.0 ? $6_1 : 0.0;
  $6_1 = $2_1 * (($15_1 | 0) == 11 ? 0.0 : 2.0) + HEAPF64[$3_1 + 104 >> 3];
  $6_1 = $6_1 != $6_1 ? 1.0e3 : $6_1;
  HEAPF64[$3_1 + 104 >> 3] = $6_1 < 1.0e3 ? $6_1 : 1.0e3;
  $6_1 = HEAPF64[$3_1 + 88 >> 3] + $2_1 * (($15_1 | 0) == 1 ? 2.3 : .7) * (HEAPU8[$3_1 + 392 | 0] ? 1.5 : 1.0);
  $6_1 = $6_1 != $6_1 ? 1.0e3 : $6_1;
  HEAPF64[$3_1 + 88 >> 3] = $6_1 < 1.0e3 ? $6_1 : 1.0e3;
  block1 : {
   if (!($5_1 < 1.0)) {
    break block1
   }
   if (!($5_1 > -2.0)) {
    break block1
   }
   if (!($13 * $13 + $7_1 * $7_1 < 1.0e4)) {
    break block1
   }
   $6_1 = Math_abs($7_1);
   $10_1 = Math_abs($13);
   $10_1 = $10_1 != $10_1 ? $6_1 : $10_1;
   $6_1 = $6_1 != $6_1 ? $10_1 : $6_1;
   block3 : {
    if (!(($6_1 < $10_1 ? $10_1 : $6_1) < 1150.0)) {
     $6_1 = $0(1063184, 65536, 256, 14.0e3, $13, $7_1);
     break block3;
    }
    $6_1 = $0(1325328, 409600, 640, 1200.0, $13, $7_1);
   }
   if (!($6_1 < 0.0)) {
    break block1
   }
   $6_1 = HEAPF64[$3_1 + 280 >> 3];
   $6_1 = $6_1 != $6_1 ? .35 : $6_1;
   HEAPF64[$3_1 + 280 >> 3] = $6_1 > .35 ? $6_1 : .35;
  }
  $6_1 = 0.0;
  $34_1 = $12_1 & 8;
  HEAPF64[$3_1 + 256 >> 3] = $34_1 ? $2_1 + HEAPF64[$3_1 + 256 >> 3] : 0.0;
  if ($12_1 & 4) {
   $6_1 = $2_1 + HEAPF64[$3_1 + 328 >> 3];
   $4_1 = $6_1 > 15.0;
  }
  $9_1 = $20_1 ^ -1;
  HEAPF64[$3_1 + 328 >> 3] = $6_1;
  block6 : {
   if (($15_1 - 13 & 255) >>> 0 <= 1) {
    break block6
   }
   if (!(HEAPF64[$3_1 + 272 >> 3] > 90.0)) {
    break block6
   }
   HEAP32[$3_1 + 264 >> 2] = 0;
   HEAP32[$3_1 + 268 >> 2] = 0;
  }
  $9_1 = $9_1 & $12_1;
  $8_1 = HEAPU8[$3_1 + 377 | 0];
  if (!$8_1) {
   $6_1 = HEAPF64[$3_1 + 80 >> 3];
   $6_1 = $6_1 != $6_1 ? 1.0e3 : $6_1;
   HEAPF64[$3_1 + 80 >> 3] = $6_1 < 1.0e3 ? $6_1 : 1.0e3;
  }
  $25_1 = $12_1 ^ -1;
  $35_1 = $9_1 & 1;
  if ($35_1) {
   HEAP8[$3_1 + 382 | 0] = 1;
   HEAP32[$3_1 + 128 >> 2] = -755914244;
   HEAP32[$3_1 + 132 >> 2] = 1062232653;
  }
  $5_1 = $14_1 - $5_1;
  $13 = $17_1 - $13;
  $20_1 = $20_1 & $25_1;
  $36_1 = $12_1 & 1;
  block9 : {
   if (!$36_1) {
    break block9
   }
   $6_1 = HEAPF64[$3_1 + 128 >> 3];
   if (!($6_1 > 0.0)) {
    break block9
   }
   HEAPF64[$3_1 + 128 >> 3] = $2_1 + $6_1;
  }
  $6_1 = $5_1 * $5_1;
  $13 = $13 * $13;
  $5_1 = $16_1 - $7_1;
  $25_1 = $12_1 << 8;
  if ($20_1 & 1) {
   HEAPF64[$3_1 + 128 >> 3] = -HEAPF64[$3_1 + 128 >> 3]
  }
  $13 = $13 + $6_1;
  $5_1 = $5_1 * $5_1;
  $29_1 = $12_1 >> 24;
  $25_1 = $25_1 >> 24;
  if ($9_1 & 2) {
   HEAP32[$3_1 + 136 >> 2] = -755914244;
   HEAP32[$3_1 + 140 >> 2] = 1062232653;
  }
  $5_1 = $13 + $5_1;
  $13 = +($29_1 | 0);
  $7_1 = +($25_1 | 0);
  $25_1 = $12_1 & 2;
  block12 : {
   if (!$25_1) {
    break block12
   }
   $6_1 = HEAPF64[$3_1 + 136 >> 3];
   if (!($6_1 > 0.0)) {
    break block12
   }
   HEAPF64[$3_1 + 136 >> 3] = $2_1 + $6_1;
  }
  $6_1 = Math_sqrt($5_1);
  $31_1 = $31_1 + 1055616 | 0;
  $13 = $13 / 127.0;
  $7_1 = $7_1 / 127.0;
  block98 : {
   block31 : {
    block391 : {
     block55 : {
      block51 : {
       block63 : {
        block61 : {
         block78 : {
          block77 : {
           block181 : {
            block81 : {
             block86 : {
              block91 : {
               block95 : {
                block103 : {
                 block105 : {
                  block108 : {
                   block116 : {
                    block113 : {
                     block112 : {
                      block124 : {
                       block125 : {
                        block123 : {
                         block126 : {
                          block140 : {
                           block146 : {
                            block148 : {
                             block150 : {
                              block154 : {
                               block155 : {
                                block188 : {
                                 block218 : {
                                  block221 : {
                                   block222 : {
                                    block231 : {
                                     block236 : {
                                      block241 : {
                                       block237 : {
                                        block232 : {
                                         block149 : {
                                          block145 : {
                                           block122 : {
                                            block102 : {
                                             block62 : {
                                              block33 : {
                                               block32 : {
                                                block34 : {
                                                 block28 : {
                                                  block27 : {
                                                   block93 : {
                                                    block94 : {
                                                     block25 : {
                                                      block24 : {
                                                       block92 : {
                                                        block22 : {
                                                         block21 : {
                                                          block87 : {
                                                           block80 : {
                                                            block18 : {
                                                             block73 : {
                                                              block72 : {
                                                               block16 : {
                                                                block68 : {
                                                                 block67 : {
                                                                  block30 : {
                                                                   switch ($15_1 | 0) {
                                                                   case 0:
                                                                    $9_1 = HEAPF64[$31_1 >> 3] > 0.0 ? $32_1 : $19_1;
                                                                    $2_1 = HEAPF64[$9_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                                    $5_1 = HEAPF64[$9_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                                    $13 = HEAPF64[$9_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                                    $7_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $13 * $13);
                                                                    if (!($7_1 < .4)) {
                                                                     $2_1 = $93($2_1, $13);
                                                                     $13 = HEAPF64[$3_1 + 48 >> 3];
                                                                     $2_1 = $2_1 - $13;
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
                                                                     HEAPF64[$3_1 + 48 >> 3] = $13 + $2_1 * .2;
                                                                     $2_1 = $91($5_1 / $7_1);
                                                                     $5_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                     HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .2;
                                                                    }
                                                                    HEAP32[$3_1 + 40 >> 2] = 0;
                                                                    HEAP32[$3_1 + 44 >> 2] = 0;
                                                                    HEAP32[$3_1 + 32 >> 2] = 0;
                                                                    HEAP32[$3_1 + 36 >> 2] = 0;
                                                                    HEAP32[$3_1 + 24 >> 2] = 0;
                                                                    HEAP32[$3_1 + 28 >> 2] = 0;
                                                                    break block31;
                                                                   case 1:
                                                                    $15_1 = HEAPF64[$31_1 >> 3] > 0.0 ? $32_1 : $19_1;
                                                                    $33_1 = HEAPF64[$3_1 >> 3];
                                                                    $16_1 = HEAPF64[$15_1 >> 3] - $33_1;
                                                                    $18 = $16_1 * $16_1;
                                                                    $10_1 = HEAPF64[$3_1 + 8 >> 3];
                                                                    $14_1 = HEAPF64[$15_1 + 8 >> 3] - $10_1;
                                                                    $24_1 = HEAPF64[$3_1 + 16 >> 3];
                                                                    $2_1 = HEAPF64[$15_1 + 16 >> 3] - $24_1;
                                                                    $5_1 = $2_1 * $2_1;
                                                                    $17_1 = Math_sqrt($18 + $14_1 * $14_1 + $5_1);
                                                                    if (!($17_1 < .4)) {
                                                                     $2_1 = $93($16_1, $2_1);
                                                                     $5_1 = HEAPF64[$3_1 + 48 >> 3];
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
                                                                     HEAPF64[$3_1 + 48 >> 3] = $5_1 + $2_1 * .25;
                                                                     $2_1 = $91($14_1 / $17_1);
                                                                     $5_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                     HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .25;
                                                                     $2_1 = HEAPF64[$15_1 + 16 >> 3] - $24_1;
                                                                     $5_1 = $2_1 * $2_1;
                                                                    }
                                                                    $22 = Math_sqrt($18 + $5_1);
                                                                    block42 : {
                                                                     if ($22 > .5) {
                                                                      $14_1 = $2_1 / $22;
                                                                      $17_1 = $16_1 / $22;
                                                                      break block42;
                                                                     }
                                                                     $2_1 = HEAPF64[$3_1 + 48 >> 3];
                                                                     $14_1 = $86($2_1);
                                                                     $17_1 = $90($2_1);
                                                                    }
                                                                    $2_1 = HEAPF64[$15_1 + 8 >> 3];
                                                                    $16_1 = HEAPF64[$19_1 + 8 >> 3];
                                                                    HEAP32[$11_1 + 224 >> 2] = 0;
                                                                    HEAP32[$11_1 + 228 >> 2] = 1076363264;
                                                                    HEAP32[$11_1 + 216 >> 2] = -1717986918;
                                                                    HEAP32[$11_1 + 220 >> 2] = 1076861337;
                                                                    HEAP32[$11_1 + 208 >> 2] = -1717986918;
                                                                    HEAP32[$11_1 + 212 >> 2] = 1076599193;
                                                                    HEAP32[$11_1 + 200 >> 2] = -858993459;
                                                                    HEAP32[$11_1 + 204 >> 2] = 1076415692;
                                                                    HEAP32[$11_1 + 192 >> 2] = 858993459;
                                                                    HEAP32[$11_1 + 196 >> 2] = 1076704051;
                                                                    $27_1 = $2_1 - $10_1;
                                                                    $5_1 = Math_sqrt($5_1 + ($18 + $27_1 * $27_1));
                                                                    $2_1 = HEAPF64[($11_1 + 192 | 0) + (HEAPU8[$3_1 + 377 | 0] % 5 << 3) >> 3] * (HEAPU8[$3_1 + 392 | 0] ? 1.15 : 1.0);
                                                                    $21_1 = $2_1;
                                                                    block43 : {
                                                                     if (!($13 > .3)) {
                                                                      break block43
                                                                     }
                                                                     $21_1 = $2_1;
                                                                     if (!($5_1 > 45.0)) {
                                                                      break block43
                                                                     }
                                                                     $18 = $2_1 + $2_1;
                                                                     $21_1 = ($5_1 + -400.0) / 3600.0;
                                                                     $21_1 = $21_1 != $21_1 ? 0.0 : $21_1;
                                                                     $21_1 = Math_min($21_1 > 0.0 ? $21_1 : 0.0, 1.0);
                                                                     $21_1 = $5_1 * ($21_1 * $21_1 * (3.0 - ($21_1 + $21_1)) * 3.4 + .75);
                                                                     $21_1 = $21_1 != $21_1 ? $18 : $21_1;
                                                                     $18 = $18 != $18 ? $21_1 : $18;
                                                                     $21_1 = $18 < $21_1 ? $21_1 : $18;
                                                                    }
                                                                    $18 = $21_1;
                                                                    $28_1 = -$14_1;
                                                                    $15_1 = HEAP32[$3_1 + 404 >> 2];
                                                                    $21_1 = $15_1 & 32 ? 1.0 : $15_1 & 64 ? -1.0 : 0.0;
                                                                    block47 : {
                                                                     block46 : {
                                                                      block45 : {
                                                                       block44 : {
                                                                        if (!$4_1) {
                                                                         break block44
                                                                        }
                                                                        $26_1 = HEAPF64[$3_1 + 88 >> 3];
                                                                        if (!($26_1 > 12.0)) {
                                                                         break block44
                                                                        }
                                                                        if ($7_1 * $7_1 + $13 * $13 > .09) {
                                                                         break block45
                                                                        }
                                                                        if ($21_1 != 0.0) {
                                                                         break block45
                                                                        }
                                                                       }
                                                                       $35_1 = 0;
                                                                       if ($5_1 > 45.0) {
                                                                        break block46
                                                                       }
                                                                       $26_1 = $2_1;
                                                                       break block47;
                                                                      }
                                                                      HEAPF64[$3_1 + 88 >> 3] = $26_1 + $1_1 * -4.4 * 60.0;
                                                                      $26_1 = $2_1 * 2.7;
                                                                      $18 = $18 != $18 ? $26_1 : $18;
                                                                      $15_1 = $26_1 != $26_1;
                                                                      $30_1 = $15_1 ? $18 : $26_1;
                                                                      $18 = $18 > $30_1 ? $18 : $30_1;
                                                                      $30_1 = $5_1 * 1.1 + $2_1;
                                                                      $26_1 = $15_1 ? $30_1 : $26_1;
                                                                      $30_1 = $30_1 != $30_1 ? $26_1 : $30_1;
                                                                      $35_1 = 1;
                                                                      $26_1 = $26_1 < $30_1 ? $26_1 : $30_1;
                                                                      break block47;
                                                                     }
                                                                     $26_1 = $2_1 + $2_1;
                                                                    }
                                                                    $29_1 = $10_1 > 4.0e4;
                                                                    $4_1 = $10_1 > 1500.0;
                                                                    $8_1 = $16_1 > 4.0e4;
                                                                    $36_1 = $16_1 > 1500.0;
                                                                    $15_1 = $5_1 < 2.4 & $13 > 0.0;
                                                                    $30_1 = $13 * $18;
                                                                    $26_1 = $7_1 * $26_1;
                                                                    $38_1 = $17_1 * $30_1 - $14_1 * $26_1;
                                                                    $37_1 = $7_1 * $2_1;
                                                                    $28_1 = $37_1 * $28_1;
                                                                    $26_1 = $17_1 * $26_1 + $14_1 * $30_1;
                                                                    $17_1 = $17_1 * $37_1;
                                                                    $14_1 = $2($33_1, $24_1);
                                                                    $24_1 = HEAPF64[$3_1 + 8 >> 3];
                                                                    $25_1 = 0;
                                                                    block48 : {
                                                                     if ($10_1 > 1500.0) {
                                                                      break block48
                                                                     }
                                                                     if ($16_1 > 1500.0) {
                                                                      break block48
                                                                     }
                                                                     $25_1 = $16_1 - $2(HEAPF64[$19_1 >> 3], HEAPF64[$19_1 + 16 >> 3]) < 2.5;
                                                                    }
                                                                    $29_1 = $29_1 ? 2 : $4_1;
                                                                    $4_1 = $8_1 ? 2 : $36_1;
                                                                    $33_1 = $15_1 ? $28_1 : $38_1;
                                                                    $17_1 = $15_1 ? $17_1 : $26_1;
                                                                    $16_1 = $24_1 - $14_1;
                                                                    if (!HEAPU8[$3_1 + 387 | 0]) {
                                                                     if ($21_1 == 0.0) {
                                                                      HEAP32[$3_1 + 368 >> 2] = 0;
                                                                      HEAP32[$3_1 + 372 >> 2] = 0;
                                                                      if (!($13 > .2)) {
                                                                       break block51
                                                                      }
                                                                      if (!($5_1 > 2.4)) {
                                                                       break block51
                                                                      }
                                                                      if (!($27_1 > 1.2)) {
                                                                       if (!($27_1 < -1.2)) {
                                                                        break block51
                                                                       }
                                                                       if (!($16_1 > .05)) {
                                                                        break block51
                                                                       }
                                                                      }
                                                                      block54 : {
                                                                       block53 : {
                                                                        if (($4_1 | 0) != ($29_1 | 0)) {
                                                                         break block53
                                                                        }
                                                                        if ($5_1 > 200.0) {
                                                                         break block53
                                                                        }
                                                                        $2_1 = $18 != $18 ? 24.0 : $18;
                                                                        $10_1 = $2_1 > 24.0 ? $2_1 : 24.0;
                                                                        $2_1 = -$10_1;
                                                                        $5_1 = $22 != $22 ? 3.0 : $22;
                                                                        $5_1 = $27_1 / ($5_1 > 3.0 ? $5_1 : 3.0) * $18 * 1.1;
                                                                        $5_1 = $5_1 != $5_1 ? $2_1 : $5_1;
                                                                        $2_1 = $13 * Math_min($2_1 < $5_1 ? $5_1 : $2_1, $10_1);
                                                                        break block54;
                                                                       }
                                                                       $2_1 = ($5_1 + -400.0) / 3600.0;
                                                                       $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                                                       $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                                                                       $2_1 = $27_1 * ($2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 3.0 + 1.15);
                                                                      }
                                                                      if (!($27_1 > 1.2)) {
                                                                       break block55
                                                                      }
                                                                      HEAP8[$3_1 + 396 | 0] = 1;
                                                                      break block55;
                                                                     }
                                                                     $10_1 = $1_1 * 60.0 + HEAPF64[$3_1 + 368 >> 3];
                                                                     HEAPF64[$3_1 + 368 >> 3] = $10_1;
                                                                     $22 = 3.0;
                                                                     block56 : {
                                                                      if ($35_1) {
                                                                       break block56
                                                                      }
                                                                      if (!($21_1 < 0.0)) {
                                                                       $5_1 = ($10_1 + -30.0) / 70.0;
                                                                       $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
                                                                       $5_1 = Math_min($5_1 > 0.0 ? $5_1 : 0.0, 1.0);
                                                                       $22 = $5_1 * $5_1 * (3.0 - ($5_1 + $5_1)) * 1.65 + 1.35;
                                                                       break block56;
                                                                      }
                                                                      $5_1 = ($10_1 + -24.0) / 66.0;
                                                                      $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
                                                                      $5_1 = Math_min($5_1 > 0.0 ? $5_1 : 0.0, 1.0);
                                                                      $22 = $5_1 * $5_1 * (3.0 - ($5_1 + $5_1)) * 1.2 + 2.0;
                                                                     }
                                                                     $2_1 = $21_1 * ($2_1 * $22);
                                                                     if (!($21_1 > 0.0)) {
                                                                      break block55
                                                                     }
                                                                     HEAP8[$3_1 + 396 | 0] = 1;
                                                                     break block55;
                                                                    }
                                                                    $15_1 = $25_1 & $16_1 < 14.0;
                                                                    if (!$15_1) {
                                                                     block59 : {
                                                                      if (($4_1 | 0) != ($29_1 | 0)) {
                                                                       break block59
                                                                      }
                                                                      if ($5_1 > 200.0) {
                                                                       break block59
                                                                      }
                                                                      if (!($5_1 < 60.0)) {
                                                                       $2_1 = $27_1 * 2.6;
                                                                       $2_1 = $2_1 != $2_1 ? -34.0 : $2_1;
                                                                       $2_1 = Math_min($2_1 > -34.0 ? $2_1 : -34.0, 34.0);
                                                                       break block61;
                                                                      }
                                                                      $2_1 = $27_1 * 1.5;
                                                                      $2_1 = $2_1 != $2_1 ? -17.0 : $2_1;
                                                                      $2_1 = Math_min($2_1 > -17.0 ? $2_1 : -17.0, 17.0);
                                                                      break block61;
                                                                     }
                                                                     $2_1 = 0.0;
                                                                     if (!($13 > .2)) {
                                                                      break block61
                                                                     }
                                                                     $2_1 = ($5_1 + -400.0) / 3600.0;
                                                                     $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                                                     $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                                                                     $2_1 = $27_1 * ($2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 3.0 + 1.15);
                                                                     break block61;
                                                                    }
                                                                    $5_1 = 0.0;
                                                                    if ($16_1 > .05) {
                                                                     break block62
                                                                    }
                                                                    break block63;
                                                                   case 2:
                                                                   case 5:
                                                                    $16_1 = 9.0;
                                                                    $9_1 = HEAPF64[$31_1 >> 3] > 0.0 ? $32_1 : $19_1;
                                                                    $21_1 = HEAPF64[$3_1 >> 3];
                                                                    $14_1 = HEAPF64[$9_1 >> 3] - $21_1;
                                                                    $6_1 = $14_1 * $14_1;
                                                                    $17_1 = HEAPF64[$3_1 + 8 >> 3];
                                                                    $13 = HEAPF64[$9_1 + 8 >> 3] - $17_1;
                                                                    $18 = HEAPF64[$3_1 + 16 >> 3];
                                                                    $7_1 = HEAPF64[$9_1 + 16 >> 3] - $18;
                                                                    $5_1 = Math_sqrt($6_1 + $13 * $13 + $7_1 * $7_1);
                                                                    if (!($5_1 < .4)) {
                                                                     $2_1 = $93($14_1, $7_1);
                                                                     $7_1 = HEAPF64[$3_1 + 48 >> 3];
                                                                     $2_1 = $2_1 - $7_1;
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
                                                                     HEAPF64[$3_1 + 48 >> 3] = $7_1 + $2_1 * .6;
                                                                     $2_1 = $91($13 / $5_1);
                                                                     $5_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                     HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .6;
                                                                     $13 = HEAPF64[$9_1 + 8 >> 3] - $17_1;
                                                                     $7_1 = HEAPF64[$9_1 + 16 >> 3] - $18;
                                                                     $5_1 = Math_sqrt($6_1 + $13 * $13 + $7_1 * $7_1);
                                                                    }
                                                                    $2_1 = ($5_1 + -250.0) / 2250.0;
                                                                    $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                                                    $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                                                                    $27_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
                                                                    $2_1 = $5_1 * 9.0 * $27_1;
                                                                    if (($15_1 | 0) == 5) {
                                                                     break block67
                                                                    }
                                                                    $16_1 = 7.0;
                                                                    $2_1 = $2_1 != $2_1 ? 60.0 : $2_1;
                                                                    $24_1 = $2_1 > 60.0 ? $2_1 : 60.0;
                                                                    break block68;
                                                                   case 4:
                                                                    $12_1 = HEAPF64[$31_1 >> 3] > 0.0 ? $32_1 : $19_1;
                                                                    $5_1 = HEAPF64[$12_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                                    $10_1 = HEAPF64[$12_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                                    $16_1 = HEAPF64[$12_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                                    $14_1 = Math_sqrt($5_1 * $5_1 + $10_1 * $10_1 + $16_1 * $16_1);
                                                                    if (!($14_1 < .4)) {
                                                                     $22 = $93($5_1, $16_1);
                                                                     $16_1 = HEAPF64[$3_1 + 48 >> 3];
                                                                     $5_1 = $22 - $16_1;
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
                                                                     HEAPF64[$3_1 + 48 >> 3] = $16_1 + $5_1 * .4;
                                                                     $5_1 = $91($10_1 / $14_1);
                                                                     $10_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                     HEAPF64[$3_1 + 56 >> 3] = $10_1 + ($5_1 - $10_1) * .4;
                                                                    }
                                                                    HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .86;
                                                                    HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .86;
                                                                    HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .86;
                                                                    $5_1 = $2_1 + HEAPF64[$3_1 + 120 >> 3];
                                                                    HEAPF64[$3_1 + 120 >> 3] = $5_1;
                                                                    if ($7_1 * $7_1 + $13 * $13 < .16) {
                                                                     break block72
                                                                    }
                                                                    HEAP32[$3_1 + 336 >> 2] = 0;
                                                                    HEAP32[$3_1 + 340 >> 2] = 0;
                                                                    HEAP8[$3_1 + 379 | 0] = Math_abs($13) >= Math_abs($7_1) ? ($13 > 0.0 ? 1 : 2) : $7_1 < 0.0 ? 3 : 4;
                                                                    break block73;
                                                                   case 7:
                                                                    $9_1 = HEAPF64[$31_1 >> 3] > 0.0 ? $32_1 : $19_1;
                                                                    $6_1 = HEAPF64[$3_1 >> 3];
                                                                    $2_1 = HEAPF64[$9_1 >> 3] - $6_1;
                                                                    $10_1 = HEAPF64[$3_1 + 8 >> 3];
                                                                    $5_1 = HEAPF64[$9_1 + 8 >> 3] - $10_1;
                                                                    $16_1 = HEAPF64[$3_1 + 16 >> 3];
                                                                    $13 = HEAPF64[$9_1 + 16 >> 3] - $16_1;
                                                                    $7_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $13 * $13);
                                                                    if (!($7_1 < .4)) {
                                                                     $2_1 = $93($2_1, $13);
                                                                     $13 = HEAPF64[$3_1 + 48 >> 3];
                                                                     $2_1 = $2_1 - $13;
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
                                                                     HEAPF64[$3_1 + 48 >> 3] = $13 + $2_1 * .5;
                                                                     $2_1 = $91($5_1 / $7_1);
                                                                     $5_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                     HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .5;
                                                                    }
                                                                    HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .9;
                                                                    HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .9;
                                                                    HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .9;
                                                                    if (!(HEAPF64[$3_1 + 72 >> 3] < 6.0)) {
                                                                     break block77
                                                                    }
                                                                    $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                                    if (!($2_1 >= 6.0)) {
                                                                     break block78
                                                                    }
                                                                    $21($11_1 + 192 | 0, $0_1);
                                                                    $2_1 = 0.0;
                                                                    $5_1 = 0.0;
                                                                    $13 = 1.0;
                                                                    $7_1 = HEAPF64[$11_1 + 192 >> 3];
                                                                    $14_1 = HEAPF64[$11_1 + 200 >> 3];
                                                                    $17_1 = HEAPF64[$11_1 + 208 >> 3];
                                                                    $18 = Math_sqrt($7_1 * $7_1 + $14_1 * $14_1 + $17_1 * $17_1);
                                                                    if ($18 > 1.0e-09) {
                                                                     $2_1 = 1.0 / $18;
                                                                     $13 = $17_1 * $2_1;
                                                                     $5_1 = $14_1 * $2_1;
                                                                     $2_1 = $7_1 * $2_1;
                                                                    }
                                                                    $18 = HEAPF64[$11_1 + 216 >> 3];
                                                                    $9_1 = HEAPU8[$3_1 + 390 | 0];
                                                                    $8_1 = $11_1 + 192 | 0;
                                                                    $12_1 = $0_1 ^ 1;
                                                                    $12_1 = HEAPF64[($12_1 << 3) + 1055616 >> 3] > 0.0 ? Math_imul($12_1, 24) + 1055632 | 0 : Math_imul($12_1, 408) + 1053088 | 0;
                                                                    $4_1 = Math_imul($0_1, 408);
                                                                    $7_1 = HEAPF64[$12_1 >> 3] - HEAPF64[$4_1 + 1053088 >> 3];
                                                                    $22 = HEAPF64[$12_1 + 16 >> 3] - HEAPF64[$4_1 + 1053104 >> 3];
                                                                    $14_1 = Math_sqrt($7_1 * $7_1 + $22 * $22);
                                                                    block10 : {
                                                                     if ($14_1 > .5) {
                                                                      $22 = $22 / $14_1;
                                                                      $7_1 = $7_1 / $14_1;
                                                                      break block10;
                                                                     }
                                                                     $7_1 = HEAPF64[($4_1 + 1053088 | 0) + 48 >> 3];
                                                                     $22 = $86($7_1);
                                                                     $7_1 = $90($7_1);
                                                                    }
                                                                    HEAPF64[$8_1 + 40 >> 3] = $7_1;
                                                                    HEAP32[$8_1 + 32 >> 2] = 0;
                                                                    HEAP32[$8_1 + 36 >> 2] = 0;
                                                                    HEAPF64[$8_1 + 16 >> 3] = $22;
                                                                    HEAP32[$8_1 + 8 >> 2] = 0;
                                                                    HEAP32[$8_1 + 12 >> 2] = 0;
                                                                    HEAPF64[$8_1 >> 3] = $7_1;
                                                                    HEAPF64[$8_1 + 24 >> 3] = -$22;
                                                                    $12_1 = HEAP32[263861];
                                                                    $12_1 = $12_1 << 13 ^ $12_1;
                                                                    $12_1 = $12_1 >>> 17 ^ $12_1;
                                                                    $12_1 = $12_1 << 5 ^ $12_1;
                                                                    $15_1 = $12_1 << 13 ^ $12_1;
                                                                    $15_1 = $15_1 >>> 17 ^ $15_1;
                                                                    $15_1 = $15_1 << 5 ^ $15_1;
                                                                    HEAP32[263861] = $15_1;
                                                                    $14_1 = $9_1 ? -1.0 : 1.0;
                                                                    $7_1 = $14_1 * .25;
                                                                    $21_1 = HEAPF64[$11_1 + 232 >> 3];
                                                                    $16_1 = $13 * 1.1 + $7_1 * $21_1 + ($16_1 + 0.0);
                                                                    $24_1 = HEAPF64[$11_1 + 224 >> 3];
                                                                    $10_1 = $5_1 * 1.1 + $7_1 * $24_1 + ($10_1 + 1.45);
                                                                    $27_1 = HEAPF64[$11_1 + 216 >> 3];
                                                                    $17_1 = $2_1 * 1.1 + $27_1 * $7_1 + ($6_1 + 0.0);
                                                                    $25_1 = HEAPU8[$3_1 + 377 | 0];
                                                                    if (HEAPU8[1053960]) {
                                                                     break block80
                                                                    }
                                                                    $9_1 = 1053904;
                                                                    break block81;
                                                                   case 8:
                                                                    $12_1 = HEAPF64[$31_1 >> 3] > 0.0 ? $32_1 : $19_1;
                                                                    $5_1 = HEAPF64[$12_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                                    $10_1 = $5_1 * $5_1;
                                                                    $16_1 = HEAPF64[$3_1 + 8 >> 3];
                                                                    $6_1 = HEAPF64[$12_1 + 8 >> 3] - $16_1;
                                                                    $14_1 = HEAPF64[$3_1 + 16 >> 3];
                                                                    $2_1 = HEAPF64[$12_1 + 16 >> 3] - $14_1;
                                                                    $17_1 = Math_sqrt($10_1 + $6_1 * $6_1 + $2_1 * $2_1);
                                                                    if (!($17_1 < .4)) {
                                                                     $2_1 = $93($5_1, $2_1);
                                                                     $18 = HEAPF64[$3_1 + 48 >> 3];
                                                                     $2_1 = $2_1 - $18;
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
                                                                     HEAPF64[$3_1 + 48 >> 3] = $18 + $2_1 * .35;
                                                                     $2_1 = $91($6_1 / $17_1);
                                                                     $6_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                     HEAPF64[$3_1 + 56 >> 3] = $6_1 + ($2_1 - $6_1) * .35;
                                                                    }
                                                                    HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .86;
                                                                    HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .86;
                                                                    HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .86;
                                                                    $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                                    block85 : {
                                                                     if (!(HEAPF64[$3_1 + 72 >> 3] < 1.0)) {
                                                                      break block85
                                                                     }
                                                                     if (!($2_1 >= 1.0)) {
                                                                      break block85
                                                                     }
                                                                     $20_1 = HEAP32[264514];
                                                                     if ($20_1 >>> 0 > 63) {
                                                                      break block85
                                                                     }
                                                                     $15_1 = Math_imul($20_1, 80);
                                                                     HEAP32[$15_1 + 1058072 >> 2] = $23_1;
                                                                     HEAP32[$15_1 + 1058068 >> 2] = $0_1;
                                                                     HEAP32[$15_1 + 1058064 >> 2] = 21;
                                                                     $8_1 = HEAP32[$3_1 + 4 >> 2];
                                                                     $4_1 = $15_1;
                                                                     HEAP32[$4_1 + 1058080 >> 2] = HEAP32[$3_1 >> 2];
                                                                     HEAP32[$4_1 + 1058084 >> 2] = $8_1;
                                                                     $8_1 = $4_1;
                                                                     $4_1 = HEAP32[$3_1 + 12 >> 2];
                                                                     HEAP32[$8_1 + 1058088 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                                     HEAP32[$8_1 + 1058092 >> 2] = $4_1;
                                                                     $4_1 = $8_1;
                                                                     $8_1 = HEAP32[$3_1 + 20 >> 2];
                                                                     HEAP32[$4_1 + 1058096 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                                     HEAP32[$4_1 + 1058100 >> 2] = $8_1;
                                                                     HEAP32[$4_1 + 1058104 >> 2] = 0;
                                                                     HEAP32[$4_1 + 1058108 >> 2] = 0;
                                                                     HEAP32[$4_1 + 1058112 >> 2] = 0;
                                                                     HEAP32[$4_1 + 1058116 >> 2] = 0;
                                                                     HEAP32[$4_1 + 1058120 >> 2] = 0;
                                                                     HEAP32[$4_1 + 1058124 >> 2] = 0;
                                                                     HEAP32[$4_1 + 1058136 >> 2] = 0;
                                                                     HEAP32[$4_1 + 1058140 >> 2] = 0;
                                                                     HEAP32[$4_1 + 1058128 >> 2] = 0;
                                                                     HEAP32[$4_1 + 1058132 >> 2] = 1074790400;
                                                                     HEAP32[264514] = $20_1 + 1;
                                                                     $20_1 = HEAP32[263903] + 1 | 0;
                                                                     HEAP32[$4_1 + 1058076 >> 2] = $20_1;
                                                                     HEAP32[263903] = $20_1;
                                                                    }
                                                                    if (!($2_1 > 32.0)) {
                                                                     break block86
                                                                    }
                                                                    if (!$25_1 | $2_1 > 60.0) {
                                                                     break block87
                                                                    }
                                                                    break block86;
                                                                   case 11:
                                                                    $12_1 = HEAPF64[$31_1 >> 3] > 0.0 ? $32_1 : $19_1;
                                                                    $2_1 = HEAPF64[$12_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                                    $10_1 = HEAPF64[$3_1 + 8 >> 3];
                                                                    $5_1 = HEAPF64[$12_1 + 8 >> 3] - $10_1;
                                                                    $6_1 = HEAPF64[$12_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                                    $16_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $6_1 * $6_1);
                                                                    if (!($16_1 < .4)) {
                                                                     $2_1 = $93($2_1, $6_1);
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
                                                                     $2_1 = $91($5_1 / $16_1);
                                                                     $5_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                     HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .4;
                                                                    }
                                                                    HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .9;
                                                                    $2_1 = HEAPF64[$3_1 + 32 >> 3] * .9;
                                                                    HEAPF64[$3_1 + 32 >> 3] = $2_1;
                                                                    HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .9;
                                                                    if (HEAPU8[$3_1 + 385 | 0]) {
                                                                     break block91
                                                                    }
                                                                    if (!($10_1 > 1500.0)) {
                                                                     break block92
                                                                    }
                                                                    break block91;
                                                                   case 14:
                                                                    $15_1 = HEAPU8[$3_1 + 391 | 0];
                                                                    $20_1 = HEAPU8[$3_1 + 398 | 0];
                                                                    $18 = HEAPF64[$3_1 + 64 >> 3];
                                                                    $12_1 = HEAPU8[$3_1 + 394 | 0];
                                                                    $25_1 = ($12_1 | 0) == 1;
                                                                    if (!($18 > ($25_1 ? 12.0 : 15.0))) {
                                                                     break block93
                                                                    }
                                                                    if (($15_1 | $20_1) & 255) {
                                                                     break block93
                                                                    }
                                                                    $2_1 = HEAPF64[$3_1 + 88 >> 3];
                                                                    $5_1 = $25_1 ? 320.0 : 130.0;
                                                                    if (!($2_1 > $5_1)) {
                                                                     break block93
                                                                    }
                                                                    if (($12_1 | 0) == 1) {
                                                                     break block94
                                                                    }
                                                                    if (!($9_1 & 12)) {
                                                                     break block93
                                                                    }
                                                                    break block95;
                                                                   case 17:
                                                                    if (HEAPU8[$19_1 + 394 | 0] == 1) {
                                                                     if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                                                                      HEAP8[$3_1 + 396 | 0] = 1
                                                                     }
                                                                     HEAP8[$3_1 + 383 | 0] = 0;
                                                                     HEAP32[$3_1 + 72 >> 2] = 0;
                                                                     HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                                     HEAP32[$3_1 + 64 >> 2] = 0;
                                                                     HEAP32[$3_1 + 68 >> 2] = 0;
                                                                     HEAP8[$3_1 + 376 | 0] = 1;
                                                                     HEAP32[$3_1 + 248 >> 2] = 0;
                                                                     HEAP32[$3_1 + 252 >> 2] = 0;
                                                                     break block98;
                                                                    }
                                                                    $25_1 = HEAPU8[$19_1 + 391 | 0];
                                                                    $20_1 = HEAPU8[$19_1 + 380 | 0];
                                                                    $2_1 = HEAPF64[$19_1 + 168 >> 3];
                                                                    $13 = HEAPF64[$19_1 + 160 >> 3];
                                                                    $7_1 = HEAPF64[$19_1 + 152 >> 3];
                                                                    $16_1 = HEAPF64[$19_1 + 16 >> 3];
                                                                    $14_1 = HEAPF64[$19_1 + 8 >> 3];
                                                                    $17_1 = HEAPF64[$19_1 >> 3];
                                                                    $9_1 = HEAPU8[$19_1 + 376 | 0];
                                                                    block101 : {
                                                                     block100 : {
                                                                      $5_1 = HEAPF64[$3_1 + 64 >> 3];
                                                                      if ($5_1 < 14.0) {
                                                                       if (($9_1 - 14 & 255) >>> 0 > 2) {
                                                                        break block100
                                                                       }
                                                                      }
                                                                      switch ($20_1 - 1 | 0) {
                                                                      case 0:
                                                                       break block101;
                                                                      case 1:
                                                                       break block102;
                                                                      default:
                                                                       break block103;
                                                                      };
                                                                     }
                                                                     if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                                                                      HEAP8[$3_1 + 396 | 0] = 1
                                                                     }
                                                                     HEAP8[$3_1 + 383 | 0] = 0;
                                                                     HEAP32[$3_1 + 72 >> 2] = 0;
                                                                     HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                                     HEAP32[$3_1 + 64 >> 2] = 0;
                                                                     HEAP32[$3_1 + 68 >> 2] = 0;
                                                                     HEAP8[$3_1 + 376 | 0] = 1;
                                                                     HEAP32[$3_1 + 248 >> 2] = 0;
                                                                     HEAP32[$3_1 + 252 >> 2] = 0;
                                                                     break block98;
                                                                    }
                                                                    $13 = 1.0;
                                                                    break block105;
                                                                   case 3:
                                                                    break block16;
                                                                   case 6:
                                                                    break block18;
                                                                   case 9:
                                                                    break block21;
                                                                   case 10:
                                                                    break block22;
                                                                   case 12:
                                                                    break block24;
                                                                   case 13:
                                                                   case 22:
                                                                    break block25;
                                                                   case 15:
                                                                    break block27;
                                                                   case 16:
                                                                    break block28;
                                                                   case 18:
                                                                    break block30;
                                                                   case 20:
                                                                    break block32;
                                                                   case 21:
                                                                    break block33;
                                                                   case 23:
                                                                    break block34;
                                                                   default:
                                                                    break block31;
                                                                   };
                                                                  }
                                                                  HEAP32[$3_1 + 24 >> 2] = 0;
                                                                  HEAP32[$3_1 + 28 >> 2] = 0;
                                                                  HEAP32[$3_1 + 32 >> 2] = 0;
                                                                  HEAP32[$3_1 + 36 >> 2] = 0;
                                                                  HEAP32[$3_1 + 40 >> 2] = 0;
                                                                  HEAP32[$3_1 + 44 >> 2] = 0;
                                                                  $4_1 = $19_1;
                                                                  HEAP32[$4_1 + 24 >> 2] = 0;
                                                                  HEAP32[$4_1 + 28 >> 2] = 0;
                                                                  HEAP32[$4_1 + 32 >> 2] = 0;
                                                                  HEAP32[$4_1 + 36 >> 2] = 0;
                                                                  HEAP32[$4_1 + 40 >> 2] = 0;
                                                                  HEAP32[$4_1 + 44 >> 2] = 0;
                                                                  HEAP32[$3_1 + 112 >> 2] = 0;
                                                                  HEAP32[$3_1 + 116 >> 2] = 1074266112;
                                                                  HEAP32[$4_1 + 112 >> 2] = 0;
                                                                  HEAP32[$4_1 + 116 >> 2] = 1074266112;
                                                                  $16_1 = HEAPF64[$3_1 + 64 >> 3];
                                                                  HEAPF64[131946] = $16_1;
                                                                  $20_1 = ($8_1 >>> 0) % 5 | 0;
                                                                  if ($16_1 < 52.0) {
                                                                   break block98
                                                                  }
                                                                  $21_1 = HEAPF64[($20_1 << 3) + 1048952 >> 3];
                                                                  $27_1 = HEAPF64[$3_1 + 72 >> 3];
                                                                  if (!($27_1 < 52.0 & $16_1 >= 52.0)) {
                                                                   $5_1 = HEAPF64[131965];
                                                                   $14_1 = HEAPF64[131964];
                                                                   $13 = HEAPF64[131963];
                                                                   $6_1 = HEAPF64[131949];
                                                                   $7_1 = HEAPF64[131948];
                                                                   $10_1 = HEAPF64[131947];
                                                                   break block108;
                                                                  }
                                                                  $6_1 = HEAPF64[$19_1 + 16 >> 3];
                                                                  $10_1 = HEAPF64[$19_1 >> 3];
                                                                  $7_1 = HEAPF64[$19_1 + 8 >> 3];
                                                                  block111 : {
                                                                   if (!($7_1 > 4.0e4)) {
                                                                    $9_1 = $7_1 > 1500.0;
                                                                    if (($20_1 | 0) != 1) {
                                                                     $12_1 = $9_1 ^ 1;
                                                                     break block111;
                                                                    }
                                                                    if ($9_1) {
                                                                     break block112
                                                                    }
                                                                    if ($3($10_1, $6_1) & 255) {
                                                                     break block112
                                                                    }
                                                                    break block113;
                                                                   }
                                                                   $12_1 = 0;
                                                                   if (($20_1 | 0) == 1) {
                                                                    break block112
                                                                   }
                                                                  }
                                                                  $9_1 = ($20_1 | 0) == 3;
                                                                  block114 : {
                                                                   switch ($20_1 - 2 | 0) {
                                                                   case 1:
                                                                    HEAP32[263922] = 0;
                                                                    HEAP32[263923] = 0;
                                                                    HEAP32[263920] = 0;
                                                                    HEAP32[263921] = 1072693248;
                                                                    HEAP32[263924] = 0;
                                                                    HEAP32[263925] = 0;
                                                                    $10_1 = -820.0;
                                                                    $7_1 = -120.0;
                                                                    $6_1 = 1340.0;
                                                                    $9_1 = 1;
                                                                    break block116;
                                                                   case 0:
                                                                    break block114;
                                                                   default:
                                                                    break block116;
                                                                   };
                                                                  }
                                                                  $9_1 = 0;
                                                                  if (!$12_1) {
                                                                   break block116
                                                                  }
                                                                  if (!(Math_sqrt($10_1 * $10_1 + $6_1 * $6_1) > 700.0)) {
                                                                   break block116
                                                                  }
                                                                  $7_1 = 0.0;
                                                                  $6_1 = -20.0;
                                                                  $2_1 = (+HEAPF32[532606] * .8249999999999886 + +HEAPF32[532607] * .17500000000001137) * .8249999999999886 + (+HEAPF32[533246] * .8249999999999886 + +HEAPF32[533247] * .17500000000001137) * .17500000000001137;
                                                                  if (!($2_1 < 0.0)) {
                                                                   $2_1 = $2_1 != $2_1 ? -120.0 : $2_1;
                                                                   $7_1 = $2_1 > -120.0 ? $2_1 : -120.0;
                                                                  }
                                                                  $10_1 = -20.0;
                                                                  break block116;
                                                                 }
                                                                 $2_1 = $2_1 != $2_1 ? 98.0 : $2_1;
                                                                 $24_1 = $2_1 > 98.0 ? $2_1 : 98.0;
                                                                }
                                                                $6_1 = 0.0;
                                                                $10_1 = 1.0;
                                                                $2_1 = HEAPF64[$3_1 + 64 >> 3] / $16_1;
                                                                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                                                $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                                                                $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
                                                                $2_1 = $2_1 != $2_1 ? .12 : $2_1;
                                                                $2_1 = $24_1 * ($2_1 > .12 ? $2_1 : .12);
                                                                $16_1 = 0.0;
                                                                if ($5_1 > 1.0e-09) {
                                                                 $16_1 = 1.0 / $5_1;
                                                                 $10_1 = $7_1 * $16_1;
                                                                 $6_1 = $13 * $16_1;
                                                                 $16_1 = $14_1 * $16_1;
                                                                }
                                                                $13 = $2_1 * $10_1;
                                                                HEAPF64[$3_1 + 40 >> 3] = $13;
                                                                $7_1 = $2_1 * $6_1;
                                                                HEAPF64[$3_1 + 32 >> 3] = $7_1;
                                                                $14_1 = $2_1 * $16_1;
                                                                HEAPF64[$3_1 + 24 >> 3] = $14_1;
                                                                $22 = $5_1 - $1_1 * $2_1;
                                                                $9_1 = ($15_1 | 0) != 5;
                                                                $2_1 = $9_1 ? 2.5 : 3.0;
                                                                if (!($22 < $2_1)) {
                                                                 $2_1 = $18 + $1_1 * $13;
                                                                 HEAPF64[$3_1 + 16 >> 3] = $2_1;
                                                                 HEAPF64[$3_1 + 8 >> 3] = $17_1 + $1_1 * $7_1;
                                                                 $5_1 = $21_1 + $1_1 * $14_1;
                                                                 HEAPF64[$3_1 >> 3] = $5_1;
                                                                 $2_1 = $2($5_1, $2_1);
                                                                 $5_1 = HEAPF64[$3_1 + 8 >> 3];
                                                                 $2_1 = $2_1 + .3;
                                                                 if ($5_1 < $2_1) {
                                                                  HEAPF64[$3_1 + 8 >> 3] = $2_1;
                                                                  $5_1 = $2_1;
                                                                 }
                                                                 HEAP8[$3_1 + 385 | 0] = 0;
                                                                 HEAP8[$3_1 + 386 | 0] = 1;
                                                                 $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                                 if (!($27_1 > 0.0)) {
                                                                  if (($15_1 | 0) == 5) {
                                                                   break block122
                                                                  }
                                                                  if ($2_1 > 30.0) {
                                                                   break block123
                                                                  }
                                                                  if (!$34_1) {
                                                                   break block98
                                                                  }
                                                                  break block124;
                                                                 }
                                                                 if (!($2_1 > 200.0)) {
                                                                  break block125
                                                                 }
                                                                 break block123;
                                                                }
                                                                HEAPF64[$3_1 + 40 >> 3] = $10_1 * 6.0;
                                                                HEAPF64[$3_1 + 32 >> 3] = $6_1 * 6.0;
                                                                HEAPF64[$3_1 + 24 >> 3] = $16_1 * 6.0;
                                                                $2_1 = $5_1 - $2_1;
                                                                $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                                                $2_1 = $2_1 > 0.0 ? $2_1 : 0.0;
                                                                HEAPF64[$3_1 + 16 >> 3] = $18 + $2_1 * $10_1;
                                                                HEAPF64[$3_1 + 8 >> 3] = $17_1 + $2_1 * $6_1;
                                                                HEAPF64[$3_1 >> 3] = $21_1 + $2_1 * $16_1;
                                                                if ($9_1) {
                                                                 break block126
                                                                }
                                                                HEAP32[$3_1 + 72 >> 2] = 0;
                                                                HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                                HEAP32[$3_1 + 64 >> 2] = 0;
                                                                HEAP32[$3_1 + 68 >> 2] = 0;
                                                                HEAP8[$3_1 + 376 | 0] = 6;
                                                                HEAP16[$3_1 + 382 >> 1] = 0;
                                                                HEAP32[$3_1 + 248 >> 2] = 0;
                                                                HEAP32[$3_1 + 252 >> 2] = 0;
                                                                break block98;
                                                               }
                                                               $10_1 = HEAPF64[$3_1 + 16 >> 3];
                                                               $14_1 = HEAPF64[$3_1 + 8 >> 3];
                                                               $16_1 = HEAPF64[$3_1 >> 3];
                                                               $17_1 = HEAPF64[$31_1 >> 3];
                                                               $6_1 = HEAPF64[$3_1 + 64 >> 3];
                                                               $20_1 = HEAPU8[$3_1 + 378 | 0];
                                                               block128 : {
                                                                if ($20_1 >>> 0 > 3) {
                                                                 $33_1 = 1.6;
                                                                 $28_1 = 62.0;
                                                                 $22 = 30.0;
                                                                 $5_1 = 10.0;
                                                                 break block128;
                                                                }
                                                                $15_1 = $20_1 << 3;
                                                                $33_1 = HEAPF64[$15_1 + 1052504 >> 3];
                                                                $28_1 = HEAPF64[$15_1 + 1052472 >> 3];
                                                                $22 = HEAPF64[$15_1 + 1052408 >> 3];
                                                                $5_1 = HEAPF64[$15_1 + 1052440 >> 3];
                                                               }
                                                               block129 : {
                                                                if (!($6_1 < $5_1)) {
                                                                 break block129
                                                                }
                                                                $15_1 = $17_1 > 0.0 ? $32_1 : $19_1;
                                                                $2_1 = HEAPF64[$15_1 >> 3] - $16_1;
                                                                $18 = HEAPF64[$15_1 + 8 >> 3] - $14_1;
                                                                $21_1 = HEAPF64[$15_1 + 16 >> 3] - $10_1;
                                                                $24_1 = Math_sqrt($2_1 * $2_1 + $18 * $18 + $21_1 * $21_1);
                                                                if ($24_1 < .4) {
                                                                 break block129
                                                                }
                                                                $2_1 = $93($2_1, $21_1);
                                                                $21_1 = HEAPF64[$3_1 + 48 >> 3];
                                                                $2_1 = $2_1 - $21_1;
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
                                                                HEAPF64[$3_1 + 48 >> 3] = $21_1 + $2_1 * .5;
                                                                $2_1 = $91($18 / $24_1);
                                                                $18 = HEAPF64[$3_1 + 56 >> 3];
                                                                HEAPF64[$3_1 + 56 >> 3] = $18 + ($2_1 - $18) * .5;
                                                               }
                                                               $2_1 = 0.0;
                                                               $18 = 1.0;
                                                               $21_1 = 0.0;
                                                               $24_1 = 0.0;
                                                               $15_1 = $17_1 > 0.0 ? $32_1 : $19_1;
                                                               $16_1 = HEAPF64[$15_1 >> 3] - $16_1;
                                                               $14_1 = HEAPF64[$15_1 + 8 >> 3] - $14_1;
                                                               $17_1 = HEAPF64[$15_1 + 16 >> 3] - $10_1;
                                                               $10_1 = Math_sqrt($16_1 * $16_1 + $14_1 * $14_1 + $17_1 * $17_1);
                                                               if ($10_1 > 1.0e-09) {
                                                                $24_1 = 1.0 / $10_1;
                                                                $18 = $17_1 * $24_1;
                                                                $21_1 = $14_1 * $24_1;
                                                                $24_1 = $16_1 * $24_1;
                                                               }
                                                               if ($6_1 < $5_1 + 1.0) {
                                                                $2_1 = ($10_1 + -1.75) * 9.0;
                                                                $2_1 = $2_1 != $2_1 ? -2.0 : $2_1;
                                                                $2_1 = Math_min($2_1 > -2.0 ? $2_1 : -2.0, 26.0);
                                                               }
                                                               $27_1 = HEAPF64[$3_1 + 40 >> 3];
                                                               HEAPF64[$3_1 + 40 >> 3] = $27_1 + ($18 * $2_1 - $27_1) * .5;
                                                               $18 = HEAPF64[$3_1 + 32 >> 3];
                                                               HEAPF64[$3_1 + 32 >> 3] = $18 + ($21_1 * $2_1 - $18) * .5;
                                                               $18 = HEAPF64[$3_1 + 24 >> 3];
                                                               HEAPF64[$3_1 + 24 >> 3] = $18 + ($24_1 * $2_1 - $18) * .5;
                                                               if (HEAPU8[$3_1 + 385 | 0] == 1) {
                                                                HEAP32[$3_1 + 32 >> 2] = 0;
                                                                HEAP32[$3_1 + 36 >> 2] = 0;
                                                               }
                                                               $2_1 = HEAPF64[$3_1 + 72 >> 3];
                                                               $18 = $5_1 + -3.0;
                                                               block135 : {
                                                                if (!($2_1 < $18)) {
                                                                 break block135
                                                                }
                                                                if (!($6_1 >= $18)) {
                                                                 break block135
                                                                }
                                                                block137 : {
                                                                 if (!($10_1 > 1.0e-09)) {
                                                                  $18 = 1.0;
                                                                  $24_1 = 0.0;
                                                                  $21_1 = 0.0;
                                                                  break block137;
                                                                 }
                                                                 $21_1 = 1.0 / $10_1;
                                                                 $18 = $17_1 * $21_1;
                                                                 $24_1 = $14_1 * $21_1;
                                                                 $21_1 = $16_1 * $21_1;
                                                                }
                                                                $25_1 = HEAP32[264514];
                                                                if ($25_1 >>> 0 > 63) {
                                                                 break block135
                                                                }
                                                                $15_1 = Math_imul($25_1, 80);
                                                                HEAP32[$15_1 + 1058072 >> 2] = $23_1;
                                                                HEAP32[$15_1 + 1058068 >> 2] = $0_1;
                                                                HEAP32[$15_1 + 1058064 >> 2] = 1;
                                                                $4_1 = HEAP32[$3_1 + 4 >> 2];
                                                                $8_1 = $15_1;
                                                                HEAP32[$8_1 + 1058080 >> 2] = HEAP32[$3_1 >> 2];
                                                                HEAP32[$8_1 + 1058084 >> 2] = $4_1;
                                                                $4_1 = $8_1;
                                                                $8_1 = HEAP32[$3_1 + 12 >> 2];
                                                                HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                                HEAP32[$4_1 + 1058092 >> 2] = $8_1;
                                                                $8_1 = $4_1;
                                                                $4_1 = HEAP32[$3_1 + 20 >> 2];
                                                                HEAP32[$8_1 + 1058096 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                                HEAP32[$8_1 + 1058100 >> 2] = $4_1;
                                                                HEAPF64[$8_1 + 1058136 >> 3] = $20_1 >>> 0;
                                                                HEAPF64[$8_1 + 1058128 >> 3] = $33_1;
                                                                HEAPF64[$8_1 + 1058120 >> 3] = $18;
                                                                HEAPF64[$8_1 + 1058112 >> 3] = $24_1;
                                                                HEAPF64[$8_1 + 1058104 >> 3] = $21_1;
                                                                HEAP32[264514] = $25_1 + 1;
                                                                $25_1 = HEAP32[263903] + 1 | 0;
                                                                HEAP32[$8_1 + 1058076 >> 2] = $25_1;
                                                                HEAP32[263903] = $25_1;
                                                               }
                                                               if (!($2_1 < $5_1 & $6_1 >= $5_1)) {
                                                                if (!($6_1 > $5_1)) {
                                                                 break block140
                                                                }
                                                                if (!($5_1 + 3.0 > $6_1)) {
                                                                 break block140
                                                                }
                                                                if (HEAPU8[$3_1 + 383 | 0]) {
                                                                 break block140
                                                                }
                                                               }
                                                               $15_1 = $19($0_1, 3.5) & 255;
                                                               if (!$15_1) {
                                                                break block140
                                                               }
                                                               HEAP8[$3_1 + 383 | 0] = 1;
                                                               $2_1 = 1.0;
                                                               $6_1 = 0.0;
                                                               $18 = 0.0;
                                                               if ($10_1 > 1.0e-09) {
                                                                $6_1 = 1.0 / $10_1;
                                                                $2_1 = $17_1 * $6_1;
                                                                $18 = $14_1 * $6_1;
                                                                $6_1 = $16_1 * $6_1;
                                                               }
                                                               HEAPF64[$11_1 + 112 >> 3] = $2_1;
                                                               HEAPF64[$11_1 + 104 >> 3] = $18;
                                                               HEAPF64[$11_1 + 96 >> 3] = $6_1;
                                                               $10_1 = HEAPF64[$3_1 + 16 >> 3];
                                                               HEAPF64[$11_1 + 136 >> 3] = $10_1 + (HEAPF64[$19_1 + 16 >> 3] - $10_1) * .62 + 0.0;
                                                               $10_1 = HEAPF64[$3_1 + 8 >> 3];
                                                               HEAPF64[$11_1 + 128 >> 3] = (($20_1 | 0) == 3 ? .95 : 1.45) + ($10_1 + (HEAPF64[$19_1 + 8 >> 3] - $10_1) * .62);
                                                               $10_1 = HEAPF64[$3_1 >> 3];
                                                               HEAPF64[$11_1 + 120 >> 3] = $10_1 + (HEAPF64[$19_1 >> 3] - $10_1) * .62 + 0.0;
                                                               block144 : {
                                                                switch ($15_1 - 2 | 0) {
                                                                case 1:
                                                                 $16($23_1, $0_1, $11_1 + 120 | 0, $11_1 + 96 | 0);
                                                                 break block140;
                                                                case 0:
                                                                 HEAPF64[$19_1 + 40 >> 3] = $2_1 * 7.0;
                                                                 HEAPF64[$19_1 + 32 >> 3] = $18 * 7.0;
                                                                 HEAPF64[$19_1 + 24 >> 3] = $6_1 * 7.0;
                                                                 $2_1 = HEAPF64[$19_1 + 104 >> 3] + $28_1 * -1.5;
                                                                 HEAPF64[$19_1 + 104 >> 3] = $2_1;
                                                                 $15_1 = HEAP32[264514];
                                                                 if ($15_1 >>> 0 < 64) {
                                                                  break block145
                                                                 }
                                                                 break block146;
                                                                default:
                                                                 break block144;
                                                                };
                                                               }
                                                               block147 : {
                                                                if (HEAPU8[$19_1 + 377 | 0] != 1) {
                                                                 break block147
                                                                }
                                                                if ((HEAPU8[$19_1 + 376 | 0] - 4 & 255) >>> 0 > 2) {
                                                                 break block147
                                                                }
                                                                if (!($28_1 < HEAPF64[$19_1 + 80 >> 3])) {
                                                                 break block147
                                                                }
                                                                $12($0_1, $23_1, $28_1 * .8);
                                                                $15_1 = HEAP32[264514];
                                                                if ($15_1 >>> 0 >= 64) {
                                                                 break block148
                                                                }
                                                                $12_1 = Math_imul($15_1, 80);
                                                                HEAP32[$12_1 + 1058072 >> 2] = $23_1;
                                                                HEAP32[$12_1 + 1058068 >> 2] = $0_1;
                                                                HEAP32[$12_1 + 1058064 >> 2] = 34;
                                                                $8_1 = HEAP32[$11_1 + 124 >> 2];
                                                                $4_1 = $12_1;
                                                                HEAP32[$4_1 + 1058080 >> 2] = HEAP32[$11_1 + 120 >> 2];
                                                                HEAP32[$4_1 + 1058084 >> 2] = $8_1;
                                                                $8_1 = $4_1;
                                                                $4_1 = HEAP32[$11_1 + 132 >> 2];
                                                                HEAP32[$8_1 + 1058088 >> 2] = HEAP32[$11_1 + 128 >> 2];
                                                                HEAP32[$8_1 + 1058092 >> 2] = $4_1;
                                                                $4_1 = $8_1;
                                                                $8_1 = HEAP32[$11_1 + 140 >> 2];
                                                                HEAP32[$4_1 + 1058096 >> 2] = HEAP32[$11_1 + 136 >> 2];
                                                                HEAP32[$4_1 + 1058100 >> 2] = $8_1;
                                                                $8_1 = $4_1;
                                                                $4_1 = HEAP32[$11_1 + 100 >> 2];
                                                                HEAP32[$8_1 + 1058104 >> 2] = HEAP32[$11_1 + 96 >> 2];
                                                                HEAP32[$8_1 + 1058108 >> 2] = $4_1;
                                                                $4_1 = $8_1;
                                                                $8_1 = HEAP32[$11_1 + 108 >> 2];
                                                                HEAP32[$4_1 + 1058112 >> 2] = HEAP32[$11_1 + 104 >> 2];
                                                                HEAP32[$4_1 + 1058116 >> 2] = $8_1;
                                                                $8_1 = $4_1;
                                                                $4_1 = HEAP32[$11_1 + 116 >> 2];
                                                                HEAP32[$8_1 + 1058120 >> 2] = HEAP32[$11_1 + 112 >> 2];
                                                                HEAP32[$8_1 + 1058124 >> 2] = $4_1;
                                                                $23_1 = HEAP32[263903] + 1 | 0;
                                                                HEAP32[$8_1 + 1058076 >> 2] = $23_1;
                                                                HEAP32[263903] = $23_1;
                                                                HEAPF64[$8_1 + 1058136 >> 3] = $20_1 >>> 0;
                                                                HEAPF64[$8_1 + 1058128 >> 3] = $33_1;
                                                                HEAP32[264514] = $15_1 + 1;
                                                                break block148;
                                                               }
                                                               $8_1 = $19_1;
                                                               HEAP32[$8_1 + 264 >> 2] = 0;
                                                               HEAP32[$8_1 + 268 >> 2] = 0;
                                                               $12($0_1, $23_1, $28_1);
                                                               $10_1 = +($20_1 >>> 0);
                                                               $25_1 = HEAP32[264514];
                                                               if ($25_1 >>> 0 < 64) {
                                                                break block149
                                                               }
                                                               break block150;
                                                              }
                                                              $2_1 = $2_1 + HEAPF64[$3_1 + 336 >> 3];
                                                              HEAPF64[$3_1 + 336 >> 3] = $2_1;
                                                              if (!($2_1 > 13.0)) {
                                                               break block73
                                                              }
                                                              HEAP8[$3_1 + 379 | 0] = 0;
                                                             }
                                                             $20_1 = $5_1 > 88.0 & HEAPF64[131967] >= 780.0;
                                                             $15_1 = 4;
                                                             block152 : {
                                                              if ($20_1) {
                                                               break block152
                                                              }
                                                              $15_1 = 3;
                                                              if ($5_1 > 54.0) {
                                                               break block152
                                                              }
                                                              $15_1 = $5_1 > 24.0 ? 2 : 1;
                                                             }
                                                             if (($15_1 | 0) == HEAPU8[$3_1 + 381 | 0]) {
                                                              break block154
                                                             }
                                                             HEAP8[$3_1 + 381 | 0] = $15_1;
                                                             $25_1 = HEAP32[264514];
                                                             if ($25_1 >>> 0 > 63) {
                                                              break block154
                                                             }
                                                             $12_1 = Math_imul($25_1, 80);
                                                             HEAP32[$12_1 + 1058072 >> 2] = $23_1;
                                                             HEAP32[$12_1 + 1058068 >> 2] = $0_1;
                                                             HEAP32[$12_1 + 1058064 >> 2] = 21;
                                                             $8_1 = HEAP32[$3_1 + 4 >> 2];
                                                             $4_1 = $12_1;
                                                             HEAP32[$4_1 + 1058080 >> 2] = HEAP32[$3_1 >> 2];
                                                             HEAP32[$4_1 + 1058084 >> 2] = $8_1;
                                                             $8_1 = $4_1;
                                                             $4_1 = HEAP32[$3_1 + 12 >> 2];
                                                             HEAP32[$8_1 + 1058088 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                             HEAP32[$8_1 + 1058092 >> 2] = $4_1;
                                                             $4_1 = $8_1;
                                                             $8_1 = HEAP32[$3_1 + 20 >> 2];
                                                             HEAP32[$4_1 + 1058096 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                             HEAP32[$4_1 + 1058100 >> 2] = $8_1;
                                                             HEAP32[$4_1 + 1058104 >> 2] = 0;
                                                             HEAP32[$4_1 + 1058108 >> 2] = 0;
                                                             HEAP32[$4_1 + 1058112 >> 2] = 0;
                                                             HEAP32[$4_1 + 1058116 >> 2] = 0;
                                                             HEAP32[$4_1 + 1058120 >> 2] = 0;
                                                             HEAP32[$4_1 + 1058124 >> 2] = 0;
                                                             HEAP32[$4_1 + 1058136 >> 2] = 0;
                                                             HEAP32[$4_1 + 1058140 >> 2] = 0;
                                                             HEAP32[264514] = $25_1 + 1;
                                                             $25_1 = HEAP32[263903] + 1 | 0;
                                                             HEAP32[$4_1 + 1058076 >> 2] = $25_1;
                                                             HEAP32[263903] = $25_1;
                                                             HEAPF64[$4_1 + 1058128 >> 3] = $20_1 ? 5.0 : +($15_1 >>> 0);
                                                             break block154;
                                                            }
                                                            HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .75;
                                                            HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .75;
                                                            HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .75;
                                                            $6_1 = HEAPF64[$3_1 + 16 >> 3];
                                                            $10_1 = HEAPF64[$3_1 + 8 >> 3];
                                                            $16_1 = HEAPF64[$3_1 >> 3];
                                                            $14_1 = HEAPF64[$31_1 >> 3];
                                                            $5_1 = HEAPF64[$3_1 + 64 >> 3];
                                                            if (!($5_1 < 7.0)) {
                                                             break block155
                                                            }
                                                            $15_1 = $14_1 > 0.0 ? $32_1 : $19_1;
                                                            $2_1 = HEAPF64[$15_1 >> 3] - $16_1;
                                                            $13 = HEAPF64[$15_1 + 8 >> 3] - $10_1;
                                                            $7_1 = HEAPF64[$15_1 + 16 >> 3] - $6_1;
                                                            $17_1 = Math_sqrt($2_1 * $2_1 + $13 * $13 + $7_1 * $7_1);
                                                            if (!($17_1 < .4)) {
                                                             $2_1 = $93($2_1, $7_1);
                                                             $7_1 = HEAPF64[$3_1 + 48 >> 3];
                                                             $2_1 = $2_1 - $7_1;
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
                                                             HEAPF64[$3_1 + 48 >> 3] = $7_1 + $2_1 * .6;
                                                             $2_1 = $91($13 / $17_1);
                                                             $13 = HEAPF64[$3_1 + 56 >> 3];
                                                             HEAPF64[$3_1 + 56 >> 3] = $13 + ($2_1 - $13) * .6;
                                                            }
                                                            if ($12_1 >>> 0 <= 65535) {
                                                             break block155
                                                            }
                                                            $12_1 = $10($12_1) & 255;
                                                            if (!$12_1) {
                                                             break block155
                                                            }
                                                            HEAP8[$3_1 + 379 | 0] = $12_1;
                                                            break block155;
                                                           }
                                                           if (!HEAPU8[1054024]) {
                                                            $9_1 = 1053968;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1054088]) {
                                                            $9_1 = 1054032;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1054152]) {
                                                            $9_1 = 1054096;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1054216]) {
                                                            $9_1 = 1054160;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1054280]) {
                                                            $9_1 = 1054224;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1054344]) {
                                                            $9_1 = 1054288;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1054408]) {
                                                            $9_1 = 1054352;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1054472]) {
                                                            $9_1 = 1054416;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1054536]) {
                                                            $9_1 = 1054480;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1054600]) {
                                                            $9_1 = 1054544;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1054664]) {
                                                            $9_1 = 1054608;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1054728]) {
                                                            $9_1 = 1054672;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1054792]) {
                                                            $9_1 = 1054736;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1054856]) {
                                                            $9_1 = 1054800;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1054920]) {
                                                            $9_1 = 1054864;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1054984]) {
                                                            $9_1 = 1054928;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1055048]) {
                                                            $9_1 = 1054992;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1055112]) {
                                                            $9_1 = 1055056;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1055176]) {
                                                            $9_1 = 1055120;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1055240]) {
                                                            $9_1 = 1055184;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1055304]) {
                                                            $9_1 = 1055248;
                                                            break block81;
                                                           }
                                                           if (!HEAPU8[1055368]) {
                                                            $9_1 = 1055312;
                                                            break block81;
                                                           }
                                                           if (HEAPU8[1055432]) {
                                                            break block181
                                                           }
                                                           $9_1 = 1055376;
                                                           break block81;
                                                          }
                                                          HEAP8[$3_1 + 376 | 0] = 9;
                                                          HEAP32[$3_1 + 136 >> 2] = 0;
                                                          HEAP32[$3_1 + 140 >> 2] = 0;
                                                          HEAP32[$3_1 + 72 >> 2] = 0;
                                                          HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                          HEAP32[$3_1 + 64 >> 2] = 0;
                                                          HEAP32[$3_1 + 68 >> 2] = 0;
                                                          HEAP16[$3_1 + 382 >> 1] = 0;
                                                          HEAP32[$3_1 + 248 >> 2] = 0;
                                                          HEAP32[$3_1 + 252 >> 2] = 0;
                                                          HEAPF64[$3_1 + 88 >> 3] = HEAPF64[$3_1 + 88 >> 3] + -260.0;
                                                          $2_1 = HEAPF64[$12_1 + 8 >> 3] - $16_1;
                                                          $6_1 = HEAPF64[$12_1 + 16 >> 3] - $14_1;
                                                          $10_1 = Math_sqrt($10_1 + $2_1 * $2_1 + $6_1 * $6_1);
                                                          block183 : {
                                                           if ($10_1 > 1.0e-09) {
                                                            HEAP32[$3_1 + 176 >> 2] = 0;
                                                            HEAP32[$3_1 + 180 >> 2] = 0;
                                                            $10_1 = 1.0 / $10_1;
                                                            $6_1 = $6_1 * $10_1;
                                                            HEAPF64[$3_1 + 168 >> 3] = $6_1;
                                                            $2_1 = $2_1 * $10_1;
                                                            HEAPF64[$3_1 + 160 >> 3] = $2_1;
                                                            $5_1 = $5_1 * $10_1;
                                                            HEAPF64[$3_1 + 152 >> 3] = $5_1;
                                                            if (HEAPU8[$3_1 + 377 | 0] == 2) {
                                                             break block86
                                                            }
                                                            break block183;
                                                           }
                                                           HEAP32[$3_1 + 160 >> 2] = 0;
                                                           HEAP32[$3_1 + 164 >> 2] = 0;
                                                           HEAP32[$3_1 + 152 >> 2] = 0;
                                                           HEAP32[$3_1 + 156 >> 2] = 0;
                                                           HEAP32[$3_1 + 176 >> 2] = 0;
                                                           HEAP32[$3_1 + 180 >> 2] = 0;
                                                           HEAP32[$3_1 + 168 >> 2] = 0;
                                                           HEAP32[$3_1 + 172 >> 2] = 1072693248;
                                                           if (HEAPU8[$3_1 + 377 | 0] == 2) {
                                                            break block86
                                                           }
                                                           $6_1 = 1.0;
                                                           $5_1 = 0.0;
                                                           $2_1 = 0.0;
                                                          }
                                                          $15_1 = HEAP32[264514];
                                                          if ($15_1 >>> 0 > 63) {
                                                           break block86
                                                          }
                                                          $12_1 = Math_imul($15_1, 80);
                                                          HEAP32[$12_1 + 1058072 >> 2] = $23_1;
                                                          HEAP32[$12_1 + 1058068 >> 2] = $0_1;
                                                          HEAP32[$12_1 + 1058064 >> 2] = 14;
                                                          $4_1 = HEAP32[$3_1 + 4 >> 2];
                                                          $8_1 = $12_1;
                                                          HEAP32[$8_1 + 1058080 >> 2] = HEAP32[$3_1 >> 2];
                                                          HEAP32[$8_1 + 1058084 >> 2] = $4_1;
                                                          $4_1 = $8_1;
                                                          $8_1 = HEAP32[$3_1 + 12 >> 2];
                                                          HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                          HEAP32[$4_1 + 1058092 >> 2] = $8_1;
                                                          $8_1 = $4_1;
                                                          $4_1 = HEAP32[$3_1 + 20 >> 2];
                                                          HEAP32[$8_1 + 1058096 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                          HEAP32[$8_1 + 1058100 >> 2] = $4_1;
                                                          HEAP32[$8_1 + 1058136 >> 2] = 0;
                                                          HEAP32[$8_1 + 1058140 >> 2] = 0;
                                                          HEAP32[$8_1 + 1058128 >> 2] = 0;
                                                          HEAP32[$8_1 + 1058132 >> 2] = 1072693248;
                                                          HEAPF64[$8_1 + 1058120 >> 3] = $6_1;
                                                          HEAPF64[$8_1 + 1058112 >> 3] = $2_1;
                                                          HEAPF64[$8_1 + 1058104 >> 3] = $5_1;
                                                          HEAP32[264514] = $15_1 + 1;
                                                          $15_1 = HEAP32[263903] + 1 | 0;
                                                          HEAP32[$8_1 + 1058076 >> 2] = $15_1;
                                                          HEAP32[263903] = $15_1;
                                                          break block86;
                                                         }
                                                         HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .8;
                                                         HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .8;
                                                         HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .8;
                                                         if (($8_1 | 0) == 2) {
                                                          $9_1 = HEAPU8[$19_1 + 376 | 0];
                                                          $14_1 = HEAPF64[$19_1 + 112 >> 3];
                                                          $12_1 = HEAPF64[$31_1 >> 3] > 0.0 ? $32_1 : $19_1;
                                                          $5_1 = HEAPF64[$12_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                          $6_1 = HEAPF64[$12_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                          $10_1 = HEAPF64[$12_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                          $16_1 = Math_sqrt($5_1 * $5_1 + $6_1 * $6_1 + $10_1 * $10_1);
                                                          if (!($16_1 < .4)) {
                                                           $2_1 = $93($5_1, $10_1);
                                                           $17_1 = HEAPF64[$3_1 + 48 >> 3];
                                                           $2_1 = $2_1 - $17_1;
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
                                                           HEAPF64[$3_1 + 48 >> 3] = $17_1 + $2_1 * .4;
                                                           $2_1 = $91($6_1 / $16_1);
                                                           $17_1 = HEAPF64[$3_1 + 56 >> 3];
                                                           HEAPF64[$3_1 + 56 >> 3] = $17_1 + ($2_1 - $17_1) * .4;
                                                          }
                                                          $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                          if (!($2_1 < 2.0)) {
                                                           break block188
                                                          }
                                                          block190 : {
                                                           if (!($16_1 > 1.0e-09)) {
                                                            $17_1 = 0.0;
                                                            $18 = 1.0;
                                                            $21_1 = 0.0;
                                                            break block190;
                                                           }
                                                           $21_1 = 1.0 / $16_1;
                                                           $18 = $10_1 * $21_1;
                                                           $17_1 = $6_1 * $21_1;
                                                           $21_1 = $5_1 * $21_1;
                                                          }
                                                          $15_1 = HEAP32[264514];
                                                          if ($15_1 >>> 0 > 63) {
                                                           break block188
                                                          }
                                                          $12_1 = Math_imul($15_1, 80);
                                                          HEAP32[$12_1 + 1058072 >> 2] = $23_1;
                                                          HEAP32[$12_1 + 1058068 >> 2] = $0_1;
                                                          HEAP32[$12_1 + 1058064 >> 2] = 32;
                                                          $8_1 = HEAP32[$3_1 + 4 >> 2];
                                                          $4_1 = $12_1;
                                                          HEAP32[$4_1 + 1058080 >> 2] = HEAP32[$3_1 >> 2];
                                                          HEAP32[$4_1 + 1058084 >> 2] = $8_1;
                                                          $8_1 = $4_1;
                                                          $4_1 = HEAP32[$3_1 + 12 >> 2];
                                                          HEAP32[$8_1 + 1058088 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                          HEAP32[$8_1 + 1058092 >> 2] = $4_1;
                                                          $4_1 = $8_1;
                                                          $8_1 = HEAP32[$3_1 + 20 >> 2];
                                                          HEAP32[$4_1 + 1058096 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                          HEAP32[$4_1 + 1058100 >> 2] = $8_1;
                                                          HEAP32[$4_1 + 1058136 >> 2] = 0;
                                                          HEAP32[$4_1 + 1058140 >> 2] = 0;
                                                          HEAP32[$4_1 + 1058128 >> 2] = 0;
                                                          HEAP32[$4_1 + 1058132 >> 2] = 1072693248;
                                                          HEAPF64[$4_1 + 1058120 >> 3] = $18;
                                                          HEAPF64[$4_1 + 1058112 >> 3] = $17_1;
                                                          HEAPF64[$4_1 + 1058104 >> 3] = $21_1;
                                                          HEAP32[264514] = $15_1 + 1;
                                                          $15_1 = HEAP32[263903] + 1 | 0;
                                                          HEAP32[$4_1 + 1058076 >> 2] = $15_1;
                                                          HEAP32[263903] = $15_1;
                                                          break block188;
                                                         }
                                                         $13 = HEAPF64[$3_1 + 8 >> 3];
                                                         $7_1 = HEAPF64[$19_1 + 8 >> 3] + 1.1;
                                                         HEAPF64[$11_1 + 248 >> 3] = $7_1;
                                                         $5_1 = HEAPF64[$3_1 >> 3];
                                                         $6_1 = HEAPF64[$19_1 >> 3] + 0.0;
                                                         HEAPF64[$11_1 + 240 >> 3] = $6_1;
                                                         $21_1 = HEAPF64[$3_1 + 16 >> 3];
                                                         $24_1 = HEAPF64[$19_1 + 16 >> 3] + 0.0;
                                                         HEAPF64[$11_1 + 256 >> 3] = $24_1;
                                                         $16_1 = 1.0;
                                                         $14_1 = 0.0;
                                                         $17_1 = 0.0;
                                                         $18 = 1.0;
                                                         $27_1 = $5_1 + 0.0;
                                                         $5_1 = $6_1 - $27_1;
                                                         $22 = $13 + 1.35;
                                                         $13 = $7_1 - $22;
                                                         $33_1 = $21_1 + 0.0;
                                                         $7_1 = $24_1 - $33_1;
                                                         $6_1 = Math_sqrt($5_1 * $5_1 + $13 * $13 + $7_1 * $7_1);
                                                         if ($6_1 > 1.0e-09) {
                                                          $6_1 = 1.0 / $6_1;
                                                          $18 = $7_1 * $6_1;
                                                          $17_1 = $13 * $6_1;
                                                          $14_1 = $5_1 * $6_1;
                                                         }
                                                         $12_1 = $3_1 + 152 | 0;
                                                         $21_1 = 0.0;
                                                         $24_1 = HEAPF64[$3_1 + 152 >> 3];
                                                         $6_1 = $2_1 != $2_1 ? 1.0 : $2_1;
                                                         $6_1 = ($6_1 < 1.0 ? $6_1 : 1.0) * .05;
                                                         $14_1 = $24_1 + $6_1 * ($14_1 - $24_1);
                                                         $24_1 = HEAPF64[$3_1 + 160 >> 3];
                                                         $17_1 = $24_1 + $6_1 * ($17_1 - $24_1);
                                                         $24_1 = HEAPF64[$3_1 + 168 >> 3];
                                                         $6_1 = $24_1 + $6_1 * ($18 - $24_1);
                                                         $18 = Math_sqrt($14_1 * $14_1 + $17_1 * $17_1 + $6_1 * $6_1);
                                                         if ($18 > 1.0e-09) {
                                                          $10_1 = 1.0 / $18;
                                                          $16_1 = $6_1 * $10_1;
                                                          $21_1 = $17_1 * $10_1;
                                                          $6_1 = $14_1 * $10_1;
                                                         } else {
                                                          $6_1 = 0.0
                                                         }
                                                         HEAPF64[$3_1 + 152 >> 3] = $6_1;
                                                         HEAPF64[$3_1 + 168 >> 3] = $16_1;
                                                         HEAPF64[$3_1 + 160 >> 3] = $21_1;
                                                         $17_1 = HEAPF64[$3_1 + 64 >> 3];
                                                         $6_1 = HEAPF64[$3_1 + 176 >> 3] + $1_1 * 900.0 * ($17_1 * .12 + 1.0);
                                                         $6_1 = $6_1 != $6_1 ? 6.0e3 : $6_1;
                                                         $21_1 = $6_1 < 6.0e3 ? $6_1 : 6.0e3;
                                                         HEAPF64[$3_1 + 176 >> 3] = $21_1;
                                                         $4_1 = HEAP32[$12_1 + 4 >> 2];
                                                         HEAP32[$11_1 + 264 >> 2] = HEAP32[$12_1 >> 2];
                                                         HEAP32[$11_1 + 268 >> 2] = $4_1;
                                                         $8_1 = HEAP32[$12_1 + 20 >> 2];
                                                         $4_1 = $11_1;
                                                         HEAP32[$4_1 + 280 >> 2] = HEAP32[$12_1 + 16 >> 2];
                                                         HEAP32[$4_1 + 284 >> 2] = $8_1;
                                                         $4_1 = HEAP32[$12_1 + 12 >> 2];
                                                         HEAP32[$11_1 + 272 >> 2] = HEAP32[$12_1 + 8 >> 2];
                                                         HEAP32[$11_1 + 276 >> 2] = $4_1;
                                                         $10_1 = HEAPF64[$11_1 + 264 >> 3];
                                                         $16_1 = HEAPF64[$11_1 + 280 >> 3];
                                                         (wasm2js_i32$0 = $3_1, wasm2js_f64$0 = $93($10_1, $16_1)), HEAPF64[wasm2js_i32$0 + 48 >> 3] = wasm2js_f64$0;
                                                         $14_1 = HEAPF64[$11_1 + 272 >> 3];
                                                         (wasm2js_i32$0 = $3_1, wasm2js_f64$0 = $91($14_1)), HEAPF64[wasm2js_i32$0 + 56 >> 3] = wasm2js_f64$0;
                                                         $6_1 = $7_1 * $16_1 + ($5_1 * $10_1 + $13 * $14_1);
                                                         $18 = $7_1 - $16_1 * $6_1;
                                                         $26_1 = $18 * $18;
                                                         $18 = $5_1 - $10_1 * $6_1;
                                                         $24_1 = $18 * $18;
                                                         $18 = $13 - $14_1 * $6_1;
                                                         $18 = Math_sqrt($26_1 + ($24_1 + $18 * $18));
                                                         $15_1 = HEAPU8[1055608];
                                                         $20_1 = HEAPU8[$19_1 + 377 | 0];
                                                         $24_1 = HEAPF64[$19_1 + 112 >> 3];
                                                         block197 : {
                                                          block195 : {
                                                           block196 : {
                                                            block194 : {
                                                             $25_1 = HEAPU8[$19_1 + 376 | 0];
                                                             block193 : {
                                                              if (($25_1 | 0) != 9) {
                                                               break block193
                                                              }
                                                              if (($20_1 & 255) == 2) {
                                                               break block193
                                                              }
                                                              if (!($15_1 & 255)) {
                                                               break block194
                                                              }
                                                             }
                                                             if (($15_1 & 255) != 1) {
                                                              break block195
                                                             }
                                                             $6_1 = HEAPF64[131950];
                                                             break block196;
                                                            }
                                                            if (!($6_1 < $21_1)) {
                                                             break block195
                                                            }
                                                            if (!($18 < 3.0)) {
                                                             break block195
                                                            }
                                                            HEAP32[263936] = 0;
                                                            HEAP32[263937] = 0;
                                                            HEAP8[1055608] = 1;
                                                            $6_1 = 0.0;
                                                            $20_1 = HEAP32[264514];
                                                            if ($20_1 >>> 0 > 63) {
                                                             break block196
                                                            }
                                                            $15_1 = Math_imul($20_1, 80);
                                                            HEAP32[$15_1 + 1058072 >> 2] = $23_1;
                                                            HEAP32[$15_1 + 1058068 >> 2] = $0_1;
                                                            HEAP32[$15_1 + 1058064 >> 2] = 29;
                                                            $8_1 = HEAP32[$12_1 + 4 >> 2];
                                                            $4_1 = $15_1;
                                                            HEAP32[$4_1 + 1058104 >> 2] = HEAP32[$12_1 >> 2];
                                                            HEAP32[$4_1 + 1058108 >> 2] = $8_1;
                                                            $8_1 = $4_1;
                                                            $4_1 = HEAP32[$12_1 + 12 >> 2];
                                                            HEAP32[$8_1 + 1058112 >> 2] = HEAP32[$12_1 + 8 >> 2];
                                                            HEAP32[$8_1 + 1058116 >> 2] = $4_1;
                                                            $4_1 = $8_1;
                                                            $8_1 = HEAP32[$12_1 + 20 >> 2];
                                                            HEAP32[$4_1 + 1058120 >> 2] = HEAP32[$12_1 + 16 >> 2];
                                                            HEAP32[$4_1 + 1058124 >> 2] = $8_1;
                                                            HEAP32[$4_1 + 1058136 >> 2] = 0;
                                                            HEAP32[$4_1 + 1058140 >> 2] = 0;
                                                            HEAP32[$4_1 + 1058128 >> 2] = 0;
                                                            HEAP32[$4_1 + 1058132 >> 2] = 1072693248;
                                                            HEAP32[264514] = $20_1 + 1;
                                                            HEAPF64[$4_1 + 1058096 >> 3] = $33_1 + $7_1 * .5;
                                                            HEAPF64[$4_1 + 1058088 >> 3] = $22 + $13 * .5;
                                                            HEAPF64[$4_1 + 1058080 >> 3] = $27_1 + $5_1 * .5;
                                                            $12_1 = HEAP32[263903] + 1 | 0;
                                                            HEAP32[$4_1 + 1058076 >> 2] = $12_1;
                                                            HEAP32[263903] = $12_1;
                                                           }
                                                           $2_1 = $17_1 != $17_1 ? 20.0 : $17_1;
                                                           $2_1 = $2_1 < 20.0 ? $2_1 : 20.0;
                                                           HEAPF64[$3_1 + 64 >> 3] = $2_1;
                                                           $5_1 = $9_1 & 3 ? .075 : 0.0;
                                                           HEAPF64[131950] = ($0_1 ? -$5_1 : $5_1) + $6_1;
                                                           break block197;
                                                          }
                                                          block198 : {
                                                           if (!($24_1 <= 0.0)) {
                                                            break block198
                                                           }
                                                           if (!($6_1 > 0.0) | (!($6_1 < $21_1) | !($18 < 2.6))) {
                                                            break block198
                                                           }
                                                           block200 : {
                                                            switch ($25_1 - 11 | 0) {
                                                            case 0:
                                                             block202 : {
                                                              if (($20_1 & 255) != 4) {
                                                               $12_1 = HEAP32[263860];
                                                               $5_1 = 9.0;
                                                               break block202;
                                                              }
                                                              $12($23_1, $0_1, $2_1 * 2.2);
                                                              $5_1 = 3.0;
                                                              $12_1 = HEAP32[263860];
                                                              if (($12_1 >>> 0) % 6 | 0) {
                                                               break block202
                                                              }
                                                              $15_1 = HEAP32[264514];
                                                              if ($15_1 >>> 0 > 63) {
                                                               break block202
                                                              }
                                                              $9_1 = Math_imul($15_1, 80);
                                                              HEAP32[$9_1 + 1058072 >> 2] = $0_1;
                                                              HEAP32[$9_1 + 1058068 >> 2] = $23_1;
                                                              HEAP32[$9_1 + 1058064 >> 2] = 35;
                                                              $4_1 = HEAP32[$11_1 + 244 >> 2];
                                                              HEAP32[$9_1 + 1058080 >> 2] = HEAP32[$11_1 + 240 >> 2];
                                                              HEAP32[$9_1 + 1058084 >> 2] = $4_1;
                                                              $8_1 = HEAP32[$11_1 + 252 >> 2];
                                                              $4_1 = $9_1;
                                                              HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$11_1 + 248 >> 2];
                                                              HEAP32[$4_1 + 1058092 >> 2] = $8_1;
                                                              $4_1 = HEAP32[$11_1 + 260 >> 2];
                                                              HEAP32[$9_1 + 1058096 >> 2] = HEAP32[$11_1 + 256 >> 2];
                                                              HEAP32[$9_1 + 1058100 >> 2] = $4_1;
                                                              $8_1 = HEAP32[$11_1 + 268 >> 2];
                                                              $4_1 = $9_1;
                                                              HEAP32[$4_1 + 1058104 >> 2] = HEAP32[$11_1 + 264 >> 2];
                                                              HEAP32[$4_1 + 1058108 >> 2] = $8_1;
                                                              $4_1 = HEAP32[$11_1 + 276 >> 2];
                                                              HEAP32[$9_1 + 1058112 >> 2] = HEAP32[$11_1 + 272 >> 2];
                                                              HEAP32[$9_1 + 1058116 >> 2] = $4_1;
                                                              $8_1 = HEAP32[$11_1 + 284 >> 2];
                                                              $4_1 = $9_1;
                                                              HEAP32[$4_1 + 1058120 >> 2] = HEAP32[$11_1 + 280 >> 2];
                                                              HEAP32[$4_1 + 1058124 >> 2] = $8_1;
                                                              $20_1 = HEAP32[263903] + 1 | 0;
                                                              HEAP32[$4_1 + 1058076 >> 2] = $20_1;
                                                              HEAP32[263903] = $20_1;
                                                              HEAP32[$4_1 + 1058136 >> 2] = 0;
                                                              HEAP32[$4_1 + 1058140 >> 2] = 1072693248;
                                                              HEAP32[$4_1 + 1058128 >> 2] = 858993459;
                                                              HEAP32[$4_1 + 1058132 >> 2] = 1071854387;
                                                              HEAP32[264514] = $15_1 + 1;
                                                             }
                                                             HEAPF64[$19_1 + 40 >> 3] = $16_1 * 15.0;
                                                             HEAPF64[$19_1 + 32 >> 3] = $14_1 * 15.0;
                                                             HEAPF64[$19_1 + 24 >> 3] = $10_1 * 15.0;
                                                             $2_1 = HEAPF64[$19_1 + 104 >> 3] - $2_1 * $5_1;
                                                             HEAPF64[$19_1 + 104 >> 3] = $2_1;
                                                             if (!($12_1 & 3)) {
                                                              $12($0_1, $23_1, 1.6);
                                                              $2_1 = HEAPF64[$19_1 + 104 >> 3];
                                                             }
                                                             if (!($2_1 <= 0.0)) {
                                                              break block198
                                                             }
                                                             $15($23_1, $11_1 + 240 | 0, $11_1 + 264 | 0);
                                                             break block198;
                                                            case 3:
                                                            case 7:
                                                            case 9:
                                                             break block198;
                                                            default:
                                                             break block200;
                                                            };
                                                           }
                                                           $12($0_1, $23_1, $2_1 * 2.9);
                                                           block204 : {
                                                            if (($25_1 | 0) == 13) {
                                                             break block204
                                                            }
                                                            $4_1 = $19_1;
                                                            HEAP32[$4_1 + 72 >> 2] = 0;
                                                            HEAP32[$4_1 + 76 >> 2] = -1074790400;
                                                            HEAP8[$4_1 + 376 | 0] = 13;
                                                            HEAP16[$4_1 + 382 >> 1] = 0;
                                                            HEAP32[$4_1 + 248 >> 2] = 0;
                                                            HEAP32[$4_1 + 252 >> 2] = 0;
                                                            HEAP8[$4_1 + 378 | 0] = 3;
                                                            $12_1 = HEAP32[264514];
                                                            if ($12_1 >>> 0 > 63) {
                                                             break block204
                                                            }
                                                            $9_1 = Math_imul($12_1, 80);
                                                            HEAP32[$9_1 + 1058072 >> 2] = $23_1;
                                                            HEAP32[$9_1 + 1058068 >> 2] = $0_1;
                                                            HEAP32[$9_1 + 1058064 >> 2] = 30;
                                                            $4_1 = HEAP32[$11_1 + 244 >> 2];
                                                            HEAP32[$9_1 + 1058080 >> 2] = HEAP32[$11_1 + 240 >> 2];
                                                            HEAP32[$9_1 + 1058084 >> 2] = $4_1;
                                                            $8_1 = HEAP32[$11_1 + 252 >> 2];
                                                            $4_1 = $9_1;
                                                            HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$11_1 + 248 >> 2];
                                                            HEAP32[$4_1 + 1058092 >> 2] = $8_1;
                                                            $4_1 = HEAP32[$11_1 + 260 >> 2];
                                                            HEAP32[$9_1 + 1058096 >> 2] = HEAP32[$11_1 + 256 >> 2];
                                                            HEAP32[$9_1 + 1058100 >> 2] = $4_1;
                                                            $8_1 = HEAP32[$11_1 + 268 >> 2];
                                                            $4_1 = $9_1;
                                                            HEAP32[$4_1 + 1058104 >> 2] = HEAP32[$11_1 + 264 >> 2];
                                                            HEAP32[$4_1 + 1058108 >> 2] = $8_1;
                                                            $4_1 = HEAP32[$11_1 + 276 >> 2];
                                                            HEAP32[$9_1 + 1058112 >> 2] = HEAP32[$11_1 + 272 >> 2];
                                                            HEAP32[$9_1 + 1058116 >> 2] = $4_1;
                                                            $8_1 = HEAP32[$11_1 + 284 >> 2];
                                                            $4_1 = $9_1;
                                                            HEAP32[$4_1 + 1058120 >> 2] = HEAP32[$11_1 + 280 >> 2];
                                                            HEAP32[$4_1 + 1058124 >> 2] = $8_1;
                                                            $15_1 = HEAP32[263903] + 1 | 0;
                                                            HEAP32[$4_1 + 1058076 >> 2] = $15_1;
                                                            HEAP32[263903] = $15_1;
                                                            HEAP32[$4_1 + 1058136 >> 2] = 0;
                                                            HEAP32[$4_1 + 1058140 >> 2] = 0;
                                                            HEAP32[$4_1 + 1058128 >> 2] = 0;
                                                            HEAP32[$4_1 + 1058132 >> 2] = 1072693248;
                                                            HEAP32[264514] = $12_1 + 1;
                                                           }
                                                           $4_1 = $19_1;
                                                           HEAP32[$4_1 + 272 >> 2] = 0;
                                                           HEAP32[$4_1 + 276 >> 2] = 0;
                                                           HEAP32[$4_1 + 64 >> 2] = 0;
                                                           HEAP32[$4_1 + 68 >> 2] = 1073741824;
                                                           HEAP32[$4_1 + 144 >> 2] = 0;
                                                           HEAP32[$4_1 + 148 >> 2] = 1077149696;
                                                           HEAP8[$3_1 + 383 | 0] = 1;
                                                           HEAPF64[$4_1 + 40 >> 3] = $16_1 * 22.0;
                                                           HEAPF64[$4_1 + 32 >> 3] = $14_1 * 22.0;
                                                           HEAPF64[$4_1 + 24 >> 3] = $10_1 * 22.0;
                                                           if (!(HEAPF64[$4_1 + 80 >> 3] <= 0.0)) {
                                                            break block198
                                                           }
                                                           $17($0_1, $23_1, 0, 3, $11_1 + 264 | 0);
                                                          }
                                                          $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                         }
                                                         if (!($2_1 > 62.0)) {
                                                          break block31
                                                         }
                                                         block205 : {
                                                          if (HEAPU8[$3_1 + 383 | 0] != 1) {
                                                           break block205
                                                          }
                                                          if (HEAPU8[$19_1 + 376 | 0] != 13) {
                                                           break block205
                                                          }
                                                          HEAP32[263866] = -343597384;
                                                          HEAP32[263867] = 1068415057;
                                                          HEAP32[263864] = 0;
                                                          HEAP32[263865] = 1075838976;
                                                          HEAP32[263862] = -343597384;
                                                          HEAP32[263863] = 1068415057;
                                                          $12_1 = HEAP32[264514];
                                                          if ($12_1 >>> 0 <= 63) {
                                                           $9_1 = Math_imul($12_1, 80);
                                                           HEAP32[$9_1 + 1058072 >> 2] = $23_1;
                                                           HEAP32[$9_1 + 1058068 >> 2] = $0_1;
                                                           HEAP32[$9_1 + 1058064 >> 2] = 3;
                                                           $4_1 = HEAP32[$11_1 + 268 >> 2];
                                                           HEAP32[$9_1 + 1058104 >> 2] = HEAP32[$11_1 + 264 >> 2];
                                                           HEAP32[$9_1 + 1058108 >> 2] = $4_1;
                                                           $8_1 = HEAP32[$11_1 + 276 >> 2];
                                                           $4_1 = $9_1;
                                                           HEAP32[$4_1 + 1058112 >> 2] = HEAP32[$11_1 + 272 >> 2];
                                                           HEAP32[$4_1 + 1058116 >> 2] = $8_1;
                                                           $4_1 = HEAP32[$11_1 + 284 >> 2];
                                                           HEAP32[$9_1 + 1058120 >> 2] = HEAP32[$11_1 + 280 >> 2];
                                                           HEAP32[$9_1 + 1058124 >> 2] = $4_1;
                                                           $15_1 = HEAP32[263903] + 1 | 0;
                                                           HEAP32[263903] = $15_1;
                                                           HEAPF64[$9_1 + 1058096 >> 3] = HEAPF64[$19_1 + 16 >> 3] + 0.0;
                                                           HEAPF64[$9_1 + 1058088 >> 3] = HEAPF64[$19_1 + 8 >> 3] + 1.2;
                                                           HEAPF64[$9_1 + 1058080 >> 3] = HEAPF64[$19_1 >> 3] + 0.0;
                                                           HEAP32[$9_1 + 1058076 >> 2] = $15_1;
                                                           HEAP32[$9_1 + 1058136 >> 2] = 0;
                                                           HEAP32[$9_1 + 1058140 >> 2] = 0;
                                                           HEAP32[$9_1 + 1058128 >> 2] = 0;
                                                           HEAP32[$9_1 + 1058132 >> 2] = 1073741824;
                                                           HEAP32[264514] = $12_1 + 1;
                                                          }
                                                          HEAPF64[$19_1 + 264 >> 3] = HEAPF64[$19_1 + 264 >> 3] + 1.0;
                                                          $17($0_1, $23_1, 0, 2, $11_1 + 264 | 0);
                                                         }
                                                         $11($0_1);
                                                         break block31;
                                                        }
                                                        if (HEAPU8[$3_1 + 397 | 0] == 1) {
                                                         $6_1 = 0.0;
                                                         $9_1 = HEAPF64[$31_1 >> 3] > 0.0 ? $32_1 : $19_1;
                                                         $10_1 = HEAPF64[$3_1 >> 3];
                                                         $16_1 = HEAPF64[$9_1 >> 3] - $10_1;
                                                         $14_1 = $16_1 * $16_1;
                                                         $18 = HEAPF64[$3_1 + 8 >> 3];
                                                         $13 = HEAPF64[$9_1 + 8 >> 3] - $18;
                                                         $7_1 = HEAPF64[$3_1 + 16 >> 3];
                                                         $2_1 = HEAPF64[$9_1 + 16 >> 3] - $7_1;
                                                         $5_1 = Math_sqrt($14_1 + $13 * $13 + $2_1 * $2_1);
                                                         if (!($5_1 < .4)) {
                                                          $2_1 = $93($16_1, $2_1);
                                                          $17_1 = HEAPF64[$3_1 + 48 >> 3];
                                                          $2_1 = $2_1 - $17_1;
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
                                                          HEAPF64[$3_1 + 48 >> 3] = $17_1 + $2_1 * .7;
                                                          $2_1 = $91($13 / $5_1);
                                                          $5_1 = HEAPF64[$3_1 + 56 >> 3];
                                                          HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .7;
                                                          $13 = HEAPF64[$9_1 + 8 >> 3] - $18;
                                                          $2_1 = HEAPF64[$9_1 + 16 >> 3] - $7_1;
                                                          $5_1 = Math_sqrt($14_1 + $13 * $13 + $2_1 * $2_1);
                                                         }
                                                         $14_1 = 0.0;
                                                         $17_1 = 1.0;
                                                         if ($5_1 > 1.0e-09) {
                                                          $6_1 = 1.0 / $5_1;
                                                          $17_1 = $2_1 * $6_1;
                                                          $14_1 = $13 * $6_1;
                                                          $6_1 = $16_1 * $6_1;
                                                         }
                                                         $2_1 = 3.0;
                                                         $13 = $5_1 * 8.5;
                                                         $13 = $13 != $13 ? 78.0 : $13;
                                                         $22 = $13 > 78.0 ? $13 : 78.0;
                                                         $16_1 = HEAPF64[$3_1 + 64 >> 3];
                                                         $13 = ($16_1 + 1.5) / 4.5;
                                                         $13 = $13 != $13 ? 0.0 : $13;
                                                         $13 = Math_min($13 > 0.0 ? $13 : 0.0, 1.0);
                                                         $13 = $22 * ($13 * $13 * (3.0 - ($13 + $13)));
                                                         block213 : {
                                                          if (!($5_1 - $1_1 * $13 <= 2.15)) {
                                                           $2_1 = 18.0;
                                                           if ($16_1 > 40.0) {
                                                            break block213
                                                           }
                                                           $9_1 = HEAPU8[$19_1 + 376 | 0];
                                                           if (1 << $9_1 & 1327104 ? $9_1 >>> 0 <= 20 : 0) {
                                                            break block213
                                                           }
                                                           $2_1 = $17_1 * $13;
                                                           HEAPF64[$3_1 + 40 >> 3] = $2_1;
                                                           $5_1 = $14_1 * $13;
                                                           HEAPF64[$3_1 + 32 >> 3] = $5_1;
                                                           $13 = $6_1 * $13;
                                                           HEAPF64[$3_1 + 24 >> 3] = $13;
                                                           $2_1 = $7_1 + $1_1 * $2_1;
                                                           HEAPF64[$3_1 + 16 >> 3] = $2_1;
                                                           HEAPF64[$3_1 + 8 >> 3] = $18 + $1_1 * $5_1;
                                                           $5_1 = $10_1 + $1_1 * $13;
                                                           HEAPF64[$3_1 >> 3] = $5_1;
                                                           $2_1 = $2($5_1, $2_1) + .25;
                                                           if ($2_1 > HEAPF64[$3_1 + 8 >> 3]) {
                                                            HEAPF64[$3_1 + 8 >> 3] = $2_1
                                                           }
                                                           HEAP8[$3_1 + 385 | 0] = 0;
                                                           HEAP8[$3_1 + 386 | 0] = 1;
                                                           if (!$34_1) {
                                                            break block98
                                                           }
                                                           if (!($16_1 > 5.0)) {
                                                            break block98
                                                           }
                                                           HEAP8[$3_1 + 376 | 0] = 11;
                                                           HEAP8[$3_1 + 397 | 0] = 0;
                                                           HEAP32[$3_1 + 72 >> 2] = 0;
                                                           HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                           HEAP32[$3_1 + 64 >> 2] = 0;
                                                           HEAP32[$3_1 + 68 >> 2] = 0;
                                                           HEAP16[$3_1 + 382 >> 1] = 0;
                                                           HEAP32[$3_1 + 248 >> 2] = 0;
                                                           HEAP32[$3_1 + 252 >> 2] = 0;
                                                           break block98;
                                                          }
                                                          $5_1 = $5_1 + -2.15;
                                                          $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
                                                          $5_1 = $5_1 > 0.0 ? $5_1 : 0.0;
                                                          $7_1 = $7_1 + $5_1 * $17_1;
                                                          HEAPF64[$3_1 + 16 >> 3] = $7_1;
                                                          HEAPF64[$3_1 + 8 >> 3] = $18 + $5_1 * $14_1;
                                                          $10_1 = $10_1 + $5_1 * $6_1;
                                                          HEAPF64[$3_1 >> 3] = $10_1;
                                                         }
                                                         HEAPF64[$3_1 + 40 >> 3] = $17_1 * $2_1;
                                                         HEAPF64[$3_1 + 32 >> 3] = $14_1 * $2_1;
                                                         HEAPF64[$3_1 + 24 >> 3] = $6_1 * $2_1;
                                                         $2_1 = $2($10_1, $7_1);
                                                         if ($2_1 > HEAPF64[$3_1 + 8 >> 3]) {
                                                          HEAPF64[$3_1 + 8 >> 3] = $2_1
                                                         }
                                                         $9_1 = HEAPU8[$3_1 + 382 | 0];
                                                         $2_1 = HEAPF64[$3_1 + 128 >> 3];
                                                         $11($0_1);
                                                         HEAP8[$3_1 + 397 | 0] = 0;
                                                         HEAPF64[$3_1 + 128 >> 3] = $2_1;
                                                         HEAP8[$3_1 + 382 | 0] = $9_1;
                                                         break block98;
                                                        }
                                                        $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                        $5_1 = ($2_1 + -8.0) / 9.0;
                                                        $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
                                                        $5_1 = Math_min($5_1 > 0.0 ? $5_1 : 0.0, 1.0);
                                                        $5_1 = 1.0 - $5_1 * $5_1 * (3.0 - ($5_1 + $5_1));
                                                        $5_1 = $5_1 != $5_1 ? .05 : $5_1;
                                                        $5_1 = HEAPF64[$3_1 + 176 >> 3] * ($5_1 > .05 ? $5_1 : .05);
                                                        HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 168 >> 3] * $5_1;
                                                        HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 160 >> 3] * $5_1;
                                                        HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 152 >> 3] * $5_1;
                                                        if ($2_1 < 9.0) {
                                                         $5_1 = HEAPF64[$3_1 + 112 >> 3];
                                                         $5_1 = $5_1 != $5_1 ? 1.0 : $5_1;
                                                         HEAPF64[$3_1 + 112 >> 3] = $5_1 > 1.0 ? $5_1 : 1.0;
                                                        }
                                                        if (!$36_1) {
                                                         break block218
                                                        }
                                                        if (!($2_1 > 11.0)) {
                                                         break block218
                                                        }
                                                        if (!(HEAPF64[$3_1 + 128 >> 3] <= 0.0)) {
                                                         break block218
                                                        }
                                                        HEAP32[$3_1 + 128 >> 2] = -755914244;
                                                        HEAP32[$3_1 + 132 >> 2] = 1062232653;
                                                        break block218;
                                                       }
                                                       HEAPF64[$3_1 + 32 >> 3] = $2_1 * .9;
                                                       break block91;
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
                                                       if (!$35_1 | !($2_1 > 20.0)) {
                                                        break block31
                                                       }
                                                      }
                                                      $9_1 = HEAPU8[$3_1 + 382 | 0];
                                                      if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                                                       HEAP8[$3_1 + 396 | 0] = 1
                                                      }
                                                      HEAP8[$3_1 + 383 | 0] = 0;
                                                      HEAP32[$3_1 + 72 >> 2] = 0;
                                                      HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                      HEAP32[$3_1 + 64 >> 2] = 0;
                                                      HEAP32[$3_1 + 68 >> 2] = 0;
                                                      HEAP8[$3_1 + 376 | 0] = 1;
                                                      HEAP8[$3_1 + 382 | 0] = $9_1;
                                                      HEAP32[$3_1 + 248 >> 2] = 0;
                                                      HEAP32[$3_1 + 252 >> 2] = 0;
                                                      break block31;
                                                     }
                                                     $2_1 = HEAPU8[$3_1 + 385 | 0] == 1 ? .86 : .92;
                                                     HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * $2_1;
                                                     HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * $2_1;
                                                     HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * $2_1;
                                                     $2_1 = 62.0;
                                                     if (($15_1 | 0) == 22) {
                                                      break block221
                                                     }
                                                     $2_1 = HEAPF64[$3_1 + 144 >> 3];
                                                     if (($15_1 | 0) != 13) {
                                                      break block221
                                                     }
                                                     if (!($9_1 & 4)) {
                                                      break block222
                                                     }
                                                     $5_1 = HEAPF64[$3_1 + 88 >> 3];
                                                     if (!($5_1 > 420.0)) {
                                                      break block222
                                                     }
                                                     if (!(HEAPF64[$3_1 + 64 >> 3] > 2.0)) {
                                                      break block222
                                                     }
                                                     HEAPF64[$3_1 + 88 >> 3] = $5_1 + -420.0;
                                                     $8($0_1);
                                                     break block31;
                                                    }
                                                    if (!($9_1 & 12)) {
                                                     break block93
                                                    }
                                                    if ($18 < 54.0) {
                                                     break block95
                                                    }
                                                   }
                                                   $33_1 = HEAPF64[$3_1 + 232 >> 3];
                                                   $2_1 = $18 / $33_1;
                                                   $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                                   $21_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                                                   $10_1 = HEAPF64[$3_1 + 224 >> 3];
                                                   $6_1 = HEAPF64[$3_1 + 216 >> 3];
                                                   $16_1 = HEAPF64[$3_1 + 208 >> 3];
                                                   $24_1 = HEAPF64[$3_1 + 200 >> 3];
                                                   $7_1 = HEAPF64[$3_1 + 192 >> 3];
                                                   $27_1 = HEAPF64[$3_1 + 184 >> 3];
                                                   $2_1 = HEAPF64[$3_1 + 16 >> 3];
                                                   $5_1 = HEAPF64[$3_1 >> 3];
                                                   $13 = HEAPF64[$3_1 + 8 >> 3];
                                                   block226 : {
                                                    block228 : {
                                                     block227 : {
                                                      block224 : {
                                                       switch (HEAPU8[$3_1 + 380 | 0] - 1 | 0) {
                                                       default:
                                                        $9_1 = HEAPU8[$3_1 + 381 | 0];
                                                        $6_1 = HEAPF64[$3_1 + 40 >> 3];
                                                        $7_1 = HEAPF64[$3_1 + 32 >> 3];
                                                        $17_1 = HEAPF64[$3_1 + 24 >> 3];
                                                        if (!($18 > 6.0)) {
                                                         break block226
                                                        }
                                                        if (($12_1 | $15_1) & 255) {
                                                         break block226
                                                        }
                                                        $15_1 = HEAP32[$3_1 + 404 >> 2];
                                                        $14_1 = +($15_1 >> 24) / 127.0;
                                                        $22 = +($15_1 << 8 >> 24) / 127.0;
                                                        $15_1 = HEAPF64[$31_1 >> 3] > 0.0 ? $32_1 : $19_1;
                                                        $26_1 = HEAPF64[$15_1 >> 3] - $5_1;
                                                        $28_1 = HEAPF64[$15_1 + 16 >> 3] - $2_1;
                                                        $30_1 = Math_sqrt($26_1 * $26_1 + $28_1 * $28_1);
                                                        if (!($30_1 > .5)) {
                                                         break block227
                                                        }
                                                        $28_1 = $28_1 / $30_1;
                                                        $26_1 = $26_1 / $30_1;
                                                        break block228;
                                                       case 0:
                                                        $17_1 = 1.0 - $21_1;
                                                        $14_1 = 1.0 - $89($17_1, 1.7);
                                                        $6_1 = $6_1 - $7_1;
                                                        block230 : {
                                                         if (!($6_1 > 300.0)) {
                                                          $6_1 = $6_1 * (1.0 - $17_1 * ($17_1 * $17_1));
                                                          break block230;
                                                         }
                                                         $17_1 = $87(($94($6_1) + -2.1972245773362196) * $14_1 + 2.1972245773362196) + (1.0 - $14_1) * -9.0;
                                                         $17_1 = $17_1 != $17_1 ? $6_1 : $17_1;
                                                         $6_1 = $6_1 != $6_1 ? $17_1 : $6_1;
                                                         $6_1 = $6_1 > $17_1 ? $17_1 : $6_1;
                                                        }
                                                        HEAP8[$3_1 + 385 | 0] = 0;
                                                        HEAP8[$3_1 + 386 | 0] = 1;
                                                        $6_1 = $7_1 + $6_1;
                                                        HEAPF64[$3_1 + 8 >> 3] = $6_1;
                                                        HEAPF64[$3_1 + 288 >> 3] = $6_1 - $7_1;
                                                        $7_1 = $24_1 + ($10_1 - $24_1) * $14_1;
                                                        HEAPF64[$3_1 + 16 >> 3] = $7_1;
                                                        $10_1 = $27_1 + ($16_1 - $27_1) * $14_1;
                                                        HEAPF64[$3_1 >> 3] = $10_1;
                                                        $16_1 = $1_1 != $1_1 ? 1.0e-05 : $1_1;
                                                        $16_1 = 1.0 / ($16_1 > 1.0e-05 ? $16_1 : 1.0e-05);
                                                        HEAPF64[$3_1 + 40 >> 3] = $16_1 * ($7_1 - $2_1);
                                                        HEAPF64[$3_1 + 32 >> 3] = $16_1 * ($6_1 - $13);
                                                        HEAPF64[$3_1 + 24 >> 3] = $16_1 * ($10_1 - $5_1);
                                                        $9_1 = HEAP32[264514];
                                                        if (!($13 < 1230.0)) {
                                                         break block231
                                                        }
                                                        if (!($6_1 >= 1230.0)) {
                                                         break block231
                                                        }
                                                        if ($9_1 >>> 0 < 64) {
                                                         break block232
                                                        }
                                                        break block231;
                                                       case 1:
                                                        break block224;
                                                       };
                                                      }
                                                      $14_1 = $7_1 - $6_1;
                                                      $14_1 = $14_1 != $14_1 ? .01 : $14_1;
                                                      $22 = $14_1 > .01 ? $14_1 : .01;
                                                      block234 : {
                                                       if (!($22 > 300.0)) {
                                                        $14_1 = $22 * (1.0 - $21_1 * $21_1);
                                                        break block234;
                                                       }
                                                       if (!($21_1 < .86)) {
                                                        $14_1 = (($21_1 + -.86) / -.14 + 1.0) * 165.0;
                                                        break block234;
                                                       }
                                                       $14_1 = $94($22);
                                                       $14_1 = $87($14_1 + (5.10594547390058 - $14_1) * $89($21_1 / .86, 1.12));
                                                      }
                                                      HEAP8[$3_1 + 385 | 0] = 0;
                                                      HEAP8[$3_1 + 386 | 0] = 1;
                                                      $14_1 = $6_1 + $14_1;
                                                      HEAPF64[$3_1 + 8 >> 3] = $14_1;
                                                      HEAPF64[$3_1 + 288 >> 3] = $7_1 - $14_1;
                                                      $17_1 = $24_1 + ($10_1 - $24_1) * $21_1;
                                                      HEAPF64[$3_1 + 16 >> 3] = $17_1;
                                                      $18 = $27_1 + ($16_1 - $27_1) * $21_1;
                                                      HEAPF64[$3_1 >> 3] = $18;
                                                      $7_1 = $1_1 != $1_1 ? 1.0e-05 : $1_1;
                                                      $7_1 = 1.0 / ($7_1 > 1.0e-05 ? $7_1 : 1.0e-05);
                                                      HEAPF64[$3_1 + 40 >> 3] = $7_1 * ($17_1 - $2_1);
                                                      HEAPF64[$3_1 + 32 >> 3] = $7_1 * ($14_1 - $13);
                                                      HEAPF64[$3_1 + 24 >> 3] = $7_1 * ($18 - $5_1);
                                                      if (!($13 > 1880.0)) {
                                                       break block236
                                                      }
                                                      if (!($14_1 <= 1880.0)) {
                                                       break block236
                                                      }
                                                      $9_1 = HEAP32[264514];
                                                      if ($9_1 >>> 0 < 64) {
                                                       break block237
                                                      }
                                                      break block236;
                                                     }
                                                     $26_1 = HEAPF64[$3_1 + 48 >> 3];
                                                     $28_1 = $86($26_1);
                                                     $26_1 = $90($26_1);
                                                    }
                                                    $30_1 = $1_1 * 46.0;
                                                    $6_1 = $6_1 + $30_1 * ($22 * $26_1 + $14_1 * $28_1);
                                                    $7_1 = $7_1 + $30_1 * ($14_1 * 0.0 + $22 * 0.0);
                                                    $17_1 = $17_1 + $30_1 * ($14_1 * $26_1 - $22 * $28_1);
                                                   }
                                                   block240 : {
                                                    block239 : {
                                                     $4_1 = ($12_1 | 0) == 1;
                                                     $12_1 = $13 > 1500.0;
                                                     $25_1 = $4_1 & !$12_1;
                                                     if (!$25_1) {
                                                      if ($12_1) {
                                                       break block239
                                                      }
                                                      if (($9_1 & 255) >>> 0 > 2) {
                                                       break block240
                                                      }
                                                      $10_1 = $87(($21_1 * ($21_1 * 1.15) + .16) * -$1_1);
                                                      $7_1 = $10_1 * ($7_1 - $1_1 * ($21_1 * 10.0 + 16.0));
                                                      $14_1 = $10_1 * $6_1;
                                                      $17_1 = $10_1 * $17_1;
                                                      break block241;
                                                     }
                                                     $14_1 = 1.0 - $87($1_1 * -9.0);
                                                     $26_1 = $10_1 - $2_1;
                                                     $10_1 = ($33_1 - $18) / 60.0;
                                                     $10_1 = $10_1 != $10_1 ? .1 : $10_1;
                                                     $22 = $10_1 > .1 ? $10_1 : .1;
                                                     $10_1 = $26_1 / $22 * 1.22;
                                                     $26_1 = $10_1;
                                                     $16_1 = ($16_1 - $5_1) / $22 * 1.22;
                                                     $10_1 = Math_sqrt($16_1 * $16_1 + $10_1 * $10_1);
                                                     $10_1 = $10_1 != $10_1 ? 1.0 : $10_1;
                                                     $10_1 = 560.0 / ($10_1 > 1.0 ? $10_1 : 1.0);
                                                     $10_1 = $10_1 != $10_1 ? 1.0 : $10_1;
                                                     $10_1 = $10_1 < 1.0 ? $10_1 : 1.0;
                                                     $22 = $14_1 * ($26_1 * $10_1 - $6_1);
                                                     $16_1 = $14_1 * ($16_1 * $10_1 - $17_1);
                                                     $14_1 = $6_1 + $22;
                                                     $17_1 = $17_1 + $16_1;
                                                     if ($33_1 + -14.0 < $18) {
                                                      $6_1 = 420.0
                                                     } else {
                                                      $6_1 = ($3($5_1, $2_1) & 255) == 2 ? 120.0 : 42.0
                                                     }
                                                     $7_1 = $7_1 - $1_1 * $6_1;
                                                     $7_1 = $7_1 != $7_1 ? 62.0 : $7_1;
                                                     $7_1 = $7_1 < 62.0 ? $7_1 : 62.0;
                                                     break block241;
                                                    }
                                                    $10_1 = $87(($21_1 * ($21_1 * 2.6) + .4) * -$1_1);
                                                    $14_1 = $10_1 * $6_1;
                                                    $7_1 = $10_1 * $7_1;
                                                    $17_1 = $10_1 * $17_1;
                                                    break block241;
                                                   }
                                                   $7_1 = $7_1 - $1_1 * (($3($5_1, $2_1) & 255) == 2 ? 130.0 : $18 > 110.0 ? 60.0 : 16.0);
                                                   $10_1 = $87($1_1 * -.2);
                                                   $14_1 = $10_1 * $6_1;
                                                   $17_1 = $10_1 * $17_1;
                                                   break block241;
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
                                                  if (!($2_1 > 46.0)) {
                                                   if (!$9_1) {
                                                    break block31
                                                   }
                                                   if (!($2_1 > 26.0)) {
                                                    break block31
                                                   }
                                                  }
                                                  HEAP32[$3_1 + 72 >> 2] = 0;
                                                  HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                  HEAP32[$3_1 + 64 >> 2] = 0;
                                                  HEAP32[$3_1 + 68 >> 2] = 0;
                                                  HEAP8[$3_1 + 376 | 0] = 16;
                                                  HEAP16[$3_1 + 382 >> 1] = 0;
                                                  HEAP32[$3_1 + 248 >> 2] = 0;
                                                  HEAP32[$3_1 + 252 >> 2] = 0;
                                                  $12_1 = HEAP32[264514];
                                                  if ($12_1 >>> 0 > 63) {
                                                   break block31
                                                  }
                                                  $9_1 = Math_imul($12_1, 80);
                                                  HEAP32[$9_1 + 1058072 >> 2] = $23_1;
                                                  HEAP32[$9_1 + 1058068 >> 2] = $0_1;
                                                  HEAP32[$9_1 + 1058064 >> 2] = 26;
                                                  $8_1 = HEAP32[$3_1 + 4 >> 2];
                                                  $4_1 = $9_1;
                                                  HEAP32[$4_1 + 1058080 >> 2] = HEAP32[$3_1 >> 2];
                                                  HEAP32[$4_1 + 1058084 >> 2] = $8_1;
                                                  $4_1 = HEAP32[$3_1 + 12 >> 2];
                                                  HEAP32[$9_1 + 1058088 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                  HEAP32[$9_1 + 1058092 >> 2] = $4_1;
                                                  $8_1 = HEAP32[$3_1 + 20 >> 2];
                                                  $4_1 = $9_1;
                                                  HEAP32[$4_1 + 1058096 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                  HEAP32[$4_1 + 1058100 >> 2] = $8_1;
                                                  HEAP32[$4_1 + 1058104 >> 2] = 0;
                                                  HEAP32[$4_1 + 1058108 >> 2] = 0;
                                                  HEAP32[$4_1 + 1058112 >> 2] = 0;
                                                  HEAP32[$4_1 + 1058116 >> 2] = 0;
                                                  HEAP32[$4_1 + 1058120 >> 2] = 0;
                                                  HEAP32[$4_1 + 1058124 >> 2] = 0;
                                                  HEAP32[$4_1 + 1058136 >> 2] = 0;
                                                  HEAP32[$4_1 + 1058140 >> 2] = 0;
                                                  HEAP32[$4_1 + 1058128 >> 2] = 0;
                                                  HEAP32[$4_1 + 1058132 >> 2] = 1072693248;
                                                  HEAP32[264514] = $12_1 + 1;
                                                  $12_1 = HEAP32[263903] + 1 | 0;
                                                  HEAP32[$4_1 + 1058076 >> 2] = $12_1;
                                                  HEAP32[263903] = $12_1;
                                                  break block31;
                                                 }
                                                 HEAP32[$3_1 + 112 >> 2] = 0;
                                                 HEAP32[$3_1 + 116 >> 2] = 1074266112;
                                                 HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .86;
                                                 HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .86;
                                                 HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .86;
                                                 if (!(HEAPF64[$3_1 + 64 >> 3] > 22.0)) {
                                                  break block31
                                                 }
                                                 if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                                                  HEAP8[$3_1 + 396 | 0] = 1
                                                 }
                                                 HEAP8[$3_1 + 383 | 0] = 0;
                                                 HEAP32[$3_1 + 72 >> 2] = 0;
                                                 HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                 HEAP32[$3_1 + 64 >> 2] = 0;
                                                 HEAP32[$3_1 + 68 >> 2] = 0;
                                                 HEAP8[$3_1 + 376 | 0] = 1;
                                                 HEAP32[$3_1 + 248 >> 2] = 0;
                                                 HEAP32[$3_1 + 252 >> 2] = 0;
                                                 HEAP32[$3_1 + 112 >> 2] = 0;
                                                 HEAP32[$3_1 + 116 >> 2] = 1077411840;
                                                 $2_1 = HEAPF64[$19_1 + 312 >> 3];
                                                 $2_1 = $2_1 != $2_1 ? 20.0 : $2_1;
                                                 HEAPF64[$19_1 + 312 >> 3] = $2_1 > 20.0 ? $2_1 : 20.0;
                                                 break block31;
                                                }
                                                if (HEAPU8[$19_1 + 376 | 0] == 18) {
                                                 break block98
                                                }
                                                if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                                                 HEAP8[$3_1 + 396 | 0] = 1
                                                }
                                                HEAP8[$3_1 + 383 | 0] = 0;
                                                HEAP32[$3_1 + 72 >> 2] = 0;
                                                HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                HEAP32[$3_1 + 64 >> 2] = 0;
                                                HEAP32[$3_1 + 68 >> 2] = 0;
                                                HEAP8[$3_1 + 376 | 0] = 1;
                                                HEAP32[$3_1 + 248 >> 2] = 0;
                                                HEAP32[$3_1 + 252 >> 2] = 0;
                                                break block98;
                                               }
                                               HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .9;
                                               HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .9;
                                               HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .9;
                                               break block31;
                                              }
                                              HEAP32[$3_1 + 40 >> 2] = 0;
                                              HEAP32[$3_1 + 44 >> 2] = 0;
                                              HEAP32[$3_1 + 32 >> 2] = 0;
                                              HEAP32[$3_1 + 36 >> 2] = 0;
                                              HEAP32[$3_1 + 24 >> 2] = 0;
                                              HEAP32[$3_1 + 28 >> 2] = 0;
                                              break block31;
                                             }
                                             $2_1 = HEAPF64[$3_1 + 32 >> 3] + $1_1 * -60.0;
                                             $2_1 = $2_1 != $2_1 ? -42.0 : $2_1;
                                             $5_1 = (HEAPU8[$3_1 + 385 | 0] == 1 ? 0.0 : -0.0) + ($2_1 > -42.0 ? $2_1 : -42.0);
                                             break block63;
                                            }
                                            $13 = -1.0;
                                            break block105;
                                           }
                                           if ($2_1 > 52.0) {
                                            break block123
                                           }
                                           break block98;
                                          }
                                          $12_1 = Math_imul($15_1, 80);
                                          HEAP32[$12_1 + 1058072 >> 2] = $23_1;
                                          HEAP32[$12_1 + 1058068 >> 2] = $0_1;
                                          HEAP32[$12_1 + 1058064 >> 2] = 16;
                                          $4_1 = HEAP32[$11_1 + 124 >> 2];
                                          $8_1 = $12_1;
                                          HEAP32[$8_1 + 1058080 >> 2] = HEAP32[$11_1 + 120 >> 2];
                                          HEAP32[$8_1 + 1058084 >> 2] = $4_1;
                                          $4_1 = $8_1;
                                          $8_1 = HEAP32[$11_1 + 132 >> 2];
                                          HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$11_1 + 128 >> 2];
                                          HEAP32[$4_1 + 1058092 >> 2] = $8_1;
                                          $8_1 = $4_1;
                                          $4_1 = HEAP32[$11_1 + 140 >> 2];
                                          HEAP32[$8_1 + 1058096 >> 2] = HEAP32[$11_1 + 136 >> 2];
                                          HEAP32[$8_1 + 1058100 >> 2] = $4_1;
                                          $4_1 = $8_1;
                                          $8_1 = HEAP32[$11_1 + 100 >> 2];
                                          HEAP32[$4_1 + 1058104 >> 2] = HEAP32[$11_1 + 96 >> 2];
                                          HEAP32[$4_1 + 1058108 >> 2] = $8_1;
                                          $8_1 = $4_1;
                                          $4_1 = HEAP32[$11_1 + 108 >> 2];
                                          HEAP32[$8_1 + 1058112 >> 2] = HEAP32[$11_1 + 104 >> 2];
                                          HEAP32[$8_1 + 1058116 >> 2] = $4_1;
                                          $4_1 = $8_1;
                                          $8_1 = HEAP32[$11_1 + 116 >> 2];
                                          HEAP32[$4_1 + 1058120 >> 2] = HEAP32[$11_1 + 112 >> 2];
                                          HEAP32[$4_1 + 1058124 >> 2] = $8_1;
                                          $25_1 = HEAP32[263903] + 1 | 0;
                                          HEAP32[$4_1 + 1058076 >> 2] = $25_1;
                                          HEAP32[263903] = $25_1;
                                          HEAP32[$4_1 + 1058136 >> 2] = 0;
                                          HEAP32[$4_1 + 1058140 >> 2] = 0;
                                          HEAPF64[$4_1 + 1058128 >> 3] = $33_1 * .6;
                                          HEAP32[264514] = $15_1 + 1;
                                          break block146;
                                         }
                                         $15_1 = Math_imul($25_1, 80);
                                         HEAP32[$15_1 + 1058072 >> 2] = $23_1;
                                         HEAP32[$15_1 + 1058068 >> 2] = $0_1;
                                         HEAP32[$15_1 + 1058064 >> 2] = 2;
                                         $4_1 = HEAP32[$11_1 + 124 >> 2];
                                         $8_1 = $15_1;
                                         HEAP32[$8_1 + 1058080 >> 2] = HEAP32[$11_1 + 120 >> 2];
                                         HEAP32[$8_1 + 1058084 >> 2] = $4_1;
                                         $4_1 = $8_1;
                                         $8_1 = HEAP32[$11_1 + 132 >> 2];
                                         HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$11_1 + 128 >> 2];
                                         HEAP32[$4_1 + 1058092 >> 2] = $8_1;
                                         $8_1 = $4_1;
                                         $4_1 = HEAP32[$11_1 + 140 >> 2];
                                         HEAP32[$8_1 + 1058096 >> 2] = HEAP32[$11_1 + 136 >> 2];
                                         HEAP32[$8_1 + 1058100 >> 2] = $4_1;
                                         $4_1 = $8_1;
                                         $8_1 = HEAP32[$11_1 + 100 >> 2];
                                         HEAP32[$4_1 + 1058104 >> 2] = HEAP32[$11_1 + 96 >> 2];
                                         HEAP32[$4_1 + 1058108 >> 2] = $8_1;
                                         $8_1 = $4_1;
                                         $4_1 = HEAP32[$11_1 + 108 >> 2];
                                         HEAP32[$8_1 + 1058112 >> 2] = HEAP32[$11_1 + 104 >> 2];
                                         HEAP32[$8_1 + 1058116 >> 2] = $4_1;
                                         $4_1 = $8_1;
                                         $8_1 = HEAP32[$11_1 + 116 >> 2];
                                         HEAP32[$4_1 + 1058120 >> 2] = HEAP32[$11_1 + 112 >> 2];
                                         HEAP32[$4_1 + 1058124 >> 2] = $8_1;
                                         $29_1 = HEAP32[263903] + 1 | 0;
                                         HEAP32[$4_1 + 1058076 >> 2] = $29_1;
                                         HEAP32[263903] = $29_1;
                                         HEAPF64[$4_1 + 1058136 >> 3] = $10_1;
                                         HEAPF64[$4_1 + 1058128 >> 3] = $33_1;
                                         HEAP32[264514] = $25_1 + 1;
                                         break block150;
                                        }
                                        $3_1 = Math_imul($9_1, 80);
                                        HEAP32[$3_1 + 1058136 >> 2] = 0;
                                        HEAP32[$3_1 + 1058140 >> 2] = 0;
                                        HEAP32[$3_1 + 1058128 >> 2] = 0;
                                        HEAP32[$3_1 + 1058132 >> 2] = 1072693248;
                                        HEAP32[$3_1 + 1058120 >> 2] = 0;
                                        HEAP32[$3_1 + 1058124 >> 2] = 0;
                                        HEAP32[$3_1 + 1058112 >> 2] = 0;
                                        HEAP32[$3_1 + 1058116 >> 2] = 1072693248;
                                        HEAP32[$3_1 + 1058104 >> 2] = 0;
                                        HEAP32[$3_1 + 1058108 >> 2] = 0;
                                        HEAPF64[$3_1 + 1058096 >> 3] = $7_1;
                                        HEAP32[$3_1 + 1058088 >> 2] = 0;
                                        HEAP32[$3_1 + 1058092 >> 2] = 1084106752;
                                        HEAPF64[$3_1 + 1058080 >> 3] = $10_1;
                                        HEAP32[$3_1 + 1058072 >> 2] = $0_1;
                                        HEAP32[$3_1 + 1058068 >> 2] = $23_1;
                                        HEAP32[$3_1 + 1058064 >> 2] = 10;
                                        $9_1 = $9_1 + 1 | 0;
                                        HEAP32[264514] = $9_1;
                                        $12_1 = HEAP32[263903] + 1 | 0;
                                        HEAP32[$3_1 + 1058076 >> 2] = $12_1;
                                        HEAP32[263903] = $12_1;
                                        break block231;
                                       }
                                       $3_1 = Math_imul($9_1, 80);
                                       HEAP32[$3_1 + 1058136 >> 2] = 0;
                                       HEAP32[$3_1 + 1058140 >> 2] = 0;
                                       HEAP32[$3_1 + 1058128 >> 2] = 0;
                                       HEAP32[$3_1 + 1058132 >> 2] = 1072693248;
                                       HEAP32[$3_1 + 1058120 >> 2] = 0;
                                       HEAP32[$3_1 + 1058124 >> 2] = 0;
                                       HEAP32[$3_1 + 1058112 >> 2] = 0;
                                       HEAP32[$3_1 + 1058116 >> 2] = -1074790400;
                                       HEAP32[$3_1 + 1058104 >> 2] = 0;
                                       HEAP32[$3_1 + 1058108 >> 2] = 0;
                                       HEAPF64[$3_1 + 1058096 >> 3] = $17_1;
                                       HEAP32[$3_1 + 1058088 >> 2] = 0;
                                       HEAP32[$3_1 + 1058092 >> 2] = 1084055552;
                                       HEAPF64[$3_1 + 1058080 >> 3] = $18;
                                       HEAP32[$3_1 + 1058072 >> 2] = $0_1;
                                       HEAP32[$3_1 + 1058068 >> 2] = $23_1;
                                       HEAP32[$3_1 + 1058064 >> 2] = 10;
                                       HEAP32[264514] = $9_1 + 1;
                                       $9_1 = HEAP32[263903] + 1 | 0;
                                       HEAP32[$3_1 + 1058076 >> 2] = $9_1;
                                       HEAP32[263903] = $9_1;
                                       break block236;
                                      }
                                      $6_1 = Math_ceil($1_1 * Math_sqrt($17_1 * $17_1 + $7_1 * $7_1 + $14_1 * $14_1) / 3.0);
                                      $6_1 = $6_1 != $6_1 ? 1.0 : $6_1;
                                      $6_1 = $6_1 > 1.0 ? $6_1 : 1.0;
                                      $20_1 = $6_1 >= -2147483648.0;
                                      $30_1 = +(($9_1 & 255) >>> 0);
                                      $15_1 = 0;
                                      $12_1 = $6_1 == $6_1 ? ($6_1 > 2147483647.0 ? 2147483647 : $20_1 ? (Math_abs($6_1) < 2147483648.0 ? ~~$6_1 : -2147483648) : -2147483648) : 0;
                                      $1_1 = $1_1 / +($12_1 | 0);
                                      $6_1 = $14_1 * $1_1;
                                      $10_1 = $7_1 * $1_1;
                                      $16_1 = $17_1 * $1_1;
                                      block249 : {
                                       if (!($13 > 1500.0)) {
                                        if (($12_1 | 0) <= 0) {
                                         break block249
                                        }
                                        $29_1 = $9_1 & 255;
                                        $32_1 = $29_1 >>> 0 > 2 & $18 < 135.0;
                                        $39_1 = $30_1 * .15 + .55;
                                        $31_1 = $33_1 + -8.0 > $18 & $25_1;
                                        while (1) {
                                         $5_1 = $16_1 + $5_1;
                                         $2_1 = $6_1 + $2_1;
                                         $16_1 = $2($5_1, $2_1);
                                         $15_1 = $3($5_1, $2_1);
                                         HEAPF64[$11_1 + 208 >> 3] = $2_1;
                                         $6_1 = $10_1 + $13;
                                         HEAPF64[$11_1 + 200 >> 3] = $6_1;
                                         HEAPF64[$11_1 + 192 >> 3] = $5_1;
                                         $6($11_1 + 80 | 0, $11_1 + 192 | 0, .4);
                                         block250 : {
                                          if (!(HEAP32[$11_1 + 80 >> 2] & 1)) {
                                           break block250
                                          }
                                          $19_1 = HEAP32[$11_1 + 84 >> 2];
                                          HEAP8[$19_1 + 1055492 | 0] = 0;
                                          $13 = Math_sqrt($14_1 * $14_1 + ($7_1 * $7_1 + $17_1 * $17_1));
                                          block252 : {
                                           if (!($13 > 1.0e-09)) {
                                            $13 = 1.0;
                                            $22 = 0.0;
                                            $10_1 = 0.0;
                                            break block252;
                                           }
                                           $10_1 = 1.0 / $13;
                                           $13 = $14_1 * $10_1;
                                           $22 = $7_1 * $10_1;
                                           $10_1 = $17_1 * $10_1;
                                          }
                                          $20_1 = HEAP32[264514];
                                          if ($20_1 >>> 0 < 64) {
                                           $9_1 = Math_imul($20_1, 80);
                                           $4_1 = $9_1;
                                           HEAP32[$4_1 + 1058136 >> 2] = 0;
                                           HEAP32[$4_1 + 1058140 >> 2] = 0;
                                           HEAPF64[$4_1 + 1058128 >> 3] = $19_1 >>> 0;
                                           HEAPF64[$4_1 + 1058120 >> 3] = $13;
                                           HEAPF64[$4_1 + 1058112 >> 3] = $22;
                                           HEAPF64[$4_1 + 1058104 >> 3] = $10_1;
                                           HEAPF64[$4_1 + 1058096 >> 3] = $2_1;
                                           HEAPF64[$4_1 + 1058088 >> 3] = $6_1;
                                           HEAPF64[$4_1 + 1058080 >> 3] = $5_1;
                                           HEAP32[$4_1 + 1058072 >> 2] = $0_1;
                                           HEAP32[$4_1 + 1058068 >> 2] = $23_1;
                                           HEAP32[$4_1 + 1058064 >> 2] = 9;
                                           HEAP32[264514] = $20_1 + 1;
                                           $20_1 = HEAP32[263903] + 1 | 0;
                                           HEAP32[$4_1 + 1058076 >> 2] = $20_1;
                                           HEAP32[263903] = $20_1;
                                          }
                                          $14_1 = $14_1 * .8;
                                          $7_1 = $7_1 * .8;
                                          $17_1 = $17_1 * .8;
                                          if (!(HEAPF64[131931] > .3)) {
                                           break block250
                                          }
                                          HEAP32[263866] = -1030792151;
                                          HEAP32[263867] = 1070344437;
                                          HEAP32[263864] = 0;
                                          HEAP32[263865] = 1075052544;
                                          HEAP32[263862] = -1030792151;
                                          HEAP32[263863] = 1070344437;
                                         }
                                         block258 : {
                                          block281 : {
                                           block280 : {
                                            block278 : {
                                             block279 : {
                                              block262 : {
                                               block263 : {
                                                block266 : {
                                                 block256 : {
                                                  block257 : {
                                                   $13 = $16_1 + .35;
                                                   if (!($18 < 8.0 & $13 > $6_1)) {
                                                    $9_1 = $15_1 & 255;
                                                    $15_1 = $6_1 < $13;
                                                    if ($15_1 & $31_1) {
                                                     break block256
                                                    }
                                                    if ($15_1) {
                                                     break block257
                                                    }
                                                    $13 = $6_1;
                                                    break block258;
                                                   }
                                                   $7_1 = $7_1 != $7_1 ? 5.0 : $7_1;
                                                   $7_1 = $7_1 > 5.0 ? $7_1 : 5.0;
                                                   break block258;
                                                  }
                                                  $6_1 = Math_sqrt($17_1 * $17_1 + $14_1 * $14_1);
                                                  block261 : {
                                                   if (!(($9_1 | 0) == 2 & $29_1 >>> 0 >= 3)) {
                                                    if (!$9_1) {
                                                     break block261
                                                    }
                                                    if (!($6_1 > 34.0)) {
                                                     break block261
                                                    }
                                                    $15_1 = HEAPU8[$3_1 + 384 | 0];
                                                    break block262;
                                                   }
                                                   $15_1 = HEAPU8[$3_1 + 384 | 0];
                                                   if (!($6_1 > 60.0)) {
                                                    break block263
                                                   }
                                                   $20_1 = $15_1 & 255;
                                                   if ($20_1 >>> 0 > 13) {
                                                    break block263
                                                   }
                                                   $9_1 = $20_1 >>> 0 <= 10 ? 10 : $20_1;
                                                   HEAP8[$3_1 + 384 | 0] = $9_1 + 1;
                                                   $4_1 = $11_1;
                                                   HEAP32[$4_1 + 216 >> 2] = 0;
                                                   HEAP32[$4_1 + 220 >> 2] = 1076363264;
                                                   HEAP32[$4_1 + 208 >> 2] = 0;
                                                   HEAP32[$4_1 + 212 >> 2] = 1077018624;
                                                   HEAP32[$4_1 + 200 >> 2] = 0;
                                                   HEAP32[$4_1 + 204 >> 2] = 1077411840;
                                                   HEAP32[$4_1 + 192 >> 2] = 0;
                                                   HEAP32[$4_1 + 196 >> 2] = 1077805056;
                                                   $7_1 = HEAPF64[($4_1 + ($9_1 << 3) | 0) + 112 >> 3];
                                                   HEAP32[$3_1 + 280 >> 2] = 0;
                                                   HEAP32[$3_1 + 284 >> 2] = 1072693248;
                                                   $14_1 = $14_1 * .7;
                                                   $17_1 = $17_1 * .7;
                                                   $10_1 = Math_sqrt($14_1 * $14_1 + ($17_1 * $17_1 + $7_1 * $7_1));
                                                   block265 : {
                                                    if (!($10_1 > 1.0e-09)) {
                                                     $10_1 = 1.0;
                                                     $28_1 = 0.0;
                                                     $22 = 0.0;
                                                     break block265;
                                                    }
                                                    $22 = 1.0 / $10_1;
                                                    $10_1 = $14_1 * $22;
                                                    $28_1 = $7_1 * $22;
                                                    $22 = $17_1 * $22;
                                                   }
                                                   $15_1 = HEAP32[264514];
                                                   if ($15_1 >>> 0 > 63) {
                                                    break block258
                                                   }
                                                   $9_1 = Math_imul($15_1, 80);
                                                   $4_1 = $9_1;
                                                   HEAP32[$4_1 + 1058136 >> 2] = 0;
                                                   HEAP32[$4_1 + 1058140 >> 2] = 1073741824;
                                                   HEAPF64[$4_1 + 1058120 >> 3] = $10_1;
                                                   HEAPF64[$4_1 + 1058112 >> 3] = $28_1;
                                                   HEAPF64[$4_1 + 1058104 >> 3] = $22;
                                                   HEAPF64[$4_1 + 1058096 >> 3] = $2_1;
                                                   HEAPF64[$4_1 + 1058088 >> 3] = $16_1;
                                                   HEAPF64[$4_1 + 1058080 >> 3] = $5_1;
                                                   HEAP32[$4_1 + 1058072 >> 2] = $0_1;
                                                   HEAP32[$4_1 + 1058068 >> 2] = $23_1;
                                                   HEAP32[$4_1 + 1058064 >> 2] = 7;
                                                   HEAP32[264514] = $15_1 + 1;
                                                   $15_1 = HEAP32[263903] + 1 | 0;
                                                   HEAP32[$4_1 + 1058076 >> 2] = $15_1;
                                                   HEAP32[263903] = $15_1;
                                                   $6_1 = $6_1 / 130.0;
                                                   $6_1 = $6_1 != $6_1 ? .8 : $6_1;
                                                   HEAPF64[$4_1 + 1058128 >> 3] = Math_min($6_1 > .8 ? $6_1 : .8, 3.0);
                                                   break block258;
                                                  }
                                                  $7_1 = 0.0;
                                                  $15_1 = 1;
                                                  if ($9_1) {
                                                   break block266
                                                  }
                                                  block271 : {
                                                   block270 : {
                                                    block269 : {
                                                     block268 : {
                                                      $9_1 = $6_1 > 40.0;
                                                      if (!($9_1 & $32_1)) {
                                                       if (!$9_1) {
                                                        break block266
                                                       }
                                                       $9_1 = HEAPU8[$3_1 + 384 | 0];
                                                       if ($9_1 >>> 0 > 5) {
                                                        break block266
                                                       }
                                                       HEAP8[$3_1 + 384 | 0] = $9_1 + 1;
                                                       $14_1 = $14_1 * .8;
                                                       $17_1 = $17_1 * .8;
                                                       $7_1 = $6_1 * .06;
                                                       $7_1 = $7_1 != $7_1 ? 11.0 : $7_1;
                                                       $7_1 = $7_1 < 11.0 ? $7_1 : 11.0;
                                                       $6_1 = Math_sqrt($14_1 * $14_1 + ($17_1 * $17_1 + $7_1 * $7_1));
                                                       if ($6_1 > 1.0e-09) {
                                                        break block268
                                                       }
                                                       $6_1 = 1.0;
                                                       $22 = 0.0;
                                                       $10_1 = 0.0;
                                                       break block269;
                                                      }
                                                      $7_1 = $6_1 * .8;
                                                      $6_1 = $2($5_1 + $17_1 * .22, $2_1 + $14_1 * .22) - $16_1;
                                                      $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
                                                      $6_1 = ($6_1 > 0.0 ? $6_1 : 0.0) / .22 * 1.1 + 12.0;
                                                      $6_1 = $6_1 != $6_1 ? $7_1 : $6_1;
                                                      $7_1 = $7_1 != $7_1 ? $6_1 : $7_1;
                                                      $7_1 = $6_1 < $7_1 ? $6_1 : $7_1;
                                                      $14_1 = $14_1 * .95;
                                                      $17_1 = $17_1 * .95;
                                                      if (!($18 - HEAPF64[$3_1 + 120 >> 3] > 9.0)) {
                                                       break block258
                                                      }
                                                      HEAPF64[$3_1 + 120 >> 3] = $18;
                                                      $6_1 = Math_sqrt($14_1 * $14_1 + ($17_1 * $17_1 + $7_1 * $7_1));
                                                      if ($6_1 > 1.0e-09) {
                                                       break block270
                                                      }
                                                      $6_1 = 1.0;
                                                      $22 = 0.0;
                                                      $10_1 = 0.0;
                                                      break block271;
                                                     }
                                                     $10_1 = 1.0 / $6_1;
                                                     $6_1 = $14_1 * $10_1;
                                                     $22 = $7_1 * $10_1;
                                                     $10_1 = $17_1 * $10_1;
                                                    }
                                                    $15_1 = HEAP32[264514];
                                                    if ($15_1 >>> 0 > 63) {
                                                     break block258
                                                    }
                                                    $9_1 = Math_imul($15_1, 80);
                                                    $4_1 = $9_1;
                                                    HEAP32[$4_1 + 1058136 >> 2] = 0;
                                                    HEAP32[$4_1 + 1058140 >> 2] = 0;
                                                    HEAPF64[$4_1 + 1058128 >> 3] = $39_1;
                                                    HEAPF64[$4_1 + 1058120 >> 3] = $6_1;
                                                    HEAPF64[$4_1 + 1058112 >> 3] = $22;
                                                    HEAPF64[$4_1 + 1058104 >> 3] = $10_1;
                                                    HEAPF64[$4_1 + 1058096 >> 3] = $2_1;
                                                    HEAPF64[$4_1 + 1058088 >> 3] = $16_1;
                                                    HEAPF64[$4_1 + 1058080 >> 3] = $5_1;
                                                    HEAP32[$4_1 + 1058072 >> 2] = $0_1;
                                                    HEAP32[$4_1 + 1058068 >> 2] = $23_1;
                                                    HEAP32[$4_1 + 1058064 >> 2] = 5;
                                                    HEAP32[264514] = $15_1 + 1;
                                                    $15_1 = HEAP32[263903] + 1 | 0;
                                                    HEAP32[$4_1 + 1058076 >> 2] = $15_1;
                                                    HEAP32[263903] = $15_1;
                                                    break block258;
                                                   }
                                                   $10_1 = 1.0 / $6_1;
                                                   $6_1 = $14_1 * $10_1;
                                                   $22 = $7_1 * $10_1;
                                                   $10_1 = $17_1 * $10_1;
                                                  }
                                                  $15_1 = HEAP32[264514];
                                                  if ($15_1 >>> 0 > 63) {
                                                   break block258
                                                  }
                                                  $9_1 = Math_imul($15_1, 80);
                                                  $4_1 = $9_1;
                                                  HEAP32[$4_1 + 1058136 >> 2] = 0;
                                                  HEAP32[$4_1 + 1058140 >> 2] = 0;
                                                  HEAPF64[$4_1 + 1058128 >> 3] = $39_1;
                                                  HEAPF64[$4_1 + 1058120 >> 3] = $6_1;
                                                  HEAPF64[$4_1 + 1058112 >> 3] = $22;
                                                  HEAPF64[$4_1 + 1058104 >> 3] = $10_1;
                                                  HEAPF64[$4_1 + 1058096 >> 3] = $2_1;
                                                  HEAPF64[$4_1 + 1058088 >> 3] = $16_1;
                                                  HEAPF64[$4_1 + 1058080 >> 3] = $5_1;
                                                  HEAP32[$4_1 + 1058072 >> 2] = $0_1;
                                                  HEAP32[$4_1 + 1058068 >> 2] = $23_1;
                                                  HEAP32[$4_1 + 1058064 >> 2] = 5;
                                                  HEAP32[264514] = $15_1 + 1;
                                                  $15_1 = HEAP32[263903] + 1 | 0;
                                                  HEAP32[$4_1 + 1058076 >> 2] = $15_1;
                                                  HEAP32[263903] = $15_1;
                                                  break block258;
                                                 }
                                                 block272 : {
                                                  if (!($18 - HEAPF64[$3_1 + 120 >> 3] > 9.0)) {
                                                   break block272
                                                  }
                                                  $6_1 = $14_1 * $14_1;
                                                  $10_1 = $17_1 * $17_1;
                                                  HEAPF64[$3_1 + 120 >> 3] = $18;
                                                  block275 : {
                                                   if (!$9_1) {
                                                    $38_1 = 1.0;
                                                    $37_1 = 0.0;
                                                    $22 = 0.0;
                                                    $28_1 = 0.0;
                                                    $26_1 = 1.0;
                                                    $6_1 = Math_sqrt($10_1 + $7_1 * $7_1 + $6_1);
                                                    if ($6_1 > 1.0e-09) {
                                                     $6_1 = 1.0 / $6_1;
                                                     $26_1 = $14_1 * $6_1;
                                                     $28_1 = $7_1 * $6_1;
                                                     $22 = $17_1 * $6_1;
                                                    }
                                                    $20_1 = HEAP32[264514];
                                                    $19_1 = 5;
                                                    if ($20_1 >>> 0 < 64) {
                                                     break block275
                                                    }
                                                    break block272;
                                                   }
                                                   HEAP32[$3_1 + 280 >> 2] = 0;
                                                   HEAP32[$3_1 + 284 >> 2] = 1072693248;
                                                   $22 = Math_sqrt($10_1 + $7_1 * $7_1 + $6_1);
                                                   block277 : {
                                                    if (!($22 > 1.0e-09)) {
                                                     $26_1 = 1.0;
                                                     $28_1 = 0.0;
                                                     $22 = 0.0;
                                                     break block277;
                                                    }
                                                    $22 = 1.0 / $22;
                                                    $26_1 = $14_1 * $22;
                                                    $28_1 = $7_1 * $22;
                                                    $22 = $17_1 * $22;
                                                   }
                                                   $20_1 = HEAP32[264514];
                                                   if ($20_1 >>> 0 > 63) {
                                                    break block272
                                                   }
                                                   $7_1 = Math_sqrt($10_1 + $6_1) / 130.0;
                                                   $7_1 = $7_1 != $7_1 ? .8 : $7_1;
                                                   $38_1 = Math_min($7_1 > .8 ? $7_1 : .8, 3.0);
                                                   $37_1 = +($9_1 >>> 0);
                                                   $19_1 = 7;
                                                  }
                                                  $15_1 = Math_imul($20_1, 80);
                                                  HEAPF64[$15_1 + 1058136 >> 3] = $37_1;
                                                  HEAPF64[$15_1 + 1058128 >> 3] = $38_1;
                                                  HEAPF64[$15_1 + 1058120 >> 3] = $26_1;
                                                  HEAPF64[$15_1 + 1058112 >> 3] = $28_1;
                                                  HEAPF64[$15_1 + 1058104 >> 3] = $22;
                                                  HEAPF64[$15_1 + 1058096 >> 3] = $2_1;
                                                  HEAPF64[$15_1 + 1058088 >> 3] = $16_1;
                                                  HEAPF64[$15_1 + 1058080 >> 3] = $5_1;
                                                  HEAP32[$15_1 + 1058072 >> 2] = $0_1;
                                                  HEAP32[$15_1 + 1058068 >> 2] = $23_1;
                                                  HEAP32[$15_1 + 1058064 >> 2] = $19_1;
                                                  HEAP32[264514] = $20_1 + 1;
                                                  $20_1 = HEAP32[263903] + 1 | 0;
                                                  HEAP32[$15_1 + 1058076 >> 2] = $20_1;
                                                  HEAP32[263903] = $20_1;
                                                 }
                                                 $7_1 = 26.0;
                                                 $6_1 = $2($5_1 + $17_1 * .22, $2_1 + $14_1 * .22);
                                                 if (($9_1 | 0) == 2) {
                                                  break block258
                                                 }
                                                 $7_1 = $6_1 != $6_1 ? -120.0 : $6_1;
                                                 $7_1 = ($7_1 > -120.0 ? $7_1 : -120.0) - $16_1;
                                                 $7_1 = $7_1 != $7_1 ? 0.0 : $7_1;
                                                 $7_1 = ($7_1 > 0.0 ? $7_1 : 0.0) / .22 * 1.05 + 9.0;
                                                 $7_1 = $7_1 != $7_1 ? 62.0 : $7_1;
                                                 $7_1 = $7_1 < 62.0 ? $7_1 : 62.0;
                                                 break block258;
                                                }
                                                $17_1 = 0.0;
                                                break block278;
                                               }
                                               if (!($6_1 > 34.0)) {
                                                break block279
                                               }
                                              }
                                              if (($15_1 & 255) >>> 0 >= 9) {
                                               break block279
                                              }
                                              HEAP32[$3_1 + 280 >> 2] = 0;
                                              HEAP32[$3_1 + 284 >> 2] = 1072693248;
                                              HEAP8[$3_1 + 384 | 0] = $15_1 + 1;
                                              $14_1 = $14_1 * .86;
                                              $17_1 = $17_1 * .86;
                                              $7_1 = $6_1 * .085;
                                              $7_1 = $7_1 != $7_1 ? 15.0 : $7_1;
                                              $7_1 = $7_1 < 15.0 ? $7_1 : 15.0;
                                              $10_1 = Math_sqrt($14_1 * $14_1 + ($17_1 * $17_1 + $7_1 * $7_1));
                                              if ($10_1 > 1.0e-09) {
                                               break block280
                                              }
                                              $10_1 = 1.0;
                                              $28_1 = 0.0;
                                              $22 = 0.0;
                                              break block281;
                                             }
                                             $15_1 = 1;
                                             $7_1 = 0.0;
                                             $17_1 = 0.0;
                                            }
                                            $14_1 = 0.0;
                                            break block249;
                                           }
                                           $22 = 1.0 / $10_1;
                                           $10_1 = $14_1 * $22;
                                           $28_1 = $7_1 * $22;
                                           $22 = $17_1 * $22;
                                          }
                                          $20_1 = HEAP32[264514];
                                          if ($20_1 >>> 0 > 63) {
                                           break block258
                                          }
                                          $15_1 = Math_imul($20_1, 80);
                                          HEAPF64[$15_1 + 1058136 >> 3] = $9_1 >>> 0;
                                          HEAPF64[$15_1 + 1058120 >> 3] = $10_1;
                                          HEAPF64[$15_1 + 1058112 >> 3] = $28_1;
                                          HEAPF64[$15_1 + 1058104 >> 3] = $22;
                                          HEAPF64[$15_1 + 1058096 >> 3] = $2_1;
                                          HEAPF64[$15_1 + 1058088 >> 3] = $16_1;
                                          HEAPF64[$15_1 + 1058080 >> 3] = $5_1;
                                          HEAP32[$15_1 + 1058072 >> 2] = $0_1;
                                          HEAP32[$15_1 + 1058068 >> 2] = $23_1;
                                          HEAP32[$15_1 + 1058064 >> 2] = 7;
                                          HEAP32[264514] = $20_1 + 1;
                                          $9_1 = HEAP32[263903] + 1 | 0;
                                          HEAP32[$15_1 + 1058076 >> 2] = $9_1;
                                          HEAP32[263903] = $9_1;
                                          $6_1 = $6_1 / 150.0;
                                          $6_1 = $6_1 != $6_1 ? .4 : $6_1;
                                          HEAPF64[$15_1 + 1058128 >> 3] = Math_min($6_1 > .4 ? $6_1 : .4, 2.0);
                                         }
                                         $6_1 = $1_1 * $14_1;
                                         $10_1 = $1_1 * $7_1;
                                         $16_1 = $1_1 * $17_1;
                                         $12_1 = $12_1 - 1 | 0;
                                         if ($12_1) {
                                          continue
                                         }
                                         break;
                                        };
                                        $15_1 = 0;
                                        break block249;
                                       }
                                       if (($12_1 | 0) <= 0) {
                                        break block249
                                       }
                                       $9_1 = $12_1 & 3;
                                       if ($12_1 >>> 0 >= 4) {
                                        $12_1 = $12_1 & 2147483644;
                                        while (1) {
                                         $2_1 = $6_1 + ($6_1 + ($6_1 + ($6_1 + $2_1)));
                                         $13 = $10_1 + ($10_1 + ($10_1 + ($10_1 + $13)));
                                         $5_1 = $16_1 + ($16_1 + ($16_1 + ($16_1 + $5_1)));
                                         $12_1 = $12_1 - 4 | 0;
                                         if ($12_1) {
                                          continue
                                         }
                                         break;
                                        };
                                        if (!$9_1) {
                                         break block249
                                        }
                                       }
                                       while (1) {
                                        $2_1 = $6_1 + $2_1;
                                        $13 = $10_1 + $13;
                                        $5_1 = $16_1 + $5_1;
                                        $9_1 = $9_1 - 1 | 0;
                                        if ($9_1) {
                                         continue
                                        }
                                        break;
                                       };
                                      }
                                      HEAPF64[$3_1 + 40 >> 3] = $14_1;
                                      HEAPF64[$3_1 + 32 >> 3] = $7_1;
                                      HEAPF64[$3_1 + 24 >> 3] = $17_1;
                                      HEAP8[$3_1 + 385 | 0] = 0;
                                      HEAP8[$3_1 + 386 | 0] = 1;
                                      HEAPF64[$3_1 + 16 >> 3] = $2_1;
                                      HEAPF64[$3_1 + 8 >> 3] = $13;
                                      HEAPF64[$3_1 >> 3] = $5_1;
                                      $5_1 = $5_1 - $27_1;
                                      $2_1 = $2_1 - $24_1;
                                      HEAPF64[$3_1 + 288 >> 3] = Math_sqrt($5_1 * $5_1 + $2_1 * $2_1);
                                      if (!$15_1) {
                                       if (!($21_1 >= 1.0)) {
                                        break block98
                                       }
                                       if (!($33_1 + 45.0 < $18) & $25_1) {
                                        break block98
                                       }
                                       $5($0_1, 0);
                                       break block98;
                                      }
                                      $14($0_1, $30_1 * .35 + .7);
                                      break block98;
                                     }
                                     if (!($21_1 >= 1.0)) {
                                      break block98
                                     }
                                     block285 : {
                                      if (!($2($16_1, $10_1) + 4.0 < $6_1)) {
                                       if (($20_1 & 255) != 1) {
                                        break block285
                                       }
                                       $14($0_1, 1.4);
                                       break block98;
                                      }
                                      $5($0_1, 0);
                                      break block98;
                                     }
                                     if ($22 > 3.0e4) {
                                      $14($0_1, 3.0);
                                      break block98;
                                     }
                                     if ($22 > 1.0e3) {
                                      $14($0_1, 2.2);
                                      break block98;
                                     }
                                     $14($0_1, $22 * .02 + 1.0);
                                     break block98;
                                    }
                                    block288 : {
                                     if (!($13 < 3.0e4)) {
                                      break block288
                                     }
                                     if (!($6_1 >= 3.0e4)) {
                                      break block288
                                     }
                                     if ($9_1 >>> 0 >= 64) {
                                      break block288
                                     }
                                     $3_1 = Math_imul($9_1, 80);
                                     HEAP32[$3_1 + 1058136 >> 2] = 0;
                                     HEAP32[$3_1 + 1058140 >> 2] = 0;
                                     HEAP32[$3_1 + 1058128 >> 2] = 0;
                                     HEAP32[$3_1 + 1058132 >> 2] = 1072693248;
                                     HEAP32[$3_1 + 1058120 >> 2] = 0;
                                     HEAP32[$3_1 + 1058124 >> 2] = 0;
                                     HEAP32[$3_1 + 1058112 >> 2] = 0;
                                     HEAP32[$3_1 + 1058116 >> 2] = 1072693248;
                                     HEAP32[$3_1 + 1058104 >> 2] = 0;
                                     HEAP32[$3_1 + 1058108 >> 2] = 0;
                                     HEAPF64[$3_1 + 1058096 >> 3] = $7_1;
                                     HEAPF64[$3_1 + 1058088 >> 3] = $6_1;
                                     HEAPF64[$3_1 + 1058080 >> 3] = $10_1;
                                     HEAP32[$3_1 + 1058072 >> 2] = $0_1;
                                     HEAP32[$3_1 + 1058068 >> 2] = $23_1;
                                     HEAP32[$3_1 + 1058064 >> 2] = 11;
                                     HEAP32[264514] = $9_1 + 1;
                                     $9_1 = HEAP32[263903] + 1 | 0;
                                     HEAP32[$3_1 + 1058076 >> 2] = $9_1;
                                     HEAP32[263903] = $9_1;
                                    }
                                    if (!($21_1 >= 1.0)) {
                                     break block98
                                    }
                                    $5($0_1, 0);
                                    break block98;
                                   }
                                   if (!$34_1) {
                                    break block221
                                   }
                                   if (!(HEAPF64[$3_1 + 64 >> 3] > 7.0)) {
                                    break block221
                                   }
                                   $5_1 = HEAPF64[$3_1 + 88 >> 3];
                                   if (!($5_1 > 70.0)) {
                                    break block221
                                   }
                                   if (!(HEAPF64[$3_1 + 104 >> 3] > 120.0)) {
                                    break block221
                                   }
                                   HEAP8[$3_1 + 376 | 0] = 11;
                                   HEAP32[$3_1 + 256 >> 2] = 0;
                                   HEAP32[$3_1 + 260 >> 2] = 1078198272;
                                   HEAP32[$3_1 + 72 >> 2] = 0;
                                   HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                   HEAP32[$3_1 + 64 >> 2] = 0;
                                   HEAP32[$3_1 + 68 >> 2] = 0;
                                   HEAP16[$3_1 + 382 >> 1] = 0;
                                   HEAP32[$3_1 + 248 >> 2] = 0;
                                   HEAP32[$3_1 + 252 >> 2] = 0;
                                   HEAPF64[$3_1 + 88 >> 3] = $5_1 + -70.0;
                                   break block31;
                                  }
                                  if (!($2_1 < HEAPF64[$3_1 + 64 >> 3])) {
                                   break block31
                                  }
                                  if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                                   HEAP8[$3_1 + 396 | 0] = 1
                                  }
                                  HEAP8[$3_1 + 383 | 0] = 0;
                                  HEAP32[$3_1 + 72 >> 2] = 0;
                                  HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                  HEAP32[$3_1 + 64 >> 2] = 0;
                                  HEAP32[$3_1 + 68 >> 2] = 0;
                                  HEAP8[$3_1 + 376 | 0] = 1;
                                  HEAP32[$3_1 + 248 >> 2] = 0;
                                  HEAP32[$3_1 + 252 >> 2] = 0;
                                  HEAP32[$3_1 + 112 >> 2] = 0;
                                  HEAP32[$3_1 + 116 >> 2] = 1075314688;
                                  break block31;
                                 }
                                 if (!($2_1 > 17.0)) {
                                  if (!$35_1 | !($2_1 > 9.0)) {
                                   break block31
                                  }
                                 }
                                 $9_1 = HEAPU8[$3_1 + 382 | 0];
                                 $2_1 = HEAPF64[$3_1 + 128 >> 3];
                                 $11($0_1);
                                 HEAPF64[$3_1 + 128 >> 3] = $2_1;
                                 HEAP8[$3_1 + 382 | 0] = $9_1;
                                 break block31;
                                }
                                block296 : {
                                 block292 : {
                                  if (1 << $9_1 & 1852416 ? $9_1 >>> 0 <= 20 : 0) {
                                   break block292
                                  }
                                  if (!($14_1 <= 0.0)) {
                                   break block292
                                  }
                                  if (!($16_1 < 75.0)) {
                                   break block292
                                  }
                                  $14_1 = 1.0;
                                  $2_1 = $2_1 / 14.0;
                                  $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                  $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                                  $21_1 = (($9_1 | 0) == 11 ? .25 : 1.0) * (($16_1 * .85 + 12.0) * ($2_1 * $2_1 * (3.0 - ($2_1 + $2_1))));
                                  $17_1 = 0.0;
                                  $18 = 0.0;
                                  if ($16_1 > 1.0e-09) {
                                   $2_1 = 1.0 / $16_1;
                                   $14_1 = $10_1 * $2_1;
                                   $18 = $6_1 * $2_1;
                                   $17_1 = $5_1 * $2_1;
                                  }
                                  $2_1 = $16_1 + -2.2;
                                  $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                  $2_1 = $2_1 > 0.0 ? $2_1 : 0.0;
                                  $5_1 = $1_1 * $21_1;
                                  $5_1 = $5_1 != $5_1 ? $2_1 : $5_1;
                                  $2_1 = $2_1 > $5_1 ? $5_1 : $2_1;
                                  $5_1 = HEAPF64[$19_1 + 16 >> 3] - $2_1 * $14_1;
                                  HEAPF64[$19_1 + 16 >> 3] = $5_1;
                                  HEAPF64[$19_1 + 8 >> 3] = HEAPF64[$19_1 + 8 >> 3] - $2_1 * $18;
                                  $6_1 = HEAPF64[$19_1 >> 3] - $2_1 * $17_1;
                                  HEAPF64[$19_1 >> 3] = $6_1;
                                  $5_1 = $2($6_1, $5_1);
                                  if ($5_1 > HEAPF64[$19_1 + 8 >> 3]) {
                                   HEAPF64[$19_1 + 8 >> 3] = $5_1
                                  }
                                  if ($2_1 > .02) {
                                   HEAPF64[$19_1 + 40 >> 3] = $14_1 * -8.0;
                                   HEAPF64[$19_1 + 32 >> 3] = $18 * -8.0;
                                   HEAPF64[$19_1 + 24 >> 3] = $17_1 * -8.0;
                                  }
                                  $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                  if (!($16_1 < 3.4)) {
                                   break block292
                                  }
                                  if (($9_1 | 0) == 11) {
                                   break block292
                                  }
                                  if ($2_1 > 8.0) {
                                   break block296
                                  }
                                 }
                                 if (!($2_1 > 66.0)) {
                                  break block31
                                 }
                                 if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                                  HEAP8[$3_1 + 396 | 0] = 1
                                 }
                                 HEAP8[$3_1 + 383 | 0] = 0;
                                 HEAP32[$3_1 + 72 >> 2] = 0;
                                 HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                 HEAP32[$3_1 + 64 >> 2] = 0;
                                 HEAP32[$3_1 + 68 >> 2] = 0;
                                 HEAP8[$3_1 + 376 | 0] = 1;
                                 HEAP32[$3_1 + 248 >> 2] = 0;
                                 HEAP32[$3_1 + 252 >> 2] = 0;
                                 break block31;
                                }
                                HEAP8[$3_1 + 381 | 0] = 2;
                                HEAP8[$3_1 + 376 | 0] = 6;
                                HEAP32[$3_1 + 136 >> 2] = 0;
                                HEAP32[$3_1 + 140 >> 2] = 0;
                                $4_1 = 0;
                                block298 : {
                                 if ($7_1 * $7_1 + $13 * $13 < .16) {
                                  break block298
                                 }
                                 if (!(Math_abs($13) >= Math_abs($7_1))) {
                                  $4_1 = $7_1 < 0.0 ? 3 : 4;
                                  break block298;
                                 }
                                 $4_1 = $13 > 0.0 ? 1 : 2;
                                }
                                HEAP8[$3_1 + 379 | 0] = $4_1;
                                HEAP32[$3_1 + 72 >> 2] = 0;
                                HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                HEAP16[$3_1 + 382 >> 1] = 0;
                                HEAP32[$3_1 + 248 >> 2] = 0;
                                HEAP32[$3_1 + 252 >> 2] = 0;
                                HEAP32[$3_1 + 64 >> 2] = 0;
                                HEAP32[$3_1 + 68 >> 2] = 1073741824;
                                $9_1 = HEAPU8[$19_1 + 376 | 0];
                                if ($9_1 >>> 0 > 8) {
                                 break block31
                                }
                                if (!(1 << $9_1 & 274)) {
                                 break block31
                                }
                                $4_1 = $19_1;
                                HEAP32[$4_1 + 72 >> 2] = 0;
                                HEAP32[$4_1 + 76 >> 2] = -1074790400;
                                HEAP32[$4_1 + 64 >> 2] = 0;
                                HEAP32[$4_1 + 68 >> 2] = 0;
                                HEAP8[$4_1 + 376 | 0] = 13;
                                HEAP16[$4_1 + 382 >> 1] = 0;
                                HEAP32[$4_1 + 248 >> 2] = 0;
                                HEAP32[$4_1 + 252 >> 2] = 0;
                                HEAP8[$4_1 + 378 | 0] = 3;
                                HEAP32[$4_1 + 144 >> 2] = 0;
                                HEAP32[$4_1 + 148 >> 2] = 1077542912;
                                break block31;
                               }
                               $2_1 = 0.0;
                               $13 = 1.0;
                               $7_1 = 0.0;
                               $12_1 = $14_1 > 0.0 ? $32_1 : $19_1;
                               $16_1 = HEAPF64[$12_1 >> 3] - $16_1;
                               $10_1 = HEAPF64[$12_1 + 8 >> 3] - $10_1;
                               $6_1 = HEAPF64[$12_1 + 16 >> 3] - $6_1;
                               $14_1 = Math_sqrt($16_1 * $16_1 + $10_1 * $10_1 + $6_1 * $6_1);
                               if ($14_1 > 1.0e-09) {
                                $2_1 = 1.0 / $14_1;
                                $13 = $6_1 * $2_1;
                                $7_1 = $10_1 * $2_1;
                                $2_1 = $16_1 * $2_1;
                               }
                               HEAPF64[$11_1 + 160 >> 3] = $13;
                               HEAPF64[$11_1 + 152 >> 3] = $7_1;
                               HEAPF64[$11_1 + 144 >> 3] = $2_1;
                               $6_1 = HEAPF64[$3_1 + 72 >> 3];
                               block301 : {
                                if (!($6_1 < 3.0)) {
                                 break block301
                                }
                                if (!($5_1 >= 3.0)) {
                                 break block301
                                }
                                $15_1 = HEAP32[264514];
                                if ($15_1 >>> 0 > 63) {
                                 break block301
                                }
                                $12_1 = Math_imul($15_1, 80);
                                HEAP32[$12_1 + 1058072 >> 2] = $23_1;
                                HEAP32[$12_1 + 1058068 >> 2] = $0_1;
                                HEAP32[$12_1 + 1058064 >> 2] = 1;
                                $4_1 = HEAP32[$3_1 + 4 >> 2];
                                $8_1 = $12_1;
                                HEAP32[$8_1 + 1058080 >> 2] = HEAP32[$3_1 >> 2];
                                HEAP32[$8_1 + 1058084 >> 2] = $4_1;
                                $4_1 = $8_1;
                                $8_1 = HEAP32[$3_1 + 12 >> 2];
                                HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                HEAP32[$4_1 + 1058092 >> 2] = $8_1;
                                $8_1 = $4_1;
                                $4_1 = HEAP32[$3_1 + 20 >> 2];
                                HEAP32[$8_1 + 1058096 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                HEAP32[$8_1 + 1058100 >> 2] = $4_1;
                                $4_1 = $8_1;
                                $8_1 = HEAP32[$11_1 + 148 >> 2];
                                HEAP32[$4_1 + 1058104 >> 2] = HEAP32[$11_1 + 144 >> 2];
                                HEAP32[$4_1 + 1058108 >> 2] = $8_1;
                                $8_1 = $4_1;
                                $4_1 = HEAP32[$11_1 + 156 >> 2];
                                HEAP32[$8_1 + 1058112 >> 2] = HEAP32[$11_1 + 152 >> 2];
                                HEAP32[$8_1 + 1058116 >> 2] = $4_1;
                                $4_1 = $8_1;
                                $8_1 = HEAP32[$11_1 + 164 >> 2];
                                HEAP32[$4_1 + 1058120 >> 2] = HEAP32[$11_1 + 160 >> 2];
                                HEAP32[$4_1 + 1058124 >> 2] = $8_1;
                                $20_1 = HEAP32[263903] + 1 | 0;
                                HEAP32[$4_1 + 1058076 >> 2] = $20_1;
                                HEAP32[263903] = $20_1;
                                HEAP32[$4_1 + 1058136 >> 2] = 0;
                                HEAP32[$4_1 + 1058140 >> 2] = 1075970048;
                                HEAP32[$4_1 + 1058128 >> 2] = 0;
                                HEAP32[$4_1 + 1058132 >> 2] = 1073741824;
                                HEAP32[264514] = $15_1 + 1;
                               }
                               block304 : {
                                block305 : {
                                 if (!($6_1 < 8.0 & $5_1 >= 8.0)) {
                                  if (!($5_1 > 8.0)) {
                                   break block304
                                  }
                                  if (!($5_1 < 12.0)) {
                                   break block304
                                  }
                                  if (HEAPU8[$3_1 + 383 | 0]) {
                                   break block305
                                  }
                                 }
                                 $12_1 = HEAPU8[$3_1 + 381 | 0];
                                 $20_1 = $19($0_1, 5.0) & 255;
                                 if (!$20_1) {
                                  break block305
                                 }
                                 $15_1 = $12_1 >>> 0 <= 1 ? 1 : $12_1;
                                 HEAP8[$3_1 + 383 | 0] = 1;
                                 $5_1 = HEAPF64[$3_1 + 16 >> 3];
                                 HEAPF64[$11_1 + 184 >> 3] = $5_1 + (HEAPF64[$19_1 + 16 >> 3] - $5_1) * .66 + 0.0;
                                 $5_1 = HEAPF64[$3_1 + 8 >> 3];
                                 HEAPF64[$11_1 + 176 >> 3] = $5_1 + (HEAPF64[$19_1 + 8 >> 3] - $5_1) * .66 + 1.35;
                                 $5_1 = HEAPF64[$3_1 >> 3];
                                 HEAPF64[$11_1 + 168 >> 3] = $5_1 + (HEAPF64[$19_1 >> 3] - $5_1) * .66 + 0.0;
                                 block313 : {
                                  block315 : {
                                   block316 : {
                                    block312 : {
                                     block307 : {
                                      switch ($20_1 - 2 | 0) {
                                      case 0:
                                       block314 : {
                                        if ($12_1 >>> 0 <= 2) {
                                         if (!(!HEAPU8[$3_1 + 387 | 0] & ($12_1 | 0) == 2)) {
                                          HEAPF64[$19_1 + 104 >> 3] = HEAPF64[$19_1 + 104 >> 3] + +($15_1 >>> 0) * -230.0;
                                          $5_1 = +((($15_1 << 4) + 38 & 246) >>> 0);
                                          HEAPF64[$19_1 + 40 >> 3] = $13 * $5_1;
                                          HEAPF64[$19_1 + 32 >> 3] = $7_1 * $5_1;
                                          HEAPF64[$19_1 + 24 >> 3] = $2_1 * $5_1;
                                          $12($0_1, $23_1, +((Math_imul($15_1, 18) & 254) >>> 0));
                                          $20_1 = HEAP32[264514];
                                          if ($20_1 >>> 0 < 64) {
                                           break block312
                                          }
                                          break block313;
                                         }
                                         $4_1 = $19_1;
                                         HEAP32[$4_1 + 128 >> 2] = 0;
                                         HEAP32[$4_1 + 132 >> 2] = 0;
                                         HEAP32[$4_1 + 104 >> 2] = 0;
                                         HEAP32[$4_1 + 108 >> 2] = 0;
                                         $12($0_1, $23_1, 34.0);
                                         $15($23_1, $11_1 + 168 | 0, $11_1 + 144 | 0);
                                         if (HEAPF64[$4_1 + 80 >> 3] <= 0.0) {
                                          break block314
                                         }
                                         HEAP32[263866] = -1717986918;
                                         HEAP32[263867] = 1068079513;
                                         HEAP32[263864] = 0;
                                         HEAP32[263865] = 1076232192;
                                         HEAP32[263862] = -1717986918;
                                         HEAP32[263863] = 1068079513;
                                         HEAPF64[$4_1 + 40 >> 3] = $13 * 13.0;
                                         HEAPF64[$4_1 + 32 >> 3] = $7_1 * 13.0;
                                         HEAPF64[$4_1 + 24 >> 3] = $2_1 * 13.0;
                                         break block305;
                                        }
                                        $4_1 = $19_1;
                                        HEAP32[$4_1 + 128 >> 2] = 0;
                                        HEAP32[$4_1 + 132 >> 2] = 0;
                                        HEAP32[$4_1 + 104 >> 2] = 0;
                                        HEAP32[$4_1 + 108 >> 2] = 0;
                                        $12($0_1, $23_1, 70.0);
                                        $15($23_1, $11_1 + 168 | 0, $11_1 + 144 | 0);
                                       }
                                       HEAPF64[$19_1 + 264 >> 3] = HEAPF64[$19_1 + 264 >> 3] + 1.0;
                                       $15_1 = HEAPU8[$3_1 + 379 | 0];
                                       $20_1 = HEAP32[264514];
                                       if ($20_1 >>> 0 >= 64) {
                                        break block315
                                       }
                                       $12_1 = Math_imul($20_1, 80);
                                       HEAP32[$12_1 + 1058072 >> 2] = $23_1;
                                       HEAP32[$12_1 + 1058068 >> 2] = $0_1;
                                       HEAP32[$12_1 + 1058064 >> 2] = 3;
                                       $4_1 = HEAP32[$11_1 + 172 >> 2];
                                       $8_1 = $12_1;
                                       HEAP32[$8_1 + 1058080 >> 2] = HEAP32[$11_1 + 168 >> 2];
                                       HEAP32[$8_1 + 1058084 >> 2] = $4_1;
                                       $4_1 = $8_1;
                                       $8_1 = HEAP32[$11_1 + 180 >> 2];
                                       HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$11_1 + 176 >> 2];
                                       HEAP32[$4_1 + 1058092 >> 2] = $8_1;
                                       $8_1 = $4_1;
                                       $4_1 = HEAP32[$11_1 + 188 >> 2];
                                       HEAP32[$8_1 + 1058096 >> 2] = HEAP32[$11_1 + 184 >> 2];
                                       HEAP32[$8_1 + 1058100 >> 2] = $4_1;
                                       $4_1 = $8_1;
                                       $8_1 = HEAP32[$11_1 + 148 >> 2];
                                       HEAP32[$4_1 + 1058104 >> 2] = HEAP32[$11_1 + 144 >> 2];
                                       HEAP32[$4_1 + 1058108 >> 2] = $8_1;
                                       $8_1 = $4_1;
                                       $4_1 = HEAP32[$11_1 + 156 >> 2];
                                       HEAP32[$8_1 + 1058112 >> 2] = HEAP32[$11_1 + 152 >> 2];
                                       HEAP32[$8_1 + 1058116 >> 2] = $4_1;
                                       $4_1 = $8_1;
                                       $8_1 = HEAP32[$11_1 + 164 >> 2];
                                       HEAP32[$4_1 + 1058120 >> 2] = HEAP32[$11_1 + 160 >> 2];
                                       HEAP32[$4_1 + 1058124 >> 2] = $8_1;
                                       $25_1 = HEAP32[263903] + 1 | 0;
                                       HEAP32[$4_1 + 1058076 >> 2] = $25_1;
                                       HEAP32[263903] = $25_1;
                                       HEAPF64[$4_1 + 1058136 >> 3] = ($15_1 & 255) >>> 0;
                                       HEAP32[$4_1 + 1058128 >> 2] = 0;
                                       HEAP32[$4_1 + 1058132 >> 2] = 1073741824;
                                       HEAP32[264514] = $20_1 + 1;
                                       break block315;
                                      default:
                                       $4_1 = $11_1;
                                       HEAP32[$4_1 + 224 >> 2] = 0;
                                       HEAP32[$4_1 + 228 >> 2] = 1080336384;
                                       HEAP32[$4_1 + 216 >> 2] = 0;
                                       HEAP32[$4_1 + 220 >> 2] = 1080213504;
                                       HEAP32[$4_1 + 208 >> 2] = 0;
                                       HEAP32[$4_1 + 212 >> 2] = 1079771136;
                                       HEAP32[$4_1 + 200 >> 2] = 0;
                                       HEAP32[$4_1 + 204 >> 2] = 1079214080;
                                       $12($0_1, $23_1, HEAPF64[($4_1 + 192 | 0) + (($15_1 >>> 0 >= 4 ? 4 : $15_1) << 3) >> 3]);
                                       HEAPF64[$19_1 + 264 >> 3] = HEAPF64[$19_1 + 264 >> 3] + 1.0;
                                       $20_1 = HEAPU8[$3_1 + 379 | 0];
                                       $25_1 = HEAP32[264514];
                                       if ($25_1 >>> 0 >= 64) {
                                        break block316
                                       }
                                       $12_1 = Math_imul($25_1, 80);
                                       HEAP32[$12_1 + 1058072 >> 2] = $23_1;
                                       HEAP32[$12_1 + 1058068 >> 2] = $0_1;
                                       HEAP32[$12_1 + 1058064 >> 2] = 3;
                                       $29_1 = HEAP32[$4_1 + 168 >> 2];
                                       $4_1 = HEAP32[$4_1 + 172 >> 2];
                                       $8_1 = $12_1;
                                       HEAP32[$8_1 + 1058080 >> 2] = $29_1;
                                       HEAP32[$8_1 + 1058084 >> 2] = $4_1;
                                       $4_1 = $8_1;
                                       $8_1 = HEAP32[$11_1 + 180 >> 2];
                                       HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$11_1 + 176 >> 2];
                                       HEAP32[$4_1 + 1058092 >> 2] = $8_1;
                                       $8_1 = $4_1;
                                       $4_1 = HEAP32[$11_1 + 188 >> 2];
                                       HEAP32[$8_1 + 1058096 >> 2] = HEAP32[$11_1 + 184 >> 2];
                                       HEAP32[$8_1 + 1058100 >> 2] = $4_1;
                                       $4_1 = $8_1;
                                       $8_1 = HEAP32[$11_1 + 148 >> 2];
                                       HEAP32[$4_1 + 1058104 >> 2] = HEAP32[$11_1 + 144 >> 2];
                                       HEAP32[$4_1 + 1058108 >> 2] = $8_1;
                                       $8_1 = $4_1;
                                       $4_1 = HEAP32[$11_1 + 156 >> 2];
                                       HEAP32[$8_1 + 1058112 >> 2] = HEAP32[$11_1 + 152 >> 2];
                                       HEAP32[$8_1 + 1058116 >> 2] = $4_1;
                                       $4_1 = $8_1;
                                       $8_1 = HEAP32[$11_1 + 164 >> 2];
                                       HEAP32[$4_1 + 1058120 >> 2] = HEAP32[$11_1 + 160 >> 2];
                                       HEAP32[$4_1 + 1058124 >> 2] = $8_1;
                                       $29_1 = HEAP32[263903] + 1 | 0;
                                       HEAP32[$4_1 + 1058076 >> 2] = $29_1;
                                       HEAP32[263903] = $29_1;
                                       HEAPF64[$4_1 + 1058136 >> 3] = ($20_1 & 255) >>> 0;
                                       HEAPF64[$4_1 + 1058128 >> 3] = ($15_1 >>> 0 >= 3 ? 3 : $15_1) >>> 0;
                                       HEAP32[264514] = $25_1 + 1;
                                       break block316;
                                      case 1:
                                       break block307;
                                      };
                                     }
                                     $16($23_1, $0_1, $11_1 + 168 | 0, $11_1 + 144 | 0);
                                     break block305;
                                    }
                                    $12_1 = Math_imul($20_1, 80);
                                    HEAP32[$12_1 + 1058072 >> 2] = $23_1;
                                    HEAP32[$12_1 + 1058068 >> 2] = $0_1;
                                    HEAP32[$12_1 + 1058064 >> 2] = 16;
                                    $4_1 = HEAP32[$11_1 + 172 >> 2];
                                    $8_1 = $12_1;
                                    HEAP32[$8_1 + 1058080 >> 2] = HEAP32[$11_1 + 168 >> 2];
                                    HEAP32[$8_1 + 1058084 >> 2] = $4_1;
                                    $4_1 = $8_1;
                                    $8_1 = HEAP32[$11_1 + 180 >> 2];
                                    HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$11_1 + 176 >> 2];
                                    HEAP32[$4_1 + 1058092 >> 2] = $8_1;
                                    $8_1 = $4_1;
                                    $4_1 = HEAP32[$11_1 + 188 >> 2];
                                    HEAP32[$8_1 + 1058096 >> 2] = HEAP32[$11_1 + 184 >> 2];
                                    HEAP32[$8_1 + 1058100 >> 2] = $4_1;
                                    $4_1 = $8_1;
                                    $8_1 = HEAP32[$11_1 + 148 >> 2];
                                    HEAP32[$4_1 + 1058104 >> 2] = HEAP32[$11_1 + 144 >> 2];
                                    HEAP32[$4_1 + 1058108 >> 2] = $8_1;
                                    $8_1 = $4_1;
                                    $4_1 = HEAP32[$11_1 + 156 >> 2];
                                    HEAP32[$8_1 + 1058112 >> 2] = HEAP32[$11_1 + 152 >> 2];
                                    HEAP32[$8_1 + 1058116 >> 2] = $4_1;
                                    $4_1 = $8_1;
                                    $8_1 = HEAP32[$11_1 + 164 >> 2];
                                    HEAP32[$4_1 + 1058120 >> 2] = HEAP32[$11_1 + 160 >> 2];
                                    HEAP32[$4_1 + 1058124 >> 2] = $8_1;
                                    $25_1 = HEAP32[263903] + 1 | 0;
                                    HEAP32[$4_1 + 1058076 >> 2] = $25_1;
                                    HEAP32[263903] = $25_1;
                                    HEAP32[$4_1 + 1058136 >> 2] = 0;
                                    HEAP32[$4_1 + 1058140 >> 2] = 1072693248;
                                    HEAPF64[$4_1 + 1058128 >> 3] = ($15_1 + 1 & 255) >>> 0;
                                    HEAP32[264514] = $20_1 + 1;
                                    break block313;
                                   }
                                   HEAP32[263866] = 515396076;
                                   HEAP32[263867] = 1067576197;
                                   HEAP32[263862] = 515396076;
                                   HEAP32[263863] = 1067576197;
                                   HEAPF64[131932] = +($15_1 >>> 0) * 4.0 + 9.0;
                                   $17($0_1, $23_1, $20_1, $15_1, 1048832);
                                   break block305;
                                  }
                                  HEAP32[263866] = 515396076;
                                  HEAP32[263867] = 1067576197;
                                  HEAP32[263864] = 0;
                                  HEAP32[263865] = 1076756480;
                                  HEAP32[263862] = 515396076;
                                  HEAP32[263863] = 1067576197;
                                  $17($0_1, $23_1, $15_1, 1, 1048832);
                                  break block305;
                                 }
                                 HEAP32[263866] = 1202590843;
                                 HEAP32[263867] = 1067743969;
                                 HEAP32[263864] = 0;
                                 HEAP32[263865] = 1075970048;
                                 HEAP32[263862] = 1202590843;
                                 HEAP32[263863] = 1067743969;
                                 if (!(HEAPF64[$19_1 + 104 >> 3] <= 0.0)) {
                                  break block305
                                 }
                                 $15($23_1, $11_1 + 168 | 0, $11_1 + 144 | 0);
                                }
                                $5_1 = HEAPF64[$3_1 + 64 >> 3];
                               }
                               $2_1 = HEAPF64[$3_1 + 104 >> 3];
                               block317 : {
                                if (!($5_1 > 14.0)) {
                                 break block317
                                }
                                if (HEAPU8[$3_1 + 383 | 0] != 1) {
                                 break block317
                                }
                                if (HEAPU8[$19_1 + 376 | 0] != 14) {
                                 break block317
                                }
                                if (HEAPU8[$19_1 + 394 | 0]) {
                                 break block317
                                }
                                if (!($9_1 & 5)) {
                                 break block317
                                }
                                $13 = HEAPF64[$3_1 + 88 >> 3];
                                if (!($13 > 90.0)) {
                                 break block317
                                }
                                HEAP32[$3_1 + 128 >> 2] = 0;
                                HEAP32[$3_1 + 132 >> 2] = 0;
                                HEAPF64[$3_1 + 88 >> 3] = $13 + -90.0;
                                $9($0_1);
                                break block98;
                               }
                               block319 : {
                                block318 : {
                                 if (!$34_1) {
                                  break block318
                                 }
                                 if (!($5_1 > 19.0)) {
                                  break block318
                                 }
                                 if ($2_1 > 60.0) {
                                  break block319
                                 }
                                }
                                if (!($5_1 > 34.0)) {
                                 break block31
                                }
                                $11($0_1);
                                break block31;
                               }
                               HEAP32[$3_1 + 72 >> 2] = 0;
                               HEAP32[$3_1 + 76 >> 2] = -1074790400;
                               HEAP32[$3_1 + 64 >> 2] = 0;
                               HEAP32[$3_1 + 68 >> 2] = 0;
                               HEAP8[$3_1 + 376 | 0] = 11;
                               HEAP16[$3_1 + 382 >> 1] = 0;
                               HEAP32[$3_1 + 248 >> 2] = 0;
                               HEAP32[$3_1 + 252 >> 2] = 0;
                               break block98;
                              }
                              block320 : {
                               if (!$36_1) {
                                break block320
                               }
                               if ($5_1 > 110.0) {
                                break block320
                               }
                               if (!($9_1 & 4)) {
                                if (!$34_1) {
                                 break block31
                                }
                                HEAP8[$3_1 + 376 | 0] = 11;
                                HEAP32[$3_1 + 128 >> 2] = 0;
                                HEAP32[$3_1 + 132 >> 2] = 0;
                                HEAP32[$3_1 + 72 >> 2] = 0;
                                HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                HEAP32[$3_1 + 64 >> 2] = 0;
                                HEAP32[$3_1 + 68 >> 2] = 0;
                                HEAP16[$3_1 + 382 >> 1] = 0;
                                HEAP32[$3_1 + 248 >> 2] = 0;
                                HEAP32[$3_1 + 252 >> 2] = 0;
                                break block31;
                               }
                               HEAP32[$3_1 + 128 >> 2] = 0;
                               HEAP32[$3_1 + 132 >> 2] = 0;
                               $7($0_1, $7_1, $13);
                               break block31;
                              }
                              HEAP32[$3_1 + 128 >> 2] = 0;
                              HEAP32[$3_1 + 132 >> 2] = 0;
                              if (!($6_1 < 4.0)) {
                               HEAP32[$3_1 + 72 >> 2] = 0;
                               HEAP32[$3_1 + 76 >> 2] = -1074790400;
                               HEAP32[$3_1 + 64 >> 2] = 0;
                               HEAP32[$3_1 + 68 >> 2] = 0;
                               HEAP8[$3_1 + 376 | 0] = 5;
                               HEAP16[$3_1 + 382 >> 1] = 0;
                               HEAP32[$3_1 + 248 >> 2] = 0;
                               HEAP32[$3_1 + 252 >> 2] = 0;
                               if (!($6_1 < 900.0)) {
                                break block31
                               }
                               $12_1 = HEAP32[264514];
                               if ($12_1 >>> 0 > 63) {
                                break block31
                               }
                               $9_1 = Math_imul($12_1, 80);
                               HEAP32[$9_1 + 1058072 >> 2] = $23_1;
                               HEAP32[$9_1 + 1058068 >> 2] = $0_1;
                               HEAP32[$9_1 + 1058064 >> 2] = 28;
                               $4_1 = HEAP32[$3_1 + 4 >> 2];
                               HEAP32[$9_1 + 1058080 >> 2] = HEAP32[$3_1 >> 2];
                               HEAP32[$9_1 + 1058084 >> 2] = $4_1;
                               $8_1 = HEAP32[$3_1 + 12 >> 2];
                               $4_1 = $9_1;
                               HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$3_1 + 8 >> 2];
                               HEAP32[$4_1 + 1058092 >> 2] = $8_1;
                               $4_1 = HEAP32[$3_1 + 20 >> 2];
                               HEAP32[$9_1 + 1058096 >> 2] = HEAP32[$3_1 + 16 >> 2];
                               HEAP32[$9_1 + 1058100 >> 2] = $4_1;
                               HEAP32[$9_1 + 1058104 >> 2] = 0;
                               HEAP32[$9_1 + 1058108 >> 2] = 0;
                               HEAP32[$9_1 + 1058112 >> 2] = 0;
                               HEAP32[$9_1 + 1058116 >> 2] = 0;
                               HEAP32[$9_1 + 1058120 >> 2] = 0;
                               HEAP32[$9_1 + 1058124 >> 2] = 0;
                               HEAP32[$9_1 + 1058136 >> 2] = 0;
                               HEAP32[$9_1 + 1058140 >> 2] = 1072693248;
                               HEAPF64[$9_1 + 1058128 >> 3] = $6_1;
                               HEAP32[264514] = $12_1 + 1;
                               $12_1 = HEAP32[263903] + 1 | 0;
                               HEAP32[$9_1 + 1058076 >> 2] = $12_1;
                               HEAP32[263903] = $12_1;
                               break block31;
                              }
                              HEAP32[$3_1 + 72 >> 2] = 0;
                              HEAP32[$3_1 + 76 >> 2] = -1074790400;
                              HEAP32[$3_1 + 64 >> 2] = 0;
                              HEAP32[$3_1 + 68 >> 2] = 0;
                              HEAP8[$3_1 + 376 | 0] = 6;
                              HEAP16[$3_1 + 382 >> 1] = 0;
                              HEAP32[$3_1 + 248 >> 2] = 0;
                              HEAP32[$3_1 + 252 >> 2] = 0;
                              break block31;
                             }
                             if (!(!(HEAPF64[$19_1 + 80 >> 3] <= 0.0) & ($20_1 | 0) != 4)) {
                              HEAP32[263866] = -1717986918;
                              HEAP32[263867] = 1068079513;
                              HEAP32[263864] = 0;
                              HEAP32[263865] = 1075838976;
                              HEAP32[263862] = -1717986918;
                              HEAP32[263863] = 1068079513;
                              $12_1 = $10($12_1) & 255;
                              $17($0_1, $23_1, $12_1, $12_1 - 1 >>> 0 < 2 ? 2 : 1, 1048832);
                              break block140;
                             }
                             HEAP32[263866] = -1717986918;
                             HEAP32[263867] = 1068079513;
                             HEAP32[263864] = 0;
                             HEAP32[263865] = 1074528256;
                             HEAP32[263862] = -1717986918;
                             HEAP32[263863] = 1068079513;
                             HEAP8[$19_1 + 376 | 0] = 13;
                             $8_1 = $19_1;
                             HEAP32[$8_1 + 72 >> 2] = 0;
                             HEAP32[$8_1 + 76 >> 2] = -1074790400;
                             HEAP32[$8_1 + 64 >> 2] = 0;
                             HEAP32[$8_1 + 68 >> 2] = 0;
                             HEAP16[$8_1 + 382 >> 1] = 0;
                             HEAP32[$8_1 + 248 >> 2] = 0;
                             HEAP32[$8_1 + 252 >> 2] = 0;
                             HEAP8[$8_1 + 378 | 0] = $20_1;
                             HEAP32[$8_1 + 144 >> 2] = 0;
                             HEAP32[$8_1 + 148 >> 2] = 1077411840;
                             HEAP32[$8_1 + 272 >> 2] = 0;
                             HEAP32[$8_1 + 276 >> 2] = 0;
                             HEAP8[$8_1 + 390 | 0] = ($20_1 ^ -1) & 1;
                             $10_1 = $10_1 * 1.5 + 5.0;
                             HEAPF64[$8_1 + 40 >> 3] = $10_1 * $2_1;
                             HEAPF64[$8_1 + 32 >> 3] = $10_1 * $18;
                             HEAPF64[$8_1 + 24 >> 3] = $10_1 * $6_1;
                             if (HEAPU8[$3_1 + 386 | 0] != 1) {
                              break block140
                             }
                             $2_1 = HEAPF64[$8_1 + 8 >> 3];
                             HEAPF64[$8_1 + 8 >> 3] = $2_1 + (HEAPF64[$3_1 + 8 >> 3] - $2_1) * .5;
                             break block140;
                            }
                            HEAP32[263866] = -1717986918;
                            HEAP32[263867] = 1069128089;
                            HEAP32[263864] = 0;
                            HEAP32[263865] = 1074003968;
                            HEAP32[263862] = -1717986918;
                            HEAP32[263863] = 1069128089;
                            break block140;
                           }
                           HEAP32[263866] = -1717986918;
                           HEAP32[263867] = 1068079513;
                           HEAP32[263864] = 0;
                           HEAP32[263865] = 1074266112;
                           HEAP32[263862] = -1717986918;
                           HEAP32[263863] = 1068079513;
                           if (!($2_1 <= 0.0)) {
                            break block140
                           }
                           $15($23_1, $11_1 + 120 | 0, $11_1 + 96 | 0);
                          }
                          block331 : {
                           block332 : {
                            block325 : {
                             $2_1 = HEAPF64[$3_1 + 64 >> 3];
                             if (!($2_1 > $5_1 + 3.0)) {
                              break block325
                             }
                             $6_1 = HEAPF64[$3_1 + 104 >> 3];
                             $10_1 = HEAPF64[$3_1 + 88 >> 3];
                             block326 : {
                              if ($20_1 >>> 0 >= 4) {
                               break block326
                              }
                              $16_1 = HEAPF64[$3_1 + 128 >> 3];
                              if (!($16_1 > 13.0)) {
                               if (!($5_1 + 5.0 < $2_1)) {
                                break block326
                               }
                               if (HEAPU8[$3_1 + 382 | 0] != 1) {
                                break block326
                               }
                               $12_1 = HEAPU8[$3_1 + 383 | 0];
                               $14_1 = HEAPF64[$3_1 + 248 >> 3];
                               block329 : {
                                if (!($16_1 <= 0.0)) {
                                 if (!($5_1 + 9.0 < $2_1)) {
                                  break block326
                                 }
                                 if (($12_1 & 255) != 1) {
                                  break block326
                                 }
                                 break block329;
                                }
                                if (($12_1 & 255) != 1) {
                                 break block326
                                }
                               }
                               HEAP32[$3_1 + 72 >> 2] = 0;
                               HEAP32[$3_1 + 76 >> 2] = -1074790400;
                               HEAP32[$3_1 + 64 >> 2] = 0;
                               HEAP32[$3_1 + 68 >> 2] = 0;
                               HEAP8[$3_1 + 376 | 0] = 3;
                               HEAP16[$3_1 + 382 >> 1] = 0;
                               HEAP8[$3_1 + 378 | 0] = $20_1 + 1;
                               HEAPF64[$3_1 + 248 >> 3] = $14_1 + 1.0;
                               HEAPF64[$3_1 + 128 >> 3] = $16_1 > 0.0 ? $16_1 : 0.0;
                               break block98;
                              }
                              HEAP8[$3_1 + 383 | 0] = 0;
                              HEAP32[$3_1 + 72 >> 2] = 0;
                              HEAP32[$3_1 + 76 >> 2] = -1074790400;
                              HEAP32[$3_1 + 64 >> 2] = 0;
                              HEAP32[$3_1 + 68 >> 2] = 0;
                              HEAP8[$3_1 + 376 | 0] = 4;
                              HEAP32[$3_1 + 248 >> 2] = 0;
                              HEAP32[$3_1 + 252 >> 2] = 0;
                              HEAP8[$3_1 + 381 | 0] = 0;
                              HEAP8[$3_1 + 382 | 0] = 0;
                              HEAP32[$3_1 + 120 >> 2] = 0;
                              HEAP32[$3_1 + 124 >> 2] = 0;
                              HEAP8[$3_1 + 379 | 0] = 0;
                              break block98;
                             }
                             if (($34_1 | 0) != 0 & $6_1 > 60.0) {
                              break block331
                             }
                             if (!($9_1 & 4)) {
                              break block325
                             }
                             if (!($10_1 > 70.0)) {
                              break block325
                             }
                             if (HEAPU8[$19_1 + 376 | 0] != 14) {
                              break block332
                             }
                             if (HEAPU8[$19_1 + 394 | 0]) {
                              break block332
                             }
                             HEAPF64[$3_1 + 88 >> 3] = $10_1 + -70.0;
                             $9($0_1);
                             break block98;
                            }
                            if (!($2_1 >= $22)) {
                             break block31
                            }
                            $11($0_1);
                            break block31;
                           }
                           HEAPF64[$3_1 + 88 >> 3] = $10_1 + -70.0;
                           $7($0_1, $7_1, $13);
                           break block98;
                          }
                          HEAP8[$3_1 + 376 | 0] = 11;
                          HEAP32[$3_1 + 128 >> 2] = 0;
                          HEAP32[$3_1 + 132 >> 2] = 0;
                          HEAP32[$3_1 + 72 >> 2] = 0;
                          HEAP32[$3_1 + 76 >> 2] = -1074790400;
                          HEAP32[$3_1 + 64 >> 2] = 0;
                          HEAP32[$3_1 + 68 >> 2] = 0;
                          HEAP16[$3_1 + 382 >> 1] = 0;
                          HEAP32[$3_1 + 248 >> 2] = 0;
                          HEAP32[$3_1 + 252 >> 2] = 0;
                          break block98;
                         }
                         HEAP32[$3_1 + 72 >> 2] = 0;
                         HEAP32[$3_1 + 76 >> 2] = -1074790400;
                         HEAP32[$3_1 + 64 >> 2] = 0;
                         HEAP32[$3_1 + 68 >> 2] = 0;
                         HEAP8[$3_1 + 376 | 0] = 3;
                         HEAP16[$3_1 + 382 >> 1] = 0;
                         HEAP8[$3_1 + 378 | 0] = 0;
                         HEAP32[$3_1 + 128 >> 2] = 0;
                         HEAP32[$3_1 + 132 >> 2] = 0;
                         break block98;
                        }
                        HEAPF64[$3_1 + 40 >> 3] = $10_1 * 14.0;
                        HEAPF64[$3_1 + 32 >> 3] = $6_1 * 14.0;
                        HEAPF64[$3_1 + 24 >> 3] = $16_1 * 14.0;
                        if ($5_1 - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                         HEAP8[$3_1 + 396 | 0] = 1
                        }
                        HEAP8[$3_1 + 383 | 0] = 0;
                        HEAP32[$3_1 + 72 >> 2] = 0;
                        HEAP32[$3_1 + 76 >> 2] = -1074790400;
                        HEAP32[$3_1 + 64 >> 2] = 0;
                        HEAP32[$3_1 + 68 >> 2] = 0;
                        HEAP8[$3_1 + 376 | 0] = 1;
                        HEAP32[$3_1 + 248 >> 2] = 0;
                        HEAP32[$3_1 + 252 >> 2] = 0;
                        break block98;
                       }
                       if (!$34_1) {
                        break block98
                       }
                       if (($15_1 | 0) == 5) {
                        break block98
                       }
                      }
                      HEAP32[$3_1 + 72 >> 2] = 0;
                      HEAP32[$3_1 + 76 >> 2] = -1074790400;
                      HEAP32[$3_1 + 64 >> 2] = 0;
                      HEAP32[$3_1 + 68 >> 2] = 0;
                      HEAP8[$3_1 + 376 | 0] = 11;
                      HEAP16[$3_1 + 382 >> 1] = 0;
                      HEAP32[$3_1 + 248 >> 2] = 0;
                      HEAP32[$3_1 + 252 >> 2] = 0;
                      break block98;
                     }
                     HEAP32[263924] = 1888796506;
                     HEAP32[263925] = -1074908138;
                     HEAP32[263922] = 0;
                     HEAP32[263923] = 0;
                     HEAP32[263920] = 463164095;
                     HEAP32[263921] = 1070933110;
                     $10_1 = 44.0;
                     $6_1 = -126.0;
                    }
                    $9_1 = 0;
                    $7_1 = $2($10_1, $6_1);
                   }
                   $17_1 = HEAPF64[131960];
                   $1_1 = HEAPF64[131961];
                   $18 = HEAPF64[131962];
                   HEAP32[$11_1 + 224 >> 2] = 0;
                   HEAP32[$11_1 + 228 >> 2] = 1077542912;
                   HEAP32[$11_1 + 216 >> 2] = 0;
                   HEAP32[$11_1 + 220 >> 2] = 1078984704;
                   HEAP32[$11_1 + 208 >> 2] = 0;
                   HEAP32[$11_1 + 212 >> 2] = 1076887552;
                   HEAP32[$11_1 + 200 >> 2] = 0;
                   HEAP32[$11_1 + 204 >> 2] = 1077805056;
                   HEAP32[$11_1 + 192 >> 2] = 0;
                   HEAP32[$11_1 + 196 >> 2] = 1076363264;
                   $2_1 = HEAPF64[($11_1 + 192 | 0) + ($20_1 << 3) >> 3];
                   $5_1 = $6_1 - $18 * $2_1;
                   $14_1 = $7_1 - $1_1 * $2_1;
                   $13 = $10_1 - $17_1 * $2_1;
                   block336 : {
                    block335 : {
                     block334 : {
                      $12_1 = $7_1 > 1500.0;
                      if ($12_1) {
                       break block334
                      }
                      if (!($2_1 > 9.0)) {
                       break block334
                      }
                      while (1) {
                       HEAPF64[$11_1 + 208 >> 3] = $5_1;
                       HEAPF64[$11_1 + 200 >> 3] = $14_1;
                       HEAPF64[$11_1 + 192 >> 3] = $13;
                       $6($11_1 + 88 | 0, $11_1 + 192 | 0, 1.5);
                       if (HEAP32[$11_1 + 88 >> 2] != 1) {
                        break block335
                       }
                       $2_1 = $2_1 + -3.0;
                       $5_1 = $6_1 - $18 * $2_1;
                       $14_1 = $7_1 - $1_1 * $2_1;
                       $13 = $10_1 - $17_1 * $2_1;
                       if ($2_1 > 9.0) {
                        continue
                       }
                       break;
                      };
                      break block335;
                     }
                     if ($12_1) {
                      break block336
                     }
                    }
                    $24_1 = $2($13, $5_1);
                    $22 = $24_1;
                    $14_1 = $14_1 != $14_1 ? $24_1 : $14_1;
                    $24_1 = $24_1 != $24_1 ? $14_1 : $24_1;
                    $14_1 = $7_1 - $2($10_1, $6_1) < 2.5 ? $22 : $14_1 > $24_1 ? $14_1 : $24_1;
                   }
                   HEAPF64[131949] = $6_1;
                   HEAPF64[131948] = $7_1;
                   HEAPF64[131947] = $10_1;
                   HEAPF64[$19_1 + 16 >> 3] = $6_1;
                   HEAPF64[$19_1 + 8 >> 3] = $7_1;
                   HEAPF64[$19_1 >> 3] = $10_1;
                   HEAPF64[$3_1 + 16 >> 3] = $5_1;
                   HEAPF64[$3_1 >> 3] = $13;
                   HEAPF64[131965] = $5_1;
                   HEAPF64[131963] = $13;
                   $14_1 = $9_1 ? -84.0 : $14_1;
                   HEAPF64[$3_1 + 8 >> 3] = $14_1;
                   HEAPF64[131964] = $14_1;
                   $12_1 = HEAP32[264514];
                   if ($12_1 >>> 0 > 63) {
                    break block108
                   }
                   $9_1 = Math_imul($12_1, 80);
                   HEAPF64[$9_1 + 1058136 >> 3] = $20_1 >>> 0;
                   HEAPF64[$9_1 + 1058128 >> 3] = $2_1;
                   HEAPF64[$9_1 + 1058120 >> 3] = $18;
                   HEAPF64[$9_1 + 1058112 >> 3] = $1_1;
                   HEAPF64[$9_1 + 1058104 >> 3] = $17_1;
                   HEAPF64[$9_1 + 1058096 >> 3] = $6_1;
                   HEAPF64[$9_1 + 1058088 >> 3] = $7_1;
                   HEAPF64[$9_1 + 1058080 >> 3] = $10_1;
                   HEAP32[$9_1 + 1058072 >> 2] = $23_1;
                   HEAP32[$9_1 + 1058068 >> 2] = $0_1;
                   HEAP32[$9_1 + 1058064 >> 2] = 36;
                   HEAP32[264514] = $12_1 + 1;
                   $12_1 = HEAP32[263903] + 1 | 0;
                   HEAP32[$9_1 + 1058076 >> 2] = $12_1;
                   HEAP32[263903] = $12_1;
                  }
                  $18 = HEAPF64[131962];
                  $17_1 = HEAPF64[131961];
                  $24_1 = HEAPF64[131960];
                  block343 : {
                   block342 : {
                    block349 : {
                     block346 : {
                      block345 : {
                       block344 : {
                        block337 : {
                         switch ($20_1 | 0) {
                         default:
                          $1_1 = $6_1 + 0.0;
                          HEAPF64[131943] = $1_1;
                          HEAPF64[131942] = $7_1 + 2.6;
                          $22 = $10_1 + 0.0;
                          HEAPF64[131941] = $22;
                          $2_1 = ($16_1 + -92.0) / 18.0;
                          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                          $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                          $33_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
                          HEAPF64[131944] = $33_1 * 4.6;
                          $2_1 = ($16_1 + -148.0) * .0625;
                          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                          $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                          $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
                          $28_1 = $7_1 - $17_1 * 4.7;
                          $14_1 = ($2_1 * -.5 + 1.0) * ($90($2_1 * 3.14159265) * 5.0) + ($14_1 + $2_1 * ($28_1 - $14_1));
                          $7_1 = $33_1 * 1.25 + $7_1;
                          $6_1 = $6_1 - $18 * 4.7;
                          $5_1 = $5_1 + $2_1 * ($6_1 - $5_1);
                          $10_1 = $10_1 - $24_1 * 4.7;
                          $13 = $13 + $2_1 * ($10_1 - $13);
                          if (!($16_1 > 170.0)) {
                           break block342
                          }
                          if (!($16_1 < 232.0)) {
                           break block342
                          }
                          if (Math_floor($27_1 / 7.0) == Math_floor($16_1 / 7.0)) {
                           break block342
                          }
                          $9_1 = HEAP32[263861];
                          $9_1 = $9_1 << 13 ^ $9_1;
                          $9_1 = $9_1 >>> 17 ^ $9_1;
                          $12_1 = $9_1 << 5 ^ $9_1;
                          $9_1 = $12_1 << 13 ^ $12_1;
                          $9_1 = $9_1 >>> 17 ^ $9_1;
                          $31_1 = $9_1 << 5 ^ $9_1;
                          HEAP32[263861] = $31_1;
                          $15_1 = HEAP32[264514];
                          if ($15_1 >>> 0 > 63) {
                           break block342
                          }
                          $9_1 = Math_imul($15_1, 80);
                          HEAP32[$9_1 + 1058136 >> 2] = 0;
                          HEAP32[$9_1 + 1058140 >> 2] = 1074790400;
                          HEAPF64[$9_1 + 1058120 >> 3] = $18;
                          HEAPF64[$9_1 + 1058112 >> 3] = $17_1;
                          HEAPF64[$9_1 + 1058104 >> 3] = $24_1;
                          HEAP32[$9_1 + 1058072 >> 2] = $23_1;
                          HEAP32[$9_1 + 1058068 >> 2] = $0_1;
                          HEAP32[$9_1 + 1058064 >> 2] = 37;
                          HEAP32[264514] = $15_1 + 1;
                          HEAPF64[$9_1 + 1058128 >> 3] = ($16_1 + -170.0) / 62.0;
                          $15_1 = HEAP32[263903] + 1 | 0;
                          HEAP32[$9_1 + 1058076 >> 2] = $15_1;
                          HEAP32[263903] = $15_1;
                          $2_1 = +($31_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
                          HEAPF64[$9_1 + 1058088 >> 3] = $17_1 * 1.6 + $28_1 + ($2_1 + $2_1 + 1.2);
                          $2_1 = +($12_1 >>> 8 >>> 0) * 5.9604644775390625e-08 + -.5;
                          HEAPF64[$9_1 + 1058096 >> 3] = $18 * 1.6 + $6_1 - $2_1 * $24_1 * 2.4;
                          HEAPF64[$9_1 + 1058080 >> 3] = $24_1 * 1.6 + $10_1 + $18 * $2_1 * 2.4;
                          break block342;
                         case 1:
                          $2_1 = ($16_1 + -118.0) / 76.0;
                          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                          $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                          $1_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 21.0;
                          HEAPF64[131944] = $1_1;
                          $22 = $5_1 + 0.0;
                          $2_1 = ($16_1 + -208.0) / ($21_1 + -208.0);
                          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                          $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                          $27_1 = $2_1 * $2_1 * ($2_1 * -.5 + 1.5);
                          HEAPF64[131943] = $22 + $27_1 * ($6_1 + 0.0 - $22);
                          $22 = $13 + 0.0;
                          HEAPF64[131941] = $22 + $27_1 * ($10_1 + 0.0 - $22);
                          $22 = (1.0 - $2_1) * ($90($2_1 * 3.14159265) * 18.0);
                          $2_1 = $1_1 * 1.12 + 3.6 + $14_1;
                          HEAPF64[131942] = $22 + ($2_1 + $27_1 * ($1_1 * .62 + $7_1 - $2_1));
                          break block343;
                         case 2:
                          $27_1 = $5_1 + 0.0;
                          $2_1 = ($16_1 + -80.0) * .03125;
                          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                          $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                          $1_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
                          $22 = $6_1 + $18 * 46.0;
                          HEAPF64[131943] = $27_1 + $1_1 * ($22 - $27_1);
                          $2_1 = $13 + 0.0;
                          $27_1 = $10_1 + $24_1 * 46.0;
                          HEAPF64[131941] = $2_1 + $1_1 * ($27_1 - $2_1);
                          $2_1 = ($16_1 + -86.0) / 56.0;
                          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                          $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                          $26_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 26.0;
                          $33_1 = $16_1 + -56.0;
                          $2_1 = $33_1 / 22.0;
                          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                          $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                          HEAPF64[131944] = $26_1 + ($2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 1.5 + .35);
                          $2_1 = ($16_1 + -54.0) / 24.0;
                          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                          $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                          $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 5.2 + 1.6 + $14_1;
                          $28_1 = $7_1 + 118.0;
                          HEAPF64[131942] = $2_1 + $1_1 * ($28_1 - $2_1);
                          $2_1 = ($16_1 + -126.0) / 78.0;
                          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                          $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                          $26_1 = $90($2_1 * 3.14159265);
                          $1_1 = $2_1 * 9.0;
                          $30_1 = $90($1_1);
                          $1_1 = $86($1_1);
                          if ($16_1 >= 206.0) {
                           break block344
                          }
                          $26_1 = $26_1 * 9.0;
                          $30_1 = $30_1 * $26_1;
                          $2_1 = $2_1 * $2_1 * ($2_1 * .75 + .25);
                          $6_1 = $30_1 + ($6_1 + $2_1 * ($22 - $6_1));
                          $7_1 = $30_1 * .5 + ($7_1 + $2_1 * ($28_1 - $7_1));
                          $10_1 = $1_1 * $26_1 + ($10_1 + $2_1 * ($27_1 - $10_1));
                          $2_1 = $33_1 * .015625;
                          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                          $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                          $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 9.0;
                          $14_1 = $2_1 + $14_1;
                          $2_1 = $2_1 * 0.0;
                          $5_1 = $2_1 + $5_1;
                          $13 = $2_1 + $13;
                          break block343;
                         case 3:
                          HEAPF64[131943] = $6_1;
                          HEAP32[263884] = 0;
                          HEAP32[263885] = -1067581440;
                          $2_1 = ($16_1 + -100.0) / 100.0;
                          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                          $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                          HEAPF64[131944] = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 132.0;
                          $2_1 = ($16_1 + -128.0) / ($21_1 + -128.0);
                          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                          $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                          HEAPF64[131941] = $2_1 * ($2_1 * 640.0) * ($2_1 * -.35 + 1.35) + ($10_1 + -640.0);
                          $2_1 = ($16_1 + -52.0) / 158.0;
                          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                          $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                          $27_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 26.0;
                          $2_1 = ($16_1 + -214.0) / ($21_1 + -214.0);
                          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                          $1_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0) * 40.0;
                          $14_1 = $27_1 + $14_1 + $1_1 * $17_1;
                          $2_1 = ($16_1 + -150.0) / ($21_1 + -150.0);
                          $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                          $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                          $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 16.0;
                          $6_1 = $6_1 - $2_1 * $18;
                          $7_1 = $7_1 - $2_1 * $17_1;
                          $10_1 = $10_1 - $2_1 * $24_1;
                          $2_1 = $27_1 * 0.0;
                          $5_1 = $2_1 + $5_1 + $1_1 * $18;
                          $13 = $2_1 + $13 + $1_1 * $24_1;
                          break block343;
                         case 0:
                          break block337;
                         };
                        }
                        if ($16_1 < 76.0) {
                         break block345
                        }
                        $2_1 = $7_1 + 9.0e3;
                        $2_1 = $2_1 != $2_1 ? 74.0e3 : $2_1;
                        $14_1 = $2_1 > 74.0e3 ? $2_1 : 74.0e3;
                        if ($16_1 < 186.0) {
                         break block346
                        }
                        $5_1 = $14_1 - $7_1;
                        $2_1 = ($16_1 + -186.0) / ($21_1 + -186.0);
                        $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                        $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                        block348 : {
                         if (!($2_1 < .8)) {
                          $2_1 = (($2_1 + -.8) / -.19999999999999996 + 1.0) * 420.0;
                          break block348;
                         }
                         $13 = $94($5_1);
                         $2_1 = $87($13 + $89($2_1 / .8, 1.15) * (6.040254711277414 - $13));
                        }
                        $1_1 = $2_1 / $5_1 * 60.0;
                        $5_1 = $2_1 != $2_1 ? 3.0e3 : $2_1;
                        $13 = $1_1 + ($5_1 < 3.0e3 ? $5_1 : 3.0e3) * .8;
                        $5_1 = $6_1 - $18 * $13;
                        $13 = $10_1 - $24_1 * $13;
                        $14_1 = $7_1 + ($2_1 + 1.0);
                        break block349;
                       }
                       HEAPF64[131943] = $6_1 - $18 * 1.5;
                       HEAPF64[131941] = $10_1 - $24_1 * 1.5;
                       $2_1 = $7_1 + 9.0e3;
                       $2_1 = $2_1 != $2_1 ? 74.0e3 : $2_1;
                       $7_1 = $2_1 > 74.0e3 ? $2_1 : 74.0e3;
                       HEAPF64[131942] = $7_1 - $17_1 * 1.5;
                       $2_1 = ($16_1 + -206.0) / ($21_1 + -206.0);
                       $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                       $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                       HEAPF64[131944] = (1.0 - $2_1 * $2_1 * (3.0 - ($2_1 + $2_1))) * 5.0 + .4;
                       $2_1 = ($16_1 + -219.0) / ($21_1 + -1.0 + -219.0);
                       $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                       $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                       $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
                       $14_1 = (1.0 - $2_1) * 3.4 + $7_1;
                       $2_1 = $2_1 * -6.8 + 9.0;
                       $5_1 = $6_1 - $2_1 * $18;
                       $13 = $10_1 - $2_1 * $24_1;
                       break block343;
                      }
                      $2_1 = ($16_1 + -52.0) / 24.0;
                      $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                      $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                      $14_1 = $2_1 * ($2_1 * ($2_1 * 2600.0)) + $14_1;
                      break block349;
                     }
                     $5_1 = $6_1 - $18 * 60.0;
                     $13 = $10_1 - $24_1 * 60.0;
                    }
                    HEAPF64[131943] = $5_1;
                    HEAPF64[131942] = $14_1;
                    HEAPF64[131941] = $13;
                    $2_1 = ($16_1 + -96.0) / 54.0;
                    $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                    $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                    HEAPF64[131944] = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
                    break block343;
                   }
                   $10_1 = $22;
                   $6_1 = $1_1;
                  }
                  if (!($14_1 > 1500.0)) {
                   $2_1 = $2($13, $5_1);
                   $14_1 = $14_1 != $14_1 ? $2_1 : $14_1;
                   $2_1 = $2_1 != $2_1 ? $14_1 : $2_1;
                   $14_1 = $2_1 < $14_1 ? $14_1 : $2_1;
                  }
                  $2_1 = $93($24_1, $18);
                  HEAP32[$3_1 + 56 >> 2] = 0;
                  HEAP32[$3_1 + 60 >> 2] = 0;
                  HEAPF64[$3_1 + 48 >> 3] = $2_1;
                  HEAPF64[$3_1 + 16 >> 3] = $5_1;
                  HEAPF64[$3_1 + 8 >> 3] = $14_1;
                  HEAPF64[$3_1 >> 3] = $13;
                  $9_1 = 0;
                  $12_1 = 0;
                  if (!($14_1 > 1500.0)) {
                   $12_1 = $2($13, $5_1) + .05 > $14_1
                  }
                  HEAP8[$3_1 + 385 | 0] = $12_1;
                  $8_1 = $19_1;
                  HEAP32[$8_1 + 56 >> 2] = 0;
                  HEAP32[$8_1 + 60 >> 2] = 0;
                  HEAPF64[$8_1 + 16 >> 3] = $6_1;
                  HEAPF64[$8_1 + 8 >> 3] = $7_1;
                  HEAPF64[$8_1 >> 3] = $10_1;
                  HEAP8[$3_1 + 386 | 0] = $12_1 ^ 1;
                  HEAPF64[$8_1 + 48 >> 3] = $2_1 + 3.14159265;
                  if (!($7_1 > 1500.0)) {
                   $9_1 = $2($10_1, $6_1) + .05 > $7_1
                  }
                  HEAP8[$8_1 + 385 | 0] = $9_1;
                  HEAP8[$19_1 + 386 | 0] = $9_1 ^ 1;
                  block353 : {
                   if (!($21_1 + -34.0 < $16_1)) {
                    break block353
                   }
                   if (!(HEAPU8[$19_1 + 404 | 0] & 8)) {
                    break block353
                   }
                   if (!(HEAPF64[$19_1 + 256 >> 3] < 30.0)) {
                    break block353
                   }
                   HEAP8[1055728] = 1;
                  }
                  if (!($16_1 >= $21_1)) {
                   break block98
                  }
                  $7_1 = HEAPF64[$19_1 >> 3];
                  $2_1 = HEAPF64[$19_1 + 8 >> 3];
                  $6_1 = HEAPF64[$19_1 + 16 >> 3];
                  HEAP8[1055560] = 0;
                  HEAP32[$11_1 + 224 >> 2] = -1717986918;
                  HEAP32[$11_1 + 228 >> 2] = 1072273817;
                  HEAP32[$11_1 + 216 >> 2] = 0;
                  HEAP32[$11_1 + 220 >> 2] = 1072693248;
                  HEAP32[$11_1 + 208 >> 2] = 0;
                  HEAP32[$11_1 + 212 >> 2] = 1072693248;
                  HEAP32[$11_1 + 200 >> 2] = 1717986918;
                  HEAP32[$11_1 + 204 >> 2] = 1072850534;
                  HEAP32[$11_1 + 192 >> 2] = 0;
                  HEAP32[$11_1 + 196 >> 2] = 1072693248;
                  $5_1 = HEAPF64[($11_1 + 192 | 0) + ($20_1 << 3) >> 3];
                  $29_1 = HEAPU8[1055728];
                  if (HEAPF64[$3_1 + 8 >> 3] - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                   HEAP8[$3_1 + 396 | 0] = 1
                  }
                  HEAP8[$3_1 + 383 | 0] = 0;
                  HEAP32[$3_1 + 72 >> 2] = 0;
                  HEAP32[$3_1 + 76 >> 2] = -1074790400;
                  HEAP32[$3_1 + 64 >> 2] = 0;
                  HEAP32[$3_1 + 68 >> 2] = 0;
                  HEAP8[$3_1 + 376 | 0] = 1;
                  HEAP32[$3_1 + 248 >> 2] = 0;
                  HEAP32[$3_1 + 252 >> 2] = 0;
                  HEAP32[$3_1 + 112 >> 2] = 0;
                  HEAP32[$3_1 + 116 >> 2] = 1077805056;
                  HEAP32[$19_1 + 264 >> 2] = 0;
                  HEAP32[$8_1 + 268 >> 2] = 0;
                  HEAP32[$8_1 + 112 >> 2] = 0;
                  HEAP32[$8_1 + 116 >> 2] = 0;
                  $12_1 = 64;
                  $9_1 = HEAP32[264514];
                  if ($9_1 >>> 0 < 64) {
                   $3_1 = Math_imul($9_1, 80);
                   HEAPF64[$3_1 + 1058128 >> 3] = $5_1;
                   HEAPF64[$3_1 + 1058120 >> 3] = $18;
                   HEAPF64[$3_1 + 1058112 >> 3] = $17_1;
                   HEAPF64[$3_1 + 1058104 >> 3] = $24_1;
                   HEAPF64[$3_1 + 1058096 >> 3] = $6_1;
                   HEAPF64[$3_1 + 1058088 >> 3] = $2_1;
                   HEAPF64[$3_1 + 1058080 >> 3] = $7_1;
                   HEAP32[$3_1 + 1058072 >> 2] = $23_1;
                   HEAP32[$3_1 + 1058068 >> 2] = $0_1;
                   HEAP32[$3_1 + 1058064 >> 2] = 24;
                   $12_1 = $9_1 + 1 | 0;
                   HEAP32[264514] = $12_1;
                   $9_1 = HEAP32[263903] + 1 | 0;
                   HEAP32[$3_1 + 1058076 >> 2] = $9_1;
                   HEAP32[263903] = $9_1;
                   HEAPF64[$3_1 + 1058136 >> 3] = +(($29_1 & 255) >>> 0) * 10.0 + +($20_1 >>> 0);
                  }
                  HEAP32[263866] = 1202590843;
                  HEAP32[263867] = 1068792545;
                  HEAP32[263864] = 0;
                  HEAP32[263865] = 1077411840;
                  HEAP32[263862] = 1202590843;
                  HEAP32[263863] = 1068792545;
                  block356 : {
                   if (($20_1 | 0) == 3) {
                    break block356
                   }
                   if ($2_1 > 1500.0) {
                    break block356
                   }
                   HEAP32[$11_1 + 208 >> 2] = 0;
                   HEAP32[$11_1 + 212 >> 2] = 0;
                   HEAP32[$11_1 + 200 >> 2] = 0;
                   HEAP32[$11_1 + 204 >> 2] = 1081180160;
                   HEAP32[$11_1 + 192 >> 2] = 0;
                   HEAP32[$11_1 + 196 >> 2] = 1080541184;
                   HEAP32[$11_1 + 216 >> 2] = 0;
                   HEAP32[$11_1 + 220 >> 2] = 0;
                   HEAP32[$11_1 + 224 >> 2] = 0;
                   HEAP32[$11_1 + 228 >> 2] = 1078394880;
                   $31_1 = HEAP32[740932];
                   if (!$31_1) {
                    break block356
                   }
                   $1_1 = HEAPF64[($11_1 + 192 | 0) + ($20_1 << 3) >> 3];
                   $21_1 = $2_1 + 20.0;
                   $2_1 = 0.0;
                   $3_1 = -2304;
                   $9_1 = 0;
                   while (1) {
                    $15_1 = $12_1;
                    block361 : {
                     block358 : {
                      if ($3_1) {
                       $14_1 = HEAPF64[$3_1 + 1058056 >> 3];
                       $5_1 = $14_1 - $7_1;
                       $10_1 = $5_1 * $5_1;
                       $17_1 = HEAPF64[$3_1 + 1058064 >> 3];
                       $13 = $17_1 - $6_1;
                       $16_1 = $13 * $13;
                       if (!($1_1 > Math_sqrt($10_1 + $16_1) - HEAPF64[$3_1 + 1058088 >> 3])) {
                        break block358
                       }
                       $12_1 = $9_1 + 1055492 | 0;
                       if (HEAPU8[$12_1 | 0] != 1) {
                        break block358
                       }
                       if (!(HEAPF64[$3_1 + 1058120 >> 3] > .5)) {
                        break block358
                       }
                       HEAP8[$12_1 | 0] = 0;
                       $10_1 = Math_sqrt($10_1 + .010000000000000002 + $16_1);
                       block360 : {
                        if (!($10_1 > 1.0e-09)) {
                         $13 = 1.0;
                         $10_1 = 0.0;
                         $5_1 = 0.0;
                         break block360;
                        }
                        $16_1 = 1.0 / $10_1;
                        $13 = $13 * $16_1;
                        $10_1 = $16_1 * .1;
                        $5_1 = $5_1 * $16_1;
                       }
                       $12_1 = 64;
                       if ($15_1 >>> 0 > 63) {
                        break block361
                       }
                       $25_1 = Math_imul($15_1, 80);
                       $8_1 = $25_1;
                       HEAP32[$8_1 + 1058136 >> 2] = 0;
                       HEAP32[$8_1 + 1058140 >> 2] = 1072693248;
                       HEAPF64[$8_1 + 1058128 >> 3] = $2_1;
                       HEAPF64[$8_1 + 1058120 >> 3] = $13;
                       HEAPF64[$8_1 + 1058112 >> 3] = $10_1;
                       HEAPF64[$8_1 + 1058104 >> 3] = $5_1;
                       HEAPF64[$8_1 + 1058096 >> 3] = $17_1;
                       HEAPF64[$8_1 + 1058088 >> 3] = $21_1;
                       HEAPF64[$8_1 + 1058080 >> 3] = $14_1;
                       HEAP32[$8_1 + 1058072 >> 2] = $23_1;
                       HEAP32[$8_1 + 1058068 >> 2] = $0_1;
                       HEAP32[$8_1 + 1058064 >> 2] = 9;
                       $12_1 = $15_1 + 1 | 0;
                       HEAP32[264514] = $12_1;
                       $15_1 = HEAP32[263903] + 1 | 0;
                       HEAP32[$8_1 + 1058076 >> 2] = $15_1;
                       HEAP32[263903] = $15_1;
                       break block361;
                      }
                      $1(32, 32, 1048992);
                      wasm2js_trap();
                     }
                     $12_1 = $15_1;
                    }
                    $2_1 = $2_1 + 1.0;
                    $3_1 = $3_1 + 72 | 0;
                    $9_1 = $9_1 + 1 | 0;
                    if (($9_1 | 0) != ($31_1 | 0)) {
                     continue
                    }
                    break;
                   };
                  }
                  $12($0_1, $23_1, ($29_1 & 255) == 1 ? 215.0 : 430.0);
                  $8_1 = $19_1;
                  HEAP32[$8_1 + 264 >> 2] = 0;
                  HEAP32[$8_1 + 268 >> 2] = 0;
                  block366 : {
                   block365 : {
                    block364 : {
                     switch ($20_1 - 1 | 0) {
                     default:
                      $2_1 = Math_sqrt($24_1 * $24_1 + .12249999999999998 + $18 * $18);
                      if ($2_1 > 1.0e-09) {
                       break block365
                      }
                      $2_1 = 1.0;
                      $13 = 0.0;
                      $5_1 = 0.0;
                      break block366;
                     case 0:
                      $17($0_1, $23_1, 1, 2, 1048832);
                      break block98;
                     case 2:
                      break block364;
                     };
                    }
                    HEAP32[$11_1 + 208 >> 2] = -1308231576;
                    HEAP32[$11_1 + 212 >> 2] = 1067723957;
                    HEAP32[$11_1 + 200 >> 2] = 220616687;
                    HEAP32[$11_1 + 204 >> 2] = 1069903745;
                    HEAP32[$11_1 + 192 >> 2] = -433499102;
                    HEAP32[$11_1 + 196 >> 2] = 1072661979;
                    $17($0_1, $23_1, 0, 3, $11_1 + 192 | 0);
                    break block98;
                   }
                   $5_1 = 1.0 / $2_1;
                   $2_1 = $18 * $5_1;
                   $13 = $5_1 * .35;
                   $5_1 = $24_1 * $5_1;
                  }
                  HEAPF64[$11_1 + 208 >> 3] = $2_1;
                  HEAPF64[$11_1 + 200 >> 3] = $13;
                  HEAPF64[$11_1 + 192 >> 3] = $5_1;
                  $17($0_1, $23_1, 0, 3, $11_1 + 192 | 0);
                  break block98;
                 }
                 $7_1 = 0.0;
                 $2_1 = 0.0;
                }
                $22 = $2_1 * 2.7;
                $15_1 = HEAPF64[$31_1 >> 3] > 0.0 ? $32_1 : $19_1;
                $18 = HEAPF64[$15_1 >> 3];
                $6_1 = $18 - HEAPF64[$3_1 >> 3];
                $10_1 = HEAPF64[$15_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                $1_1 = Math_sqrt($6_1 * $6_1 + $10_1 * $10_1);
                block368 : {
                 if ($1_1 > .5) {
                  $10_1 = $10_1 / $1_1;
                  $1_1 = $6_1 / $1_1;
                  break block368;
                 }
                 $6_1 = HEAPF64[$3_1 + 48 >> 3];
                 $10_1 = $86($6_1);
                 $1_1 = $90($6_1);
                }
                $6_1 = $16_1 + ($22 + $1_1 * .4);
                $10_1 = $17_1 + ($7_1 * 2.7 - $10_1 * .4);
                $1_1 = $14_1 + ($13 * 2.7 + 0.0);
                block375 : {
                 block376 : {
                  if (!($5_1 < 12.0)) {
                   $29_1 = $19_1 + 24 | 0;
                   block370 : {
                    if (!(HEAPF64[$3_1 + 72 >> 3] < 12.0)) {
                     break block370
                    }
                    $32_1 = HEAP32[264514];
                    if ($32_1 >>> 0 > 63) {
                     break block370
                    }
                    $31_1 = Math_imul($32_1, 80);
                    $8_1 = $31_1;
                    HEAP32[$8_1 + 1058136 >> 2] = 0;
                    HEAP32[$8_1 + 1058140 >> 2] = 0;
                    HEAP32[$8_1 + 1058128 >> 2] = 0;
                    HEAP32[$8_1 + 1058132 >> 2] = 1073741824;
                    HEAPF64[$8_1 + 1058120 >> 3] = $2_1;
                    HEAPF64[$8_1 + 1058112 >> 3] = $13;
                    HEAPF64[$8_1 + 1058104 >> 3] = $7_1;
                    HEAPF64[$8_1 + 1058096 >> 3] = $6_1;
                    HEAPF64[$8_1 + 1058088 >> 3] = $1_1;
                    HEAPF64[$8_1 + 1058080 >> 3] = $10_1;
                    HEAP32[$8_1 + 1058072 >> 2] = $23_1;
                    HEAP32[$8_1 + 1058068 >> 2] = $0_1;
                    HEAP32[$8_1 + 1058064 >> 2] = 20;
                    HEAP32[264514] = $32_1 + 1;
                    $32_1 = HEAP32[263903] + 1 | 0;
                    HEAP32[$8_1 + 1058076 >> 2] = $32_1;
                    HEAP32[263903] = $32_1;
                   }
                   HEAPF64[$3_1 + 16 >> 3] = $6_1;
                   HEAPF64[$3_1 + 8 >> 3] = $1_1;
                   HEAPF64[$3_1 >> 3] = $10_1;
                   HEAP8[$3_1 + 385 | 0] = 0;
                   HEAP8[$3_1 + 386 | 0] = 1;
                   $8_1 = HEAP32[$29_1 + 20 >> 2];
                   HEAP32[$3_1 + 40 >> 2] = HEAP32[$29_1 + 16 >> 2];
                   HEAP32[$3_1 + 44 >> 2] = $8_1;
                   $4_1 = HEAP32[$29_1 + 12 >> 2];
                   HEAP32[$3_1 + 32 >> 2] = HEAP32[$29_1 + 8 >> 2];
                   HEAP32[$3_1 + 36 >> 2] = $4_1;
                   $8_1 = HEAP32[$29_1 + 4 >> 2];
                   HEAP32[$3_1 + 24 >> 2] = HEAP32[$29_1 >> 2];
                   HEAP32[$3_1 + 28 >> 2] = $8_1;
                   $2_1 = $18 - $10_1;
                   $13 = HEAPF64[$15_1 + 8 >> 3] - $1_1;
                   $7_1 = HEAPF64[$15_1 + 16 >> 3] - $6_1;
                   $18 = Math_sqrt($2_1 * $2_1 + $13 * $13 + $7_1 * $7_1);
                   if (!($18 < .4)) {
                    $2_1 = $93($2_1, $7_1);
                    $7_1 = HEAPF64[$3_1 + 48 >> 3];
                    $2_1 = $2_1 - $7_1;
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
                    HEAPF64[$3_1 + 48 >> 3] = $7_1 + $2_1;
                    $2_1 = $91($13 / $18);
                    $13 = HEAPF64[$3_1 + 56 >> 3];
                    HEAPF64[$3_1 + 56 >> 3] = $13 + ($2_1 - $13);
                   }
                   if (($9_1 & 255) == 14) {
                    if (!($5_1 > 6.0)) {
                     break block375
                    }
                    if (!($5_1 < 30.0)) {
                     break block375
                    }
                    if (!(HEAP32[$19_1 + 404 >> 2] & (HEAP32[$19_1 + 400 >> 2] ^ -1) & 12)) {
                     break block375
                    }
                    if ($25_1 & 255) {
                     break block375
                    }
                    $2_1 = HEAPF64[$19_1 + 88 >> 3];
                    if (!($2_1 > 150.0)) {
                     break block375
                    }
                    HEAPF64[$19_1 + 88 >> 3] = $2_1 + -150.0;
                    $8($23_1);
                    HEAP32[$3_1 + 72 >> 2] = 0;
                    HEAP32[$3_1 + 76 >> 2] = -1074790400;
                    HEAP8[$3_1 + 376 | 0] = 22;
                    HEAP16[$3_1 + 382 >> 1] = 0;
                    HEAP32[$3_1 + 248 >> 2] = 0;
                    HEAP32[$3_1 + 252 >> 2] = 0;
                    HEAP32[$3_1 + 64 >> 2] = 0;
                    HEAP32[$3_1 + 68 >> 2] = 1077673984;
                    break block98;
                   }
                   $2_1 = $2($10_1, $6_1);
                   $5_1 = HEAPF64[$3_1 + 8 >> 3];
                   if (!($2_1 > $5_1)) {
                    break block376
                   }
                   HEAPF64[$3_1 + 8 >> 3] = $2_1;
                   $5_1 = $2_1;
                   break block376;
                  }
                  HEAP8[$3_1 + 385 | 0] = 0;
                  HEAP8[$3_1 + 386 | 0] = 1;
                  HEAP32[$3_1 + 112 >> 2] = 0;
                  HEAP32[$3_1 + 116 >> 2] = 1073741824;
                  $13 = HEAPF64[$3_1 + 200 >> 3];
                  $2_1 = $5_1 / 12.0;
                  $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                  $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                  $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
                  $2_1 = $2_1 * $2_1;
                  $13 = $13 + $2_1 * ($6_1 - $13);
                  HEAPF64[$3_1 + 16 >> 3] = $13;
                  $5_1 = HEAPF64[$3_1 + 192 >> 3];
                  $5_1 = $5_1 + $2_1 * ($1_1 - $5_1);
                  HEAPF64[$3_1 + 8 >> 3] = $5_1;
                  $7_1 = HEAPF64[$3_1 + 184 >> 3];
                  $2_1 = $7_1 + $2_1 * ($10_1 - $7_1);
                  HEAPF64[$3_1 >> 3] = $2_1;
                  $2_1 = $18 - $2_1;
                  $5_1 = HEAPF64[$15_1 + 8 >> 3] - $5_1;
                  $13 = HEAPF64[$15_1 + 16 >> 3] - $13;
                  $7_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $13 * $13);
                  if ($7_1 < .4) {
                   break block98
                  }
                  $1_1 = $93($2_1, $13);
                  $13 = HEAPF64[$3_1 + 48 >> 3];
                  $2_1 = $1_1 - $13;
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
                  HEAPF64[$3_1 + 48 >> 3] = $13 + $2_1 * .5;
                  $2_1 = $91($5_1 / $7_1);
                  $5_1 = HEAPF64[$3_1 + 56 >> 3];
                  HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .5;
                  break block98;
                 }
                 if ($5_1 - $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                  HEAP8[$3_1 + 396 | 0] = 1
                 }
                 HEAP8[$3_1 + 383 | 0] = 0;
                 HEAP32[$3_1 + 72 >> 2] = 0;
                 HEAP32[$3_1 + 76 >> 2] = -1074790400;
                 HEAP32[$3_1 + 64 >> 2] = 0;
                 HEAP32[$3_1 + 68 >> 2] = 0;
                 HEAP8[$3_1 + 376 | 0] = 1;
                 HEAP32[$3_1 + 248 >> 2] = 0;
                 HEAP32[$3_1 + 252 >> 2] = 0;
                 break block98;
                }
                block380 : {
                 if (!($5_1 > 21.0)) {
                  break block380
                 }
                 if (!$35_1) {
                  if (!$36_1) {
                   break block380
                  }
                  if (!(HEAPF64[$3_1 + 128 >> 3] > 4.0)) {
                   break block380
                  }
                 }
                 $9_1 = $10($12_1) & 255;
                 block384 : {
                  if (!$9_1) {
                   HEAP8[$11_1 + 194 | 0] = 1;
                   HEAP8[$11_1 + 192 | 0] = 0;
                   HEAP8[$11_1 + 193 | 0] = 2;
                   if ($20_1 >>> 0 <= 2) {
                    HEAP8[$3_1 + 379 | 0] = $20_1 ? HEAPU8[$20_1 + ($11_1 + 192 | 0) | 0] : 1;
                    break block384;
                   }
                   $1($20_1, 3, 1048936);
                   wasm2js_trap();
                  }
                  HEAP8[$3_1 + 379 | 0] = $9_1;
                 }
                 $9_1 = $3_1 + 24 | 0;
                 $2_1 = HEAPF64[$19_1 + 264 >> 3];
                 $21($11_1 + 192 | 0, $0_1);
                 $12_1 = $2_1 < 2.0 ? 2 : 3;
                 $18 = 0.0;
                 $24_1 = 1.0;
                 $5_1 = HEAPF64[$11_1 + 192 >> 3];
                 $13 = HEAPF64[$11_1 + 200 >> 3];
                 $7_1 = HEAPF64[$11_1 + 208 >> 3];
                 $27_1 = Math_sqrt($5_1 * $5_1 + $13 * $13 + $7_1 * $7_1);
                 if ($27_1 > 1.0e-09) {
                  $18 = 1.0 / $27_1;
                  $24_1 = $7_1 * $18;
                  $21_1 = $13 * $18;
                  $18 = $5_1 * $18;
                 }
                 $12($0_1, $23_1, 70.0);
                 HEAPF64[$19_1 + 264 >> 3] = $2_1 + 1.0;
                 HEAP8[$3_1 + 376 | 0] = 6;
                 HEAP32[$3_1 + 248 >> 2] = 0;
                 HEAP32[$3_1 + 252 >> 2] = 0;
                 HEAP16[$3_1 + 382 >> 1] = 256;
                 HEAP32[$3_1 + 72 >> 2] = 0;
                 HEAP32[$3_1 + 76 >> 2] = 1075970048;
                 HEAP32[$3_1 + 64 >> 2] = 0;
                 HEAP32[$3_1 + 68 >> 2] = 1075970048;
                 HEAP8[$3_1 + 381 | 0] = $12_1;
                 HEAP32[$3_1 + 128 >> 2] = 0;
                 HEAP32[$3_1 + 132 >> 2] = 0;
                 $4_1 = $9_1;
                 HEAP32[$4_1 >> 2] = 0;
                 HEAP32[$4_1 + 4 >> 2] = 0;
                 HEAP32[$4_1 + 8 >> 2] = 0;
                 HEAP32[$4_1 + 12 >> 2] = 0;
                 HEAP32[$4_1 + 16 >> 2] = 0;
                 HEAP32[$4_1 + 20 >> 2] = 0;
                 $15_1 = HEAPU8[$3_1 + 379 | 0];
                 $20_1 = HEAP32[264514];
                 if ($20_1 >>> 0 < 64) {
                  $9_1 = Math_imul($20_1, 80);
                  HEAPF64[$9_1 + 1058128 >> 3] = $12_1 >>> 0;
                  HEAPF64[$9_1 + 1058120 >> 3] = $24_1;
                  HEAPF64[$9_1 + 1058112 >> 3] = $21_1;
                  HEAPF64[$9_1 + 1058104 >> 3] = $18;
                  HEAP32[$9_1 + 1058072 >> 2] = $23_1;
                  HEAP32[$9_1 + 1058068 >> 2] = $0_1;
                  HEAP32[$9_1 + 1058064 >> 2] = 3;
                  HEAP32[264514] = $20_1 + 1;
                  HEAPF64[$9_1 + 1058136 >> 3] = ($15_1 & 255) >>> 0;
                  $20_1 = HEAP32[263903] + 1 | 0;
                  HEAP32[$9_1 + 1058076 >> 2] = $20_1;
                  HEAP32[263903] = $20_1;
                  HEAPF64[$9_1 + 1058096 >> 3] = $6_1 + ($16_1 - $6_1) * .66 + 0.0;
                  HEAPF64[$9_1 + 1058088 >> 3] = $1_1 + ($14_1 - $1_1) * .66 + 1.2;
                  HEAPF64[$9_1 + 1058080 >> 3] = $10_1 + ($17_1 - $10_1) * .66 + 0.0;
                 }
                 HEAP32[263866] = 515396076;
                 HEAP32[263867] = 1067576197;
                 HEAP32[263864] = 0;
                 HEAP32[263865] = 1076625408;
                 HEAP32[263862] = 515396076;
                 HEAP32[263863] = 1067576197;
                 $17($0_1, $23_1, $15_1, $12_1, 1048832);
                 if (!($2_1 >= 2.0)) {
                  break block98
                 }
                 $2_1 = HEAPF64[$3_1 + 88 >> 3];
                 $2_1 = $2_1 != $2_1 ? 80.0 : $2_1;
                 HEAPF64[$3_1 + 88 >> 3] = $2_1 < 80.0 ? $2_1 : 80.0;
                 break block98;
                }
                if (!($5_1 > 46.0)) {
                 break block98
                }
                $11($0_1);
                $1_1 = HEAPF64[$3_1 + 8 >> 3];
                $2_1 = $2(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]);
                if (!($1_1 < $2_1)) {
                 break block98
                }
                HEAPF64[$3_1 + 8 >> 3] = $2_1;
                break block98;
               }
               HEAPF64[$3_1 + 88 >> 3] = $2_1 - $5_1;
               $15_1 = HEAP32[264514];
               if ($15_1 >>> 0 <= 63) {
                $9_1 = Math_imul($15_1, 80);
                HEAP32[$9_1 + 1058072 >> 2] = $23_1;
                HEAP32[$9_1 + 1058068 >> 2] = $0_1;
                HEAP32[$9_1 + 1058064 >> 2] = 39;
                $4_1 = HEAP32[$3_1 + 4 >> 2];
                HEAP32[$9_1 + 1058080 >> 2] = HEAP32[$3_1 >> 2];
                HEAP32[$9_1 + 1058084 >> 2] = $4_1;
                $8_1 = HEAP32[$3_1 + 12 >> 2];
                $4_1 = $9_1;
                HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$3_1 + 8 >> 2];
                HEAP32[$4_1 + 1058092 >> 2] = $8_1;
                $4_1 = HEAP32[$3_1 + 20 >> 2];
                HEAP32[$9_1 + 1058096 >> 2] = HEAP32[$3_1 + 16 >> 2];
                HEAP32[$9_1 + 1058100 >> 2] = $4_1;
                $23_1 = $3_1 + 152 | 0;
                $8_1 = $23_1;
                $19_1 = HEAP32[$8_1 >> 2];
                $8_1 = HEAP32[$8_1 + 4 >> 2];
                $4_1 = $9_1;
                HEAP32[$4_1 + 1058104 >> 2] = $19_1;
                HEAP32[$4_1 + 1058108 >> 2] = $8_1;
                $4_1 = HEAP32[$23_1 + 12 >> 2];
                HEAP32[$9_1 + 1058112 >> 2] = HEAP32[$23_1 + 8 >> 2];
                HEAP32[$9_1 + 1058116 >> 2] = $4_1;
                $8_1 = HEAP32[$23_1 + 20 >> 2];
                $4_1 = $9_1;
                HEAP32[$4_1 + 1058120 >> 2] = HEAP32[$23_1 + 16 >> 2];
                HEAP32[$4_1 + 1058124 >> 2] = $8_1;
                $23_1 = HEAP32[263903] + 1 | 0;
                HEAP32[$4_1 + 1058076 >> 2] = $23_1;
                HEAP32[263903] = $23_1;
                HEAP32[$4_1 + 1058136 >> 2] = 0;
                HEAP32[$4_1 + 1058140 >> 2] = 0;
                HEAPF64[$4_1 + 1058128 >> 3] = ($12_1 | 0) == 1 ? 1.0 : 0.0;
                HEAP32[264514] = $15_1 + 1;
               }
               HEAP32[$3_1 + 256 >> 2] = 0;
               HEAP32[$3_1 + 260 >> 2] = 1078198272;
               $2_1 = HEAPF64[131967];
               $5($0_1, 0);
               if (($12_1 | 0) != 1) {
                break block98
               }
               $2_1 = $2_1 != $2_1 ? 780.0 : $2_1;
               HEAPF64[131967] = ($2_1 < 780.0 ? $2_1 : 780.0) * .55;
               break block98;
              }
              block388 : {
               if ($34_1) {
                break block388
               }
               if (!(HEAPF64[$3_1 + 64 >> 3] > 5.0)) {
                break block388
               }
               $11($0_1);
               break block31;
              }
              if (!($9_1 & 4)) {
               break block31
              }
              $2_1 = HEAPF64[$3_1 + 88 >> 3];
              if (!($2_1 > 70.0)) {
               break block31
              }
              HEAPF64[$3_1 + 88 >> 3] = $2_1 + -70.0;
              $7($0_1, $7_1, $13);
              break block31;
             }
             if (!($9_1 & 4)) {
              break block31
             }
             HEAP32[$3_1 + 136 >> 2] = 0;
             HEAP32[$3_1 + 140 >> 2] = 0;
             $7($0_1, $7_1, $13);
             break block31;
            }
            HEAP8[$9_1 + 59 | 0] = $25_1;
            HEAP8[$9_1 + 58 | 0] = 0;
            HEAP8[$9_1 + 57 | 0] = $0_1;
            HEAP8[$9_1 + 56 | 0] = 1;
            $4_1 = $9_1;
            HEAP32[$4_1 + 48 >> 2] = 0;
            HEAP32[$4_1 + 52 >> 2] = 1080213504;
            HEAPF64[$4_1 + 16 >> 3] = $16_1;
            HEAPF64[$4_1 + 8 >> 3] = $10_1;
            HEAPF64[$4_1 >> 3] = $17_1;
            $7_1 = $18 * .5 + 120.0;
            $6_1 = $14_1 * 10.0 + (+($12_1 >>> 8 >>> 0) * 5.9604644775390625e-08 + -.5) * 26.0;
            HEAPF64[$4_1 + 40 >> 3] = $7_1 * $13 + ($21_1 * $6_1 + 0.0);
            HEAPF64[$4_1 + 32 >> 3] = $7_1 * $5_1 + ($24_1 * $6_1 + ((+($15_1 >>> 8 >>> 0) * 5.9604644775390625e-08 + -.5) * 16.0 + 4.0));
            HEAPF64[$4_1 + 24 >> 3] = $7_1 * $2_1 + ($27_1 * $6_1 + 0.0);
           }
           $12_1 = HEAP32[264514];
           if ($12_1 >>> 0 > 63) {
            break block77
           }
           $9_1 = Math_imul($12_1, 80);
           HEAPF64[$9_1 + 1058136 >> 3] = $14_1;
           $4_1 = $9_1;
           HEAP32[$4_1 + 1058128 >> 2] = 0;
           HEAP32[$4_1 + 1058132 >> 2] = 1072693248;
           HEAPF64[$4_1 + 1058120 >> 3] = $13;
           HEAPF64[$4_1 + 1058112 >> 3] = $5_1;
           HEAPF64[$4_1 + 1058104 >> 3] = $2_1;
           HEAPF64[$4_1 + 1058096 >> 3] = $16_1;
           HEAPF64[$4_1 + 1058088 >> 3] = $10_1;
           HEAPF64[$4_1 + 1058080 >> 3] = $17_1;
           HEAP32[$4_1 + 1058072 >> 2] = $23_1;
           HEAP32[$4_1 + 1058068 >> 2] = $0_1;
           HEAP32[$4_1 + 1058064 >> 2] = 12;
           HEAP32[264514] = $12_1 + 1;
           $12_1 = HEAP32[263903] + 1 | 0;
           HEAP32[$4_1 + 1058076 >> 2] = $12_1;
           HEAP32[263903] = $12_1;
          }
          $2_1 = HEAPF64[$3_1 + 64 >> 3];
         }
         block389 : {
          if (!($2_1 > 9.0)) {
           break block389
          }
          if (!($20_1 & 2)) {
           break block389
          }
          $5_1 = HEAPF64[$3_1 + 88 >> 3];
          if (!($5_1 > 45.0)) {
           break block389
          }
          HEAP32[$3_1 + 72 >> 2] = 0;
          HEAP32[$3_1 + 76 >> 2] = -1074790400;
          HEAP32[$3_1 + 64 >> 2] = 0;
          HEAP32[$3_1 + 68 >> 2] = 0;
          HEAP8[$3_1 + 376 | 0] = 7;
          HEAP16[$3_1 + 382 >> 1] = 0;
          HEAP32[$3_1 + 248 >> 2] = 0;
          HEAP32[$3_1 + 252 >> 2] = 0;
          HEAP32[$3_1 + 136 >> 2] = 0;
          HEAP32[$3_1 + 140 >> 2] = 0;
          HEAPF64[$3_1 + 88 >> 3] = $5_1 + -45.0;
          HEAP8[$3_1 + 390 | 0] = HEAPU8[$3_1 + 390 | 0] ^ 1;
          break block98;
         }
         if (!($2_1 > 16.0)) {
          break block31
         }
         $11($0_1);
         break block31;
        }
        $5_1 = $10_1 > 1500.0 ? $2_1 : $16_1 < .6 ? ($2_1 < 0.0 ? 0.0 : $2_1) : $2_1;
       }
       $10_1 = HEAPF64[$3_1 + 24 >> 3];
       $2_1 = 1.0 - $87($1_1 * -13.0);
       HEAPF64[$3_1 + 24 >> 3] = $10_1 + $2_1 * ($33_1 - $10_1);
       $10_1 = HEAPF64[$3_1 + 40 >> 3];
       HEAPF64[$3_1 + 40 >> 3] = $10_1 + $2_1 * ($17_1 - $10_1);
       if (!$15_1) {
        $10_1 = HEAPF64[$3_1 + 32 >> 3];
        HEAPF64[$3_1 + 32 >> 3] = $10_1 + $2_1 * ($5_1 - $10_1);
        break block391;
       }
       HEAPF64[$3_1 + 32 >> 3] = $5_1;
       break block391;
      }
      $2_1 = 0.0;
      if (!($16_1 > .05)) {
       break block55
      }
      if (HEAPU8[$3_1 + 396 | 0] == 1) {
       break block55
      }
      $2_1 = HEAPF64[$3_1 + 32 >> 3] + $1_1 * -60.0;
      $2_1 = $2_1 != $2_1 ? -42.0 : $2_1;
      $2_1 = $2_1 > -42.0 ? $2_1 : -42.0;
     }
     $5_1 = 75500.0;
     $10_1 = 72500.05;
     block394 : {
      block393 : {
       switch ($29_1 | 0) {
       case 0:
        $10_1 = $14_1 + .05;
        $5_1 = $14_1 + 230.0;
        break block394;
       case 1:
        break block393;
       default:
        break block394;
       };
      }
      $5_1 = 4300.0;
      $10_1 = 1700.05;
     }
     $16_1 = HEAPF64[$3_1 + 8 >> 3];
     block397 : {
      if (!($16_1 > $5_1 & $2_1 > 0.0)) {
       if (!($10_1 > $16_1)) {
        break block397
       }
       if (!($2_1 < 0.0)) {
        break block397
       }
      }
      $2_1 = 0.0;
     }
     block398 : {
      if (!($21_1 > 0.0)) {
       break block398
      }
      if (HEAPU8[$3_1 + 385 | 0] != 1) {
       break block398
      }
      if (!($2_1 > 0.0)) {
       break block398
      }
      HEAP32[$3_1 + 32 >> 2] = 0;
      HEAP32[$3_1 + 36 >> 2] = 1075576832;
      $25_1 = HEAP32[264514];
      if ($25_1 >>> 0 > 63) {
       break block398
      }
      $15_1 = Math_imul($25_1, 80);
      HEAP32[$15_1 + 1058072 >> 2] = $23_1;
      HEAP32[$15_1 + 1058068 >> 2] = $0_1;
      HEAP32[$15_1 + 1058064 >> 2] = 41;
      $4_1 = HEAP32[$3_1 + 4 >> 2];
      $8_1 = $15_1;
      HEAP32[$8_1 + 1058080 >> 2] = HEAP32[$3_1 >> 2];
      HEAP32[$8_1 + 1058084 >> 2] = $4_1;
      $4_1 = $8_1;
      $8_1 = HEAP32[$3_1 + 12 >> 2];
      HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$3_1 + 8 >> 2];
      HEAP32[$4_1 + 1058092 >> 2] = $8_1;
      $8_1 = $4_1;
      $4_1 = HEAP32[$3_1 + 20 >> 2];
      HEAP32[$8_1 + 1058096 >> 2] = HEAP32[$3_1 + 16 >> 2];
      HEAP32[$8_1 + 1058100 >> 2] = $4_1;
      HEAP32[$8_1 + 1058136 >> 2] = 0;
      HEAP32[$8_1 + 1058140 >> 2] = 0;
      HEAP32[$8_1 + 1058128 >> 2] = 0;
      HEAP32[$8_1 + 1058132 >> 2] = 1072693248;
      HEAP32[$8_1 + 1058120 >> 2] = 0;
      HEAP32[$8_1 + 1058124 >> 2] = 0;
      HEAP32[$8_1 + 1058112 >> 2] = 0;
      HEAP32[$8_1 + 1058116 >> 2] = 1072693248;
      HEAP32[$8_1 + 1058104 >> 2] = 0;
      HEAP32[$8_1 + 1058108 >> 2] = 0;
      HEAP32[264514] = $25_1 + 1;
      $25_1 = HEAP32[263903] + 1 | 0;
      HEAP32[$8_1 + 1058076 >> 2] = $25_1;
      HEAP32[263903] = $25_1;
     }
     $5_1 = HEAPF64[$3_1 + 24 >> 3];
     $10_1 = 1.0 - $87($1_1 * -13.0);
     HEAPF64[$3_1 + 24 >> 3] = $5_1 + $10_1 * ($33_1 - $5_1);
     $5_1 = HEAPF64[$3_1 + 40 >> 3];
     HEAPF64[$3_1 + 40 >> 3] = $5_1 + $10_1 * ($17_1 - $5_1);
     if (!HEAPU8[$3_1 + 396 | 0]) {
      HEAPF64[$3_1 + 32 >> 3] = $2_1;
      break block391;
     }
     $5_1 = HEAPF64[$3_1 + 32 >> 3];
     (wasm2js_i32$0 = $3_1, wasm2js_f64$0 = $5_1 + (1.0 - $87($1_1 * -9.0)) * ($2_1 - $5_1)), HEAPF64[wasm2js_i32$0 + 32 >> 3] = wasm2js_f64$0;
    }
    $15_1 = HEAPU8[$3_1 + 382 | 0];
    $14_1 = HEAPF64[$3_1 + 136 >> 3];
    $16_1 = HEAPF64[$3_1 + 128 >> 3];
    $2_1 = HEAPF64[$3_1 + 104 >> 3];
    $10_1 = HEAPF64[$3_1 + 88 >> 3];
    block400 : {
     if (!(HEAPF64[$3_1 + 368 >> 3] > 118.0)) {
      break block400
     }
     $5_1 = $12_1 & 32 ? 1.0 : $12_1 & 64 ? -1.0 : 0.0;
     block403 : {
      block404 : {
       $17_1 = HEAPF64[$3_1 + 8 >> 3];
       block402 : {
        if ($17_1 > 4.0e4) {
         if ($5_1 > 0.0) {
          break block400
         }
         $29_1 = HEAPU8[$19_1 + 376 | 0];
         $4_1 = 0;
         $8_1 = 0;
         if (!($5_1 < 0.0)) {
          break block402
         }
         break block403;
        }
        $4_1 = $5_1 > 0.0;
        $25_1 = $17_1 > 1500.0;
        $29_1 = HEAPU8[$19_1 + 376 | 0];
        if ($5_1 < 0.0) {
         break block404
        }
        $8_1 = $25_1 ^ 1;
       }
       if ($5_1 == 0.0) {
        break block400
       }
       break block403;
      }
      $8_1 = 0;
      if (!$25_1) {
       break block400
      }
     }
     if (HEAPF64[131967] < 300.0) {
      break block400
     }
     if ($10_1 < 200.0) {
      break block400
     }
     if (HEAP32[263868] != 1) {
      break block400
     }
     if (HEAPU8[1055560] == 1) {
      break block400
     }
     $25_1 = $29_1 & 255;
     if (1 << $25_1 & 1196140 ? $25_1 >>> 0 <= 20 : 0) {
      break block400
     }
     $9_1 = $3_1 + 128 | 0;
     $2_1 = HEAPF64[$3_1 + 16 >> 3];
     $13 = HEAPF64[$3_1 >> 3];
     block411 : {
      block408 : {
       block407 : {
        if (!$4_1) {
         $16_1 = 3100.0;
         $12_1 = 2;
         if (!($17_1 > 4.0e4)) {
          break block407
         }
         break block408;
        }
        $16_1 = $8_1 ? 3100.0 : 74.0e3;
        $12_1 = 1;
        break block408;
       }
       $7_1 = $2_1;
       $6_1 = $13;
       $10_1 = Math_sqrt($6_1 * $6_1 + $2_1 * $2_1);
       if ($10_1 > 900.0) {
        $6_1 = 900.0 / $10_1;
        $7_1 = $2_1 * $6_1;
        $6_1 = $13 * $6_1;
       }
       $10_1 = $2($6_1, $7_1);
       HEAPF64[$11_1 + 208 >> 3] = $7_1;
       HEAPF64[$11_1 + 192 >> 3] = $6_1;
       HEAPF64[$11_1 + 200 >> 3] = $10_1 + 1.0;
       $6($11_1 + 72 | 0, $11_1 + 192 | 0, 3.0);
       block410 : {
        if (HEAP32[$11_1 + 72 >> 2] != 1) {
         break block410
        }
        $6_1 = $6_1 + 23.0;
        $7_1 = $7_1 + -17.0;
        $10_1 = $2($6_1, $7_1);
        HEAPF64[$11_1 + 208 >> 3] = $7_1;
        HEAPF64[$11_1 + 192 >> 3] = $6_1;
        HEAPF64[$11_1 + 200 >> 3] = $10_1 + 1.0;
        $6($11_1 - -64 | 0, $11_1 + 192 | 0, 3.0);
        if (HEAP32[$11_1 + 64 >> 2] != 1) {
         break block410
        }
        $6_1 = $6_1 + 23.0;
        $7_1 = $7_1 + -17.0;
        $10_1 = $2($6_1, $7_1);
        HEAPF64[$11_1 + 208 >> 3] = $7_1;
        HEAPF64[$11_1 + 192 >> 3] = $6_1;
        HEAPF64[$11_1 + 200 >> 3] = $10_1 + 1.0;
        $6($11_1 + 56 | 0, $11_1 + 192 | 0, 3.0);
        if (HEAP32[$11_1 + 56 >> 2] != 1) {
         break block410
        }
        $6_1 = $6_1 + 23.0;
        $7_1 = $7_1 + -17.0;
        $10_1 = $2($6_1, $7_1);
        HEAPF64[$11_1 + 208 >> 3] = $7_1;
        HEAPF64[$11_1 + 192 >> 3] = $6_1;
        HEAPF64[$11_1 + 200 >> 3] = $10_1 + 1.0;
        $6($11_1 + 48 | 0, $11_1 + 192 | 0, 3.0);
        if (HEAP32[$11_1 + 48 >> 2] != 1) {
         break block410
        }
        $6_1 = $6_1 + 23.0;
        $7_1 = $7_1 + -17.0;
        $10_1 = $2($6_1, $7_1);
        HEAPF64[$11_1 + 208 >> 3] = $7_1;
        HEAPF64[$11_1 + 192 >> 3] = $6_1;
        HEAPF64[$11_1 + 200 >> 3] = $10_1 + 1.0;
        $6($11_1 + 40 | 0, $11_1 + 192 | 0, 3.0);
        if (HEAP32[$11_1 + 40 >> 2] != 1) {
         break block410
        }
        $6_1 = $6_1 + 23.0;
        $7_1 = $7_1 + -17.0;
        $10_1 = $2($6_1, $7_1);
        HEAPF64[$11_1 + 208 >> 3] = $7_1;
        HEAPF64[$11_1 + 192 >> 3] = $6_1;
        HEAPF64[$11_1 + 200 >> 3] = $10_1 + 1.0;
        $6($11_1 + 32 | 0, $11_1 + 192 | 0, 3.0);
        if (HEAP32[$11_1 + 32 >> 2] != 1) {
         break block410
        }
        $6_1 = $6_1 + 23.0;
        $7_1 = $7_1 + -17.0;
        $10_1 = $2($6_1, $7_1);
        HEAPF64[$11_1 + 208 >> 3] = $7_1;
        HEAPF64[$11_1 + 192 >> 3] = $6_1;
        HEAPF64[$11_1 + 200 >> 3] = $10_1 + 1.0;
        $6($11_1 + 24 | 0, $11_1 + 192 | 0, 3.0);
        if (HEAP32[$11_1 + 24 >> 2] != 1) {
         break block410
        }
        $6_1 = $6_1 + 23.0;
        $7_1 = $7_1 + -17.0;
        $10_1 = $2($6_1, $7_1);
        HEAPF64[$11_1 + 208 >> 3] = $7_1;
        HEAPF64[$11_1 + 192 >> 3] = $6_1;
        HEAPF64[$11_1 + 200 >> 3] = $10_1 + 1.0;
        $6($11_1 + 16 | 0, $11_1 + 192 | 0, 3.0);
        if (HEAP32[$11_1 + 16 >> 2] != 1) {
         break block410
        }
        $7_1 = $7_1 + -17.0;
        $6_1 = $6_1 + 23.0;
       }
       $16_1 = $2($6_1, $7_1);
       $10_1 = HEAPF64[$3_1 + 88 >> 3];
       break block411;
      }
      $7_1 = $2_1;
      $6_1 = $13;
     }
     HEAP8[$3_1 + 380 | 0] = $12_1;
     HEAPF64[$3_1 + 224 >> 3] = $7_1;
     HEAPF64[$3_1 + 216 >> 3] = $16_1;
     HEAPF64[$3_1 + 208 >> 3] = $6_1;
     HEAPF64[$3_1 + 200 >> 3] = $2_1;
     HEAPF64[$3_1 + 192 >> 3] = $17_1;
     HEAPF64[$3_1 + 184 >> 3] = $13;
     HEAP8[$3_1 + 398 | 0] = 1;
     HEAP8[$3_1 + 394 | 0] = 1;
     HEAP8[$3_1 + 381 | 0] = 2;
     HEAP32[$3_1 + 168 >> 2] = 0;
     HEAP32[$3_1 + 172 >> 2] = 0;
     HEAPF64[$3_1 + 160 >> 3] = $5_1;
     HEAP32[$3_1 + 152 >> 2] = 0;
     HEAP32[$3_1 + 156 >> 2] = 0;
     HEAP8[$3_1 + 391 | 0] = 0;
     HEAP8[$3_1 + 384 | 0] = 0;
     HEAP32[$3_1 + 288 >> 2] = 0;
     HEAP32[$3_1 + 292 >> 2] = 0;
     HEAP32[$3_1 + 368 >> 2] = 0;
     HEAP32[$3_1 + 372 >> 2] = 0;
     HEAP32[$9_1 >> 2] = 0;
     HEAP32[$9_1 + 4 >> 2] = 0;
     HEAP32[$9_1 + 8 >> 2] = 0;
     HEAP32[$9_1 + 12 >> 2] = 0;
     HEAPF64[$3_1 + 88 >> 3] = $10_1 + -200.0;
     HEAP8[$3_1 + 376 | 0] = 14;
     HEAP16[$3_1 + 382 >> 1] = 0;
     HEAP32[$3_1 + 72 >> 2] = 0;
     HEAP32[$3_1 + 76 >> 2] = -1074790400;
     HEAP32[$3_1 + 64 >> 2] = 0;
     HEAP32[$3_1 + 68 >> 2] = 0;
     HEAP32[$3_1 + 248 >> 2] = 0;
     HEAP32[$3_1 + 252 >> 2] = 0;
     HEAPF64[$3_1 + 232 >> 3] = Math_abs($16_1 - $17_1) > 3.0e4 ? 112.0 : 78.0;
     $9_1 = HEAP32[264514];
     if ($9_1 >>> 0 > 63) {
      break block98
     }
     $3_1 = Math_imul($9_1, 80);
     HEAPF64[$3_1 + 1058136 >> 3] = $4_1 ? 1.0 : 2.0;
     HEAP32[$3_1 + 1058120 >> 2] = 0;
     HEAP32[$3_1 + 1058124 >> 2] = 0;
     HEAPF64[$3_1 + 1058112 >> 3] = $5_1;
     HEAP32[$3_1 + 1058104 >> 2] = 0;
     HEAP32[$3_1 + 1058108 >> 2] = 0;
     HEAPF64[$3_1 + 1058096 >> 3] = $2_1;
     HEAPF64[$3_1 + 1058088 >> 3] = $17_1;
     HEAPF64[$3_1 + 1058080 >> 3] = $13;
     HEAP32[$3_1 + 1058072 >> 2] = $0_1;
     HEAP32[$3_1 + 1058068 >> 2] = $0_1;
     HEAP32[$3_1 + 1058064 >> 2] = 4;
     HEAP32[264514] = $9_1 + 1;
     $9_1 = HEAP32[263903] + 1 | 0;
     HEAP32[$3_1 + 1058076 >> 2] = $9_1;
     HEAP32[263903] = $9_1;
     HEAPF64[$3_1 + 1058128 >> 3] = $4_1 ? ($8_1 ? 3.1 : 3.2) : $17_1 > 4.0e4 ? 3.1 : 3.4;
     break block98;
    }
    block424 : {
     block419 : {
      block418 : {
       block416 : {
        block415 : {
         block413 : {
          block412 : {
           if (!($12_1 & 16)) {
            break block412
           }
           if (!(HEAPF64[$3_1 + 96 >> 3] >= 1.0e3)) {
            break block412
           }
           if (HEAP32[263868] != 1) {
            break block412
           }
           if (HEAPU8[1055560]) {
            break block412
           }
           $12_1 = HEAPU8[$19_1 + 376 | 0];
           if ($12_1 >>> 0 > 23) {
            break block413
           }
           if (!(1 << $12_1 & 11943937)) {
            break block413
           }
          }
          if (($34_1 | 0) != 0 & $2_1 > 60.0) {
           break block415
          }
          if (!($9_1 & 4)) {
           break block416
          }
          block417 : {
           if (HEAPU8[$19_1 + 376 | 0] != 14) {
            break block417
           }
           if (HEAPU8[$19_1 + 394 | 0]) {
            break block417
           }
           if (!($10_1 > 90.0)) {
            break block417
           }
           if (HEAPF64[$19_1 + 64 >> 3] > 6.0) {
            break block418
           }
          }
          if (!($10_1 > 70.0)) {
           break block31
          }
          HEAPF64[$3_1 + 88 >> 3] = $10_1 + -70.0;
          $7($0_1, $7_1, $13);
          break block31;
         }
         HEAP32[263906] = 0;
         HEAP32[263907] = 0;
         HEAP32[263904] = 0;
         HEAP32[263905] = 0;
         HEAP8[1055608] = 0;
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
         HEAP8[1054280] = 0;
         HEAP8[1054216] = 0;
         HEAP8[1054152] = 0;
         HEAP8[1054088] = 0;
         HEAP8[1054024] = 0;
         HEAP8[1053960] = 0;
         $9_1 = $0_1;
         $19_1 = Math_imul($9_1, 408);
         $8_1 = $19_1 + 1053088 | 0;
         $15_1 = $9_1 ^ 1;
         $4_1 = Math_imul($15_1, 408) + 1053088 | 0;
         $0_1 = HEAPF64[($15_1 << 3) + 1055616 >> 3] > 0.0 ? Math_imul($15_1, 24) + 1055632 | 0 : $4_1;
         $1_1 = HEAPF64[$0_1 >> 3] - HEAPF64[$19_1 + 1053088 >> 3];
         $2_1 = HEAPF64[$0_1 + 16 >> 3] - HEAPF64[$19_1 + 1053104 >> 3];
         $6_1 = Math_sqrt($1_1 * $1_1 + $2_1 * $2_1);
         block104 : {
          if ($6_1 > .5) {
           $2_1 = $2_1 / $6_1;
           $1_1 = $1_1 / $6_1;
           break block104;
          }
          $1_1 = HEAPF64[$8_1 + 48 >> 3];
          $2_1 = $86($1_1);
          $1_1 = $90($1_1);
         }
         HEAPF64[131962] = $2_1;
         HEAP32[263922] = 0;
         HEAP32[263923] = 0;
         HEAPF64[131960] = $1_1;
         HEAP32[$8_1 + 128 >> 2] = 0;
         HEAP32[$8_1 + 132 >> 2] = 0;
         HEAP32[$8_1 + 96 >> 2] = 0;
         HEAP32[$8_1 + 100 >> 2] = 0;
         HEAP32[$8_1 + 136 >> 2] = 0;
         HEAP32[$8_1 + 140 >> 2] = 0;
         HEAP32[$4_1 + 128 >> 2] = 0;
         HEAP32[$4_1 + 132 >> 2] = 0;
         HEAP32[$4_1 + 136 >> 2] = 0;
         HEAP32[$4_1 + 140 >> 2] = 0;
         HEAP8[$8_1 + 376 | 0] = 18;
         HEAP32[$8_1 + 72 >> 2] = 0;
         HEAP32[$8_1 + 76 >> 2] = -1074790400;
         HEAP32[$8_1 + 64 >> 2] = 0;
         HEAP32[$8_1 + 68 >> 2] = 0;
         HEAP16[$8_1 + 382 >> 1] = 0;
         HEAP32[$8_1 + 248 >> 2] = 0;
         HEAP32[$8_1 + 252 >> 2] = 0;
         HEAP8[$4_1 + 376 | 0] = 23;
         HEAP32[$4_1 + 72 >> 2] = 0;
         HEAP32[$4_1 + 76 >> 2] = -1074790400;
         HEAP32[$4_1 + 64 >> 2] = 0;
         HEAP32[$4_1 + 68 >> 2] = 0;
         HEAP16[$4_1 + 382 >> 1] = 0;
         HEAP32[$4_1 + 248 >> 2] = 0;
         HEAP32[$4_1 + 252 >> 2] = 0;
         HEAP32[$8_1 + 40 >> 2] = 0;
         HEAP32[$8_1 + 44 >> 2] = 0;
         HEAP32[$8_1 + 32 >> 2] = 0;
         HEAP32[$8_1 + 36 >> 2] = 0;
         HEAP32[$8_1 + 24 >> 2] = 0;
         HEAP32[$8_1 + 28 >> 2] = 0;
         HEAP32[$4_1 + 24 >> 2] = 0;
         HEAP32[$4_1 + 28 >> 2] = 0;
         HEAP32[$4_1 + 32 >> 2] = 0;
         HEAP32[$4_1 + 36 >> 2] = 0;
         HEAP32[$4_1 + 40 >> 2] = 0;
         HEAP32[$4_1 + 44 >> 2] = 0;
         HEAP8[1055561] = $9_1;
         HEAP8[1055560] = 1;
         HEAP32[263888] = 0;
         HEAP32[263889] = 0;
         $0_1 = HEAP32[$8_1 + 4 >> 2];
         HEAP32[263882] = HEAP32[$8_1 >> 2];
         HEAP32[263883] = $0_1;
         $12_1 = HEAP32[$8_1 + 12 >> 2];
         HEAP32[263884] = HEAP32[$8_1 + 8 >> 2];
         HEAP32[263885] = $12_1;
         $0_1 = HEAP32[$8_1 + 20 >> 2];
         HEAP32[263886] = HEAP32[$8_1 + 16 >> 2];
         HEAP32[263887] = $0_1;
         $12_1 = HEAP32[$4_1 + 4 >> 2];
         HEAP32[263894] = HEAP32[$4_1 >> 2];
         HEAP32[263895] = $12_1;
         $0_1 = HEAP32[$4_1 + 12 >> 2];
         HEAP32[263896] = HEAP32[$4_1 + 8 >> 2];
         HEAP32[263897] = $0_1;
         $12_1 = HEAP32[$4_1 + 20 >> 2];
         HEAP32[263898] = HEAP32[$4_1 + 16 >> 2];
         HEAP32[263899] = $12_1;
         HEAP32[263892] = 0;
         HEAP32[263893] = 0;
         HEAP32[263864] = 0;
         HEAP32[263865] = 0;
         HEAP32[263862] = 0;
         HEAP32[263863] = 1072693248;
         $0_1 = HEAP32[$8_1 + 20 >> 2];
         HEAP32[263930] = HEAP32[$8_1 + 16 >> 2];
         HEAP32[263931] = $0_1;
         $12_1 = HEAP32[$8_1 + 12 >> 2];
         HEAP32[263928] = HEAP32[$8_1 + 8 >> 2];
         HEAP32[263929] = $12_1;
         $0_1 = HEAP32[$8_1 + 4 >> 2];
         HEAP32[263926] = HEAP32[$8_1 >> 2];
         HEAP32[263927] = $0_1;
         HEAP8[1055728] = 0;
         $19_1 = HEAP32[264514];
         if ($19_1 >>> 0 < 64) {
          $4_1 = Math_imul($19_1, 80);
          HEAP32[$4_1 + 1058072 >> 2] = $15_1;
          HEAP32[$4_1 + 1058068 >> 2] = $9_1;
          HEAP32[$4_1 + 1058064 >> 2] = 22;
          $12_1 = HEAP32[$8_1 + 4 >> 2];
          HEAP32[$4_1 + 1058080 >> 2] = HEAP32[$8_1 >> 2];
          HEAP32[$4_1 + 1058084 >> 2] = $12_1;
          $0_1 = HEAP32[$8_1 + 12 >> 2];
          HEAP32[$4_1 + 1058088 >> 2] = HEAP32[$8_1 + 8 >> 2];
          HEAP32[$4_1 + 1058092 >> 2] = $0_1;
          $12_1 = HEAP32[$8_1 + 20 >> 2];
          HEAP32[$4_1 + 1058096 >> 2] = HEAP32[$8_1 + 16 >> 2];
          HEAP32[$4_1 + 1058100 >> 2] = $12_1;
          HEAP32[$4_1 + 1058128 >> 2] = 0;
          HEAP32[$4_1 + 1058132 >> 2] = 1072693248;
          HEAPF64[$4_1 + 1058120 >> 3] = $2_1;
          HEAP32[$4_1 + 1058112 >> 2] = 0;
          HEAP32[$4_1 + 1058116 >> 2] = 0;
          HEAPF64[$4_1 + 1058104 >> 3] = $1_1;
          $9_1 = HEAP32[263903] + 1 | 0;
          HEAP32[263903] = $9_1;
          HEAP32[$4_1 + 1058076 >> 2] = $9_1;
          HEAPF64[$4_1 + 1058136 >> 3] = HEAPU8[$8_1 + 377 | 0];
          HEAP32[264514] = $19_1 + 1;
         }
         break block98;
        }
        HEAP32[$3_1 + 72 >> 2] = 0;
        HEAP32[$3_1 + 76 >> 2] = -1074790400;
        HEAP32[$3_1 + 64 >> 2] = 0;
        HEAP32[$3_1 + 68 >> 2] = 0;
        HEAP8[$3_1 + 376 | 0] = 11;
        HEAP16[$3_1 + 382 >> 1] = 0;
        HEAP32[$3_1 + 248 >> 2] = 0;
        HEAP32[$3_1 + 252 >> 2] = 0;
        break block31;
       }
       if ($16_1 > 13.0) {
        break block419
       }
       block423 : {
        if (!(($15_1 & 255) == 1 & $16_1 < 0.0)) {
         block422 : {
          if (!($14_1 < 20.0)) {
           break block422
          }
          if (!($20_1 & 2)) {
           break block422
          }
          if ($14_1 > 0.0) {
           break block423
          }
         }
         if (!($14_1 >= 20.0)) {
          break block31
         }
         HEAP32[$3_1 + 136 >> 2] = 0;
         HEAP32[$3_1 + 140 >> 2] = 0;
         if (!($10_1 > 260.0)) {
          break block31
         }
         HEAP32[$3_1 + 72 >> 2] = 0;
         HEAP32[$3_1 + 76 >> 2] = -1074790400;
         HEAP32[$3_1 + 64 >> 2] = 0;
         HEAP32[$3_1 + 68 >> 2] = 0;
         HEAP8[$3_1 + 376 | 0] = 8;
         HEAP16[$3_1 + 382 >> 1] = 0;
         HEAP32[$3_1 + 248 >> 2] = 0;
         HEAP32[$3_1 + 252 >> 2] = 0;
         break block31;
        }
        HEAP8[$3_1 + 382 | 0] = 0;
        HEAP32[$3_1 + 128 >> 2] = 0;
        HEAP32[$3_1 + 132 >> 2] = 0;
        if ($6_1 < 4.6) {
         break block424
        }
        HEAP8[$3_1 + 383 | 0] = 0;
        HEAP32[$3_1 + 72 >> 2] = 0;
        HEAP32[$3_1 + 76 >> 2] = -1074790400;
        HEAP32[$3_1 + 64 >> 2] = 0;
        HEAP32[$3_1 + 68 >> 2] = 0;
        HEAP8[$3_1 + 376 | 0] = 2;
        HEAP32[$3_1 + 248 >> 2] = 0;
        HEAP32[$3_1 + 252 >> 2] = 0;
        $12_1 = HEAP32[264514];
        if ($12_1 >>> 0 >= 64) {
         break block31
        }
        $9_1 = Math_imul($12_1, 80);
        HEAP32[$9_1 + 1058072 >> 2] = $23_1;
        HEAP32[$9_1 + 1058068 >> 2] = $0_1;
        HEAP32[$9_1 + 1058064 >> 2] = 28;
        $8_1 = HEAP32[$3_1 + 4 >> 2];
        $4_1 = $9_1;
        HEAP32[$4_1 + 1058080 >> 2] = HEAP32[$3_1 >> 2];
        HEAP32[$4_1 + 1058084 >> 2] = $8_1;
        $4_1 = HEAP32[$3_1 + 12 >> 2];
        HEAP32[$9_1 + 1058088 >> 2] = HEAP32[$3_1 + 8 >> 2];
        HEAP32[$9_1 + 1058092 >> 2] = $4_1;
        $8_1 = HEAP32[$3_1 + 20 >> 2];
        $4_1 = $9_1;
        HEAP32[$4_1 + 1058096 >> 2] = HEAP32[$3_1 + 16 >> 2];
        HEAP32[$4_1 + 1058100 >> 2] = $8_1;
        HEAP32[$4_1 + 1058104 >> 2] = 0;
        HEAP32[$4_1 + 1058108 >> 2] = 0;
        HEAP32[$4_1 + 1058112 >> 2] = 0;
        HEAP32[$4_1 + 1058116 >> 2] = 0;
        HEAP32[$4_1 + 1058120 >> 2] = 0;
        HEAP32[$4_1 + 1058124 >> 2] = 0;
        HEAP32[$4_1 + 1058136 >> 2] = 0;
        HEAP32[$4_1 + 1058140 >> 2] = 0;
        HEAPF64[$4_1 + 1058128 >> 3] = $6_1;
        HEAP32[264514] = $12_1 + 1;
        $12_1 = HEAP32[263903] + 1 | 0;
        HEAP32[$4_1 + 1058076 >> 2] = $12_1;
        HEAP32[263903] = $12_1;
        break block31;
       }
       HEAP32[$3_1 + 136 >> 2] = 0;
       HEAP32[$3_1 + 140 >> 2] = 0;
       if (!($10_1 > 45.0)) {
        break block31
       }
       HEAP32[$3_1 + 72 >> 2] = 0;
       HEAP32[$3_1 + 76 >> 2] = -1074790400;
       HEAP32[$3_1 + 64 >> 2] = 0;
       HEAP32[$3_1 + 68 >> 2] = 0;
       HEAP8[$3_1 + 376 | 0] = 7;
       HEAP16[$3_1 + 382 >> 1] = 0;
       HEAP32[$3_1 + 248 >> 2] = 0;
       HEAP32[$3_1 + 252 >> 2] = 0;
       HEAPF64[$3_1 + 88 >> 3] = $10_1 + -45.0;
       HEAP8[$3_1 + 390 | 0] = HEAPU8[$3_1 + 390 | 0] ^ 1;
       break block31;
      }
      HEAPF64[$3_1 + 88 >> 3] = $10_1 + -90.0;
      $9($0_1);
      break block31;
     }
     HEAP8[$3_1 + 383 | 0] = 0;
     HEAP32[$3_1 + 72 >> 2] = 0;
     HEAP32[$3_1 + 76 >> 2] = -1074790400;
     HEAP32[$3_1 + 64 >> 2] = 0;
     HEAP32[$3_1 + 68 >> 2] = 0;
     HEAP8[$3_1 + 376 | 0] = 4;
     HEAP32[$3_1 + 248 >> 2] = 0;
     HEAP32[$3_1 + 252 >> 2] = 0;
     HEAP8[$3_1 + 381 | 0] = 0;
     HEAP8[$3_1 + 382 | 0] = 0;
     HEAP32[$3_1 + 120 >> 2] = 0;
     HEAP32[$3_1 + 124 >> 2] = 0;
     HEAP8[$3_1 + 379 | 0] = 0;
     break block31;
    }
    HEAP8[$3_1 + 383 | 0] = 0;
    HEAP32[$3_1 + 72 >> 2] = 0;
    HEAP32[$3_1 + 76 >> 2] = -1074790400;
    HEAP32[$3_1 + 64 >> 2] = 0;
    HEAP32[$3_1 + 68 >> 2] = 0;
    HEAP8[$3_1 + 376 | 0] = 3;
    HEAP8[$3_1 + 378 | 0] = 0;
   }
   block425 : {
    switch (HEAPU8[$3_1 + 376 | 0] - 14 | 0) {
    case 0:
    case 3:
     break block98;
    default:
     break block425;
    };
   }
   $2_1 = HEAPF64[$3_1 + 16 >> 3] + $1_1 * HEAPF64[$3_1 + 40 >> 3];
   HEAPF64[$3_1 + 16 >> 3] = $2_1;
   HEAPF64[$3_1 + 8 >> 3] = HEAPF64[$3_1 + 8 >> 3] + $1_1 * HEAPF64[$3_1 + 32 >> 3];
   $5_1 = HEAPF64[$3_1 >> 3] + $1_1 * HEAPF64[$3_1 + 24 >> 3];
   HEAPF64[$3_1 >> 3] = $5_1;
   $9_1 = HEAPU8[$3_1 + 385 | 0];
   $2_1 = $2($5_1, $2_1);
   $5_1 = HEAPF64[$3_1 + 8 >> 3];
   block428 : {
    if (!($5_1 <= $2_1 + .02)) {
     $12_1 = 1;
     $15_1 = 0;
     block427 : {
      if (($9_1 & 255) != 1) {
       break block427
      }
      if (!($2_1 + .9 > $5_1)) {
       break block427
      }
      if (!(HEAPF64[$3_1 + 32 >> 3] <= .5)) {
       break block427
      }
      HEAPF64[$3_1 + 8 >> 3] = $2_1;
      $15_1 = 1;
      $12_1 = 0;
     }
     HEAP8[$3_1 + 386 | 0] = $12_1;
     HEAP8[$3_1 + 385 | 0] = $15_1;
     break block428;
    }
    HEAPF64[$3_1 + 8 >> 3] = $2_1;
    $5_1 = HEAPF64[$3_1 + 32 >> 3];
    $9_1 = !($9_1 & 255) & $5_1 < -9.0;
    if ($5_1 < 0.0) {
     HEAP32[$3_1 + 32 >> 2] = 0;
     HEAP32[$3_1 + 36 >> 2] = 0;
    }
    HEAP8[$3_1 + 396 | 0] = 0;
    HEAP8[$3_1 + 385 | 0] = 1;
    HEAP8[$3_1 + 386 | 0] = 0;
    if (!$9_1) {
     break block428
    }
    $5_1 = HEAPF64[$3_1 >> 3];
    $13 = HEAPF64[$3_1 + 16 >> 3];
    $15_1 = $3($5_1, $13);
    $12_1 = HEAP32[264514];
    if ($12_1 >>> 0 > 63) {
     break block428
    }
    $9_1 = Math_imul($12_1, 80);
    HEAPF64[$9_1 + 1058136 >> 3] = ($15_1 & 255) >>> 0;
    $4_1 = $9_1;
    HEAP32[$4_1 + 1058128 >> 2] = 858993459;
    HEAP32[$4_1 + 1058132 >> 2] = 1070805811;
    HEAP32[$4_1 + 1058120 >> 2] = 0;
    HEAP32[$4_1 + 1058124 >> 2] = 0;
    HEAP32[$4_1 + 1058112 >> 2] = 0;
    HEAP32[$4_1 + 1058116 >> 2] = -1074790400;
    HEAP32[$4_1 + 1058104 >> 2] = 0;
    HEAP32[$4_1 + 1058108 >> 2] = 0;
    HEAPF64[$4_1 + 1058096 >> 3] = $13;
    HEAPF64[$4_1 + 1058088 >> 3] = $2_1;
    HEAPF64[$4_1 + 1058080 >> 3] = $5_1;
    HEAP32[$4_1 + 1058072 >> 2] = $0_1;
    HEAP32[$4_1 + 1058068 >> 2] = $0_1;
    HEAP32[$4_1 + 1058064 >> 2] = 27;
    HEAP32[264514] = $12_1 + 1;
    $12_1 = HEAP32[263903] + 1 | 0;
    HEAP32[$4_1 + 1058076 >> 2] = $12_1;
    HEAP32[263903] = $12_1;
   }
   $4_1 = HEAP32[$3_1 + 20 >> 2];
   HEAP32[$11_1 + 208 >> 2] = HEAP32[$3_1 + 16 >> 2];
   HEAP32[$11_1 + 212 >> 2] = $4_1;
   $8_1 = HEAP32[$3_1 + 12 >> 2];
   $4_1 = $11_1;
   HEAP32[$4_1 + 200 >> 2] = HEAP32[$3_1 + 8 >> 2];
   HEAP32[$4_1 + 204 >> 2] = $8_1;
   $4_1 = HEAP32[$3_1 + 4 >> 2];
   HEAP32[$11_1 + 192 >> 2] = HEAP32[$3_1 >> 2];
   HEAP32[$11_1 + 196 >> 2] = $4_1;
   $6($11_1 + 8 | 0, $11_1 + 192 | 0, .6);
   block431 : {
    if (!(HEAP32[$11_1 + 8 >> 2] & 1)) {
     $2_1 = HEAPF64[$3_1 + 16 >> 3];
     $5_1 = HEAPF64[$3_1 >> 3];
     $13 = HEAPF64[$3_1 + 8 >> 3];
     break block431;
    }
    $9_1 = Math_imul(HEAP32[$11_1 + 12 >> 2], 72);
    $16_1 = HEAPF64[$9_1 + 1055808 >> 3];
    $6_1 = HEAPF64[$9_1 + 1055800 >> 3];
    $14_1 = HEAPF64[$9_1 + 1055792 >> 3];
    $18 = 1.0;
    $5_1 = HEAPF64[$3_1 >> 3];
    $2_1 = $5_1 - HEAPF64[$9_1 + 1055752 >> 3];
    $22 = $2_1;
    $10_1 = HEAPF64[$9_1 + 1055768 >> 3];
    $26_1 = $10_1;
    $13 = HEAPF64[$9_1 + 1055784 >> 3];
    $7_1 = -$13;
    $10_1 = $10_1 * $2_1;
    $21_1 = HEAPF64[$9_1 + 1055776 >> 3];
    $2_1 = HEAPF64[$3_1 + 16 >> 3];
    $24_1 = $2_1 - HEAPF64[$9_1 + 1055760 >> 3];
    $10_1 = $10_1 + $21_1 * $24_1;
    $10_1 = $10_1 != $10_1 ? $7_1 : $10_1;
    $7_1 = $7_1 != $7_1 ? $10_1 : $7_1;
    $7_1 = $7_1 < $10_1 ? $10_1 : $7_1;
    $7_1 = $7_1 != $7_1 ? $13 : $7_1;
    $13 = $13 != $13 ? $7_1 : $13;
    $7_1 = $7_1 < $13 ? $7_1 : $13;
    $13 = $22 - $26_1 * $7_1;
    $7_1 = $24_1 - $21_1 * $7_1;
    $10_1 = Math_sqrt($13 * $13 + $7_1 * $7_1);
    $17_1 = 0.0;
    block432 : {
     if (!($10_1 > 1.0e-09)) {
      break block432
     }
     $17_1 = 1.0 / $10_1;
     $18 = $7_1 * $17_1;
     $17_1 = $13 * $17_1;
    }
    $13 = HEAPF64[$3_1 + 8 >> 3];
    $7_1 = ($13 - $6_1) / ($16_1 - $6_1);
    $7_1 = $7_1 != $7_1 ? 0.0 : $7_1;
    $7_1 = $14_1 * (Math_min($7_1 > 0.0 ? $7_1 : 0.0, 1.0) * -.45 + 1.25) + .62 - $10_1;
    if (!($7_1 > 0.0)) {
     break block431
    }
    $6_1 = HEAPF64[$3_1 + 32 >> 3];
    $6_1 = $6_1 != $6_1 ? 16.0 : $6_1;
    HEAPF64[$3_1 + 32 >> 3] = $6_1 > 16.0 ? $6_1 : 16.0;
    $7_1 = $7_1 != $7_1 ? 1.2 : $7_1;
    $7_1 = $7_1 < 1.2 ? $7_1 : 1.2;
    $2_1 = $2_1 + $18 * $7_1;
    HEAPF64[$3_1 + 16 >> 3] = $2_1;
    $5_1 = $5_1 + $17_1 * $7_1;
    HEAPF64[$3_1 >> 3] = $5_1;
   }
   if (!($13 > 1500.0)) {
    $7_1 = 0.0;
    $9_1 = HEAPF64[$31_1 >> 3] > 0.0 ? $32_1 : $19_1;
    $21_1 = HEAPF64[$9_1 + 16 >> 3];
    $24_1 = HEAPF64[$9_1 + 8 >> 3];
    $27_1 = HEAPF64[$9_1 >> 3];
    $6_1 = 0.0;
    $10_1 = $2_1 + 0.0;
    $16_1 = $2($5_1 + 2.7, $10_1) - $13;
    if ($16_1 > 1.5) {
     $7_1 = $16_1 + -1.5;
     $7_1 = $7_1 != $7_1 ? 3.0 : $7_1;
     $7_1 = $7_1 < 3.0 ? $7_1 : 3.0;
     $6_1 = 0.0 - $7_1;
     $7_1 = 0.0 - $7_1 * 0.0;
    }
    $16_1 = $5_1 + 1.9091883092036785;
    $14_1 = $2_1 + 1.9091883092036785;
    $17_1 = $2($16_1, $14_1) - $13;
    if ($17_1 > 1.5) {
     $17_1 = $17_1 + -1.5;
     $17_1 = $17_1 != $17_1 ? 3.0 : $17_1;
     $17_1 = ($17_1 < 3.0 ? $17_1 : 3.0) * .7071067811865476;
     $7_1 = $7_1 - $17_1;
     $6_1 = $6_1 - $17_1;
    }
    $17_1 = $5_1 + 0.0;
    $18 = $2($17_1, $2_1 + 2.7) - $13;
    if ($18 > 1.5) {
     $18 = $18 + -1.5;
     $18 = $18 != $18 ? 3.0 : $18;
     $18 = $18 < 3.0 ? $18 : 3.0;
     $7_1 = $7_1 - $18;
     $6_1 = $6_1 + $18 * -0.0;
    }
    $18 = $5_1 + -1.9091883092036785;
    $14_1 = $2($18, $14_1) - $13;
    if ($14_1 > 1.5) {
     $14_1 = $14_1 + -1.5;
     $14_1 = $14_1 != $14_1 ? 3.0 : $14_1;
     $14_1 = ($14_1 < 3.0 ? $14_1 : 3.0) * .7071067811865476;
     $7_1 = $7_1 - $14_1;
     $6_1 = $6_1 + $14_1;
    }
    $10_1 = $2($5_1 + -2.7, $10_1) - $13;
    if ($10_1 > 1.5) {
     $10_1 = $10_1 + -1.5;
     $10_1 = $10_1 != $10_1 ? 3.0 : $10_1;
     $10_1 = $10_1 < 3.0 ? $10_1 : 3.0;
     $6_1 = $6_1 + $10_1;
     $7_1 = $7_1 + $10_1 * -0.0;
    }
    $10_1 = $2_1 + -1.9091883092036785;
    $14_1 = $2($18, $10_1) - $13;
    if ($14_1 > 1.5) {
     $14_1 = $14_1 + -1.5;
     $14_1 = $14_1 != $14_1 ? 3.0 : $14_1;
     $14_1 = ($14_1 < 3.0 ? $14_1 : 3.0) * -.7071067811865476;
     $7_1 = $7_1 - $14_1;
     $6_1 = $6_1 - $14_1;
    }
    $14_1 = $2($17_1, $2_1 + -2.7) - $13;
    if ($14_1 > 1.5) {
     $14_1 = $14_1 + -1.5;
     $14_1 = $14_1 != $14_1 ? 3.0 : $14_1;
     $14_1 = $14_1 < 3.0 ? $14_1 : 3.0;
     $7_1 = $7_1 + $14_1;
     $6_1 = $6_1 + $14_1 * -0.0;
    }
    $10_1 = $2($16_1, $10_1) - $13;
    if ($10_1 > 1.5) {
     $10_1 = $10_1 + -1.5;
     $10_1 = $10_1 != $10_1 ? 3.0 : $10_1;
     $10_1 = ($10_1 < 3.0 ? $10_1 : 3.0) * .7071067811865476;
     $7_1 = $7_1 + $10_1;
     $6_1 = $6_1 - $10_1;
    }
    $10_1 = Math_sqrt($7_1 * $7_1 + $6_1 * $6_1);
    block442 : {
     if (!($10_1 > 1.0e-06)) {
      break block442
     }
     $6_1 = $6_1 / $10_1;
     $14_1 = HEAPF64[$3_1 + 24 >> 3];
     $16_1 = $7_1 / $10_1;
     $17_1 = HEAPF64[$3_1 + 40 >> 3];
     $7_1 = $6_1 * $14_1 + $16_1 * $17_1;
     $5_1 = $27_1 - $5_1;
     $22 = $5_1 * $5_1;
     $5_1 = $24_1 - $13;
     $2_1 = $21_1 - $2_1;
     if (!($7_1 < -6.0 & Math_sqrt($22 + $5_1 * $5_1 + $2_1 * $2_1) > 40.0)) {
      $2_1 = $10_1 * .1;
      $2_1 = $2_1 != $2_1 ? .2 : $2_1;
      $2_1 = $1_1 * ($2_1 < .2 ? $2_1 : .2) * 60.0;
      if ($7_1 < 0.0) {
       HEAPF64[$3_1 + 40 >> 3] = $17_1 - $16_1 * $7_1;
       HEAPF64[$3_1 + 24 >> 3] = $14_1 - $6_1 * $7_1;
       $2_1 = $2_1 - $1_1 * $7_1;
      } else {
       $2_1 = $2_1 + 0.0
      }
      $5_1 = HEAPF64[$3_1 >> 3] + $6_1 * $2_1;
      HEAPF64[$3_1 >> 3] = $5_1;
      $2_1 = $16_1 * $2_1 + HEAPF64[$3_1 + 16 >> 3];
      HEAPF64[$3_1 + 16 >> 3] = $2_1;
      $2_1 = $2($5_1, $2_1);
      if (!($2_1 > HEAPF64[$3_1 + 8 >> 3]) & HEAPU8[$3_1 + 385 | 0] != 1) {
       break block442
      }
      HEAPF64[$3_1 + 8 >> 3] = $2_1;
      break block442;
     }
     HEAP8[$3_1 + 385 | 0] = 0;
     HEAP8[$3_1 + 386 | 0] = 1;
     HEAPF64[$3_1 + 8 >> 3] = HEAPF64[$3_1 + 8 >> 3] + .95;
    }
    $5_1 = HEAPF64[$3_1 >> 3];
    $2_1 = HEAPF64[$3_1 + 16 >> 3];
   }
   $13 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1);
   if (!($13 > 2300.0)) {
    break block98
   }
   $13 = 2300.0 / $13;
   HEAPF64[$3_1 + 16 >> 3] = $2_1 * $13;
   HEAPF64[$3_1 >> 3] = $5_1 * $13;
  }
  global$0 = $11_1 + 288 | 0;
 }
 
 function $21($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0.0;
  $2_1 = $1_1 ^ 1;
  $2_1 = HEAPF64[($2_1 << 3) + 1055616 >> 3] > 0.0 ? Math_imul($2_1, 24) + 1055632 | 0 : Math_imul($2_1, 408) + 1053088 | 0;
  $1_1 = Math_imul($1_1, 408);
  $3_1 = HEAPF64[$2_1 + 16 >> 3] - HEAPF64[$1_1 + 1053104 >> 3];
  HEAPF64[$0_1 + 16 >> 3] = $3_1;
  $4_1 = HEAPF64[$2_1 + 8 >> 3] - HEAPF64[$1_1 + 1053096 >> 3];
  HEAPF64[$0_1 + 8 >> 3] = $4_1;
  $5_1 = HEAPF64[$2_1 >> 3] - HEAPF64[$1_1 + 1053088 >> 3];
  HEAPF64[$0_1 >> 3] = $5_1;
  HEAPF64[$0_1 + 24 >> 3] = Math_sqrt($5_1 * $5_1 + $4_1 * $4_1 + $3_1 * $3_1);
 }
 
 function $23($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = +$2_1;
  var $3_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $0_1 = Math_imul($0_1 & 1, 408) + 1053088 | 0;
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
    HEAP8[$0_1 + 387 | 0] = $2_1 > 255.0 ? 255 : $1_1 ? $3_1 : 0;
    $4();
    return;
   case 4:
    $0_1 = 0;
    HEAP32[$0_1 + 1055480 >> 2] = 0;
    HEAP32[$0_1 + 1055484 >> 2] = 1083129856;
    $4();
    return;
   case 8:
    $1_1 = $2_1 >= 0.0;
    if ($1_1 & $2_1 < 4294967296.0) {
     $3_1 = ~~$2_1 >>> 0
    } else {
     $3_1 = 0
    }
    HEAP8[$0_1 + 392 | 0] = $2_1 > 255.0 ? 255 : $1_1 ? $3_1 : 0;
    $4();
    return;
   case 9:
    HEAPF64[131967] = $2_1;
    $4();
    return;
   case 5:
    $1_1 = 256;
    HEAP8[$0_1 + 385 | 0] = $1_1;
    HEAP8[$0_1 + 386 | 0] = $1_1 >>> 8;
    HEAPF64[$0_1 + 8 >> 3] = $2_1;
    (wasm2js_i32$0 = $0_1, wasm2js_i32$1 = $2_1 - $2(HEAPF64[$0_1 >> 3], HEAPF64[$0_1 + 16 >> 3]) > 4.0), HEAP8[wasm2js_i32$0 + 396 | 0] = wasm2js_i32$1;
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
 
 function $24() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = HEAP32[0 + 1053088 >> 2];
  $3_1 = HEAP32[$0_1 + 1053092 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ -2128831035, 16777619);
  $2_1 = HEAP32[0 + 1053096 >> 2];
  $0_1 = $2_1;
  $3_1 = HEAP32[$5_1 + 1053100 >> 2];
  $5_1 = $0_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053104 >> 2];
  $3_1 = HEAP32[$0_1 + 1053108 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053168 >> 2];
  $0_1 = $2_1;
  $3_1 = HEAP32[$5_1 + 1053172 >> 2];
  $5_1 = $0_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053176 >> 2];
  $3_1 = HEAP32[$0_1 + 1053180 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053152 >> 2];
  $0_1 = $2_1;
  $3_1 = HEAP32[$5_1 + 1053156 >> 2];
  $5_1 = $0_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053184 >> 2];
  $3_1 = HEAP32[$0_1 + 1053188 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul(HEAPU8[1053464] ^ Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619), 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053496 >> 2];
  $0_1 = $2_1;
  $3_1 = HEAP32[$5_1 + 1053500 >> 2];
  $5_1 = $0_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053504 >> 2];
  $3_1 = HEAP32[$0_1 + 1053508 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053512 >> 2];
  $0_1 = $2_1;
  $3_1 = HEAP32[$5_1 + 1053516 >> 2];
  $5_1 = $0_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053576 >> 2];
  $3_1 = HEAP32[$0_1 + 1053580 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053584 >> 2];
  $3_1 = HEAP32[$5_1 + 1053588 >> 2];
  $5_1 = $2_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  $6_1 = Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619);
  $0_1 = 0;
  $2_1 = HEAP32[$0_1 + 1053560 >> 2];
  $3_1 = HEAP32[$0_1 + 1053564 >> 2];
  $0_1 = $2_1;
  $4_1 = 32;
  if (($4_1 & 63) >>> 0 >= 32) {
   $0_1 = $3_1 >>> $1_1 | 0
  } else {
   $0_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $0_1 >>> $1_1
  }
  $6_1 = Math_imul($0_1 ^ $2_1 ^ $6_1, 16777619);
  $5_1 = 0;
  $2_1 = HEAP32[$5_1 + 1053592 >> 2];
  $3_1 = HEAP32[$5_1 + 1053596 >> 2];
  $5_1 = $2_1;
  if (($4_1 & 63) >>> 0 >= 32) {
   $4_1 = $3_1 >>> $1_1 | 0
  } else {
   $4_1 = ((1 << $1_1) - 1 & $3_1) << 32 - $1_1 | $5_1 >>> $1_1
  }
  return HEAP32[263861] ^ Math_imul(HEAPU8[1053872] ^ Math_imul($4_1 ^ $2_1 ^ $6_1, 16777619), 16777619);
 }
 
 function $25($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $0_1 = Math_imul($0_1 & 63, 2664);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2963744 >> 2];
  $4_1 = HEAP32[$1_1 + 2963748 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7_1 = Math_imul($1_1 ^ $3_1 ^ -2128831035, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2963752 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2963756 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7_1 = Math_imul($5_1 ^ $3_1 ^ $7_1, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2963760 >> 2];
  $4_1 = HEAP32[$1_1 + 2963764 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7_1 = Math_imul($1_1 ^ $3_1 ^ $7_1, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2963824 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2963828 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7_1 = Math_imul($5_1 ^ $3_1 ^ $7_1, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2963832 >> 2];
  $4_1 = HEAP32[$1_1 + 2963836 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7_1 = Math_imul($1_1 ^ $3_1 ^ $7_1, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2963808 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2963812 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7_1 = Math_imul($5_1 ^ $3_1 ^ $7_1, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2963840 >> 2];
  $4_1 = HEAP32[$1_1 + 2963844 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7_1 = Math_imul(HEAPU8[$0_1 + 2964120 | 0] ^ Math_imul($1_1 ^ $3_1 ^ $7_1, 16777619), 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964152 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2964156 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7_1 = Math_imul($5_1 ^ $3_1 ^ $7_1, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2964160 >> 2];
  $4_1 = HEAP32[$1_1 + 2964164 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7_1 = Math_imul($1_1 ^ $3_1 ^ $7_1, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964168 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2964172 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7_1 = Math_imul($5_1 ^ $3_1 ^ $7_1, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2964232 >> 2];
  $4_1 = HEAP32[$1_1 + 2964236 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7_1 = Math_imul($1_1 ^ $3_1 ^ $7_1, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964240 >> 2];
  $1_1 = $3_1;
  $4_1 = HEAP32[$6_1 + 2964244 >> 2];
  $6_1 = $1_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  $7_1 = Math_imul($5_1 ^ $3_1 ^ $7_1, 16777619);
  $1_1 = $0_1;
  $3_1 = HEAP32[$1_1 + 2964216 >> 2];
  $4_1 = HEAP32[$1_1 + 2964220 >> 2];
  $1_1 = $3_1;
  $5_1 = 32;
  if (($5_1 & 63) >>> 0 >= 32) {
   $1_1 = $4_1 >>> $2_1 | 0
  } else {
   $1_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $1_1 >>> $2_1
  }
  $7_1 = Math_imul($1_1 ^ $3_1 ^ $7_1, 16777619);
  $6_1 = $0_1;
  $3_1 = HEAP32[$6_1 + 2964248 >> 2];
  $4_1 = HEAP32[$6_1 + 2964252 >> 2];
  $6_1 = $3_1;
  if (($5_1 & 63) >>> 0 >= 32) {
   $5_1 = $4_1 >>> $2_1 | 0
  } else {
   $5_1 = ((1 << $2_1) - 1 & $4_1) << 32 - $2_1 | $6_1 >>> $2_1
  }
  return HEAP32[$0_1 + 2966100 >> 2] ^ Math_imul(HEAPU8[$0_1 + 2964528 | 0] ^ Math_imul($5_1 ^ $3_1 ^ $7_1, 16777619), 16777619);
 }
 
 function $26() {
  HEAP32[264514] = 0;
 }
 
 function $27() {
  return HEAP32[264514];
 }
 
 function $28() {
  return 1058064;
 }
 
 function $29() {
  return 1063184;
 }
 
 function $30($0_1, $1_1) {
  $0_1 = +$0_1;
  $1_1 = +$1_1;
  return +$2($0_1, $1_1);
 }
 
 function $31() {
  return 2963732;
 }
 
 function $32($0_1) {
  $0_1 = $0_1 | 0;
  wasm2js_memory_copy(1053088, Math_imul($0_1 & 63, 2664) + 2963744 | 0, 2664);
  $4();
 }
 
 function $33() {
  return 1325328;
 }
 
 function $34() {
  return 1055752;
 }
 
 function $35($0_1) {
  $0_1 = $0_1 | 0;
  wasm2js_memory_copy(Math_imul($0_1 & 63, 2664) + 2963744 | 0, 1053088, 2664);
 }
 
 function $36($0_1) {
  $0_1 = $0_1 | 0;
  HEAP32[740932] = $0_1;
 }
 
 function $37() {
  return 2664;
 }
 
 function $38($0_1) {
  $0_1 = $0_1 | 0;
  return Math_imul($0_1 & 63, 2664) + 2963744 | 0;
 }
 
 function $39($0_1, $1_1, $2_1, $3_1, $4_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  var $5_1 = 0.0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0;
  $5_1 = (+HEAPF32[536449] * .230624999999975 + +HEAPF32[536450] * .769375000000025) * .7012500000000159 + (+HEAPF32[537089] * .230624999999975 + +HEAPF32[537090] * .769375000000025) * .2987499999999841;
  $7_1 = $5_1 != $5_1 ? -120.0 : $5_1;
  $12_1 = $5_1 < 0.0 ? 0.0 : $7_1 > -120.0 ? $7_1 : -120.0;
  $5_1 = (+HEAPF32[535173] * .769375000000025 + +HEAPF32[535174] * .230624999999975) * .2987499999999841 + (+HEAPF32[535813] * .769375000000025 + +HEAPF32[535814] * .230624999999975) * .7012500000000159;
  $7_1 = $5_1 != $5_1 ? -120.0 : $5_1;
  $13 = $5_1 < 0.0 ? 0.0 : $7_1 > -120.0 ? $7_1 : -120.0;
  $5_1 = $12_1 - $13;
  $7_1 = Math_sqrt($5_1 * $5_1 + 169.0 + 36.0);
  $15_1 = $5_1 / $7_1;
  $5_1 = $13 - $12_1;
  $8_1 = Math_sqrt($5_1 * $5_1 + 169.0 + 36.0);
  block2 : {
   if ($8_1 < .4) {
    $8_1 = 2.0;
    if ($7_1 < .4) {
     $9_1 = -1.1;
     break block2;
    }
    $9_1 = -1.1;
    $7_1 = $91($15_1);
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
     $10_1 = $10_1 + ($7_1 - $10_1) * .3;
     $6_1 = $6_1 + 1 | 0;
     if (($6_1 | 0) != 40) {
      continue
     }
     break;
    };
    break block2;
   }
   $16_1 = $5_1 / $8_1;
   if (!($7_1 < .4)) {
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
     $14_1 = $91($16_1) - $11_1;
     $7_1 = -1.1383885512243588 - $9_1;
     if ($7_1 > 3.14159265) {
      while (1) {
       $7_1 = $7_1 + -6.2831853;
       if ($7_1 > 3.14159265) {
        continue
       }
       break;
      }
     }
     $5_1 = $5_1 * .3;
     $14_1 = $14_1 * .3;
     if ($7_1 < -3.14159265) {
      while (1) {
       $7_1 = $7_1 + 6.2831853;
       if ($7_1 < -3.14159265) {
        continue
       }
       break;
      }
     }
     $8_1 = $8_1 + $5_1;
     $11_1 = $11_1 + $14_1;
     $9_1 = $9_1 + $7_1 * .3;
     $10_1 = $10_1 + ($91($15_1) - $10_1) * .3;
     $6_1 = $6_1 + 1 | 0;
     if (($6_1 | 0) != 40) {
      continue
     }
     break;
    };
    break block2;
   }
   $8_1 = 2.0;
   $7_1 = $91($16_1);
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
    $11_1 = $11_1 + ($7_1 - $11_1) * .3;
    $6_1 = $6_1 + 1 | 0;
    if (($6_1 | 0) != 40) {
     continue
    }
    break;
   };
   $9_1 = -1.1;
  }
  HEAP32[263276] = 0;
  HEAP32[263277] = 1074266112;
  HEAPF64[131637] = $12_1;
  HEAP32[263272] = 0;
  HEAP32[263273] = -1072037888;
  HEAPF64[131643] = $11_1;
  HEAPF64[131642] = $8_1;
  $6_1 = HEAP32[262275];
  HEAP32[263278] = HEAP32[262274];
  HEAP32[263279] = $6_1;
  $6_1 = HEAP32[262277];
  HEAP32[263280] = HEAP32[262276];
  HEAP32[263281] = $6_1;
  $6_1 = HEAP32[262279];
  HEAP32[263282] = HEAP32[262278];
  HEAP32[263283] = $6_1;
  wasm2js_memory_copy(1053152, 1049136, 313);
  HEAP8[1053465] = $1_1;
  HEAP8[1053475] = $3_1;
  HEAP32[263378] = 0;
  HEAP32[263379] = -1073217536;
  HEAPF64[131688] = $13;
  HEAP32[263374] = 0;
  HEAP32[263375] = 1075445760;
  $6_1 = HEAPU16[524727] | HEAPU16[524728] << 16;
  $1_1 = HEAPU16[524725] | HEAPU16[524726] << 16;
  HEAP16[526733] = $1_1;
  HEAP16[526734] = $1_1 >>> 16;
  HEAP16[526735] = $6_1;
  HEAP16[526736] = $6_1 >>> 16;
  HEAP8[1053474] = HEAPU8[1049458];
  $6_1 = HEAP32[262366];
  HEAP32[263369] = HEAP32[262365];
  HEAP32[263370] = $6_1;
  $6_1 = HEAP32[262368];
  HEAP32[263371] = HEAP32[262367];
  HEAP32[263372] = $6_1;
  HEAP32[263373] = HEAP32[262369];
  $6_1 = HEAP32[262377];
  HEAP32[263380] = HEAP32[262376];
  HEAP32[263381] = $6_1;
  $6_1 = HEAP32[262379];
  HEAP32[263382] = HEAP32[262378];
  HEAP32[263383] = $6_1;
  $6_1 = HEAP32[262381];
  HEAP32[263384] = HEAP32[262380];
  HEAP32[263385] = $6_1;
  HEAPF64[131694] = $10_1;
  HEAPF64[131693] = $9_1;
  wasm2js_memory_copy(1053560, 1049544, 313);
  HEAP8[1053873] = $2_1;
  HEAP8[1053883] = $4_1;
  $6_1 = HEAPU16[524931] | HEAPU16[524932] << 16;
  $1_1 = HEAPU16[524929] | HEAPU16[524930] << 16;
  HEAP16[526937] = $1_1;
  HEAP16[526938] = $1_1 >>> 16;
  HEAP16[526939] = $6_1;
  HEAP16[526940] = $6_1 >>> 16;
  HEAP8[1053882] = HEAPU8[1049866];
  wasm2js_memory_copy(1053884, 1049868, 1560);
  HEAP32[263861] = $0_1 | 1;
  wasm2js_memory_copy(1055448, 1051432, 168);
  HEAP32[263918] = 0;
  HEAP32[263919] = 0;
  HEAP32[263916] = 0;
  HEAP32[263917] = 0;
  HEAP32[263914] = 0;
  HEAP32[263915] = 0;
  HEAP32[263912] = 0;
  HEAP32[263913] = 0;
  HEAP32[263910] = 0;
  HEAP32[263911] = 0;
  HEAP32[263908] = 0;
  HEAP32[263909] = 0;
  HEAP32[263906] = 0;
  HEAP32[263907] = 0;
  HEAP32[263904] = 0;
  HEAP32[263905] = 0;
  wasm2js_memory_copy(1055680, 1051664, 72);
  HEAP32[264514] = 0;
  $4();
 }
 
 function $40() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0.0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0.0, $9_1 = 0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13 = 0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0, $17_1 = 0, $18 = 0, $19_1 = 0, $20_1 = 0.0, $21_1 = 0, $22 = 0, $23_1 = 0.0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0.0, $30_1 = 0, $31_1 = 0.0, $32_1 = 0.0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0.0, $37_1 = 0.0, $38_1 = 0, $39_1 = 0.0, $40_1 = 0.0, $41 = 0, $42_1 = 0, $43_1 = 0, $44_1 = 0;
  $9_1 = global$0 + -64 | 0;
  global$0 = $9_1;
  HEAP32[263860] = HEAP32[263860] + 1;
  HEAP32[$9_1 + 20 >> 2] = HEAP32[740933];
  HEAP32[$9_1 + 16 >> 2] = HEAP32[740934];
  $3_1 = HEAPF64[131932];
  block1 : {
   if (!($3_1 > 0.0)) {
    $3_1 = HEAPF64[131931];
    $16_1 = $3_1 + (1.0 - $3_1) * .16;
    if (!($16_1 > .985)) {
     break block1
    }
    $16_1 = 1.0;
    break block1;
   }
   HEAPF64[131932] = $3_1 + -1.0;
   $16_1 = HEAPF64[131933];
  }
  HEAPF64[131931] = $16_1;
  $3_1 = HEAPF64[131935] + 1.0;
  HEAPF64[131935] = $3_1;
  $2_1 = HEAP32[263868];
  block2 : {
   if (!($3_1 > 150.0)) {
    break block2
   }
   if ($2_1) {
    break block2
   }
   HEAP32[263870] = 0;
   HEAP32[263871] = 0;
   HEAP32[263868] = 1;
   if (HEAPF64[131637] - $2(HEAPF64[131636], HEAPF64[131638]) > 4.0) {
    HEAP8[1053484] = 1
   }
   HEAP32[263290] = 0;
   HEAP32[263291] = -1074790400;
   HEAP32[263288] = 0;
   HEAP32[263289] = 0;
   HEAP8[1053464] = 1;
   HEAP32[263334] = 0;
   HEAP32[263335] = 0;
   HEAP8[1053471] = 0;
   if (HEAPF64[131688] - $2(HEAPF64[131687], HEAPF64[131689]) > 4.0) {
    HEAP8[1053892] = 1
   }
   HEAP32[263392] = 0;
   HEAP32[263393] = -1074790400;
   HEAP32[263390] = 0;
   HEAP32[263391] = 0;
   HEAP8[1053872] = 1;
   HEAP32[263436] = 0;
   HEAP32[263437] = 0;
   HEAP8[1053879] = 0;
   $2_1 = HEAP32[263868];
  }
  block6 : {
   if (($2_1 | 0) != 1) {
    HEAP32[263475] = 0;
    HEAP32[263373] = 0;
    break block6;
   }
   $1_1 = HEAP32[263861];
   $33_1 = HEAP32[264514];
   $38_1 = HEAP32[263903];
   $21_1 = $9_1 + 20 | 0;
   $24_1 = 1;
   while (1) {
    $0_1 = Math_imul($17_1, 408);
    $2_1 = $0_1 + 1053088 | 0;
    block10 : {
     block9 : {
      block8 : {
       $6_1 = HEAPU8[$0_1 + 1053475 | 0];
       if ($6_1) {
        $21_1 = $17_1 ^ 1;
        $0_1 = Math_imul($21_1, 408);
        $19_1 = HEAPF64[($21_1 << 3) + 1055616 >> 3] > 0.0 ? Math_imul($21_1, 24) + 1055632 | 0 : $0_1 + 1053088 | 0;
        $7_1 = HEAPF64[$19_1 + 16 >> 3];
        $15_1 = HEAPF64[$19_1 >> 3];
        $10_1 = HEAPF64[$19_1 + 8 >> 3];
        $34_1 = HEAPU8[$0_1 + 1053482 | 0];
        $35_1 = HEAPU8[$0_1 + 1053479 | 0];
        $18 = HEAPU8[$0_1 + 1053469 | 0];
        $30_1 = HEAPU8[$0_1 + 1053465 | 0];
        $19_1 = HEAPU8[$0_1 + 1053464 | 0];
        $36_1 = HEAPF64[$0_1 + 1053352 >> 3];
        $5_1 = HEAPF64[$0_1 + 1053152 >> 3];
        $41 = HEAPU8[$2_1 + 395 | 0];
        $22 = HEAPU8[$2_1 + 394 | 0];
        $26_1 = HEAPU8[$2_1 + 390 | 0];
        $42_1 = HEAPU8[$2_1 + 389 | 0];
        $13 = HEAPU8[$2_1 + 388 | 0];
        $44_1 = HEAPU8[$2_1 + 378 | 0];
        $28_1 = HEAPU8[$2_1 + 377 | 0];
        $0_1 = HEAPU8[$2_1 + 376 | 0];
        $3_1 = HEAPF64[$2_1 + 360 >> 3];
        $39_1 = HEAPF64[$2_1 + 320 >> 3];
        $40_1 = HEAPF64[$2_1 + 120 >> 3];
        $31_1 = HEAPF64[$2_1 + 96 >> 3];
        $20_1 = HEAPF64[$2_1 + 88 >> 3];
        $11_1 = HEAPF64[$2_1 + 72 >> 3];
        $8_1 = HEAPF64[$2_1 + 64 >> 3];
        $23_1 = HEAPF64[$2_1 + 16 >> 3];
        $14_1 = HEAPF64[$2_1 >> 3];
        $12_1 = HEAPF64[$2_1 + 8 >> 3];
        $37_1 = HEAPF64[$2_1 + 344 >> 3] - $16_1;
        HEAPF64[$2_1 + 344 >> 3] = $37_1;
        $15_1 = $15_1 - $14_1;
        $29_1 = $15_1 * $15_1;
        $15_1 = $10_1 - $12_1;
        $7_1 = $7_1 - $23_1;
        $7_1 = $29_1 + $15_1 * $15_1 + $7_1 * $7_1;
        $27_1 = $6_1 >>> 0 >= 3 ? 3 : $6_1;
        $15_1 = HEAPF64[$2_1 + 352 >> 3];
        if ($15_1 > 0.0) {
         break block8
        }
        break block9;
       }
       $0_1 = HEAP32[$21_1 >> 2];
       break block10;
      }
      HEAPF64[$2_1 + 352 >> 3] = $15_1 - $16_1;
     }
     $7_1 = Math_sqrt($7_1);
     $15_1 = +($6_1 >>> 0);
     $4_1 = $9_1;
     HEAP32[$4_1 + 56 >> 2] = 0;
     HEAP32[$4_1 + 60 >> 2] = 1076494336;
     HEAP32[$4_1 + 48 >> 2] = 0;
     HEAP32[$4_1 + 52 >> 2] = 1077346304;
     HEAP32[$4_1 + 40 >> 2] = 0;
     HEAP32[$4_1 + 44 >> 2] = 1078001664;
     $6_1 = ($4_1 + 32 | 0) + ($27_1 << 3) | 0;
     $29_1 = HEAPF64[$6_1 >> 3];
     HEAP32[$4_1 + 56 >> 2] = 0;
     HEAP32[$4_1 + 60 >> 2] = 1076887552;
     HEAP32[$4_1 + 48 >> 2] = 0;
     HEAP32[$4_1 + 52 >> 2] = 1078329344;
     HEAP32[$4_1 + 40 >> 2] = 0;
     HEAP32[$4_1 + 44 >> 2] = 1079345152;
     $32_1 = HEAPF64[$6_1 >> 3];
     block20 : {
      block17 : {
       block18 : {
        block19 : {
         block16 : {
          block15 : {
           if (!(($19_1 & 255) == 6 & $5_1 < 8.0)) {
            $4_1 = $19_1 & 255;
            $43_1 = ($4_1 | 0) != 5;
            if (!(!$43_1 & $7_1 < 30.0)) {
             if (($4_1 | 0) != 2) {
              break block15
             }
             if (!($7_1 < 9.0)) {
              break block15
             }
            }
            if (($0_1 | 0) == 1) {
             break block16
            }
            break block17;
           }
           $25_1 = ($0_1 | 0) == 1;
           if ($3_1 != 0.0) {
            break block18
           }
           if (($0_1 | 0) != 1) {
            break block18
           }
           $25_1 = 1;
           if (!($20_1 > 70.0)) {
            break block18
           }
           if (($18 & 255) >>> 0 <= 1) {
            break block18
           }
           break block19;
          }
          $25_1 = 1;
          if (($0_1 | 0) != 1) {
           break block17
          }
          if (!($5_1 < 5.0)) {
           break block17
          }
          if (($4_1 | 0) != 3) {
           break block17
          }
          if (!($7_1 < 4.5)) {
           break block17
          }
          break block18;
         }
         $25_1 = 1;
         if ($43_1) {
          break block18
         }
         if (!($20_1 > 70.0)) {
          break block18
         }
         if ($3_1 != 0.0) {
          break block18
         }
         if (($18 & 255) >>> 0 < 2) {
          break block18
         }
        }
        $1_1 = $1_1 ^ $1_1 << 13;
        $1_1 = $1_1 >>> 17 ^ $1_1;
        $1_1 = $1_1 << 5 ^ $1_1;
        HEAP32[263861] = $1_1;
        $4_1 = $9_1;
        HEAP32[$4_1 + 56 >> 2] = 171798692;
        HEAP32[$4_1 + 60 >> 2] = 1070638039;
        HEAP32[$4_1 + 48 >> 2] = -343597384;
        HEAP32[$4_1 + 52 >> 2] = 1069463633;
        HEAP32[$4_1 + 40 >> 2] = -1717986918;
        HEAP32[$4_1 + 44 >> 2] = 1068079513;
        if (!(HEAPF64[$6_1 >> 3] > +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
         break block18
        }
        HEAP32[$2_1 + 360 >> 2] = 0;
        HEAP32[$2_1 + 364 >> 2] = -1069940736;
        $0_1 = $1_1 ^ $1_1 << 13;
        $0_1 = $0_1 >>> 17 ^ $0_1;
        $1_1 = $0_1 << 5 ^ $0_1;
        HEAP32[263861] = $1_1;
        $0_1 = +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08 < .5 ? -411107324 : -410976252;
        break block10;
       }
       $18 = $3_1 <= 0.0;
       if (!$18) {
        break block20
       }
       if (!$25_1) {
        break block20
       }
       $1_1 = $1_1 ^ $1_1 << 13;
       $1_1 = $1_1 >>> 17 ^ $1_1;
       $1_1 = $1_1 << 5 ^ $1_1;
       HEAP32[263861] = $1_1;
       $10_1 = +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
       $3_1 = $10_1 < $15_1 * .12 + .08 ? 26.0 : -24.0;
       HEAPF64[$2_1 + 360 >> 3] = $3_1;
       $4_1 = $9_1;
       HEAP32[$4_1 + 56 >> 2] = 1889785610;
       HEAP32[$4_1 + 60 >> 2] = 1068960317;
       HEAP32[$4_1 + 48 >> 2] = 515396076;
       HEAP32[$4_1 + 52 >> 2] = 1067576197;
       HEAP32[$4_1 + 40 >> 2] = 1202590843;
       HEAP32[$4_1 + 44 >> 2] = 1065646817;
       $18 = 1;
       if (!(HEAPF64[$6_1 >> 3] < $10_1)) {
        break block20
       }
       HEAP32[$2_1 + 256 >> 2] = 0;
       HEAP32[$2_1 + 260 >> 2] = 1078198272;
       break block20;
      }
      $18 = $3_1 <= 0.0;
     }
     block23 : {
      block22 : {
       block21 : {
        if (!($8_1 >= 6.0)) {
         break block21
        }
        if (!($11_1 < 6.0)) {
         break block21
        }
        if (($0_1 | 0) != 13) {
         break block21
        }
        if (!$18) {
         break block21
        }
        $1_1 = $1_1 ^ $1_1 << 13;
        $1_1 = $1_1 >>> 17 ^ $1_1;
        $1_1 = $1_1 << 5 ^ $1_1;
        HEAP32[263861] = $1_1;
        $4_1 = $9_1;
        HEAP32[$4_1 + 56 >> 2] = 858993459;
        HEAP32[$4_1 + 60 >> 2] = 1070805811;
        HEAP32[$4_1 + 48 >> 2] = 858993459;
        HEAP32[$4_1 + 52 >> 2] = 1069757235;
        HEAP32[$4_1 + 40 >> 2] = -343597384;
        HEAP32[$4_1 + 44 >> 2] = 1068415057;
        $11_1 = 20.0;
        if (HEAPF64[$6_1 >> 3] > +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08) {
         break block22
        }
       }
       if (!($3_1 > 0.0)) {
        break block23
       }
       $11_1 = $3_1;
      }
      HEAPF64[$2_1 + 360 >> 3] = $11_1 - $16_1;
      $0_1 = 8;
      break block10;
     }
     if ($3_1 < 0.0) {
      $3_1 = $16_1 + $3_1;
      $3_1 = $3_1 != $3_1 ? 0.0 : $3_1;
      $3_1 = $3_1 < 0.0 ? $3_1 : 0.0;
      HEAPF64[$2_1 + 360 >> 3] = $3_1;
     }
     block30 : {
      block41 : {
       block53 : {
        block34 : {
         block37 : {
          block36 : {
           block39 : {
            block38 : {
             block35 : {
              block33 : {
               block31 : {
                block27 : {
                 switch ($0_1 - 14 | 0) {
                 case 9:
                  $0_1 = 0;
                  $3_1 = HEAPF64[((($30_1 & 255) >>> 0) % 5 << 3) + 1048952 >> 3] - $5_1;
                  if (!($3_1 < 26.0)) {
                   break block10
                  }
                  if (!($3_1 > 22.0)) {
                   break block10
                  }
                  $1_1 = $1_1 ^ $1_1 << 13;
                  $1_1 = $1_1 >>> 17 ^ $1_1;
                  $1_1 = $1_1 << 5 ^ $1_1;
                  HEAP32[263861] = $1_1;
                  HEAPF64[$2_1 + 360 >> 3] = $15_1 * .14 + .1 > +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08 ? 12.0 : -40.0;
                  break block10;
                 case 0:
                  $0_1 = 0;
                  if (HEAPU32[263860] % 7 | 0) {
                   break block10
                  }
                  if (!($5_1 > 8.0)) {
                   break block30
                  }
                  if (($19_1 & 255) != 17) {
                   break block30
                  }
                  $1_1 = $1_1 ^ $1_1 << 13;
                  $1_1 = $1_1 >>> 17 ^ $1_1;
                  $1_1 = $1_1 << 5 ^ $1_1;
                  HEAP32[263861] = $1_1;
                  if (!($15_1 * .04 + .03 > +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
                   break block30
                  }
                  $0_1 = 8;
                  break block10;
                 case 1:
                  $0_1 = $8_1 > 34.0 ? (HEAPU32[263860] % 9 | 0 ? 0 : 4) : 0;
                  break block10;
                 case 3:
                  $0_1 = 0;
                  if (!($8_1 > 22.0)) {
                   break block10
                  }
                  if (HEAPU32[263860] % 3 | 0) {
                   break block10
                  }
                  $0_1 = $1_1 ^ $1_1 << 13;
                  $0_1 = $0_1 >>> 17 ^ $0_1;
                  $1_1 = $0_1 << 5 ^ $0_1;
                  HEAP32[263861] = $1_1;
                  $3_1 = +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
                  if (!($3_1 < .34)) {
                   break block31
                  }
                  $0_1 = 2130706433;
                  break block10;
                 default:
                  break block27;
                 };
                }
                $18 = $19_1 & 255;
                if (!($35_1 & 255) & ($18 | 0) == 14) {
                 break block33
                }
                switch ($0_1 - 3 | 0) {
                case 0:
                 break block34;
                case 1:
                 break block35;
                case 3:
                 break block37;
                case 5:
                 break block38;
                case 6:
                 break block39;
                default:
                 break block36;
                };
               }
               if ($3_1 < .6) {
                $0_1 = -2130706431;
                break block10;
               }
               $0_1 = $3_1 < .8 ? 8323073 : 8454145;
               break block10;
              }
              HEAP32[$2_1 + 304 >> 2] = 0;
              HEAP32[$2_1 + 308 >> 2] = 0;
              if ($34_1 & 255) {
               break block41
              }
              block44 : {
               block43 : {
                switch ($0_1 - 1 | 0) {
                case 0:
                 if (!($5_1 > 14.0)) {
                  break block41
                 }
                 if (!($5_1 < 34.0)) {
                  break block41
                 }
                 break block44;
                case 5:
                 break block43;
                default:
                 break block41;
                };
               }
               if (!($5_1 < 34.0)) {
                break block41
               }
               if (!($8_1 > 18.0)) {
                break block41
               }
               if (!($5_1 > 14.0)) {
                break block41
               }
              }
              $0_1 = HEAPU32[263860] % 5 | 0;
              if (!($36_1 < 2.5)) {
               break block41
              }
              if ($0_1) {
               break block41
              }
              $0_1 = $1_1 ^ $1_1 << 13;
              $0_1 = $0_1 >>> 17 ^ $0_1;
              $1_1 = $0_1 << 5 ^ $0_1;
              HEAP32[263861] = $1_1;
              $4_1 = $9_1;
              HEAP32[$4_1 + 56 >> 2] = -1717986918;
              HEAP32[$4_1 + 60 >> 2] = 1070176665;
              HEAP32[$4_1 + 48 >> 2] = 1889785610;
              HEAP32[$4_1 + 52 >> 2] = 1068960317;
              HEAP32[$4_1 + 40 >> 2] = -343597384;
              HEAP32[$4_1 + 44 >> 2] = 1067366481;
              if (!(HEAPF64[$6_1 >> 3] > +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
               break block41
              }
              $0_1 = 4;
              break block10;
             }
             $6_1 = $42_1 - 1 & 255;
             if ($6_1 >>> 0 <= 3) {
              $4_1 = HEAP32[($6_1 << 2) + 1052536 >> 2]
             } else {
              $4_1 = 0
             }
             block48 : {
              if (!(($26_1 & 255) == 1 & HEAPF64[131967] >= 780.0)) {
               $3_1 = +($41 >>> 0) * 5.0 + 26.0;
               break block48;
              }
              block50 : {
               if ($41 >>> 0 <= 2) {
                if (($28_1 | 0) != 2) {
                 break block50
                }
                $3_1 = 92.0;
                break block48;
               }
               if (!$28_1) {
                break block50
               }
               $3_1 = 92.0;
               break block48;
              }
              $3_1 = 58.0;
             }
             $0_1 = $4_1 | $3_1 > $40_1;
             break block10;
            }
            $0_1 = $8_1 < 34.0 ? 2 : 0;
            break block10;
           }
           if (HEAPU8[1055608] != 1) {
            break block37
           }
           $0_1 = HEAP32[263860];
           $4_1 = $9_1;
           HEAP32[$4_1 + 40 >> 2] = 10;
           HEAP32[$4_1 + 44 >> 2] = 8;
           HEAP32[$4_1 + 32 >> 2] = 9;
           HEAP32[$4_1 + 36 >> 2] = 13;
           $6_1 = HEAP32[($4_1 + 32 | 0) + ($27_1 << 2) >> 2];
           if ($6_1) {
            $0_1 = ($0_1 >>> 0) % ($6_1 >>> 0) | 0 ? 0 : 2;
            break block10;
           }
           $48(1051972, 115, 1049024);
           wasm2js_trap();
          }
          if (($0_1 | 0) == 7 & ($13 & 255) != 2) {
           break block37
          }
          $32_1 = HEAPF64[$2_1 + 312 >> 3];
          break block53;
         }
         HEAP32[$2_1 + 304 >> 2] = 0;
         HEAP32[$2_1 + 308 >> 2] = 0;
         HEAPF64[$2_1 + 312 >> 3] = $32_1;
         break block53;
        }
        $0_1 = $44_1;
        if ($0_1 >>> 0 >= $41 >>> 0) {
         HEAPF64[$2_1 + 312 >> 3] = $32_1;
         $0_1 = 0;
         break block10;
        }
        $6_1 = $42_1;
        $0_1 = HEAPU32[263860] % 6 >>> 0 < 2 | (($0_1 | 0) == 4 ? (($6_1 | 0) == 1 ? 2130706432 : ($6_1 | 0) == 2 ? -2130706432 : 0) : 0);
        break block10;
       }
       block56 : {
        if (!($32_1 > 0.0)) {
         $19_1 = !$18 | ($19_1 - 15 & 255) >>> 0 < 2;
         break block56;
        }
        $19_1 = 1;
       }
       block57 : {
        if (!($37_1 <= 0.0)) {
         break block57
        }
        $1_1 = $1_1 ^ $1_1 << 13;
        $1_1 = $1_1 >>> 17 ^ $1_1;
        $18 = $1_1 << 5 ^ $1_1;
        $1_1 = $18 << 13 ^ $18;
        $1_1 = $1_1 >>> 17 ^ $1_1;
        $25_1 = $1_1 << 5 ^ $1_1;
        $1_1 = $25_1 << 13 ^ $25_1;
        $1_1 = $1_1 >>> 17 ^ $1_1;
        $30_1 = $1_1 << 5 ^ $1_1;
        $1_1 = $30_1 << 13 ^ $30_1;
        $1_1 = $1_1 >>> 17 ^ $1_1;
        $1_1 = $1_1 << 5 ^ $1_1;
        HEAP32[263861] = $1_1;
        $10_1 = +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
        $8_1 = +($25_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
        $11_1 = +($18 >>> 8 >>> 0);
        $5_1 = +($30_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
        block61 : {
         if (!($5_1 < .45)) {
          $5_1 = ($5_1 + -.45) / .55 * 5.0;
          $25_1 = $5_1 >= 0.0;
          $4_1 = $5_1 > 255.0 ? 255 : $25_1 ? ($5_1 < 4294967296.0 & $5_1 >= 0.0 ? ~~$5_1 >>> 0 : 0) : 0;
          break block61;
         }
         HEAP8[$9_1 + 36 | 0] = 1;
         HEAP8[$9_1 + 34 | 0] = 1;
         HEAP8[$9_1 + 32 | 0] = 1;
         HEAP8[$9_1 + 33 | 0] = 2;
         HEAP8[$9_1 + 35 | 0] = $8_1 > .5 ? 3 : 4;
         $4_1 = HEAPU8[$9_1 + 32 + ($28_1 >>> 0) % 5 | 0];
        }
        HEAP8[$2_1 + 389 | 0] = $4_1;
        HEAP8[$2_1 + 390 | 0] = $8_1 > .45;
        HEAP8[$9_1 + 24 | 0] = 0;
        HEAP8[$9_1 + 25 | 0] = 1;
        HEAP8[$9_1 + 26 | 0] = 1;
        HEAP8[$9_1 + 27 | 0] = 2;
        $27_1 = HEAPU8[$27_1 + ($9_1 + 24 | 0) | 0];
        $4_1 = $9_1;
        HEAP32[$4_1 + 56 >> 2] = 0;
        HEAP32[$4_1 + 60 >> 2] = 1074266112;
        HEAP32[$4_1 + 48 >> 2] = -1717986918;
        HEAP32[$4_1 + 52 >> 2] = 1074370969;
        HEAP32[$4_1 + 40 >> 2] = -1717986918;
        HEAP32[$4_1 + 44 >> 2] = 1073322393;
        $5_1 = $10_1 * HEAPF64[$6_1 >> 3];
        $6_1 = $5_1 >= 0.0;
        $10_1 = $11_1 * 5.9604644775390625e-08;
        HEAP8[$2_1 + 395 | 0] = $27_1 + ($5_1 > 255.0 ? 255 : $6_1 ? ($5_1 < 4294967296.0 & $5_1 >= 0.0 ? ~~$5_1 >>> 0 : 0) : 0);
        block65 : {
         block64 : {
          if (!(($19_1 ^ 1) & $31_1 >= 1.0e3)) {
           break block64
          }
          if (!($15_1 * .22 + .22 > $10_1)) {
           break block64
          }
          $6_1 = 0;
          block : {
           if (!(HEAPF64[Math_imul($17_1, 408) + 1053184 >> 3] >= 1.0e3)) {
            break block
           }
           if (HEAP32[263868] != 1) {
            break block
           }
           if (HEAPU8[1055560]) {
            break block
           }
           $6_1 = 1;
           $4_1 = HEAPU8[Math_imul($17_1 ^ 1, 408) + 1053464 | 0];
           if ($4_1 >>> 0 > 23) {
            break block
           }
           $6_1 = 4833278 >>> $4_1 | 0;
          }
          if (!($6_1 & 1)) {
           break block64
          }
          $13 = 7;
          break block65;
         }
         $13 = 8;
         if ($7_1 > 60.0) {
          break block65
         }
         block69 : {
          block68 : {
           if (!($7_1 > 17.0)) {
            if (!($10_1 < .38)) {
             break block68
            }
            $13 = 1;
            break block65;
           }
           if (!($10_1 < .26)) {
            break block69
           }
           $13 = 1;
           break block65;
          }
          $13 = 3;
          if ($10_1 < .56) {
           break block65
          }
          $13 = 5;
          if ($10_1 < .8) {
           break block65
          }
          $13 = $10_1 < .92 ? 6 : 2;
          break block65;
         }
         $13 = 2;
         if ($10_1 < .46) {
          break block65
         }
         $13 = 3;
         if ($10_1 < .6) {
          break block65
         }
         $13 = $20_1 > 400.0 ? ($10_1 < .68 ? 4 : 5) : 5;
        }
        HEAP32[$2_1 + 352 >> 2] = 0;
        HEAP32[$2_1 + 356 >> 2] = 0;
        HEAP8[$2_1 + 388 | 0] = $13;
        HEAP32[$2_1 + 304 >> 2] = 0;
        HEAP32[$2_1 + 308 >> 2] = 0;
        $5_1 = ($15_1 * -.2 + 1.35) * ($8_1 * 46.0) + 30.0;
        HEAPF64[$2_1 + 344 >> 3] = $5_1;
        $1_1 = $1_1 ^ $1_1 << 13;
        $1_1 = $1_1 >>> 17 ^ $1_1;
        $1_1 = $1_1 << 5 ^ $1_1;
        HEAP32[263861] = $1_1;
        block74 : {
         if (($13 | 0) == 7 | $19_1) {
          break block74
         }
         if (!($15_1 * .08 + .1 > +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
          break block74
         }
         block80 : {
          block79 : {
           block78 : {
            switch ($28_1 | 0) {
            case 0:
             if (!($7_1 < 60.0)) {
              break block74
             }
             if ($7_1 > 3.0) {
              break block79
             }
             break block74;
            case 1:
             if (!($7_1 < 40.0)) {
              break block74
             }
             $13 = 3;
             break block80;
            case 2:
             if (!($39_1 <= 0.0)) {
              break block74
             }
             if (!($20_1 > 420.0)) {
              break block74
             }
             if (!($7_1 > 7.0)) {
              break block74
             }
             if (!($7_1 < 60.0)) {
              break block74
             }
             $13 = 4;
             break block80;
            case 3:
             break block78;
            default:
             break block74;
            };
           }
           if (!($7_1 < 14.0)) {
            break block74
           }
          }
          $13 = 6;
         }
         HEAP8[$2_1 + 388 | 0] = $13;
        }
        if ($19_1 | ($0_1 | 0) != 1) {
         break block57
        }
        block81 : {
         switch ($13 - 1 | 0) {
         case 2:
         case 6:
          $29_1 = $29_1 * .5;
          break;
         case 0:
         case 3:
          break block81;
         default:
          break block57;
         };
        }
        HEAPF64[$2_1 + 304 >> 3] = $29_1;
        HEAPF64[$2_1 + 344 >> 3] = $5_1 + $29_1;
        if ($33_1 >>> 0 > 63) {
         break block57
        }
        $6_1 = Math_imul($33_1, 80);
        $4_1 = $6_1;
        HEAP32[$4_1 + 1058104 >> 2] = 0;
        HEAP32[$4_1 + 1058108 >> 2] = 0;
        HEAPF64[$4_1 + 1058096 >> 3] = $23_1;
        HEAPF64[$4_1 + 1058088 >> 3] = $12_1;
        HEAPF64[$4_1 + 1058080 >> 3] = $14_1;
        $38_1 = $38_1 + 1 | 0;
        HEAP32[$4_1 + 1058076 >> 2] = $38_1;
        HEAP32[$4_1 + 1058072 >> 2] = $21_1;
        HEAP32[$4_1 + 1058068 >> 2] = $17_1;
        HEAP32[$4_1 + 1058064 >> 2] = 38;
        HEAP32[263903] = $38_1;
        HEAP32[$4_1 + 1058112 >> 2] = 0;
        HEAP32[$4_1 + 1058116 >> 2] = 0;
        HEAP32[$4_1 + 1058120 >> 2] = 0;
        HEAP32[$4_1 + 1058124 >> 2] = 0;
        HEAPF64[$4_1 + 1058136 >> 3] = $13 >>> 0;
        HEAPF64[$4_1 + 1058128 >> 3] = $29_1;
        $33_1 = $33_1 + 1 | 0;
        HEAP32[264514] = $33_1;
       }
       $18 = ($0_1 | 0) != 1;
       block83 : {
        if ($18) {
         break block83
        }
        if (($28_1 | 0) != 4) {
         break block83
        }
        $17_1 = 1053904;
        $27_1 = 1;
        block87 : {
         block86 : {
          while (1) {
           $6_1 = $17_1;
           $17_1 = $6_1 - -64 | 0;
           block85 : {
            block84 : {
             if (HEAPU8[$6_1 + 56 | 0] != 1) {
              break block84
             }
             if (HEAPU8[$6_1 + 57 | 0] != ($21_1 | 0)) {
              break block84
             }
             $5_1 = HEAPF64[$6_1 >> 3] - $14_1;
             $11_1 = $5_1 * $5_1;
             $5_1 = HEAPF64[$6_1 + 8 >> 3] - $12_1;
             $11_1 = $11_1 + $5_1 * $5_1;
             $5_1 = HEAPF64[$6_1 + 16 >> 3] - $23_1;
             if (Math_sqrt($11_1 + $5_1 * $5_1) < 34.0) {
              break block85
             }
            }
            if (($17_1 | 0) == 1055440) {
             break block86
            }
            continue;
           }
           $27_1 = 0;
           if (($17_1 | 0) != 1055440) {
            continue
           }
           break;
          };
          if (!($3_1 <= 0.0)) {
           break block83
          }
          break block87;
         }
         if (($3_1 <= 0.0 ^ -1 | $27_1) & 1) {
          break block83
         }
        }
        $1_1 = $1_1 ^ $1_1 << 13;
        $1_1 = $1_1 >>> 17 ^ $1_1;
        $1_1 = $1_1 << 5 ^ $1_1;
        HEAP32[263861] = $1_1;
        if (!($15_1 * .05 + .05 > +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
         break block83
        }
        HEAP32[$2_1 + 360 >> 2] = 0;
        HEAP32[$2_1 + 364 >> 2] = 1077411840;
       }
       $8_1 = ($26_1 & 255) == 1 ? 1.0 : -1.0;
       block102 : {
        if (!$19_1) {
         block89 : {
          $3_1 = HEAPF64[$2_1 + 304 >> 3];
          if (!($3_1 > 0.0)) {
           break block89
          }
          $3_1 = $3_1 - $16_1;
          HEAPF64[$2_1 + 304 >> 3] = $3_1;
          if (!($3_1 > 0.0)) {
           break block89
          }
          $0_1 = $7_1 > 26.0 ? 1694498816 : 0;
          break block10;
         }
         $6_1 = 0;
         $3_1 = 0.0;
         $5_1 = 0.0;
         block101 : {
          block100 : {
           block97 : {
            switch (($13 & 255) - 1 | 0) {
            case 0:
             if ($7_1 < 34.0) {
              $4_1 = HEAPU32[263860] % 14 >>> 0 < 3
             } else {
              $4_1 = 0
             }
             $6_1 = $4_1 & ($0_1 | 0) == 1;
             $3_1 = 1.0;
             break block102;
            case 1:
             $5_1 = $8_1 * .7;
             switch ($0_1 - 1 | 0) {
             case 0:
             case 6:
              break block100;
             default:
              break block102;
             };
            case 2:
             $6_1 = ($0_1 | 0) == 1;
             break block102;
            case 3:
             if (($0_1 | 0) == 1) {
              break block101
             }
             break block102;
            case 4:
             $3_1 = .35;
             $5_1 = $8_1;
             break block102;
            case 5:
             $5_1 = $28_1 ? $8_1 : 0.0;
             $3_1 = $28_1 ? -.4 : 1.0;
             if (($0_1 | 0) != 1) {
              break block102
             }
             $6_1 = HEAPU32[263860] % 40 | 0 ? 0 : 4;
             break block102;
            case 6:
             $6_1 = 16;
             break block102;
            case 7:
             break block97;
            default:
             break block102;
            };
           }
           $3_1 = 1.0;
           if ($18) {
            break block102
           }
           if (!($7_1 > 90.0)) {
            break block102
           }
           $6_1 = HEAPU32[263860] % 50 | 0 ? 0 : 4;
           break block102;
          }
          $6_1 = (HEAP32[263860] & 15) >>> 0 < 5 ? 2 : 0;
          break block102;
         }
         $6_1 = 2;
         if (($28_1 | 0) != 2) {
          break block102
         }
         HEAP32[$2_1 + 320 >> 2] = 0;
         HEAP32[$2_1 + 324 >> 2] = 1082351616;
         break block102;
        }
        HEAP32[$2_1 + 304 >> 2] = 0;
        HEAP32[$2_1 + 308 >> 2] = 0;
        $3_1 = $8_1 * .55;
        $3_1 = $3_1 != $3_1 ? -1.0 : $3_1;
        $3_1 = Math_min($3_1 > -1.0 ? $3_1 : -1.0, 1.0) * 127.0;
        $0_1 = $3_1 >= -2147483648.0;
        $0_1 = ($3_1 == $3_1 ? ($3_1 > 2147483647.0 ? 2147483647 : $0_1 ? (Math_abs($3_1) < 2147483648.0 ? ~~$3_1 : -2147483648) : -2147483648) : 0) << 16 & 16711680 | ($7_1 < 9.0 ? -1157627904 : $7_1 > 24.0 ? 1157627904 : 0);
        break block10;
       }
       $3_1 = $3_1 != $3_1 ? -1.0 : $3_1;
       $3_1 = Math_min($3_1 > -1.0 ? $3_1 : -1.0, 1.0) * 127.0;
       $0_1 = $3_1 >= -2147483648.0;
       $0_1 = ($3_1 == $3_1 ? ($3_1 > 2147483647.0 ? 2147483647 : $0_1 ? (Math_abs($3_1) < 2147483648.0 ? ~~$3_1 : -2147483648) : -2147483648) : 0) << 24;
       $3_1 = $5_1 != $5_1 ? -1.0 : $5_1;
       $3_1 = Math_min($3_1 > -1.0 ? $3_1 : -1.0, 1.0) * 127.0;
       $17_1 = $3_1 >= -2147483648.0;
       $0_1 = $0_1 | (($3_1 == $3_1 ? ($3_1 > 2147483647.0 ? 2147483647 : $17_1 ? (Math_abs($3_1) < 2147483648.0 ? ~~$3_1 : -2147483648) : -2147483648) : 0) << 16 & 16711680 | $6_1);
       break block10;
      }
      $0_1 = $5_1 > 24.0 ? ($7_1 > 14.0 ? 1476395008 : 0) : 0;
      break block10;
     }
     if (!($8_1 > 14.0)) {
      break block10
     }
     if (($22 & 255) != 1) {
      break block10
     }
     $0_1 = $1_1 ^ $1_1 << 13;
     $0_1 = $0_1 >>> 17 ^ $0_1;
     $1_1 = $0_1 << 5 ^ $0_1;
     HEAP32[263861] = $1_1;
     $4_1 = $9_1;
     HEAP32[$4_1 + 56 >> 2] = -343597384;
     HEAP32[$4_1 + 60 >> 2] = 1067366481;
     HEAP32[$4_1 + 48 >> 2] = 824633721;
     HEAP32[$4_1 + 52 >> 2] = 1066183688;
     HEAP32[$4_1 + 40 >> 2] = -1133871366;
     HEAP32[$4_1 + 44 >> 2] = 1064866676;
     $0_1 = HEAPF64[$6_1 >> 3] > +($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08 ? 8 : 0;
    }
    HEAP32[$2_1 + 404 >> 2] = $0_1;
    $17_1 = 1;
    $2_1 = $24_1 & 1;
    $21_1 = $9_1 + 16 | 0;
    $24_1 = 0;
    if ($2_1) {
     continue
    }
    break;
   };
  }
  $3_1 = HEAPF64[131952];
  if ($3_1 > 0.0) {
   HEAPF64[131952] = $3_1 - $16_1
  }
  $0_1 = HEAPU8[1053481];
  $6_1 = HEAPU8[1053465];
  $1_1 = HEAPU8[1053464];
  $23_1 = HEAPF64[131673];
  $5_1 = HEAPF64[131638];
  $8_1 = HEAPF64[131636];
  $2_1 = 3;
  $3_1 = HEAPF64[131637];
  block110 : {
   if ($3_1 > 4.0e4) {
    break block110
   }
   $2_1 = 2;
   if ($3_1 > 1500.0) {
    break block110
   }
   if ($3_1 - $2($8_1, $5_1) > 130.0) {
    break block110
   }
   $2_1 = $3($8_1, $5_1) & 255;
   $2_1 = ($2_1 | 0) == 2 ? 1 : ($2_1 | 0) == 1 ? 4 : 0;
  }
  block113 : {
   block112 : {
    block111 : {
     if (($0_1 & 255) == ($2_1 | 0)) {
      break block111
     }
     switch ($1_1 - 18 | 0) {
     case 0:
     case 5:
      break block111;
     default:
      break block112;
     };
    }
    HEAP32[263346] = 0;
    HEAP32[263347] = 0;
    break block113;
   }
   HEAPF64[131673] = $16_1 + HEAPF64[131673];
   if (!($23_1 > 24.0) & ($0_1 & 255) != 9) {
    break block113
   }
   block120 : {
    block118 : {
     switch ($6_1 | 0) {
     default:
      $6_1 = ($2_1 | 0) != 4 ? 2 : 0;
      break block120;
     case 0:
      $6_1 = ($2_1 | 0) == 2;
      break block120;
     case 1:
      $6_1 = !$2_1;
      break block120;
     case 2:
      $6_1 = ($2_1 | 0) == 3;
      break block120;
     case 3:
      break block118;
     };
    }
    $6_1 = ($2_1 | 0) == 1;
   }
   HEAP32[263346] = 0;
   HEAP32[263347] = 0;
   HEAP8[1053481] = $2_1;
   block121 : {
    if (($1_1 | 0) == 20) {
     break block121
    }
    if (($0_1 & 255) == 9) {
     break block121
    }
    if (!$6_1) {
     break block121
    }
    if (HEAP32[263868] != 1) {
     break block121
    }
    $1_1 = HEAP32[264514];
    if ($1_1 >>> 0 > 63) {
     break block121
    }
    $0_1 = Math_imul($1_1, 80);
    HEAP32[$0_1 + 1058104 >> 2] = 0;
    HEAP32[$0_1 + 1058108 >> 2] = 0;
    HEAPF64[$0_1 + 1058096 >> 3] = $5_1;
    HEAPF64[$0_1 + 1058088 >> 3] = $3_1;
    HEAPF64[$0_1 + 1058080 >> 3] = $8_1;
    HEAP32[$0_1 + 1058072 >> 2] = 1;
    HEAP32[$0_1 + 1058064 >> 2] = 31;
    HEAP32[$0_1 + 1058068 >> 2] = 0;
    HEAP32[$0_1 + 1058112 >> 2] = 0;
    HEAP32[$0_1 + 1058116 >> 2] = 0;
    HEAP32[$0_1 + 1058120 >> 2] = 0;
    HEAP32[$0_1 + 1058124 >> 2] = 0;
    HEAPF64[$0_1 + 1058136 >> 3] = $6_1 >>> 0;
    HEAPF64[$0_1 + 1058128 >> 3] = $2_1 >>> 0;
    HEAP32[264514] = $1_1 + 1;
    $2_1 = HEAP32[263903] + 1 | 0;
    HEAP32[$0_1 + 1058076 >> 2] = $2_1;
    HEAP32[263903] = $2_1;
   }
   HEAP8[1053480] = $6_1;
  }
  $3_1 = HEAPF64[131953];
  if ($3_1 > 0.0) {
   HEAPF64[131953] = $3_1 - $16_1
  }
  $0_1 = HEAPU8[1053889];
  $6_1 = HEAPU8[1053873];
  $1_1 = HEAPU8[1053872];
  $23_1 = HEAPF64[131724];
  $5_1 = HEAPF64[131689];
  $8_1 = HEAPF64[131687];
  $2_1 = 3;
  $3_1 = HEAPF64[131688];
  block123 : {
   if ($3_1 > 4.0e4) {
    break block123
   }
   $2_1 = 2;
   if ($3_1 > 1500.0) {
    break block123
   }
   if ($3_1 - $2($8_1, $5_1) > 130.0) {
    break block123
   }
   $2_1 = $3($8_1, $5_1) & 255;
   $2_1 = ($2_1 | 0) == 2 ? 1 : ($2_1 | 0) == 1 ? 4 : 0;
  }
  block127 : {
   block124 : {
    if (($0_1 & 255) == ($2_1 | 0)) {
     break block124
    }
    block125 : {
     switch ($1_1 - 18 | 0) {
     case 0:
     case 5:
      break block124;
     default:
      break block125;
     };
    }
    HEAPF64[131724] = $16_1 + HEAPF64[131724];
    if (!($23_1 > 24.0) & ($0_1 & 255) != 9) {
     break block127
    }
    block133 : {
     block132 : {
      switch ($6_1 | 0) {
      case 3:
       $6_1 = ($2_1 | 0) == 1;
       break block133;
      case 2:
       $6_1 = ($2_1 | 0) == 3;
       break block133;
      case 1:
       $6_1 = !$2_1;
       break block133;
      case 0:
       $6_1 = ($2_1 | 0) == 2;
       break block133;
      default:
       break block132;
      };
     }
     $6_1 = ($2_1 | 0) != 4 ? 2 : 0;
    }
    HEAP32[263448] = 0;
    HEAP32[263449] = 0;
    HEAP8[1053889] = $2_1;
    block134 : {
     if (($1_1 | 0) == 20) {
      break block134
     }
     if (($0_1 & 255) == 9) {
      break block134
     }
     if (!$6_1) {
      break block134
     }
     if (HEAP32[263868] != 1) {
      break block134
     }
     $1_1 = HEAP32[264514];
     if ($1_1 >>> 0 > 63) {
      break block134
     }
     $0_1 = Math_imul($1_1, 80);
     HEAP32[$0_1 + 1058104 >> 2] = 0;
     HEAP32[$0_1 + 1058108 >> 2] = 0;
     HEAPF64[$0_1 + 1058096 >> 3] = $5_1;
     HEAPF64[$0_1 + 1058088 >> 3] = $3_1;
     HEAPF64[$0_1 + 1058080 >> 3] = $8_1;
     HEAP32[$0_1 + 1058072 >> 2] = 0;
     HEAP32[$0_1 + 1058064 >> 2] = 31;
     HEAP32[$0_1 + 1058068 >> 2] = 1;
     HEAP32[$0_1 + 1058112 >> 2] = 0;
     HEAP32[$0_1 + 1058116 >> 2] = 0;
     HEAP32[$0_1 + 1058120 >> 2] = 0;
     HEAP32[$0_1 + 1058124 >> 2] = 0;
     HEAPF64[$0_1 + 1058136 >> 3] = $6_1 >>> 0;
     HEAPF64[$0_1 + 1058128 >> 3] = $2_1 >>> 0;
     HEAP32[264514] = $1_1 + 1;
     $2_1 = HEAP32[263903] + 1 | 0;
     HEAP32[$0_1 + 1058076 >> 2] = $2_1;
     HEAP32[263903] = $2_1;
    }
    HEAP8[1053888] = $6_1;
    break block127;
   }
   HEAP32[263448] = 0;
   HEAP32[263449] = 0;
  }
  block135 : {
   if (HEAP32[263868] != 1) {
    break block135
   }
   if (HEAPU8[1055560]) {
    break block135
   }
   HEAPF64[131967] = $16_1 + HEAPF64[131967];
  }
  $3_1 = HEAPF64[131675];
  block136 : {
   if (!($3_1 > 0.0)) {
    break block136
   }
   block137 : {
    switch (HEAPU8[1053464] - 1 | 0) {
    case 0:
    case 10:
     break block137;
    default:
     break block136;
    };
   }
   HEAPF64[131675] = $3_1 - $16_1;
  }
  $3_1 = HEAPF64[131676];
  if ($3_1 > 0.0) {
   HEAPF64[131676] = $3_1 - $16_1
  }
  $3_1 = HEAPF64[131726];
  block139 : {
   if (!($3_1 > 0.0)) {
    break block139
   }
   block140 : {
    switch (HEAPU8[1053872] - 1 | 0) {
    case 0:
    case 10:
     break block140;
    default:
     break block139;
    };
   }
   HEAPF64[131726] = $3_1 - $16_1;
  }
  $23_1 = $16_1 * .016666666666666666;
  $3_1 = HEAPF64[131727];
  if ($3_1 > 0.0) {
   HEAPF64[131727] = $3_1 - $16_1
  }
  $2_1 = HEAP32[263860] & 1;
  $20($2_1, $23_1, $16_1);
  $20($2_1 ^ 1, $23_1, $16_1);
  $36_1 = $16_1 * .1;
  $2_1 = -1536;
  block161 : {
   while (1) {
    block143 : {
     $17_1 = $2_1 + 1055496 | 0;
     $1_1 = HEAPU8[$17_1 | 0];
     block142 : {
      if (!$1_1) {
       break block142
      }
      $19_1 = $2_1 + 1055497 | 0;
      $21_1 = HEAPU8[$19_1 | 0];
      $24_1 = 1 - $21_1 | 0;
      if ($24_1 >>> 0 > 1) {
       break block143
      }
      $6_1 = $2_1 + 1055498 | 0;
      $4_1 = $6_1;
      HEAP32[$9_1 + 24 >> 2] = HEAPU16[$4_1 >> 1] | HEAPU16[$4_1 + 2 >> 1] << 16;
      HEAP16[$9_1 + 28 >> 1] = HEAPU16[$2_1 + 1055502 >> 1];
      $29_1 = 0.0;
      $27_1 = $2_1 + 1055464 | 0;
      $5_1 = HEAPF64[$27_1 >> 3];
      $18 = $2_1 + 1055472 | 0;
      $8_1 = HEAPF64[$18 >> 3];
      $25_1 = $2_1 + 1055480 | 0;
      $3_1 = HEAPF64[$25_1 >> 3];
      $10_1 = $5_1 * $5_1 + $8_1 * $8_1 + $3_1 * $3_1;
      $30_1 = $2_1 + 1055488 | 0;
      $15_1 = HEAPF64[$30_1 >> 3];
      $40_1 = 1.0;
      $31_1 = 0.0;
      $0_1 = Math_imul($24_1, 408);
      $35_1 = $2_1 + 1055440 | 0;
      $20_1 = HEAPF64[$35_1 >> 3];
      $14_1 = HEAPF64[$0_1 + 1053088 >> 3] + 0.0 - $20_1;
      $34_1 = $2_1 + 1055448 | 0;
      $32_1 = HEAPF64[$34_1 >> 3];
      $12_1 = HEAPF64[$0_1 + 1053096 >> 3] + 1.1 - $32_1;
      $13 = $2_1 + 1055456 | 0;
      $37_1 = HEAPF64[$13 >> 3];
      $7_1 = HEAPF64[$0_1 + 1053104 >> 3] + 0.0 - $37_1;
      $11_1 = Math_sqrt($14_1 * $14_1 + $12_1 * $12_1 + $7_1 * $7_1);
      if ($11_1 > 1.0e-09) {
       $31_1 = 1.0 / $11_1;
       $40_1 = $7_1 * $31_1;
       $29_1 = $12_1 * $31_1;
       $31_1 = $14_1 * $31_1;
      }
      $7_1 = Math_sqrt($10_1);
      $0_1 = $0_1 + 1053088 | 0;
      block145 : {
       if (!($15_1 > 90.0)) {
        break block145
       }
       if (HEAPU8[$0_1 + 376 | 0] == 10) {
        break block145
       }
       $14_1 = 1.0;
       $39_1 = 0.0;
       $12_1 = 0.0;
       $10_1 = 0.0;
       if ($7_1 > 1.0e-09) {
        $12_1 = 1.0 / $7_1;
        $14_1 = $3_1 * $12_1;
        $10_1 = $8_1 * $12_1;
        $12_1 = $5_1 * $12_1;
       }
       $5_1 = 0.0;
       $3_1 = $7_1;
       $8_1 = $12_1 + $36_1 * ($31_1 - $12_1);
       $12_1 = $10_1 + $36_1 * ($29_1 - $10_1);
       $14_1 = $14_1 + $36_1 * ($40_1 - $14_1);
       $10_1 = Math_sqrt($8_1 * $8_1 + $12_1 * $12_1 + $14_1 * $14_1);
       if ($10_1 > 1.0e-09) {
        $3_1 = 1.0 / $10_1;
        $5_1 = $12_1 * $3_1;
        $39_1 = $8_1 * $3_1;
        $3_1 = $7_1 * ($14_1 * $3_1);
       }
       $8_1 = $7_1 * $5_1;
       $5_1 = $7_1 * $39_1;
      }
      $14_1 = $20_1 + $23_1 * $5_1;
      $12_1 = $37_1 + $23_1 * $3_1;
      $10_1 = $2($14_1, $12_1);
      $20_1 = $32_1 + $23_1 * $8_1;
      $22 = $10_1 > $20_1;
      $10_1 = $22 ? $10_1 : $20_1;
      $15_1 = $15_1 - $16_1;
      block151 : {
       block150 : {
        block149 : {
         block148 : {
          if (!($23_1 * $7_1 + 1.7 > $11_1)) {
           break block148
          }
          if (!(HEAPF64[$0_1 + 112 >> 3] <= 0.0)) {
           break block148
          }
          $26_1 = HEAPU8[$0_1 + 376 | 0];
          switch ($26_1 - 14 | 0) {
          case 0:
          case 6:
           break block148;
          default:
           break block149;
          };
         }
         if ($15_1 <= 0.0 | $22) {
          break block150
         }
         HEAPF64[$9_1 + 48 >> 3] = $12_1;
         HEAPF64[$9_1 + 40 >> 3] = $10_1;
         HEAPF64[$9_1 + 32 >> 3] = $14_1;
         $6($9_1 + 8 | 0, $9_1 + 32 | 0, .2);
         if (HEAP32[$9_1 + 8 >> 2] != 1) {
          break block151
         }
         break block150;
        }
        $7_1 = Math_sqrt($3_1 * $3_1 + ($8_1 * $8_1 + $5_1 * $5_1));
        block153 : {
         if (!($7_1 > 1.0e-09)) {
          $7_1 = 1.0;
          $20_1 = 0.0;
          $11_1 = 0.0;
          break block153;
         }
         $11_1 = 1.0 / $7_1;
         $7_1 = $3_1 * $11_1;
         $20_1 = $8_1 * $11_1;
         $11_1 = $5_1 * $11_1;
        }
        if (($26_1 | 0) == 11) {
         $26_1 = HEAPU8[$0_1 + 377 | 0];
         block155 : {
          $28_1 = HEAPF64[$0_1 + 256 >> 3] < 10.0;
          if ($28_1) {
           break block155
          }
          if (($26_1 & 255) == 4) {
           break block155
          }
          HEAPF64[$0_1 + 104 >> 3] = HEAPF64[$0_1 + 104 >> 3] + -30.0;
          $1_1 = HEAP32[264514];
          if ($1_1 >>> 0 > 63) {
           break block150
          }
          $0_1 = Math_imul($1_1, 80);
          HEAP32[$0_1 + 1058136 >> 2] = 0;
          HEAP32[$0_1 + 1058140 >> 2] = 1073741824;
          HEAP32[$0_1 + 1058128 >> 2] = 0;
          HEAP32[$0_1 + 1058132 >> 2] = 1071644672;
          HEAPF64[$0_1 + 1058120 >> 3] = $7_1;
          HEAPF64[$0_1 + 1058112 >> 3] = $20_1;
          HEAPF64[$0_1 + 1058104 >> 3] = $11_1;
          HEAPF64[$0_1 + 1058096 >> 3] = $12_1;
          HEAPF64[$0_1 + 1058088 >> 3] = $10_1;
          HEAPF64[$0_1 + 1058080 >> 3] = $14_1;
          HEAP32[$0_1 + 1058072 >> 2] = $24_1;
          HEAP32[$0_1 + 1058068 >> 2] = $21_1;
          HEAP32[$0_1 + 1058064 >> 2] = 16;
          HEAP32[264514] = $1_1 + 1;
          $1_1 = HEAP32[263903] + 1 | 0;
          HEAP32[$0_1 + 1058076 >> 2] = $1_1;
          HEAP32[263903] = $1_1;
          break block150;
         }
         $22 = HEAP32[264514];
         block156 : {
          if (($28_1 ^ 1 | ($26_1 & 255) == 4) != 1) {
           break block156
          }
          if ($22 >>> 0 > 63) {
           break block156
          }
          $0_1 = Math_imul($22, 80);
          HEAP32[$0_1 + 1058136 >> 2] = 0;
          HEAP32[$0_1 + 1058140 >> 2] = 0;
          HEAP32[$0_1 + 1058128 >> 2] = 0;
          HEAP32[$0_1 + 1058132 >> 2] = 1072693248;
          HEAPF64[$0_1 + 1058120 >> 3] = $7_1;
          HEAPF64[$0_1 + 1058112 >> 3] = $20_1;
          HEAPF64[$0_1 + 1058104 >> 3] = $11_1;
          HEAPF64[$0_1 + 1058096 >> 3] = $12_1;
          HEAPF64[$0_1 + 1058088 >> 3] = $10_1;
          HEAPF64[$0_1 + 1058080 >> 3] = $14_1;
          HEAP32[$0_1 + 1058072 >> 2] = $21_1;
          HEAP32[$0_1 + 1058068 >> 2] = $24_1;
          HEAP32[$0_1 + 1058064 >> 2] = 35;
          $22 = $22 + 1 | 0;
          HEAP32[264514] = $22;
          $26_1 = HEAP32[263903] + 1 | 0;
          HEAP32[$0_1 + 1058076 >> 2] = $26_1;
          HEAP32[263903] = $26_1;
         }
         $4_1 = HEAP32[$9_1 + 24 >> 2];
         HEAP16[$6_1 >> 1] = $4_1;
         HEAP16[$6_1 + 2 >> 1] = $4_1 >>> 16;
         HEAP16[$6_1 + 4 >> 1] = HEAPU16[$9_1 + 28 >> 1];
         HEAP8[$19_1 | 0] = $24_1;
         HEAP8[$17_1 | 0] = $1_1;
         $4_1 = $30_1;
         HEAP32[$4_1 >> 2] = 0;
         HEAP32[$4_1 + 4 >> 2] = 1080213504;
         HEAPF64[$25_1 >> 3] = $3_1 * -1.25;
         HEAPF64[$18 >> 3] = $8_1 * -1.25;
         HEAPF64[$27_1 >> 3] = $5_1 * -1.25;
         HEAPF64[$13 >> 3] = $12_1;
         HEAPF64[$34_1 >> 3] = $10_1;
         HEAPF64[$35_1 >> 3] = $14_1;
         if ($22 >>> 0 > 63) {
          break block142
         }
         $0_1 = Math_imul($22, 80);
         HEAP32[$0_1 + 1058136 >> 2] = 0;
         HEAP32[$0_1 + 1058140 >> 2] = 1072693248;
         HEAP32[$0_1 + 1058128 >> 2] = 858993459;
         HEAP32[$0_1 + 1058132 >> 2] = 1070805811;
         HEAPF64[$0_1 + 1058120 >> 3] = $7_1;
         HEAPF64[$0_1 + 1058112 >> 3] = $20_1;
         HEAPF64[$0_1 + 1058104 >> 3] = $11_1;
         HEAPF64[$0_1 + 1058096 >> 3] = $12_1;
         HEAPF64[$0_1 + 1058088 >> 3] = $10_1;
         HEAPF64[$0_1 + 1058080 >> 3] = $14_1;
         HEAP32[$0_1 + 1058072 >> 2] = $21_1;
         HEAP32[$0_1 + 1058068 >> 2] = $24_1;
         HEAP32[$0_1 + 1058064 >> 2] = 17;
         HEAP32[264514] = $22 + 1;
         $1_1 = HEAP32[263903] + 1 | 0;
         HEAP32[$0_1 + 1058076 >> 2] = $1_1;
         HEAP32[263903] = $1_1;
         break block142;
        }
        HEAP32[$0_1 + 264 >> 2] = 0;
        HEAP32[$0_1 + 268 >> 2] = 0;
        $12($21_1, $24_1, 19.0);
        block157 : {
         block158 : {
          $1_1 = HEAPU8[$0_1 + 376 | 0];
          switch ($1_1 - 4 | 0) {
          case 0:
          case 9:
           break block157;
          default:
           break block158;
          };
         }
         if (($1_1 & 254) == 8) {
          break block157
         }
         if (HEAPU8[$0_1 + 377 | 0] == 1 & ($1_1 - 5 & 255) >>> 0 < 2) {
          break block157
         }
         HEAP32[$0_1 + 72 >> 2] = 0;
         HEAP32[$0_1 + 76 >> 2] = -1074790400;
         HEAP32[$0_1 + 64 >> 2] = 0;
         HEAP32[$0_1 + 68 >> 2] = 0;
         HEAP8[$0_1 + 376 | 0] = 13;
         HEAP16[$0_1 + 382 >> 1] = 0;
         HEAP32[$0_1 + 248 >> 2] = 0;
         HEAP32[$0_1 + 252 >> 2] = 0;
         HEAP8[$0_1 + 378 | 0] = 0;
         HEAP32[$0_1 + 144 >> 2] = 0;
         HEAP32[$0_1 + 148 >> 2] = 1076494336;
         HEAP8[$0_1 + 390 | 0] = HEAPU8[$0_1 + 390 | 0] ^ 1;
        }
        HEAP32[$0_1 + 272 >> 2] = 0;
        HEAP32[$0_1 + 276 >> 2] = 0;
        HEAPF64[$0_1 + 40 >> 3] = $7_1 * 6.0;
        HEAPF64[$0_1 + 32 >> 3] = $20_1 * 6.0;
        HEAPF64[$0_1 + 24 >> 3] = $11_1 * 6.0;
        if (!(HEAPF64[$0_1 + 80 >> 3] <= 0.0)) {
         break block150
        }
        $17($21_1, $24_1, 0, 3, 1048832);
       }
       $7_1 = Math_sqrt($3_1 * $3_1 + ($8_1 * $8_1 + $5_1 * $5_1));
       block160 : {
        if (!($7_1 > 1.0e-09)) {
         $7_1 = 1.0;
         $20_1 = 0.0;
         $11_1 = 0.0;
         break block160;
        }
        $11_1 = 1.0 / $7_1;
        $7_1 = $3_1 * $11_1;
        $20_1 = $8_1 * $11_1;
        $11_1 = $5_1 * $11_1;
       }
       $26_1 = $3($14_1, $12_1);
       $1_1 = 0;
       $22 = HEAP32[264514];
       if ($22 >>> 0 > 63) {
        break block151
       }
       $0_1 = Math_imul($22, 80);
       HEAPF64[$0_1 + 1058136 >> 3] = ($26_1 & 255) >>> 0;
       HEAP32[$0_1 + 1058128 >> 2] = 0;
       HEAP32[$0_1 + 1058132 >> 2] = 1072693248;
       HEAPF64[$0_1 + 1058120 >> 3] = $7_1;
       HEAPF64[$0_1 + 1058112 >> 3] = $20_1;
       HEAPF64[$0_1 + 1058104 >> 3] = $11_1;
       HEAPF64[$0_1 + 1058096 >> 3] = $12_1;
       HEAPF64[$0_1 + 1058088 >> 3] = $10_1;
       HEAPF64[$0_1 + 1058080 >> 3] = $14_1;
       HEAP32[$0_1 + 1058072 >> 2] = $24_1;
       HEAP32[$0_1 + 1058068 >> 2] = $21_1;
       HEAP32[$0_1 + 1058064 >> 2] = 13;
       HEAP32[264514] = $22 + 1;
       $24_1 = HEAP32[263903] + 1 | 0;
       HEAP32[$0_1 + 1058076 >> 2] = $24_1;
       HEAP32[263903] = $24_1;
      }
      $4_1 = HEAP32[$9_1 + 24 >> 2];
      HEAP16[$6_1 >> 1] = $4_1;
      HEAP16[$6_1 + 2 >> 1] = $4_1 >>> 16;
      HEAP16[$6_1 + 4 >> 1] = HEAPU16[$9_1 + 28 >> 1];
      HEAP8[$19_1 | 0] = $21_1;
      HEAP8[$17_1 | 0] = $1_1;
      HEAPF64[$30_1 >> 3] = $15_1;
      HEAPF64[$25_1 >> 3] = $3_1;
      HEAPF64[$18 >> 3] = $8_1;
      HEAPF64[$27_1 >> 3] = $5_1;
      HEAPF64[$13 >> 3] = $12_1;
      HEAPF64[$34_1 >> 3] = $10_1;
      HEAPF64[$35_1 >> 3] = $14_1;
     }
     $2_1 = $2_1 - -64 | 0;
     if ($2_1) {
      continue
     }
     break block161;
    }
    break;
   };
   $1($24_1, 2, 1049008);
   wasm2js_trap();
  }
  $0_1 = HEAPU8[1053872];
  $2_1 = HEAPU8[1053464];
  block162 : {
   if (HEAPU8[1055608] != 1) {
    break block162
   }
   $5_1 = $16_1 + HEAPF64[131968];
   HEAPF64[131968] = $5_1;
   $1_1 = HEAP32[263861];
   $1_1 = $1_1 << 13 ^ $1_1;
   $1_1 = $1_1 >>> 17 ^ $1_1;
   $1_1 = $1_1 << 5 ^ $1_1;
   HEAP32[263861] = $1_1;
   $3_1 = HEAPF64[131950] + (+($1_1 >>> 8 >>> 0) * 5.9604644775390625e-08 + -.5) * .03;
   HEAPF64[131950] = $3_1;
   if (!(($2_1 & 255) == 9 & ($0_1 & 255) == 9)) {
    HEAP8[1055608] = 0;
    break block162;
   }
   if (!($5_1 > 150.0)) {
    $0_1 = 9;
    $2_1 = 9;
    if (!(Math_abs($3_1) >= 1.0)) {
     break block162
    }
   }
   HEAP8[1055608] = 0;
   $1_1 = $3_1 > 0.0;
   $6_1 = !$1_1;
   $2_1 = Math_imul($6_1, 408);
   $0_1 = HEAP32[$2_1 + 1053240 >> 2];
   $4_1 = HEAP32[$2_1 + 1053244 >> 2];
   HEAP32[$9_1 + 32 >> 2] = $0_1;
   HEAP32[$9_1 + 36 >> 2] = $4_1;
   $17_1 = HEAP32[$2_1 + 1053252 >> 2];
   $4_1 = $9_1;
   HEAP32[$4_1 + 40 >> 2] = HEAP32[$2_1 + 1053248 >> 2];
   HEAP32[$4_1 + 44 >> 2] = $17_1;
   $4_1 = HEAP32[$2_1 + 1053260 >> 2];
   HEAP32[$9_1 + 48 >> 2] = HEAP32[$2_1 + 1053256 >> 2];
   HEAP32[$9_1 + 52 >> 2] = $4_1;
   $0_1 = $2_1 + 1053088 | 0;
   if (HEAPF64[$2_1 + 1053096 >> 3] - $2(HEAPF64[$2_1 + 1053088 >> 3], HEAPF64[$2_1 + 1053104 >> 3]) > 4.0) {
    HEAP8[$0_1 + 396 | 0] = 1
   }
   HEAP8[$0_1 + 383 | 0] = 0;
   HEAP32[$0_1 + 72 >> 2] = 0;
   HEAP32[$0_1 + 76 >> 2] = -1074790400;
   HEAP32[$0_1 + 64 >> 2] = 0;
   HEAP32[$0_1 + 68 >> 2] = 0;
   HEAP8[$0_1 + 376 | 0] = 1;
   HEAP32[$0_1 + 248 >> 2] = 0;
   HEAP32[$0_1 + 252 >> 2] = 0;
   $2_1 = Math_imul($1_1, 408);
   $3_1 = HEAPF64[$2_1 + 1053088 >> 3];
   $5_1 = HEAPF64[$2_1 + 1053096 >> 3];
   $8_1 = HEAPF64[$2_1 + 1053104 >> 3];
   $12($6_1, $1_1, 170.0);
   $0_1 = HEAP32[264514];
   if ($0_1 >>> 0 < 64) {
    $2_1 = Math_imul($0_1, 80);
    HEAPF64[$2_1 + 1058096 >> 3] = $8_1 + 0.0;
    HEAPF64[$2_1 + 1058088 >> 3] = $5_1 + 1.2;
    HEAPF64[$2_1 + 1058080 >> 3] = $3_1 + 0.0;
    HEAP32[$2_1 + 1058072 >> 2] = $1_1;
    HEAP32[$2_1 + 1058068 >> 2] = $6_1;
    HEAP32[$2_1 + 1058064 >> 2] = 3;
    $17_1 = HEAP32[$9_1 + 36 >> 2];
    HEAP32[$2_1 + 1058104 >> 2] = HEAP32[$9_1 + 32 >> 2];
    HEAP32[$2_1 + 1058108 >> 2] = $17_1;
    $4_1 = HEAP32[$9_1 + 44 >> 2];
    HEAP32[$2_1 + 1058112 >> 2] = HEAP32[$9_1 + 40 >> 2];
    HEAP32[$2_1 + 1058116 >> 2] = $4_1;
    $17_1 = HEAP32[$9_1 + 52 >> 2];
    HEAP32[$2_1 + 1058120 >> 2] = HEAP32[$9_1 + 48 >> 2];
    HEAP32[$2_1 + 1058124 >> 2] = $17_1;
    HEAP32[$2_1 + 1058136 >> 2] = 0;
    HEAP32[$2_1 + 1058140 >> 2] = 0;
    HEAP32[$2_1 + 1058128 >> 2] = 0;
    HEAP32[$2_1 + 1058132 >> 2] = 1074266112;
    HEAP32[264514] = $0_1 + 1;
    $0_1 = HEAP32[263903] + 1 | 0;
    HEAP32[$2_1 + 1058076 >> 2] = $0_1;
    HEAP32[263903] = $0_1;
   }
   HEAP32[263866] = 1202590843;
   HEAP32[263867] = 1067743969;
   HEAP32[263864] = 0;
   HEAP32[263865] = 1077018624;
   HEAP32[263862] = 1202590843;
   HEAP32[263863] = 1067743969;
   $17($6_1, $1_1, 0, 3, $9_1 + 32 | 0);
   $0_1 = HEAPU8[1053872];
   $2_1 = HEAPU8[1053464];
  }
  $23_1 = HEAPF64[131687];
  $14_1 = HEAPF64[131636];
  $3_1 = $23_1 - $14_1;
  $5_1 = HEAPF64[131688] - HEAPF64[131637];
  $11_1 = $3_1 * $3_1 + $5_1 * $5_1;
  $12_1 = HEAPF64[131689];
  $7_1 = HEAPF64[131638];
  $5_1 = $12_1 - $7_1;
  $8_1 = Math_sqrt($11_1 + $5_1 * $5_1);
  block168 : {
   if (!($8_1 < 1.25)) {
    break block168
   }
   if (($2_1 & 255) == 17) {
    break block168
   }
   if (($0_1 & 255) == 17) {
    break block168
   }
   if (($2_1 & 255) == 14) {
    break block168
   }
   if (($0_1 & 255) == 14) {
    break block168
   }
   if (HEAPU8[1055560]) {
    break block168
   }
   block170 : {
    if (!($8_1 > .05)) {
     $5_1 = 0.0;
     $3_1 = 1.0;
     break block170;
    }
    $15_1 = 1.0 / $8_1;
    $5_1 = $5_1 * $15_1;
    $3_1 = $3_1 * $15_1;
   }
   $8_1 = (1.25 - $8_1) * .5;
   $5_1 = $8_1 * $5_1;
   HEAPF64[131689] = $12_1 + $5_1;
   $3_1 = $8_1 * $3_1;
   HEAPF64[131687] = $23_1 + $3_1;
   HEAPF64[131638] = $7_1 - $5_1;
   HEAPF64[131636] = $14_1 - $3_1;
  }
  HEAP32[263372] = HEAP32[263373];
  HEAP32[263474] = HEAP32[263475];
  block172 : {
   block171 : {
    if (HEAP32[263868] != 2) {
     break block171
    }
    $2_1 = HEAP32[263872];
    if (($2_1 | 0) < 0) {
     break block171
    }
    $0_1 = 1 - $2_1 | 0;
    if ($0_1 >>> 0 > 1) {
     break block172
    }
    $0_1 = Math_imul($0_1, 408);
    if (HEAPU8[$0_1 + 1053464 | 0] != 20) {
     break block171
    }
    if (!(HEAPF64[($0_1 + 1053088 | 0) + 64 >> 3] > 50.0)) {
     break block171
    }
    $2_1 = Math_imul($2_1, 408);
    if (HEAPU8[$2_1 + 1053464 | 0] != 1) {
     break block171
    }
    $2_1 = $2_1 + 1053088 | 0;
    HEAP32[$2_1 + 72 >> 2] = 0;
    HEAP32[$2_1 + 76 >> 2] = -1074790400;
    HEAP32[$2_1 + 64 >> 2] = 0;
    HEAP32[$2_1 + 68 >> 2] = 0;
    HEAP8[$2_1 + 376 | 0] = 21;
    HEAP16[$2_1 + 382 >> 1] = 0;
    HEAP32[$2_1 + 248 >> 2] = 0;
    HEAP32[$2_1 + 252 >> 2] = 0;
   }
   $4();
   global$0 = $9_1 - -64 | 0;
   return;
  }
  $1($0_1, 2, 1048920);
  wasm2js_trap();
 }
 
 function $42() {
  return 3134240;
 }
 
 function $43($0_1, $1_1) {
  $0_1 = +$0_1;
  $1_1 = +$1_1;
  return $3($0_1, $1_1) & 255;
 }
 
 function $44($0_1, $1_1) {
  if ($0_1) {
   $45($0_1, $1_1);
   wasm2js_trap();
  }
  $48(1051736, 35, 1051756);
  wasm2js_trap();
 }
 
 function $45($0_1, $1_1) {
  HEAP8[3138808] = 1;
  wasm2js_trap();
 }
 
 function $48($0_1, $1_1, $2_1) {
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
   $56($1_1, 1052056, HEAPU8[HEAP32[$0_1 + 8 >> 2] + 8 | 0]);
   wasm2js_trap();
  }
  HEAP32[$1_1 >> 2] = -1;
  HEAP32[$1_1 + 12 >> 2] = $0_1;
  $56($1_1, 1052084, HEAPU8[HEAP32[$0_1 + 8 >> 2] + 8 | 0]);
  wasm2js_trap();
 }
 
 function $49($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0;
  $8_1 = HEAP32[$0_1 + 4 >> 2];
  $9_1 = HEAP32[$0_1 >> 2];
  block18 : {
   $11_1 = HEAP32[$1_1 + 8 >> 2];
   if ($11_1 & 402653184) {
    block6 : {
     if (!($11_1 & 268435456)) {
      if ($8_1 >>> 0 >= 16) {
       $3_1 = $9_1 + 3 & -4;
       $7_1 = $9_1 - $3_1 | 0;
       $10_1 = $7_1 + $8_1 | 0;
       $6_1 = $10_1 & 3;
       $0_1 = 0;
       if (($3_1 | 0) != ($9_1 | 0)) {
        if ($7_1 >>> 0 <= 4294967292) {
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
         $7_1 = $7_1 + 1 | 0;
         if ($7_1) {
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
         $7_1 = $0_1 + $5_1 | 0;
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
          if (($7_1 | 0) != ($0_1 | 0)) {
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
       $7_1 = $8_1 & 12;
       while (1) {
        $0_1 = $3_1 + $9_1 | 0;
        $4_1 = ((((HEAP8[$0_1 | 0] > -65) + $4_1 | 0) + (HEAP8[$0_1 + 1 | 0] > -65) | 0) + (HEAP8[$0_1 + 2 | 0] > -65) | 0) + (HEAP8[$0_1 + 3 | 0] > -65) | 0;
        $3_1 = $3_1 + 4 | 0;
        if (($3_1 | 0) != ($7_1 | 0)) {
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
       $7_1 = $8_1 + $9_1 | 0;
       $8_1 = 0;
       $2_1 = $9_1;
       $3_1 = $4_1;
       while (1) {
        $0_1 = $2_1;
        if (($7_1 | 0) == ($0_1 | 0)) {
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
     $7_1 = 1;
     $0_1 = $0_1 + 1 | 0;
     if (!(FUNCTION_TABLE[HEAP32[$2_1 + 16 >> 2]]($3_1, $4_1) | 0)) {
      continue
     }
     break block23;
    }
    break;
   };
   $7_1 = 1;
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
  return $7_1 | 0;
 }
 
 function $51($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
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
         $7_1 = $4_1 & 255;
         if (($7_1 | 0) == 128) {
          break block4
         }
         if (($7_1 | 0) != 192) {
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
     $7_1 = 0;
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
      $7_1 = HEAPU8[$2_1 | 0] | HEAPU8[$2_1 + 1 | 0] << 8;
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
      $7_1 = HEAPU16[(($7_1 << 3) + $3_1 | 0) + 4 >> 1]
     }
     HEAP16[$6_1 + 14 >> 1] = $7_1;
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
 
 function $52($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13 = 0;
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
    $7_1 = $0_1 - Math_imul($2_1, 1e4) | 0;
    $4_1 = (($7_1 & 65535) >>> 0) / 100 | 0;
    $8_1 = $4_1 << 1;
    $8_1 = HEAPU8[$8_1 + 1051772 | 0] | HEAPU8[$8_1 + 1051773 | 0] << 8;
    HEAP8[$6_1 | 0] = $8_1;
    HEAP8[$6_1 + 1 | 0] = $8_1 >>> 8;
    $6_1 = $5_1 - 2 | 0;
    $4_1 = ($7_1 - Math_imul($4_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1051772 | 0] | HEAPU8[$4_1 + 1051773 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1051772 | 0] | HEAPU8[$2_1 + 1051773 | 0] << 8;
   HEAP8[$4_1 | 0] = $2_1;
   HEAP8[$4_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!(!$0_1 & ($10_1 | 0) != 0)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($9_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1051773 | 0];
  }
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  $2_1 = $0_1 & 2097152;
  $10_1 = $2_1 ? 43 : -1;
  $8_1 = ($0_1 & 8388608) >>> 23 | 0;
  $12_1 = $3_1 + ($9_1 + 6 | 0) | 0;
  $11_1 = 10 - $3_1 | 0;
  $7_1 = $11_1 + ($2_1 >>> 21 | 0) | 0;
  $4_1 = HEAPU16[$1_1 + 12 >> 1];
  block11 : {
   if ($7_1 >>> 0 < $4_1 >>> 0) {
    block12 : {
     block10 : {
      if (!($0_1 & 16777216)) {
       $6_1 = $4_1 - $7_1 | 0;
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
       $7_1 = $0_1 & 2097151;
       $5_1 = HEAP32[$1_1 + 4 >> 2];
       $2_1 = HEAP32[$1_1 >> 2];
       while (1) {
        if (($3_1 & 65535) >>> 0 >= ($4_1 & 65535) >>> 0) {
         break block10
        }
        $0_1 = 1;
        $3_1 = $3_1 + 1 | 0;
        if (!(FUNCTION_TABLE[HEAP32[$5_1 + 16 >> 2]]($2_1, $7_1) | 0)) {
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
      if ($53($2_1, $5_1, $10_1, $8_1)) {
       break block11
      }
      $3_1 = 0;
      $7_1 = $4_1 - $7_1 & 65535;
      while (1) {
       if ($7_1 >>> 0 <= ($3_1 & 65535) >>> 0) {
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
     if ($53($2_1, $5_1, $10_1, $8_1)) {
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
      if (!(FUNCTION_TABLE[HEAP32[$5_1 + 16 >> 2]]($2_1, $7_1) | 0)) {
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
   if ($53($3_1, $2_1, $10_1, $8_1)) {
    break block11
   }
   $0_1 = FUNCTION_TABLE[HEAP32[$2_1 + 12 >> 2]]($3_1, $12_1, $11_1) | 0;
  }
  global$0 = $9_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $53($0_1, $1_1, $2_1, $3_1) {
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
 
 function $54($0_1, $1_1) {
  $48($0_1, 93, $1_1);
  wasm2js_trap();
 }
 
 function $56($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  $3_1 = HEAP32[784588];
  HEAP32[784588] = $3_1 + 1;
  block4 : {
   block3 : {
    block : {
     if (($3_1 | 0) < 0) {
      break block
     }
     block2 : {
      if (!HEAPU8[3138344]) {
       HEAP8[3138344] = 1;
       HEAP32[784585] = HEAP32[784585] + 1;
       $3_1 = HEAP32[784587];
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
       HEAP32[$0_1 >> 2] = 1052272;
       HEAP32[$0_1 + 8 >> 2] = $0_1;
       HEAP32[$0_1 + 12 >> 2] = 2;
       $48(1048629, $0_1 + 8 | 0, 1052300);
       wasm2js_trap();
      }
      FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($4_1 + 8 | 0, $0_1);
      wasm2js_trap();
     }
     HEAP32[784587] = $1_1 - 1;
     if (($1_1 | 0) <= 0) {
      break block3
     }
     HEAP8[3138344] = 0;
     if ($2_1) {
      break block4
     }
    }
    wasm2js_trap();
   }
   $48(1052348, 77, 1052388);
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $58($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  block26 : {
   block2 : {
    if ($0_1 >>> 0 <= 244) {
     block8 : {
      block12 : {
       block3 : {
        $3_1 = HEAP32[784691];
        $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
        $1_1 = $5_1 >>> 3 | 0;
        $0_1 = $3_1 >>> $1_1 | 0;
        if (!($0_1 & 3)) {
         if (HEAPU32[784693] >= $5_1 >>> 0) {
          break block2
         }
         if ($0_1) {
          break block3
         }
         $0_1 = HEAP32[784692];
         if (!$0_1) {
          break block2
         }
         $2_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 3138356 >> 2];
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
           $7_1 = HEAP32[$3_1 + 24 >> 2];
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
           if (!$7_1) {
            break block8
           }
           $2_1 = (HEAP32[$3_1 + 28 >> 2] << 2) + 3138356 | 0;
           block11 : {
            if (($3_1 | 0) != HEAP32[$2_1 >> 2]) {
             if (HEAP32[$7_1 + 16 >> 2] != ($3_1 | 0)) {
              HEAP32[$7_1 + 20 >> 2] = $0_1;
              if ($0_1) {
               break block11
              }
              break block8;
             }
             HEAP32[$7_1 + 16 >> 2] = $0_1;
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
           HEAP32[$0_1 + 24 >> 2] = $7_1;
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
        $5_1 = $0_1 + 3138500 | 0;
        $1_1 = HEAP32[$0_1 + 3138508 >> 2];
        $2_1 = HEAP32[$1_1 + 8 >> 2];
        block15 : {
         if (($5_1 | 0) != ($2_1 | 0)) {
          HEAP32[$2_1 + 12 >> 2] = $5_1;
          HEAP32[$5_1 + 8 >> 2] = $2_1;
          break block15;
         }
         (wasm2js_i32$0 = 3138764, wasm2js_i32$1 = __wasm_rotl_i32($4_1) & $3_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
       $2_1 = $1_1 + 3138500 | 0;
       $0_1 = HEAP32[$1_1 + 3138508 >> 2];
       $4_1 = HEAP32[$0_1 + 8 >> 2];
       block17 : {
        if (($2_1 | 0) != ($4_1 | 0)) {
         HEAP32[$4_1 + 12 >> 2] = $2_1;
         HEAP32[$2_1 + 8 >> 2] = $4_1;
         break block17;
        }
        (wasm2js_i32$0 = 3138764, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $3_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
       }
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $3_1 = $0_1 + $5_1 | 0;
       $5_1 = $1_1 - $5_1 | 0;
       HEAP32[$3_1 + 4 >> 2] = $5_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $5_1;
       $2_1 = HEAP32[784693];
       if ($2_1) {
        $1_1 = HEAP32[784695];
        $4_1 = HEAP32[784691];
        $6_1 = 1 << ($2_1 >>> 3);
        block20 : {
         if (!($4_1 & $6_1)) {
          HEAP32[784691] = $4_1 | $6_1;
          $2_1 = ($2_1 & -8) + 3138500 | 0;
          $4_1 = $2_1;
          break block20;
         }
         $2_1 = $2_1 & -8;
         $4_1 = $2_1 + 3138500 | 0;
         $2_1 = HEAP32[$2_1 + 3138508 >> 2];
        }
        HEAP32[$4_1 + 8 >> 2] = $1_1;
        HEAP32[$2_1 + 12 >> 2] = $1_1;
        HEAP32[$1_1 + 12 >> 2] = $4_1;
        HEAP32[$1_1 + 8 >> 2] = $2_1;
       }
       HEAP32[784695] = $3_1;
       HEAP32[784693] = $5_1;
       return $0_1 + 8 | 0;
      }
      (wasm2js_i32$0 = 3138768, wasm2js_i32$1 = HEAP32[784692] & __wasm_rotl_i32(HEAP32[$3_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block25 : {
      block22 : {
       if ($1_1 >>> 0 >= 16) {
        HEAP32[$3_1 + 4 >> 2] = $5_1 | 3;
        $2_1 = $3_1 + $5_1 | 0;
        HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
        HEAP32[$1_1 + $2_1 >> 2] = $1_1;
        $4_1 = HEAP32[784693];
        if (!$4_1) {
         break block22
        }
        $0_1 = HEAP32[784695];
        $6_1 = HEAP32[784691];
        $7_1 = 1 << ($4_1 >>> 3);
        block24 : {
         if (!($6_1 & $7_1)) {
          HEAP32[784691] = $6_1 | $7_1;
          $4_1 = ($4_1 & -8) + 3138500 | 0;
          $6_1 = $4_1;
          break block24;
         }
         $4_1 = $4_1 & -8;
         $6_1 = $4_1 + 3138500 | 0;
         $4_1 = HEAP32[$4_1 + 3138508 >> 2];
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
      HEAP32[784695] = $2_1;
      HEAP32[784693] = $1_1;
     }
     $0_1 = $3_1 + 8 | 0;
     if (!$0_1) {
      break block2
     }
     break block26;
    }
    $1_1 = $0_1 + 11 | 0;
    $5_1 = $1_1 & -8;
    $8_1 = HEAP32[784692];
    if (!$8_1) {
     break block2
    }
    $7_1 = 31;
    if ($0_1 >>> 0 < 16777205) {
     $0_1 = Math_clz32($1_1 >>> 8 | 0);
     $7_1 = (($5_1 >>> 38 - $0_1 & 1) - ($0_1 << 1) | 0) + 62 | 0;
    }
    $1_1 = 0 - $5_1 | 0;
    $3_1 = HEAP32[($7_1 << 2) + 3138356 >> 2];
    block33 : {
     block31 : {
      block29 : {
       if (!$3_1) {
        $0_1 = 0;
        break block29;
       }
       $4_1 = $5_1 << (($7_1 | 0) != 31 ? 25 - ($7_1 >>> 1 | 0) | 0 : 0);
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
       $0_1 = 2 << $7_1;
       $0_1 = $8_1 & ($0_1 | 0 - $0_1);
       if (!$0_1) {
        break block2
       }
       $0_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 3138356 >> 2];
      }
      if (!$0_1) {
       break block33
      }
     }
     while (1) {
      $3_1 = HEAP32[$0_1 + 4 >> 2] & -8;
      $4_1 = $3_1 - $5_1 | 0;
      $6_1 = $1_1 >>> 0 > $4_1 >>> 0;
      $7_1 = $6_1 ? $4_1 : $1_1;
      $4_1 = $3_1 >>> 0 < $5_1 >>> 0;
      $1_1 = $4_1 ? $1_1 : $7_1;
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
    $0_1 = HEAP32[784693];
    if ($0_1 >>> 0 >= $5_1 >>> 0 & $0_1 - $5_1 >>> 0 <= $1_1 >>> 0) {
     break block2
    }
    $7_1 = HEAP32[$2_1 + 24 >> 2];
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
     if (!$7_1) {
      break block39
     }
     block43 : {
      $3_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 3138356 | 0;
      block42 : {
       if (($2_1 | 0) != HEAP32[$3_1 >> 2]) {
        if (HEAP32[$7_1 + 16 >> 2] != ($2_1 | 0)) {
         HEAP32[$7_1 + 20 >> 2] = $0_1;
         if ($0_1) {
          break block42
         }
         break block39;
        }
        HEAP32[$7_1 + 16 >> 2] = $0_1;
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
      HEAP32[$0_1 + 24 >> 2] = $7_1;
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
     (wasm2js_i32$0 = 3138768, wasm2js_i32$1 = HEAP32[784692] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
        $0_1 = HEAP32[784691];
        $4_1 = 1 << ($1_1 >>> 3);
        block50 : {
         if (!($0_1 & $4_1)) {
          HEAP32[784691] = $0_1 | $4_1;
          $0_1 = ($1_1 & 248) + 3138500 | 0;
          $1_1 = $0_1;
          break block50;
         }
         $0_1 = $1_1 & 248;
         $1_1 = $0_1 + 3138500 | 0;
         $0_1 = HEAP32[$0_1 + 3138508 >> 2];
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
     $4_1 = ($0_1 << 2) + 3138356 | 0;
     $6_1 = 1 << $0_1;
     if (!($6_1 & HEAP32[784692])) {
      HEAP32[$4_1 >> 2] = $3_1;
      HEAP32[$3_1 + 24 >> 2] = $4_1;
      HEAP32[$3_1 + 12 >> 2] = $3_1;
      HEAP32[$3_1 + 8 >> 2] = $3_1;
      HEAP32[784692] = $6_1 | HEAP32[784692];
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
        $7_1 = ($4_1 >>> 29 & 4) + $6_1 | 0;
        $0_1 = HEAP32[$7_1 + 16 >> 2];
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
     HEAP32[$7_1 + 16 >> 2] = $3_1;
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
        $0_1 = HEAP32[784693];
        if ($0_1 >>> 0 < $5_1 >>> 0) {
         $0_1 = HEAP32[784694];
         if ($0_1 >>> 0 <= $5_1 >>> 0) {
          $0_1 = 0;
          $2_1 = HEAPU8[3138336];
          HEAP8[3138336] = 1;
          $3_1 = 3138816;
          block59 : {
           block58 : {
            $4_1 = $5_1 + 65583 | 0;
            $1_1 = $4_1 & -65536;
            if ($1_1 >>> 0 > 6912) {
             break block58
            }
            if ($2_1 & 255) {
             break block58
            }
            $6_1 = 6912;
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
          $0_1 = $6_1 + HEAP32[784697] | 0;
          HEAP32[784697] = $0_1;
          $1_1 = HEAP32[784698];
          HEAP32[784698] = $0_1 >>> 0 > $1_1 >>> 0 ? $0_1 : $1_1;
          block62 : {
           block61 : {
            $1_1 = HEAP32[784696];
            if ($1_1) {
             $0_1 = 3138484;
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
            $0_1 = HEAP32[784700];
            if (!(($0_1 | 0) != 0 & $0_1 >>> 0 <= $3_1 >>> 0)) {
             HEAP32[784700] = $3_1
            }
            HEAP32[784701] = 4095;
            HEAP32[784622] = $6_1;
            HEAP32[784621] = $3_1;
            HEAP32[784628] = 3138500;
            HEAP32[784630] = 3138508;
            HEAP32[784627] = 3138500;
            HEAP32[784632] = 3138516;
            HEAP32[784629] = 3138508;
            HEAP32[784634] = 3138524;
            HEAP32[784631] = 3138516;
            HEAP32[784636] = 3138532;
            HEAP32[784633] = 3138524;
            HEAP32[784638] = 3138540;
            HEAP32[784635] = 3138532;
            HEAP32[784640] = 3138548;
            HEAP32[784637] = 3138540;
            HEAP32[784642] = 3138556;
            HEAP32[784639] = 3138548;
            HEAP32[784624] = 0;
            HEAP32[784644] = 3138564;
            HEAP32[784641] = 3138556;
            HEAP32[784643] = 3138564;
            HEAP32[784646] = 3138572;
            HEAP32[784645] = 3138572;
            HEAP32[784648] = 3138580;
            HEAP32[784647] = 3138580;
            HEAP32[784650] = 3138588;
            HEAP32[784649] = 3138588;
            HEAP32[784652] = 3138596;
            HEAP32[784651] = 3138596;
            HEAP32[784654] = 3138604;
            HEAP32[784653] = 3138604;
            HEAP32[784656] = 3138612;
            HEAP32[784655] = 3138612;
            HEAP32[784658] = 3138620;
            HEAP32[784657] = 3138620;
            HEAP32[784660] = 3138628;
            HEAP32[784662] = 3138636;
            HEAP32[784659] = 3138628;
            HEAP32[784664] = 3138644;
            HEAP32[784661] = 3138636;
            HEAP32[784666] = 3138652;
            HEAP32[784663] = 3138644;
            HEAP32[784668] = 3138660;
            HEAP32[784665] = 3138652;
            HEAP32[784670] = 3138668;
            HEAP32[784667] = 3138660;
            HEAP32[784672] = 3138676;
            HEAP32[784669] = 3138668;
            HEAP32[784674] = 3138684;
            HEAP32[784671] = 3138676;
            HEAP32[784676] = 3138692;
            HEAP32[784673] = 3138684;
            HEAP32[784678] = 3138700;
            HEAP32[784675] = 3138692;
            HEAP32[784680] = 3138708;
            HEAP32[784677] = 3138700;
            HEAP32[784682] = 3138716;
            HEAP32[784679] = 3138708;
            HEAP32[784684] = 3138724;
            HEAP32[784681] = 3138716;
            HEAP32[784686] = 3138732;
            HEAP32[784683] = 3138724;
            HEAP32[784688] = 3138740;
            HEAP32[784685] = 3138732;
            HEAP32[784690] = 3138748;
            HEAP32[784687] = 3138740;
            $0_1 = $3_1 + 15 & -8;
            $1_1 = $0_1 - 8 | 0;
            HEAP32[784696] = $1_1;
            HEAP32[784689] = 3138748;
            $2_1 = $3_1 - $0_1 | 0;
            $0_1 = $6_1 - 40 | 0;
            $2_1 = ($2_1 + $0_1 | 0) + 8 | 0;
            HEAP32[784694] = $2_1;
            HEAP32[$1_1 + 4 >> 2] = $2_1 | 1;
            HEAP32[($0_1 + $3_1 | 0) + 4 >> 2] = 40;
            HEAP32[784699] = 2097152;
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
          $0_1 = HEAP32[784700];
          HEAP32[784700] = $0_1 >>> 0 < $3_1 >>> 0 ? $0_1 : $3_1;
          $2_1 = $3_1 + $6_1 | 0;
          $0_1 = 3138484;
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
           $0_1 = 3138484;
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
           HEAP32[784696] = $4_1;
           $7_1 = $3_1 - $0_1 | 0;
           $0_1 = $6_1 - 40 | 0;
           $7_1 = ($7_1 + $0_1 | 0) + 8 | 0;
           HEAP32[784694] = $7_1;
           HEAP32[$4_1 + 4 >> 2] = $7_1 | 1;
           HEAP32[($0_1 + $3_1 | 0) + 4 >> 2] = 40;
           HEAP32[784699] = 2097152;
           $0_1 = ($2_1 - 32 & -8) - 8 | 0;
           $4_1 = $1_1 + 16 >>> 0 > $0_1 >>> 0 ? $1_1 : $0_1;
           HEAP32[$4_1 + 4 >> 2] = 27;
           $7_1 = 0;
           $9_1 = HEAP32[$7_1 + 3138484 >> 2];
           $8_1 = HEAP32[$7_1 + 3138488 >> 2];
           $7_1 = HEAP32[$7_1 + 3138496 >> 2];
           $0_1 = $4_1 + 16 | 0;
           HEAP32[$0_1 >> 2] = HEAP32[0 + 3138492 >> 2];
           HEAP32[$0_1 + 4 >> 2] = $7_1;
           $0_1 = $4_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $9_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[784622] = $6_1;
           HEAP32[784621] = $3_1;
           HEAP32[784623] = $0_1;
           HEAP32[784624] = 0;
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
            $82($1_1, $0_1);
            break block65;
           }
           $2_1 = HEAP32[784691];
           $3_1 = 1 << ($0_1 >>> 3);
           block74 : {
            if (!($2_1 & $3_1)) {
             HEAP32[784691] = $2_1 | $3_1;
             $0_1 = ($0_1 & 248) + 3138500 | 0;
             $2_1 = $0_1;
             break block74;
            }
            $0_1 = $0_1 & 248;
            $2_1 = $0_1 + 3138500 | 0;
            $0_1 = HEAP32[$0_1 + 3138508 >> 2];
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
          if (HEAP32[784696] == ($2_1 | 0)) {
           break block75
          }
          if (HEAP32[784695] == ($2_1 | 0)) {
           break block76
          }
          $5_1 = HEAP32[$2_1 + 4 >> 2];
          if (($5_1 & 3) == 1) {
           $5_1 = $5_1 & -8;
           $73($2_1, $5_1);
           $1_1 = $1_1 + $5_1 | 0;
           $2_1 = $2_1 + $5_1 | 0;
           $5_1 = HEAP32[$2_1 + 4 >> 2];
          }
          HEAP32[$2_1 + 4 >> 2] = $5_1 & -2;
          HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $1_1;
          if ($1_1 >>> 0 >= 256) {
           $82($0_1, $1_1);
           break block79;
          }
          $5_1 = HEAP32[784691];
          $2_1 = 1 << ($1_1 >>> 3);
          block81 : {
           if (!($5_1 & $2_1)) {
            HEAP32[784691] = $2_1 | $5_1;
            $1_1 = ($1_1 & 248) + 3138500 | 0;
            $5_1 = $1_1;
            break block81;
           }
           $1_1 = $1_1 & 248;
           $5_1 = $1_1 + 3138500 | 0;
           $1_1 = HEAP32[$1_1 + 3138508 >> 2];
          }
          HEAP32[$5_1 + 8 >> 2] = $0_1;
          HEAP32[$1_1 + 12 >> 2] = $0_1;
          HEAP32[$0_1 + 12 >> 2] = $5_1;
          HEAP32[$0_1 + 8 >> 2] = $1_1;
          break block79;
         }
         $1_1 = $0_1 - $5_1 | 0;
         HEAP32[784694] = $1_1;
         $0_1 = HEAP32[784696];
         $2_1 = $5_1 + $0_1 | 0;
         HEAP32[784696] = $2_1;
         HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
         $0_1 = $0_1 + 8 | 0;
         break block26;
        }
        $1_1 = HEAP32[784695];
        $2_1 = $0_1 - $5_1 | 0;
        block83 : {
         if ($2_1 >>> 0 <= 15) {
          HEAP32[784695] = 0;
          HEAP32[784693] = 0;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 3;
          $0_1 = $0_1 + $1_1 | 0;
          HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
          break block83;
         }
         HEAP32[784693] = $2_1;
         $3_1 = $1_1 + $5_1 | 0;
         HEAP32[784695] = $3_1;
         HEAP32[$3_1 + 4 >> 2] = $2_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $2_1;
         HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
        }
        return $1_1 + 8 | 0;
       }
       HEAP32[$0_1 + 4 >> 2] = $4_1 + $6_1;
       $0_1 = HEAP32[784696];
       $1_1 = $0_1 + 15 & -8;
       $2_1 = $1_1 - 8 | 0;
       HEAP32[784696] = $2_1;
       $3_1 = $0_1 - $1_1 | 0;
       $1_1 = $6_1 + HEAP32[784694] | 0;
       $3_1 = ($3_1 + $1_1 | 0) + 8 | 0;
       HEAP32[784694] = $3_1;
       HEAP32[$2_1 + 4 >> 2] = $3_1 | 1;
       HEAP32[($0_1 + $1_1 | 0) + 4 >> 2] = 40;
       HEAP32[784699] = 2097152;
       break block65;
      }
      HEAP32[784696] = $0_1;
      $1_1 = $1_1 + HEAP32[784694] | 0;
      HEAP32[784694] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      break block79;
     }
     HEAP32[784695] = $0_1;
     $1_1 = $1_1 + HEAP32[784693] | 0;
     HEAP32[784693] = $1_1;
     HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $1_1;
    }
    return $3_1 + 8 | 0;
   }
   $0_1 = 0;
   $1_1 = HEAP32[784694];
   if ($5_1 >>> 0 >= $1_1 >>> 0) {
    break block26
   }
   $1_1 = $1_1 - $5_1 | 0;
   HEAP32[784694] = $1_1;
   $0_1 = HEAP32[784696];
   $2_1 = $5_1 + $0_1 | 0;
   HEAP32[784696] = $2_1;
   HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
   HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
   return $0_1 + 8 | 0;
  }
  return $0_1;
 }
 
 function $59($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $60($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $1_1 = 0;
  $2_1 = HEAP32[$1_1 + 1052120 >> 2];
  $1_1 = HEAP32[$1_1 + 1052124 >> 2];
  HEAP32[$0_1 + 8 >> 2] = $2_1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = 0;
  $2_1 = HEAP32[$1_1 + 1052112 >> 2];
  $1_1 = HEAP32[$1_1 + 1052116 >> 2];
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $64($0_1) {
  $0_1 = $0_1 | 0;
  wasm2js_trap();
 }
 
 function $66($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $51(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $67($0_1, $1_1) {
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
   $51($2_1 + 16 | 0, 1052032, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  $1_1 = $58(12);
  if (!$1_1) {
   $45(4, 12);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $4_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = 1052332;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $68($0_1, $1_1) {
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
   $51($2_1 + 20 | 0, 1052032, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  HEAP32[$0_1 + 4 >> 2] = 1052332;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $69($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  $10_1 = global$0 - 16 | 0;
  global$0 = $10_1;
  $1_1 = $1_1 + $2_1 | 0;
  if ($1_1 >>> 0 < $2_1 >>> 0) {
   $44(0, 0);
   wasm2js_trap();
  }
  $11_1 = $10_1 + 4 | 0;
  $2_1 = HEAP32[$0_1 >> 2];
  $6_1 = $2_1;
  $7_1 = HEAP32[$0_1 + 4 >> 2];
  $2_1 = $6_1 << 1;
  $2_1 = $1_1 >>> 0 > $2_1 >>> 0 ? $1_1 : $2_1;
  $2_1 = $2_1 >>> 0 <= 8 ? 8 : $2_1;
  $1_1 = $2_1;
  block1 : {
   if (($1_1 | 0) < 0) {
    $6_1 = 1;
    $1_1 = 0;
    $7_1 = 4;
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
            $8_1 = $7_1 - 4 | 0;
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
            $4_1 = $7_1 - 8 | 0;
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
             $6_1 = $7_1;
             break block8;
            }
            $3_1 = $4_1 + $5_1 | 0;
            block10 : {
             if ($6_1 >>> 0 > $5_1 >>> 0) {
              if (HEAP32[784696] == ($3_1 | 0)) {
               break block10
              }
              if (($3_1 | 0) != HEAP32[784695]) {
               $9_1 = HEAP32[$3_1 + 4 >> 2];
               if ($9_1 & 2) {
                break block7
               }
               $9_1 = $9_1 & -8;
               $5_1 = $5_1 + $9_1 | 0;
               if ($6_1 >>> 0 > $5_1 >>> 0) {
                break block7
               }
               $73($3_1, $9_1);
               $3_1 = $5_1 - $6_1 | 0;
               if ($3_1 >>> 0 >= 16) {
                HEAP32[$8_1 >> 2] = HEAP32[$8_1 >> 2] & 1 | $6_1 | 2;
                $6_1 = $4_1 + $6_1 | 0;
                HEAP32[$6_1 + 4 >> 2] = $3_1 | 3;
                $5_1 = $4_1 + $5_1 | 0;
                HEAP32[$5_1 + 4 >> 2] = HEAP32[$5_1 + 4 >> 2] | 1;
                $74($6_1, $3_1);
                break block13;
               }
               HEAP32[$8_1 >> 2] = HEAP32[$8_1 >> 2] & 1 | $5_1 | 2;
               $6_1 = $4_1 + $5_1 | 0;
               HEAP32[$6_1 + 4 >> 2] = HEAP32[$6_1 + 4 >> 2] | 1;
               break block13;
              }
              $5_1 = $5_1 + HEAP32[784693] | 0;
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
              HEAP32[784695] = $6_1;
              HEAP32[784693] = $3_1;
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
             $74($6_1, $5_1);
             break block13;
            }
            $5_1 = $5_1 + HEAP32[784694] | 0;
            if ($6_1 >>> 0 < $5_1 >>> 0) {
             break block16
            }
            break block7;
           }
           $6_1 = $58($1_1);
           if ($6_1) {
            break block8
           }
           break block17;
          }
          $54(1052144, 1052192);
          wasm2js_trap();
         }
         $54(1052208, 1052256);
         wasm2js_trap();
        }
        HEAP32[$8_1 >> 2] = $9_1 & 1 | $6_1 | 2;
        $3_1 = $4_1 + $6_1 | 0;
        $6_1 = $5_1 - $6_1 | 0;
        HEAP32[$3_1 + 4 >> 2] = $6_1 | 1;
        HEAP32[784694] = $6_1;
        HEAP32[784696] = $3_1;
       }
       if (!$4_1) {
        break block7
       }
       $6_1 = $7_1;
       break block8;
      }
      $6_1 = $58($1_1);
      if (!$6_1) {
       break block17
      }
      $5_1 = HEAP32[$8_1 >> 2];
      $5_1 = ($5_1 & 3 ? -4 : -8) + ($5_1 & -8) | 0;
      $5_1 = $1_1 >>> 0 < $5_1 >>> 0 ? $1_1 : $5_1;
      if ($5_1) {
       wasm2js_memory_copy($6_1, $7_1, $5_1)
      }
      $3_1 = $7_1;
      $4_1 = $3_1 - 8 | 0;
      $8_1 = HEAP32[$3_1 - 4 >> 2];
      $3_1 = $8_1 & -8;
      $7_1 = $4_1 + $3_1 | 0;
      __inlined_func$65$92 : {
       block : {
        if ($8_1 & 1) {
         break block
        }
        if (!($8_1 & 2)) {
         break __inlined_func$65$92
        }
        $8_1 = HEAP32[$4_1 >> 2];
        $3_1 = $3_1 + $8_1 | 0;
        $4_1 = $4_1 - $8_1 | 0;
        if (($4_1 | 0) == HEAP32[784695]) {
         if ((HEAP32[$7_1 + 4 >> 2] & 3) != 3) {
          break block
         }
         HEAP32[784693] = $3_1;
         HEAP32[$7_1 + 4 >> 2] = HEAP32[$7_1 + 4 >> 2] & -2;
         HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
         HEAP32[$7_1 >> 2] = $3_1;
         break __inlined_func$65$92;
        }
        $73($4_1, $8_1);
       }
       block9 : {
        block112 : {
         block83 : {
          block74 : {
           block55 : {
            block4 : {
             $8_1 = HEAP32[$7_1 + 4 >> 2];
             block6 : {
              if (!($8_1 & 2)) {
               if (HEAP32[784696] == ($7_1 | 0)) {
                break block4
               }
               if (HEAP32[784695] == ($7_1 | 0)) {
                break block55
               }
               $8_1 = $8_1 & -8;
               $73($7_1, $8_1);
               $3_1 = $3_1 + $8_1 | 0;
               HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
               HEAP32[$3_1 + $4_1 >> 2] = $3_1;
               if (HEAP32[784695] != ($4_1 | 0)) {
                break block6
               }
               HEAP32[784693] = $3_1;
               break __inlined_func$65$92;
              }
              HEAP32[$7_1 + 4 >> 2] = $8_1 & -2;
              HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
              HEAP32[$3_1 + $4_1 >> 2] = $3_1;
             }
             if ($3_1 >>> 0 < 256) {
              break block74
             }
             $7_1 = 31;
             if ($3_1 >>> 0 < 16777216) {
              break block83
             }
             break block9;
            }
            HEAP32[784696] = $4_1;
            $3_1 = $3_1 + HEAP32[784694] | 0;
            HEAP32[784694] = $3_1;
            HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
            if (($4_1 | 0) == HEAP32[784695]) {
             HEAP32[784693] = 0;
             HEAP32[784695] = 0;
            }
            $8_1 = HEAP32[784699];
            if ($8_1 >>> 0 >= $3_1 >>> 0) {
             break __inlined_func$65$92
            }
            $3_1 = HEAP32[784696];
            if (!$3_1) {
             break __inlined_func$65$92
            }
            $5_1 = HEAP32[784694];
            if ($5_1 >>> 0 < 41) {
             break block112
            }
            $4_1 = 3138484;
            while (1) {
             $7_1 = HEAP32[$4_1 >> 2];
             if ($7_1 >>> 0 <= $3_1 >>> 0 & HEAP32[$4_1 + 4 >> 2] + $7_1 >>> 0 > $3_1 >>> 0) {
              break block112
             }
             $4_1 = HEAP32[$4_1 + 8 >> 2];
             continue;
            };
           }
           HEAP32[784695] = $4_1;
           $3_1 = $3_1 + HEAP32[784693] | 0;
           HEAP32[784693] = $3_1;
           HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
           HEAP32[$3_1 + $4_1 >> 2] = $3_1;
           break __inlined_func$65$92;
          }
          $7_1 = HEAP32[784691];
          $8_1 = 1 << ($3_1 >>> 3);
          block14 : {
           if (!($7_1 & $8_1)) {
            HEAP32[784691] = $7_1 | $8_1;
            $3_1 = ($3_1 & 248) + 3138500 | 0;
            $7_1 = $3_1;
            break block14;
           }
           $3_1 = $3_1 & 248;
           $7_1 = $3_1 + 3138500 | 0;
           $3_1 = HEAP32[$3_1 + 3138508 >> 2];
          }
          HEAP32[$7_1 + 8 >> 2] = $4_1;
          HEAP32[$3_1 + 12 >> 2] = $4_1;
          HEAP32[$4_1 + 12 >> 2] = $7_1;
          HEAP32[$4_1 + 8 >> 2] = $3_1;
          break __inlined_func$65$92;
         }
         $7_1 = Math_clz32($3_1 >>> 8 | 0);
         $7_1 = ($3_1 >>> 38 - $7_1 & 1 | $7_1 << 1) ^ 62;
         break block9;
        }
        $3_1 = HEAP32[784623];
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
         $7_1 = $4_1 >>> 0 <= 4095 ? 4095 : $4_1;
        } else {
         $7_1 = 4095
        }
        HEAP32[784701] = $7_1;
        if ($5_1 >>> 0 <= $8_1 >>> 0) {
         break __inlined_func$65$92
        }
        HEAP32[784699] = -1;
        break __inlined_func$65$92;
       }
       HEAP32[$4_1 + 16 >> 2] = 0;
       HEAP32[$4_1 + 20 >> 2] = 0;
       HEAP32[$4_1 + 28 >> 2] = $7_1;
       $8_1 = ($7_1 << 2) + 3138356 | 0;
       $5_1 = 1 << $7_1;
       block18 : {
        if (!($5_1 & HEAP32[784692])) {
         HEAP32[$8_1 >> 2] = $4_1;
         HEAP32[$4_1 + 24 >> 2] = $8_1;
         HEAP32[$4_1 + 12 >> 2] = $4_1;
         HEAP32[$4_1 + 8 >> 2] = $4_1;
         HEAP32[784692] = $5_1 | HEAP32[784692];
         break block18;
        }
        block21 : {
         $5_1 = HEAP32[$8_1 >> 2];
         block20 : {
          if ((HEAP32[$5_1 + 4 >> 2] & -8) == ($3_1 | 0)) {
           $7_1 = $5_1;
           break block20;
          }
          $8_1 = $3_1 << (($7_1 | 0) != 31 ? 25 - ($7_1 >>> 1 | 0) | 0 : 0);
          while (1) {
           $9_1 = ($8_1 >>> 29 & 4) + $5_1 | 0;
           $7_1 = HEAP32[$9_1 + 16 >> 2];
           if (!$7_1) {
            break block21
           }
           $8_1 = $8_1 << 1;
           $5_1 = $7_1;
           if (($3_1 | 0) != (HEAP32[$5_1 + 4 >> 2] & -8)) {
            continue
           }
           break;
          };
         }
         $3_1 = HEAP32[$7_1 + 8 >> 2];
         HEAP32[$3_1 + 12 >> 2] = $4_1;
         HEAP32[$7_1 + 8 >> 2] = $4_1;
         HEAP32[$4_1 + 24 >> 2] = 0;
         HEAP32[$4_1 + 12 >> 2] = $7_1;
         HEAP32[$4_1 + 8 >> 2] = $3_1;
         break block18;
        }
        HEAP32[$9_1 + 16 >> 2] = $4_1;
        HEAP32[$4_1 + 24 >> 2] = $5_1;
        HEAP32[$4_1 + 12 >> 2] = $4_1;
        HEAP32[$4_1 + 8 >> 2] = $4_1;
       }
       $4_1 = HEAP32[784701] - 1 | 0;
       HEAP32[784701] = $4_1;
       if ($4_1) {
        break __inlined_func$65$92
       }
       $3_1 = HEAP32[784623];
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
        $7_1 = $4_1 >>> 0 <= 4095 ? 4095 : $4_1;
       } else {
        $7_1 = 4095
       }
       HEAP32[784701] = $7_1;
      }
     }
     HEAP32[$11_1 + 4 >> 2] = $6_1;
     $6_1 = 0;
     break block19;
    }
    HEAP32[$11_1 + 4 >> 2] = 1;
    $6_1 = 1;
   }
   $7_1 = 8;
  }
  HEAP32[$7_1 + $11_1 >> 2] = $1_1;
  HEAP32[$11_1 >> 2] = $6_1;
  if (HEAP32[$10_1 + 4 >> 2] == 1) {
   $44(HEAP32[$10_1 + 8 >> 2], HEAP32[$10_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$10_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $10_1 + 16 | 0;
 }
 
 function $72($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $1_1 = 0;
  $2_1 = HEAP32[$1_1 + 1052136 >> 2];
  $1_1 = HEAP32[$1_1 + 1052140 >> 2];
  HEAP32[$0_1 + 8 >> 2] = $2_1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = 0;
  $2_1 = HEAP32[$1_1 + 1052128 >> 2];
  $1_1 = HEAP32[$1_1 + 1052132 >> 2];
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $73($0_1, $1_1) {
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
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 3138356 | 0;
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
     (wasm2js_i32$0 = 3138764, wasm2js_i32$1 = HEAP32[784691] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
  (wasm2js_i32$0 = 3138768, wasm2js_i32$1 = HEAP32[784692] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $74($0_1, $1_1) {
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
       if (($0_1 | 0) == HEAP32[784695]) {
        if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
         break block
        }
        HEAP32[784693] = $1_1;
        HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
        HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
        HEAP32[$2_1 >> 2] = $1_1;
        return;
       }
       $73($0_1, $3_1);
      }
      block4 : {
       $3_1 = HEAP32[$2_1 + 4 >> 2];
       block6 : {
        if (!($3_1 & 2)) {
         if (HEAP32[784696] == ($2_1 | 0)) {
          break block4
         }
         if (HEAP32[784695] == ($2_1 | 0)) {
          break block5
         }
         $3_1 = $3_1 & -8;
         $73($2_1, $3_1);
         $1_1 = $1_1 + $3_1 | 0;
         HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $1_1;
         if (HEAP32[784695] != ($0_1 | 0)) {
          break block6
         }
         HEAP32[784693] = $1_1;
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
       $2_1 = HEAP32[784691];
       $3_1 = 1 << ($1_1 >>> 3);
       block11 : {
        if (!($2_1 & $3_1)) {
         HEAP32[784691] = $2_1 | $3_1;
         $1_1 = ($1_1 & 248) + 3138500 | 0;
         $2_1 = $1_1;
         break block11;
        }
        $1_1 = $1_1 & 248;
        $2_1 = $1_1 + 3138500 | 0;
        $1_1 = HEAP32[$1_1 + 3138508 >> 2];
       }
       HEAP32[$2_1 + 8 >> 2] = $0_1;
       HEAP32[$1_1 + 12 >> 2] = $0_1;
       HEAP32[$0_1 + 12 >> 2] = $2_1;
       HEAP32[$0_1 + 8 >> 2] = $1_1;
       return;
      }
      HEAP32[784696] = $0_1;
      $1_1 = $1_1 + HEAP32[784694] | 0;
      HEAP32[784694] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      if (HEAP32[784695] != ($0_1 | 0)) {
       break block1
      }
      HEAP32[784693] = 0;
      HEAP32[784695] = 0;
     }
     return;
    }
    HEAP32[784695] = $0_1;
    $1_1 = $1_1 + HEAP32[784693] | 0;
    HEAP32[784693] = $1_1;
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
  $3_1 = ($2_1 << 2) + 3138356 | 0;
  $4_1 = 1 << $2_1;
  if (!($4_1 & HEAP32[784692])) {
   HEAP32[$3_1 >> 2] = $0_1;
   HEAP32[$0_1 + 24 >> 2] = $3_1;
   HEAP32[$0_1 + 12 >> 2] = $0_1;
   HEAP32[$0_1 + 8 >> 2] = $0_1;
   HEAP32[784692] = $4_1 | HEAP32[784692];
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
 
 function $75($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block2 : {
   block1 : {
    if ($2_1 >>> 0 > HEAP32[$0_1 >> 2] - $3_1 >>> 0) {
     $69($0_1, $3_1, $2_1);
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
 
 function $76($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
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
   $69($0_1, $5_1, $3_1)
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
    $7_1 = $1_1 >>> 12 | 0;
    $4_1 = $4_1 & 63 | -128;
    if ($1_1 >>> 0 <= 65535) {
     HEAP8[$2_1 + 2 | 0] = $6_1;
     HEAP8[$2_1 + 1 | 0] = $4_1;
     HEAP8[$2_1 | 0] = $7_1 | 224;
     break block6;
    }
    HEAP8[$2_1 + 3 | 0] = $6_1;
    HEAP8[$2_1 + 2 | 0] = $4_1;
    HEAP8[$2_1 + 1 | 0] = $7_1 & 63 | -128;
    HEAP8[$2_1 | 0] = $1_1 >>> 18 | -16;
    break block6;
   }
   HEAP8[$2_1 | 0] = $1_1;
  }
  HEAP32[$0_1 + 8 >> 2] = $5_1 + $3_1;
  return 0;
 }
 
 function $77($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $51($0_1, 1052032, $1_1, $2_1) | 0;
 }
 
 function $78($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $79($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $58(8);
  if (!$1_1) {
   $45(4, 8);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1052316;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $80($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1052316;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $81($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $2_1;
 }
 
 function $82($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = 31;
  HEAP32[$0_1 + 16 >> 2] = 0;
  HEAP32[$0_1 + 20 >> 2] = 0;
  if ($1_1 >>> 0 < 16777216) {
   $2_1 = Math_clz32($1_1 >>> 8 | 0);
   $2_1 = ($1_1 >>> 38 - $2_1 & 1 | $2_1 << 1) ^ 62;
  }
  HEAP32[$0_1 + 28 >> 2] = $2_1;
  $3_1 = ($2_1 << 2) + 3138356 | 0;
  $4_1 = 1 << $2_1;
  if (!($4_1 & HEAP32[784692])) {
   HEAP32[$3_1 >> 2] = $0_1;
   HEAP32[$0_1 + 24 >> 2] = $3_1;
   HEAP32[$0_1 + 12 >> 2] = $0_1;
   HEAP32[$0_1 + 8 >> 2] = $0_1;
   HEAP32[784692] = $4_1 | HEAP32[784692];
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
 
 function $85($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0;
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
         $16_1 = HEAP32[263139];
         $3_1 = $1_1 != 0.0 ? 3 : $5_1 ? 2 : 1;
         $12_1 = $3_1 - 1 | 0;
         $8_1 = $16_1 + $12_1 | 0;
         $5_1 = ($6_1 >>> 20 | 0) - 1046 | 0;
         $6_1 = ($5_1 - 3 | 0) / 24 | 0;
         $18 = ($6_1 | 0) > 0 ? $6_1 : 0;
         $6_1 = $18 - $12_1 | 0;
         $10_1 = (($18 << 2) - ($3_1 << 2) | 0) + 1052572 | 0;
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
         $23_1 = $11_1 >>> 0 > 2046;
         $24_1 = $11_1 >>> 0 < 4294965305;
         $25_1 = ($11_1 | 0) < -1022;
         $26_1 = ($11_1 | 0) > 1023;
         wasm2js_scratch_store_i32(0, 0);
         $28_1 = $23_1 ? ($11_1 >>> 0 >= 3069 ? 3069 : $11_1) - 2046 | 0 : $19_1 - 1047 | 0;
         $29_1 = $24_1 ? ($11_1 >>> 0 <= 4294964336 ? -2960 : $11_1) + 1938 | 0 : $19_1 + 945 | 0;
         wasm2js_scratch_store_i32(1, ($26_1 ? $28_1 : $25_1 ? $29_1 : $11_1) + 1023 << 20);
         $7_1 = ($26_1 ? ($23_1 ? Infinity : 8988465674311579538646525.0e283) : $25_1 ? ($24_1 ? 0.0 : 2.004168360008973e-292) : 1.0) * +wasm2js_scratch_load_f64();
         $32_1 = ($2_1 + ($16_1 << 2) | 0) + 476 | 0;
         $33_1 = 47 - $19_1 & 31;
         $30_1 = 48 - $19_1 & 31;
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
            $1_1 = $8_1 ? $1_1 : $1_1 - $7_1;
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
             HEAPF64[($8_1 << 3) + $2_1 >> 3] = HEAP32[($10_1 + $18 << 2) + 1052568 >> 2];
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
            $22 = $3_1 & 1;
            $6_1 = $3_1 & -2;
            $1_1 = 0.0;
            $3_1 = 0;
            $12_1 = 0;
            while (1) {
             $13 = $3_1 + $8_1 | 0;
             $1_1 = $1_1 + HEAPF64[$3_1 + 1052832 >> 3] * HEAPF64[$13 >> 3] + HEAPF64[$3_1 + 1052840 >> 3] * HEAPF64[$13 + 8 >> 3];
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
           $1_1 = $1_1 + HEAPF64[($12_1 << 3) + 1052832 >> 3] * HEAPF64[($2_1 + 320 | 0) + ($12_1 + $10_1 << 3) >> 3];
          }
          HEAPF64[($2_1 + 160 | 0) + ($18 << 3) >> 3] = $1_1;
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
        $7_1 = $1_1 - $9_1;
        wasm2js_scratch_store_f64(+$7_1);
        $15_1 = wasm2js_scratch_load_i32(1) | 0;
        wasm2js_scratch_load_i32(0) | 0;
        $6_1 = $6_1 >>> 20 | 0;
        block6 : {
         if (($6_1 - ($15_1 >>> 20 & 2047) | 0) < 17) {
          break block6
         }
         $9_1 = $1_1;
         $7_1 = $4_1 * 6.077100506303966e-11;
         $1_1 = $1_1 - $7_1;
         $9_1 = $4_1 * 2.0222662487959506e-21 - ($9_1 - $1_1 - $7_1);
         $7_1 = $1_1 - $9_1;
         wasm2js_scratch_store_f64(+$7_1);
         $5_1 = wasm2js_scratch_load_i32(1) | 0;
         wasm2js_scratch_load_i32(0) | 0;
         if (($6_1 - ($5_1 >>> 20 & 2047) | 0) < 50) {
          break block6
         }
         $9_1 = $1_1;
         $7_1 = $4_1 * 2.0222662487111665e-21;
         $1_1 = $1_1 - $7_1;
         $9_1 = $4_1 * 8.4784276603689e-32 - ($9_1 - $1_1 - $7_1);
         $7_1 = $1_1 - $9_1;
        }
        HEAPF64[$0_1 >> 3] = $7_1;
        HEAP32[$0_1 + 8 >> 2] = ~~$4_1;
        HEAPF64[$0_1 + 16 >> 3] = $1_1 - $7_1 - $9_1;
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
       $7_1 = $1_1 - $9_1;
       wasm2js_scratch_store_f64(+$7_1);
       $3_1 = wasm2js_scratch_load_i32(1) | 0;
       wasm2js_scratch_load_i32(0) | 0;
       block10 : {
        if (($3_1 & 2146435072) >>> 0 > 1058013183) {
         break block10
        }
        $9_1 = $1_1;
        $7_1 = $4_1 * 6.077100506303966e-11;
        $1_1 = $1_1 - $7_1;
        $9_1 = $4_1 * 2.0222662487959506e-21 - ($9_1 - $1_1 - $7_1);
        $7_1 = $1_1 - $9_1;
        wasm2js_scratch_store_f64(+$7_1);
        $3_1 = wasm2js_scratch_load_i32(1) | 0;
        wasm2js_scratch_load_i32(0) | 0;
        $15_1 = $3_1 & 2130706432;
        if (!(($15_1 | 0) == 1023410175 | $15_1 >>> 0 < 1023410175)) {
         break block10
        }
        $9_1 = $1_1;
        $7_1 = $4_1 * 2.0222662487111665e-21;
        $1_1 = $1_1 - $7_1;
        $9_1 = $4_1 * 8.4784276603689e-32 - ($9_1 - $1_1 - $7_1);
        $7_1 = $1_1 - $9_1;
       }
       HEAPF64[$0_1 >> 3] = $7_1;
       HEAP32[$0_1 + 8 >> 2] = ~~$4_1;
       HEAPF64[$0_1 + 16 >> 3] = $1_1 - $7_1 - $9_1;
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
    $7_1 = $1_1 - $9_1;
    wasm2js_scratch_store_f64(+$7_1);
    $3_1 = wasm2js_scratch_load_i32(1) | 0;
    wasm2js_scratch_load_i32(0) | 0;
    $6_1 = $6_1 >>> 20 | 0;
    block195 : {
     if (($6_1 - ($3_1 >>> 20 & 2047) | 0) < 17) {
      break block195
     }
     $9_1 = $1_1;
     $7_1 = $4_1 * 6.077100506303966e-11;
     $1_1 = $1_1 - $7_1;
     $9_1 = $4_1 * 2.0222662487959506e-21 - ($9_1 - $1_1 - $7_1);
     $7_1 = $1_1 - $9_1;
     wasm2js_scratch_store_f64(+$7_1);
     $15_1 = wasm2js_scratch_load_i32(1) | 0;
     wasm2js_scratch_load_i32(0) | 0;
     if (($6_1 - ($15_1 >>> 20 & 2047) | 0) < 50) {
      break block195
     }
     $9_1 = $1_1;
     $7_1 = $4_1 * 2.0222662487111665e-21;
     $1_1 = $1_1 - $7_1;
     $9_1 = $4_1 * 8.4784276603689e-32 - ($9_1 - $1_1 - $7_1);
     $7_1 = $1_1 - $9_1;
    }
    HEAPF64[$0_1 >> 3] = $7_1;
    HEAP32[$0_1 + 8 >> 2] = ~~$4_1;
    HEAPF64[$0_1 + 16 >> 3] = $1_1 - $7_1 - $9_1;
    break block5;
   }
   $4_1 = $1_1 * .6366197723675814 + 6755399441055744.0 + -6755399441055744.0;
   $1_1 = $1_1 + $4_1 * -1.5707963267341256;
   $9_1 = $4_1 * 6.077100506506192e-11;
   $7_1 = $1_1 - $9_1;
   wasm2js_scratch_store_f64(+$7_1);
   $5_1 = wasm2js_scratch_load_i32(1) | 0;
   wasm2js_scratch_load_i32(0) | 0;
   block21 : {
    if (($5_1 & 2146435072) >>> 0 > 1058013183) {
     break block21
    }
    $9_1 = $1_1;
    $7_1 = $4_1 * 6.077100506303966e-11;
    $1_1 = $1_1 - $7_1;
    $9_1 = $4_1 * 2.0222662487959506e-21 - ($9_1 - $1_1 - $7_1);
    $7_1 = $1_1 - $9_1;
    wasm2js_scratch_store_f64(+$7_1);
    $5_1 = wasm2js_scratch_load_i32(1) | 0;
    wasm2js_scratch_load_i32(0) | 0;
    $3_1 = $5_1 & 2130706432;
    if (!(($3_1 | 0) == 1023410175 | $3_1 >>> 0 < 1023410175)) {
     break block21
    }
    $9_1 = $1_1;
    $7_1 = $4_1 * 2.0222662487111665e-21;
    $1_1 = $1_1 - $7_1;
    $9_1 = $4_1 * 8.4784276603689e-32 - ($9_1 - $1_1 - $7_1);
    $7_1 = $1_1 - $9_1;
   }
   HEAPF64[$0_1 >> 3] = $7_1;
   HEAP32[$0_1 + 8 >> 2] = ~~$4_1;
   HEAPF64[$0_1 + 16 >> 3] = $1_1 - $7_1 - $9_1;
  }
  global$0 = $14_1 + 48 | 0;
 }
 
 function $86($0_1) {
  var $1_1 = 0.0, $2_1 = 0.0, $3_1 = 0.0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7_1 = 0.0, $8_1 = 0, $9_1 = 0;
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
         $85($5_1 + 8 | 0, $0_1);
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
     $7_1 = 1.0 - $2_1;
     $2_1 = 1.0 - $7_1 - $2_1;
     $6_1 = $2_1;
     $2_1 = $0_1 * $0_1;
     $1_1 = $7_1 + ($6_1 + ($0_1 * ($0_1 * ($0_1 * ($0_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $2_1 * $2_1 * ($0_1 * ($0_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) - $1_1 * $3_1));
     break block7;
    }
    $2_1 = $1_1 * $0_1;
    $1_1 = -($1_1 - ($2_1 * .16666666666666632 + ($0_1 * ($3_1 * .5 - $2_1 * ($0_1 * ($0_1 * $0_1) * ($0_1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($0_1 * ($0_1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249))) - $3_1)));
    break block7;
   }
   $2_1 = $0_1 * .5;
   $7_1 = 1.0 - $2_1;
   $2_1 = 1.0 - $7_1 - $2_1;
   $6_1 = $2_1;
   $2_1 = $0_1 * $0_1;
   $1_1 = -($7_1 + ($6_1 + ($0_1 * ($0_1 * ($0_1 * ($0_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $2_1 * $2_1 * ($0_1 * ($0_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) - $1_1 * $3_1)));
  }
  global$0 = $5_1 + 32 | 0;
  return $1_1;
 }
 
 function $87($0_1) {
  var $1_1 = 0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0.0;
  $7_1 = global$0 - 16 | 0;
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
          HEAPF32[$7_1 + 4 >> 2] = -1.401298464324817e-45 / $0_1;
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
        $1_1 = ~~($0_1 * 1.4426950408889634 + HEAPF64[($4_1 << 3) + 1052896 >> 3]);
        break block9;
       }
       return $0_1 * 8988465674311579538646525.0e283;
      }
      HEAPF64[$7_1 + 8 >> 3] = $0_1 + 8988465674311579538646525.0e283;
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
 
 function $89($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0, $13 = 0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0, $17_1 = 0.0, $18 = 0.0, $19_1 = 0.0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0, wasm2js_i32$2 = 0;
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
   $7_1 = wasm2js_scratch_load_i32(0) | 0;
   if (!($7_1 | ($5_1 | 0) != 1072693248)) {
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
           if ($7_1) {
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
          if (!($7_1 | $13 - 1072693248)) {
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
     if ($7_1) {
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
      $7_1 = $13 >>> 0 < 1048576;
      $5_1 = (wasm2js_i32$0 = $5_1, wasm2js_i32$1 = wasm2js_scratch_load_i32(0) | 0, wasm2js_i32$2 = $7_1, wasm2js_i32$2 ? wasm2js_i32$0 : wasm2js_i32$1);
      $12_1 = $7_1 ? $10_1 : $13;
      $8_1 = $12_1 & 1048575;
      $4_1 = $8_1 | 1072693248;
      $12_1 = ($12_1 >> 20) + ($7_1 ? -1076 : -1023) | 0;
      $7_1 = 0;
      block25 : {
       if ($8_1 >>> 0 < 235663) {
        break block25
       }
       if ($8_1 >>> 0 < 767610) {
        $7_1 = 1;
        break block25;
       }
       $4_1 = $8_1 | 1071644672;
       $12_1 = $12_1 + 1 | 0;
      }
      $8_1 = $7_1 << 3;
      $19_1 = HEAPF64[$8_1 + 1052928 >> 3];
      $0_1 = HEAPF64[$8_1 + 1052912 >> 3];
      wasm2js_scratch_store_i32(0, $5_1 | 0);
      wasm2js_scratch_store_i32(1, $4_1 | 0);
      $11_1 = +wasm2js_scratch_load_f64();
      $2_1 = 1.0 / ($0_1 + $11_1);
      $15_1 = $2_1;
      wasm2js_scratch_store_i32(0, 0);
      wasm2js_scratch_store_i32(1, (($7_1 << 18) + ($4_1 >>> 1 | 0) | 0) + 537395200 | 0);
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
      $6_1 = HEAPF64[$8_1 + 1052944 >> 3];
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
    $7_1 = wasm2js_scratch_load_i32(0) | 0;
    block35 : {
     block36 : {
      $4_1 = $3_1;
      if (($4_1 | 0) <= 1083179007) {
       if (($4_1 & 2147482624) >>> 0 <= 1083231231) {
        break block35
       }
       if ($7_1 | $4_1 + 1064252416) {
        break block36
       }
       if (!($0_1 - $2_1 >= $1_1)) {
        break block35
       }
       return $14_1 * 1.0e-300 * 1.0e-300;
      }
      if ($7_1 | $4_1 - 1083179008) {
       return $14_1 * 1.e+300 * 1.e+300
      }
      if (!($1_1 + 8.008566259537294e-17 > $0_1 - $2_1)) {
       break block35
      }
      return $14_1 * 1.e+300 * 1.e+300;
     }
     return $14_1 * 1.0e-300 * 1.0e-300;
    }
    $7_1 = 0;
    if (($4_1 & 2147483647) >>> 0 > 1071644672) {
     $4_1 = $4_1 + (1048576 >>> ($4_1 >>> 20 | 0) + 2 | 0) | 0;
     $8_1 = $4_1 >>> 20 | 0;
     $7_1 = ($4_1 & 1048575 | 1048576) >>> 19 - $8_1 | 0;
     $7_1 = ($3_1 | 0) < 0 ? 0 - $7_1 | 0 : $7_1;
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
    $4_1 = ($7_1 << 20) + $5_1 | 0;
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
        $3_1 = $7_1;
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
 
 function $90($0_1) {
  var $1_1 = 0.0, $2_1 = 0, $3_1 = 0.0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0.0, $7_1 = 0.0, $8_1 = 0, $9_1 = 0;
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
         $85($4_1 + 8 | 0, $0_1);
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
       $7_1 = 1.0 - $3_1;
       $0_1 = -($7_1 + (1.0 - $7_1 - $3_1 + ($0_1 * ($0_1 * ($0_1 * ($0_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $6_1 * $6_1 * ($0_1 * ($0_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) - $1_1 * $5_1)));
       break block6;
      }
      $3_1 = $1_1 * $0_1;
      $0_1 = $1_1 - ($3_1 * .16666666666666632 + ($0_1 * ($5_1 * .5 - $3_1 * ($0_1 * $6_1 * ($0_1 * 1.58969099521155e-10 + -2.5050760253406863e-08) + ($0_1 * ($0_1 * 2.7557313707070068e-06 + -1.984126982985795e-04) + .00833333333332249))) - $5_1));
      break block6;
     }
     $3_1 = $0_1 * .5;
     $7_1 = 1.0 - $3_1;
     $0_1 = $7_1 + (1.0 - $7_1 - $3_1 + ($0_1 * ($0_1 * ($0_1 * ($0_1 * 2.480158728947673e-05 + -.001388888888887411) + .0416666666666666) + $6_1 * $6_1 * ($0_1 * ($0_1 * -1.1359647557788195e-11 + 2.087572321298175e-09) + -2.7557314351390663e-07)) - $1_1 * $5_1));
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
 
 function $91($0_1) {
  var $1_1 = 0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0;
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
       $7_1 = $0_1 * ($0_1 * ($0_1 * ($0_1 * ($0_1 * ($0_1 * 3.479331075960212e-05 + 7.915349942898145e-04) + -.04005553450067941) + .20121253213486293) + -.3255658186224009) + .16666666666666666) / ($0_1 * ($0_1 * ($0_1 * ($0_1 * .07703815055590194 + -.6882839716054533) + 2.0209457602335057) + -2.403394911734414) + 1.0);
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
       $0_1 = .7853981633974483 - ($5_1 + $5_1) + (6.123233995736766e-17 - ($0_1 + $0_1) - ($2_1 + $2_1) * $7_1) + .7853981633974483;
       break block3;
      }
      if ($1_1 + -1048576 >>> 0 < 1044381696) {
       break block4
      }
      $2_1 = $0_1 * $0_1;
      return $0_1 + $0_1 * ($2_1 * ($2_1 * ($2_1 * ($2_1 * ($2_1 * ($2_1 * 3.479331075960212e-05 + 7.915349942898145e-04) + -.04005553450067941) + .20121253213486293) + -.3255658186224009) + .16666666666666666) / ($2_1 * ($2_1 * ($2_1 * ($2_1 * .07703815055590194 + -.6882839716054533) + 2.0209457602335057) + -2.403394911734414) + 1.0));
     }
     $0_1 = $2_1 + $2_1 * $7_1;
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
 
 function $92($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0.0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0.0, $9_1 = 0;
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
   $7_1 = $0_1 * $0_1;
   $3_1 = $7_1 * $7_1;
   $8_1 = $3_1 * ($3_1 * ($3_1 * ($3_1 * ($3_1 * -.036531572744216916 + -.058335701337905735) + -.0769187620504483) + -.11111110405462356) + -.19999999999876483);
   $3_1 = $7_1 * ($3_1 * ($3_1 * ($3_1 * ($3_1 * ($3_1 * .016285820115365782 + .049768779946159324) + .06661073137387531) + .09090887133436507) + .14285714272503466) + .3333333333333293);
   if ($2_1 >>> 0 >= 1071382528) {
    $2_1 = $1_1 << 3;
    $0_1 = HEAPF64[$2_1 + 1052960 >> 3] - ($0_1 * ($8_1 + $3_1) - HEAPF64[$2_1 + 1052992 >> 3] - $0_1);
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
 
 function $93($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0, $11_1 = 0;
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
      $7_1 = $3_1 >>> $4_1 | 0
     } else {
      $7_1 = ((1 << $4_1) - 1 & $3_1) << 32 - $4_1 | $5_1 >>> $4_1
     }
     if (!($2_1 | $7_1 - 1072693248)) {
      return $92($0_1)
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
     $10_1 = $7_1 >>> 30 & 2;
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
      $7_1 = $7_1 & 2147483647;
      if (!($11_1 | $7_1)) {
       break block6
      }
      block8 : {
       if (($7_1 | 0) == 2146435072) {
        if (($2_1 | 0) != 2146435072) {
         break block8
        }
        return HEAPF64[($3_1 << 3) + 1053024 >> 3];
       }
       if (($2_1 | 0) == 2146435072) {
        break block9
       }
       if ($2_1 >>> 0 > $7_1 + 67108864 >>> 0) {
        break block9
       }
       block11 : {
        if ($10_1) {
         $9_1 = 0.0;
         if ($7_1 >>> 0 > $2_1 + 67108864 >>> 0) {
          break block11
         }
        }
        $9_1 = $92(Math_abs($0_1 / $1_1));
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
      $1_1 = HEAPF64[($3_1 << 3) + 1053056 >> 3];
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
 
 function $94($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7_1 = 0, $8_1 = 0, $9_1 = 0.0, $10_1 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13 = 0.0;
  block1 : {
   block5 : {
    wasm2js_scratch_store_f64(+$0_1);
    $2_1 = wasm2js_scratch_load_i32(1) | 0;
    $7_1 = wasm2js_scratch_load_i32(0) | 0;
    $3_1 = $7_1;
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
      $5_1 = $7_1;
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
      if ($7_1) {
       break block3
      }
      return 0.0;
     }
     if ($0_1 == 0.0) {
      return -1.0 / ($0_1 * $0_1)
     }
     $2_1 = $7_1;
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
     $7_1 = wasm2js_scratch_load_i32(0) | 0;
     $1_1 = $7_1;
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
    wasm2js_scratch_store_i32(0, $1_1 | $7_1);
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
 var FUNCTION_TABLE = [null, $52, $49, $64, $75, $76, $77, $78, $79, $80, $81, $64, $66, $67, $68, $59, $60, $72];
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
  "cheat": $23, 
  "checksum": $24, 
  "checksum_at": $25, 
  "clear_events": $26, 
  "event_count": $27, 
  "events": $28, 
  "far_ptr": $29, 
  "floor_at": $30, 
  "inputs": $31, 
  "load": $32, 
  "near_ptr": $33, 
  "rocks_ptr": $34, 
  "save": $35, 
  "set_rocks": $36, 
  "size": $37, 
  "slot_ptr": $38, 
  "start": $39, 
  "step": $40, 
  "view": $42, 
  "water_at": $43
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
