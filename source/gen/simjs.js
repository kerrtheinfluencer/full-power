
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
  base64DecodeToExistingUint8Array(bufferView, 1048576, "IGluZGV4IG91dCBvZiBib3VuZHM6IHRoZSBsZW4gaXMgwBIgYnV0IHRoZSBpbmRleCBpcyDAAC91c3Ivc3JjL3J1c3RjLTEuOTcuMS9saWJyYXJ5L3N0ZC9zcmMvc3lzL3N5bmMvcndsb2NrL25vX3RocmVhZHMucnMAcnVzdC9zaW0ucnMAL3Vzci9zcmMvcnVzdGMtMS45Ny4xL2xpYnJhcnkvYWxsb2Mvc3JjL3Jhd192ZWMvbW9kLnJzAC9ydXN0L2RlcHMvZGxtYWxsb2MtMC4yLjEzL3NyYy9kbG1hbGxvYy5ycwAAAAB7ABAACwAAACkAAABXAQAAewAQAAsAAAAKAgAAmAEAAHsAEAALAAAATwAAAIUAAAB7ABAACwAAAEgAAACAAAAAewAQAAsAAABGAAAAwAAAAHsAEAALAAAASwAAAGM=");
  base64DecodeToExistingUint8Array(bufferView, 1048926, "V0AAAAAAAABkQAAAAAAAgG1A");
  base64DecodeToExistingUint8Array(bufferView, 1048968, "ewAQAAsAAAB7AAAAiAAAAHsAEAALAAAAlgAAAHAAAAB7ABAACwAAAKYAAACUAAAAewAQAAsAAACmAAAA8wAAAHsAEAALAAAApgAAACsBAAB7ABAACwAAAPwBAABPAAAAewAQAAsAAAC2AAAAUQAAAHsAEAALAAAAfQAAAOoAAAAAAAAAAEBvQAAAAAAAgG9AAAAAAACAbUAAAAAAAABwQAAAAAAAIHBAewAQAAsAAACIAQAAjAAAAHsAEAALAAAAiAEAANgAAAB7ABAACwAAAMsBAACBAAAAewAQAAsAAACSAAAAygAAAHsAEAALAAAAkgAAABwBAAB7ABAACwAAAOEBAAB7AAAAewAQAAsAAAB1AAAAOAAAAHsAEAALAAAAoAAAAHkAAAB7ABAACwAAAKAAAAAHAQAAewAQAAsAAACHAAAAKAAAAHsAEAALAAAAhwAAAI0AAAB7ABAACwAAAL8AAAA8AAAAewAQAAsAAAC/AAAAOAEAAHsAEAALAAAApQAAAIMAAAB7ABAACwAAAKUAAACwAAAAewAQAAsAAACxAQAAWgAAAHsAEAALAAAA7wAAAF8AAAB7ABAACwAAAGoAAABKAAAAewAQAAsAAABqAAAAlAAAAHsAEAALAAAAFgIAADcBAAB7ABAACwAAABYCAADKAAAAewAQAAsAAAAWAgAAxQAAAHsAEAALAAAAFQIAACgBAAB7ABAACwAAABUCAACGAQAAewAQAAsAAABMAAAARAIAAHsAEAALAAAATAAAAH0CAAB7ABAACwAAAEwAAAAmAQAAewAQAAsAAABMAAAAyQEAAHsAEAALAAAATAAAAA0C");
  base64DecodeToExistingUint8Array(bufferView, 1049685, "QI9AAAAAAABAj0A=");
  base64DecodeToExistingUint8Array(bufferView, 1049709, "QI9A");
  base64DecodeToExistingUint8Array(bufferView, 1049838, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1049877, "OI9A");
  base64DecodeToExistingUint8Array(bufferView, 1049918, "TkAAAAAAAEBwQA==");
  base64DecodeToExistingUint8Array(bufferView, 1049981, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1050013, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1050078, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1050097, "AQAAAAAAAAAJAAM=");
  base64DecodeToExistingUint8Array(bufferView, 1050213, "QI9AAAAAAABAj0A=");
  base64DecodeToExistingUint8Array(bufferView, 1050237, "QI9A");
  base64DecodeToExistingUint8Array(bufferView, 1050366, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1050405, "OI9A");
  base64DecodeToExistingUint8Array(bufferView, 1050446, "TkAAAAAAAEBwQA==");
  base64DecodeToExistingUint8Array(bufferView, 1050509, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1050541, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1050606, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1050625, "AQAAAAAAAAAJAAM=");
  base64DecodeToExistingUint8Array(bufferView, 1052196, "AQ==");
  base64DecodeToExistingUint8Array(bufferView, 1052206, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1052222, "8D97FK5H4XrEPw==");
  base64DecodeToExistingUint8Array(bufferView, 1052248, "/////wEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQ==");
  base64DecodeToExistingUint8Array(bufferView, 1052478, "TsA=");
  base64DecodeToExistingUint8Array(bufferView, 1052493, "EI1A");
  base64DecodeToExistingUint8Array(bufferView, 1052509, "EfJA");
  base64DecodeToExistingUint8Array(bufferView, 1052766, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1052800, "Y2FwYWNpdHkgb3ZlcmZsb3cAAACHABAANgAAABwAAAAFAAAAMDAwMTAyMDMwNDA1MDYwNzA4MDkxMDExMTIxMzE0MTUxNjE3MTgxOTIwMjEyMjIzMjQyNTI2MjcyODI5MzAzMTMyMzMzNDM1MzYzNzM4Mzk0MDQxNDI0MzQ0NDU0NjQ3NDg0OTUwNTE1MjUzNTQ1NTU2NTc1ODU5NjA2MTYyNjM2NDY1NjY2NzY4Njk3MDcxNzI3Mzc0NzU3Njc3Nzg3OTgwODE4MjgzODQ4NTg2ODc4ODg5OTA5MTkyOTM5NDk1OTY5Nzk4OTlhdHRlbXB0IHRvIGNhbGN1bGF0ZSB0aGUgcmVtYWluZGVyIHdpdGggYSBkaXZpc29yIG9mIHplcm8AAAADAAAADAAAAAQAAAAEAAAABQAAAAYAAAAAAAAACAAAAAQAAAAHAAAACAAAAAkAAAAKAAAACwAAABAAAAAEAAAADAAAAA0AAAAOAAAADwAAAFz26V/cAva58cFwbPJhwSQDMRnZpd2K6TVT7POjf38BYXNzZXJ0aW9uIGZhaWxlZDogcHNpemUgPj0gc2l6ZSArIG1pbl9vdmVyaGVhZAAAvgAQACoAAACxBAAACQAAAGFzc2VydGlvbiBmYWlsZWQ6IHBzaXplIDw9IHNpemUgKyBtYXhfb3ZlcmhlYWQAAL4AEAAqAAAAtwQAAA0AAAByd2xvY2sgb3ZlcmZsb3dlZCByZWFkIGxvY2tzNwAQAEMAAAAVAAAALAAAAAAAAAAIAAAABAAAABAAAAADAAAADAAAAAQAAAARAAAAcndsb2NrIGhhcyBub3QgYmVlbiBsb2NrZWQgZm9yIHJlYWRpbmcAADcAEABDAAAAPgAAAAkAAAAAAAAAmpmZmZmZuT+amZmZmZm5P4XrUbgehe+/16NwPQrX7z/Xo3A9Ctfvv8P1KFyPwsU/AAAAAAAALkAAAAAAAAAuQAAAAAAAADBAAAAAAAAAMUAAAAAAAAASQAAAAAAAABRAAAAAAAAAFkAAAAAAAAAWQAAAAAAAAC5AAAAAAAAAMUAAAAAAAAA0QAAAAAAAADhAzczMzMzM7D8AAAAAAADwP5qZmZmZmfE/MzMzMzMz8z8AAAB/AAAAgQAAgQAAAH8AAwAAAAQAAAAEAAAABgAAAIP5ogBETm4A/CkVANFXJwDdNPUAYtvAADyZlQBBkEMAY1H+ALveqwC3YcUAOm4kANJNQgBJBuAACeouAByS0QDrHf4AKbEcAOg+pwD1NYIARLsuAJzphAC0JnAAQX5fANaROQBTgzkAnPQ5AItfhAAo+b0A+B87AN7/lwAPmAUAES/vAApaiwBtH20Az342AAnLJwBGT7cAnmY/AC3qXwC6J3UA5evHAD178QD3OQcAklKKAPtr6gAfsV8ACF2NADADVgB7/EYA8KtrACC8zwA29JoA46kdAF5hkQAIG+YAhZllAKAUXwCNQGgAgNj/ACdzTQAGBjEAylYVAMmocwB74mAAa4zAAAAAAED7Ifk/AAAAAC1EdD4AAACAmEb4PAAAAGBRzHg7AAAAgIMb8DkAAABAICV6OAAAAIAiguM2AAAAAB3zaTUAAAAAAADgPwAAAAAAAOC/AAAAAAAA8D8AAAAAAAD4PwAAAAAAAAAABtDPQ+v9TD4=");
  base64DecodeToExistingUint8Array(bufferView, 1054067, "QAO44j9Pu2EFZ6zdPxgtRFT7Iek/m/aB0gtz7z8YLURU+yH5P+JlLyJ/K3o8B1wUMyamgTy9y/B6iAdwPAdcFDMmppE8GC1EVPsh6T8YLURU+yHpv9IhM3982QJA0iEzf3zZAsA=");
  base64DecodeToExistingUint8Array(bufferView, 1054183, "gBgtRFT7IQlAGC1EVPshCcA=");
  base64DecodeToExistingUint8Array(bufferView, 1054285, "QI9AAAAAAABAj0A=");
  base64DecodeToExistingUint8Array(bufferView, 1054309, "QI9A");
  base64DecodeToExistingUint8Array(bufferView, 1054438, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1054477, "OI9A");
  base64DecodeToExistingUint8Array(bufferView, 1054518, "TkAAAAAAAEBwQA==");
  base64DecodeToExistingUint8Array(bufferView, 1054581, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1054613, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1054678, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1054697, "AQAAAAAAAAAJAAM=");
  base64DecodeToExistingUint8Array(bufferView, 1054813, "QI9AAAAAAABAj0A=");
  base64DecodeToExistingUint8Array(bufferView, 1054837, "QI9A");
  base64DecodeToExistingUint8Array(bufferView, 1054966, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1055005, "OI9A");
  base64DecodeToExistingUint8Array(bufferView, 1055046, "TkAAAAAAAEBwQA==");
  base64DecodeToExistingUint8Array(bufferView, 1055109, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1055141, "wFhA");
  base64DecodeToExistingUint8Array(bufferView, 1055206, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1055225, "AQAAAAAAAAAJAAM=");
  base64DecodeToExistingUint8Array(bufferView, 1056796, "AQ==");
  base64DecodeToExistingUint8Array(bufferView, 1056806, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1056822, "8D97FK5H4XrEPw==");
  base64DecodeToExistingUint8Array(bufferView, 1056848, "/////wEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQ==");
  base64DecodeToExistingUint8Array(bufferView, 1057078, "TsA=");
  base64DecodeToExistingUint8Array(bufferView, 1057093, "EI1A");
  base64DecodeToExistingUint8Array(bufferView, 1057109, "EfJA");
  base64DecodeToExistingUint8Array(bufferView, 1057366, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057422, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057486, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057510, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057574, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057598, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057662, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057686, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057750, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057774, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057838, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057862, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057926, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1057950, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058014, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058038, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058102, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058126, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058190, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058214, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058278, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058302, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058366, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058390, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058454, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058478, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058542, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058566, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058630, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058654, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058718, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058742, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058806, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058830, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058894, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058918, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1058982, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059006, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059070, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059094, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059158, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059182, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059246, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059270, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059334, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059358, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059422, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059446, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059510, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059534, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059598, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059622, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059686, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059710, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059774, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059798, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059862, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059886, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059950, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1059974, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060038, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060062, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060126, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060150, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060214, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060238, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060302, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060326, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060390, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060414, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060478, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060502, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060566, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060590, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060654, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060678, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060742, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060766, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060830, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060854, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060918, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1060942, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061006, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061030, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061094, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061118, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061182, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061206, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061270, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061294, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061358, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061382, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061446, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061470, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061534, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061558, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061622, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061646, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061710, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061734, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061798, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061822, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061886, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061910, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061974, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1061998, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062062, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062086, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062150, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062174, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062238, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062262, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062326, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062350, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062414, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062438, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062502, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062526, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062590, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062614, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062678, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062702, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062766, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062790, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062854, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062878, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062942, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1062966, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063030, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063054, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063118, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063142, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063206, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063230, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063294, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063318, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063382, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063406, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063470, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063494, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063558, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063582, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063646, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063670, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063734, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063758, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063822, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063846, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063910, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063934, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1063998, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064022, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064086, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064110, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064174, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064198, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064262, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064286, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064350, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064374, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064438, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064462, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064526, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064550, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064614, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064638, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064702, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064726, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064790, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064814, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064878, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064902, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064966, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1064990, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065054, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065078, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065142, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065166, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065230, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065254, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065318, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065342, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065406, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065430, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065494, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065518, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065582, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065606, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065670, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065694, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065758, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065782, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065846, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065870, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065934, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1065958, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066022, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066046, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066110, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066134, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066198, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066222, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066286, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066310, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066374, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066398, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066462, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066486, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066550, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066574, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066638, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066662, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066726, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066750, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066814, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066838, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066902, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066926, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1066990, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067014, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067078, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067102, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067166, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067190, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067254, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067278, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067342, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067366, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067430, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067454, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067518, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067542, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067606, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067630, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067694, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067718, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067782, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067806, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067870, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067894, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067958, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1067982, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068046, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068070, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068134, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068158, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068222, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068246, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068310, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068334, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068398, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068422, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068486, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068510, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068574, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068598, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068662, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068686, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068750, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068774, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068838, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068862, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068926, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1068950, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069014, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069038, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069102, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069126, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069190, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069214, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069278, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069302, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069366, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069390, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069454, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069478, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069542, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069566, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069630, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069654, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069718, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069742, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069806, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069830, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069894, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069918, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1069982, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070006, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070070, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070094, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070158, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070182, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070246, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070270, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070334, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070358, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070422, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070446, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070510, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070534, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070598, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070622, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070686, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070710, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070774, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070798, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070862, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070886, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070950, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1070974, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071038, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071062, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071126, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071150, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071214, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071238, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071302, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071326, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071390, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071414, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071478, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071502, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071566, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071590, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071654, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071678, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071742, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071766, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071830, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071854, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071918, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1071942, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072006, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072030, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072094, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072118, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072182, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072206, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072270, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072294, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072358, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072382, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072446, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072470, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072534, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072558, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072622, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072646, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072710, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072734, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072798, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072822, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072886, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072910, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072974, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1072998, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073062, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073086, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073150, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073174, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073238, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073262, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073326, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073350, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073414, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073438, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073502, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073526, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073590, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073614, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073678, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073702, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073766, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073790, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073854, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073878, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073942, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1073966, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1074030, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1074054, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1074118, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1074142, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1074206, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1074230, "8D8=");
  base64DecodeToExistingUint8Array(bufferView, 1074294, "8D8=");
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

  function wasm2js_memory_fill(dest, value, size) {
    dest = dest >>> 0;
    size = size >>> 0;
    if (dest + size > bufferView.length) throw "trap: invalid memory.fill";
    bufferView.fill(value, dest, dest + size);
  }
      
  function wasm2js_scratch_store_f32(value) {
    f32ScratchView[2] = value;
  }
      
  function wasm2js_memory_copy(dest, source, size) {
    // TODO: traps on invalid things
    bufferView.copyWithin(dest, source, source + size);
  }
      
function asmFunc(imports) {
 var buffer = new ArrayBuffer(6225920);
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
  var $6_1 = 0.0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10 = 0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0;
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
     $13_1 = $4_1 > 4294967295.0 ? -1 : $7_1 ? $8_1 : 0;
     $7_1 = $9_1 + Math_imul($2_1, $13_1) | 0;
     if ($7_1 >>> 0 < $1_1 >>> 0) {
      $8_1 = $7_1 + 1 | 0;
      if ($1_1 >>> 0 <= $8_1 >>> 0) {
       break block5
      }
      $2_1 = $2_1 + $7_1 | 0;
      if ($1_1 >>> 0 <= $2_1 >>> 0) {
       break block6
      }
      $10 = $2_1 + 1 | 0;
      if ($1_1 >>> 0 > $10 >>> 0) {
       break block7
      }
      $1($10, $1_1, 1048812);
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
  $3_1 = $4_1 - +($13_1 >>> 0);
  $4_1 = $6_1 - +($9_1 >>> 0);
  $6_1 = 1.0 - $4_1;
  return (1.0 - $3_1) * ($6_1 * +HEAPF32[($7_1 << 2) + $0_1 >> 2] + $4_1 * +HEAPF32[($8_1 << 2) + $0_1 >> 2]) + $3_1 * ($6_1 * +HEAPF32[($2_1 << 2) + $0_1 >> 2] + $4_1 * +HEAPF32[($10 << 2) + $0_1 >> 2]);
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
  $82(1048576, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $2($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $2_1 = $0_1;
  $6_1 = HEAP32[$2_1 >> 2];
  $3_1 = $6_1;
  $5_1 = HEAP32[$2_1 + 4 >> 2];
  $2_1 = $3_1;
  $3_1 = 32;
  if (($3_1 & 63) >>> 0 >= 32) {
   $2_1 = $5_1 >>> $4_1 | 0
  } else {
   $2_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $2_1 >>> $4_1
  }
  $8_1 = Math_imul($2_1 ^ $6_1 ^ -2128831035, 16777619);
  $7_1 = $0_1;
  $6_1 = HEAP32[$7_1 + 8 >> 2];
  $2_1 = $6_1;
  $5_1 = HEAP32[$7_1 + 12 >> 2];
  $7_1 = $2_1;
  if (($3_1 & 63) >>> 0 >= 32) {
   $3_1 = $5_1 >>> $4_1 | 0
  } else {
   $3_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $7_1 >>> $4_1
  }
  $8_1 = Math_imul($3_1 ^ $6_1 ^ $8_1, 16777619);
  $2_1 = $0_1;
  $6_1 = HEAP32[$2_1 + 16 >> 2];
  $3_1 = $6_1;
  $5_1 = HEAP32[$2_1 + 20 >> 2];
  $2_1 = $3_1;
  $3_1 = 32;
  if (($3_1 & 63) >>> 0 >= 32) {
   $2_1 = $5_1 >>> $4_1 | 0
  } else {
   $2_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $2_1 >>> $4_1
  }
  $8_1 = Math_imul($2_1 ^ $6_1 ^ $8_1, 16777619);
  $7_1 = $0_1;
  $6_1 = HEAP32[$7_1 + 80 >> 2];
  $2_1 = $6_1;
  $5_1 = HEAP32[$7_1 + 84 >> 2];
  $7_1 = $2_1;
  if (($3_1 & 63) >>> 0 >= 32) {
   $3_1 = $5_1 >>> $4_1 | 0
  } else {
   $3_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $7_1 >>> $4_1
  }
  $8_1 = Math_imul($3_1 ^ $6_1 ^ $8_1, 16777619);
  $2_1 = $0_1;
  $6_1 = HEAP32[$2_1 + 88 >> 2];
  $3_1 = $6_1;
  $5_1 = HEAP32[$2_1 + 92 >> 2];
  $2_1 = $3_1;
  $3_1 = 32;
  if (($3_1 & 63) >>> 0 >= 32) {
   $2_1 = $5_1 >>> $4_1 | 0
  } else {
   $2_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $2_1 >>> $4_1
  }
  $8_1 = Math_imul($2_1 ^ $6_1 ^ $8_1, 16777619);
  $7_1 = $0_1;
  $6_1 = HEAP32[$7_1 + 64 >> 2];
  $2_1 = $6_1;
  $5_1 = HEAP32[$7_1 + 68 >> 2];
  $7_1 = $2_1;
  if (($3_1 & 63) >>> 0 >= 32) {
   $3_1 = $5_1 >>> $4_1 | 0
  } else {
   $3_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $7_1 >>> $4_1
  }
  $8_1 = Math_imul($3_1 ^ $6_1 ^ $8_1, 16777619);
  $2_1 = $0_1;
  $6_1 = HEAP32[$2_1 + 96 >> 2];
  $3_1 = $6_1;
  $5_1 = HEAP32[$2_1 + 100 >> 2];
  $2_1 = $3_1;
  $3_1 = 32;
  if (($3_1 & 63) >>> 0 >= 32) {
   $2_1 = $5_1 >>> $4_1 | 0
  } else {
   $2_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $2_1 >>> $4_1
  }
  $8_1 = Math_imul(HEAPU8[$0_1 + 488 | 0] ^ Math_imul($2_1 ^ $6_1 ^ $8_1, 16777619), 16777619);
  $7_1 = $0_1;
  $6_1 = HEAP32[$7_1 + 528 >> 2];
  $2_1 = $6_1;
  $5_1 = HEAP32[$7_1 + 532 >> 2];
  $7_1 = $2_1;
  if (($3_1 & 63) >>> 0 >= 32) {
   $3_1 = $5_1 >>> $4_1 | 0
  } else {
   $3_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $7_1 >>> $4_1
  }
  $8_1 = Math_imul($3_1 ^ $6_1 ^ $8_1, 16777619);
  $2_1 = $0_1;
  $6_1 = HEAP32[$2_1 + 536 >> 2];
  $3_1 = $6_1;
  $5_1 = HEAP32[$2_1 + 540 >> 2];
  $2_1 = $3_1;
  $3_1 = 32;
  if (($3_1 & 63) >>> 0 >= 32) {
   $2_1 = $5_1 >>> $4_1 | 0
  } else {
   $2_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $2_1 >>> $4_1
  }
  $8_1 = Math_imul($2_1 ^ $6_1 ^ $8_1, 16777619);
  $7_1 = $0_1;
  $6_1 = HEAP32[$7_1 + 544 >> 2];
  $2_1 = $6_1;
  $5_1 = HEAP32[$7_1 + 548 >> 2];
  $7_1 = $2_1;
  if (($3_1 & 63) >>> 0 >= 32) {
   $3_1 = $5_1 >>> $4_1 | 0
  } else {
   $3_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $7_1 >>> $4_1
  }
  $8_1 = Math_imul($3_1 ^ $6_1 ^ $8_1, 16777619);
  $2_1 = $0_1;
  $6_1 = HEAP32[$2_1 + 608 >> 2];
  $3_1 = $6_1;
  $5_1 = HEAP32[$2_1 + 612 >> 2];
  $2_1 = $3_1;
  $3_1 = 32;
  if (($3_1 & 63) >>> 0 >= 32) {
   $2_1 = $5_1 >>> $4_1 | 0
  } else {
   $2_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $2_1 >>> $4_1
  }
  $8_1 = Math_imul($2_1 ^ $6_1 ^ $8_1, 16777619);
  $7_1 = $0_1;
  $6_1 = HEAP32[$7_1 + 616 >> 2];
  $2_1 = $6_1;
  $5_1 = HEAP32[$7_1 + 620 >> 2];
  $7_1 = $2_1;
  if (($3_1 & 63) >>> 0 >= 32) {
   $3_1 = $5_1 >>> $4_1 | 0
  } else {
   $3_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $7_1 >>> $4_1
  }
  $8_1 = Math_imul($3_1 ^ $6_1 ^ $8_1, 16777619);
  $2_1 = $0_1;
  $6_1 = HEAP32[$2_1 + 592 >> 2];
  $3_1 = $6_1;
  $5_1 = HEAP32[$2_1 + 596 >> 2];
  $2_1 = $3_1;
  $3_1 = 32;
  if (($3_1 & 63) >>> 0 >= 32) {
   $2_1 = $5_1 >>> $4_1 | 0
  } else {
   $2_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $2_1 >>> $4_1
  }
  $8_1 = Math_imul($2_1 ^ $6_1 ^ $8_1, 16777619);
  $7_1 = $0_1;
  $6_1 = HEAP32[$7_1 + 624 >> 2];
  $2_1 = $6_1;
  $5_1 = HEAP32[$7_1 + 628 >> 2];
  $7_1 = $2_1;
  if (($3_1 & 63) >>> 0 >= 32) {
   $3_1 = $5_1 >>> $4_1 | 0
  } else {
   $3_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $7_1 >>> $4_1
  }
  $5_1 = Math_imul(HEAPU8[$0_1 + 1016 | 0] ^ Math_imul($3_1 ^ $6_1 ^ $8_1, 16777619), 16777619);
  $3_1 = 0;
  while (1) {
   $2_1 = $0_1 + $3_1 | 0;
   $5_1 = Math_imul(Math_imul(Math_imul(Math_imul(HEAPU8[$2_1 + 2652 | 0] ^ $5_1, 16777619) ^ HEAPU8[$2_1 + 2653 | 0], 16777619) ^ HEAPU8[$2_1 + 2654 | 0], 16777619) ^ HEAPU8[$2_1 + 2655 | 0], 16777619);
   $3_1 = $3_1 + 4 | 0;
   if (($3_1 | 0) != 192) {
    continue
   }
   break;
  };
  block1 : {
   $2_1 = HEAP32[$1_1 + 9856 >> 2];
   if ($2_1) {
    $3_1 = $2_1 >>> 0 > 176;
    while (1) {
     if ($3_1) {
      break block1
     }
     $5_1 = Math_imul(HEAP32[$1_1 + 36 >> 2] ^ Math_imul(HEAP32[$1_1 + 12 >> 2] ^ Math_imul($5_1 ^ HEAP32[$1_1 >> 2], 16777619), 16777619), 16777619);
     $1_1 = $1_1 + 56 | 0;
     $2_1 = $2_1 - 1 | 0;
     if ($2_1) {
      continue
     }
     break;
    };
   }
   return $5_1 ^ HEAP32[$0_1 + 2596 >> 2];
  }
  $1(176, 176, 1048828);
  wasm2js_trap();
 }
 
 function $3($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0.0;
  block2 : {
   $8_1 = HEAP32[287422];
   block1 : {
    if (!$8_1) {
     $2_1 = -1.0e9;
     break block1;
    }
    if ($8_1 >>> 0 > 176) {
     break block2
    }
    $3_1 = $3_1 != $3_1 ? 0.0 : $3_1;
    $16_1 = ($3_1 < 0.0 ? $3_1 : 0.0) + -.12;
    $14_1 = Math_fround($2_1);
    $15_1 = Math_fround($1_1);
    $1_1 = +HEAPU32[287423];
    $2_1 = -1.0e9;
    $7_1 = 1139832;
    while (1) {
     $11_1 = HEAPF32[$7_1 + 36 >> 2];
     block3 : {
      if (!($11_1 > Math_fround(0.0))) {
       break block3
      }
      $5_1 = HEAPF32[$7_1 + 28 >> 2];
      if (!($5_1 < Math_fround(1.5))) {
       break block3
      }
      $6_1 = Math_fround($15_1 - HEAPF32[$7_1 + 40 >> 2]);
      $9_1 = Math_fround($6_1 * $6_1);
      $6_1 = Math_fround($14_1 - HEAPF32[$7_1 + 44 >> 2]);
      if (!(HEAPF32[$7_1 + 48 >> 2] > Math_fround($9_1 + Math_fround($6_1 * $6_1)))) {
       break block3
      }
      $10 = HEAPF32[$7_1 >> 2];
      $6_1 = Math_fround($15_1 - $10);
      $12_1 = HEAPF32[$7_1 + 4 >> 2];
      $13_1 = Math_fround($14_1 - $12_1);
      block5 : {
       if ($5_1 < Math_fround(.5)) {
        $9_1 = Math_fround(Math_fround($6_1 * $6_1) + Math_fround($13_1 * $13_1));
        $5_1 = HEAPF32[$7_1 + 16 >> 2];
        $6_1 = Math_fround($5_1 * Math_fround(1.149999976158142));
        if (!($9_1 < Math_fround($6_1 * $6_1))) {
         break block3
        }
        break block5;
       }
       $5_1 = Math_fround(HEAPF32[$7_1 + 8 >> 2] - $10);
       $9_1 = $5_1;
       $10 = Math_fround(HEAPF32[$7_1 + 12 >> 2] - $12_1);
       $12_1 = Math_fround(Math_fround($6_1 * $5_1) + Math_fround($13_1 * $10));
       $5_1 = Math_fround(Math_fround($5_1 * $5_1) + Math_fround($10 * $10));
       $5_1 = $5_1 != $5_1 ? Math_fround(1.0000000474974513e-03) : $5_1;
       $5_1 = Math_fround($12_1 / ($5_1 > Math_fround(1.0000000474974513e-03) ? $5_1 : Math_fround(1.0000000474974513e-03)));
       $5_1 = $5_1 != $5_1 ? Math_fround(0.0) : $5_1;
       $5_1 = Math_fround(Math_min($5_1 > Math_fround(0.0) ? $5_1 : Math_fround(0.0), Math_fround(1.0)));
       $6_1 = Math_fround($6_1 - Math_fround($9_1 * $5_1));
       $5_1 = Math_fround($13_1 - Math_fround($10 * $5_1));
       $9_1 = Math_fround(Math_fround($6_1 * $6_1) + Math_fround($5_1 * $5_1));
       $5_1 = HEAPF32[$7_1 + 16 >> 2];
       $6_1 = Math_fround($5_1 * Math_fround(1.350000023841858));
       if (!($9_1 < Math_fround($6_1 * $6_1))) {
        break block3
       }
      }
      $3_1 = $1_1 - +$11_1;
      $6_1 = Math_fround(Math_abs(HEAPF32[$7_1 + 20 >> 2]));
      $11_1 = $6_1 != $6_1 ? Math_fround(9.0) : $6_1;
      $3_1 = $3_1 / (+Math_fround(Math_fround($5_1 * $5_1) * ($11_1 < Math_fround(9.0) ? $11_1 : Math_fround(9.0))) * .35 + 50.0);
      $3_1 = $3_1 != $3_1 ? 0.0 : $3_1;
      $3_1 = Math_min($3_1 > 0.0 ? $3_1 : 0.0, 1.0);
      $3_1 = $16_1 - (+$6_1 + 1.0) * (1.0 - $3_1 * $3_1 * (3.0 - ($3_1 + $3_1)));
      if (!($2_1 < $3_1)) {
       break block3
      }
      $2_1 = $3_1;
     }
     $7_1 = $7_1 + 56 | 0;
     $8_1 = $8_1 - 1 | 0;
     if ($8_1) {
      continue
     }
     break;
    };
   }
   $7_1 = 0;
   $8_1 = 0;
   if ($2_1 > $4_1) {
    HEAPF64[$0_1 + 8 >> 3] = $2_1;
    $7_1 = 1;
   }
   HEAP32[$0_1 >> 2] = $7_1;
   HEAP32[$0_1 + 4 >> 2] = $8_1;
   return;
  }
  $1(176, 176, 1048844);
  wasm2js_trap();
 }
 
 function $4($0_1, $1_1) {
  $0_1 = +$0_1;
  $1_1 = +$1_1;
  var $2_1 = 0.0, $3_1 = 0.0;
  $2_1 = Math_abs($1_1);
  $3_1 = Math_abs($0_1);
  $3_1 = $3_1 != $3_1 ? $2_1 : $3_1;
  $2_1 = $2_1 != $2_1 ? $3_1 : $2_1;
  if (!(($2_1 < $3_1 ? $3_1 : $2_1) < 1150.0)) {
   return +$0(1154824, 65536, 256, 14.0e3, $0_1, $1_1)
  }
  return +$0(1416968, 921600, 960, 1200.0, $0_1, $1_1);
 }
 
 function $5($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0.0, $4_1 = Math_fround(0), $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = Math_fround(0);
  $2_1 = Math_abs($1_1);
  $3_1 = Math_abs($0_1);
  $3_1 = $3_1 != $3_1 ? $2_1 : $3_1;
  $2_1 = $2_1 != $2_1 ? $3_1 : $2_1;
  block1 : {
   if (!(($2_1 < $3_1 ? $3_1 : $2_1) < 1150.0)) {
    $3_1 = $0(1154824, 65536, 256, 14.0e3, $0_1, $1_1);
    break block1;
   }
   $3_1 = $0(1416968, 921600, 960, 1200.0, $0_1, $1_1);
  }
  $6_1 = HEAP32[287422];
  block3 : {
   if (!$6_1) {
    $2_1 = $3_1;
    break block3;
   }
   $7_1 = Math_fround($1_1);
   $8_1 = Math_fround($0_1);
   $2_1 = $3_1;
   while (1) {
    block6 : {
     if (($5_1 | 0) != 9856) {
      $4_1 = HEAPF32[$5_1 + 1139860 >> 2];
      if ($4_1 != Math_fround(2.0) & $4_1 != Math_fround(5.0)) {
       break block6
      }
      $4_1 = Math_fround($8_1 - HEAPF32[$5_1 + 1139872 >> 2]);
      $9_1 = Math_fround($4_1 * $4_1);
      $4_1 = Math_fround($7_1 - HEAPF32[$5_1 + 1139876 >> 2]);
      if (!(HEAPF32[$5_1 + 1139880 >> 2] > Math_fround($9_1 + Math_fround($4_1 * $4_1)))) {
       break block6
      }
      $2_1 = $6($5_1 + 1139832 | 0, $0_1, $1_1, $2_1, $3_1, 1.0e6);
      break block6;
     }
     $1(176, 176, 1048860);
     wasm2js_trap();
    }
    $5_1 = $5_1 + 56 | 0;
    $6_1 = $6_1 - 1 | 0;
    if ($6_1) {
     continue
    }
    break;
   };
  }
  return $2_1;
 }
 
 function $6($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0.0, $7_1 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10 = 0.0, $11_1 = Math_fround(0), $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0, $15_1 = 0.0, $16_1 = 0, $17 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = 0.0, $20_1 = 0.0;
  $17 = HEAPF32[$0_1 + 4 >> 2];
  $6_1 = $2_1 - +$17;
  $18_1 = HEAPF32[$0_1 >> 2];
  $7_1 = $1_1 - +$18_1;
  $13_1 = +HEAPF32[$0_1 + 20 >> 2];
  $10 = +HEAPF32[$0_1 + 16 >> 2];
  block16 : {
   block6 : {
    block3 : {
     block4 : {
      block2 : {
       block5 : {
        $11_1 = HEAPF32[$0_1 + 28 >> 2];
        $14_1 = $11_1 >= Math_fround(0.0);
        $16_1 = ~~$11_1 >>> 0;
        block1 : {
         if ($11_1 < Math_fround(4294967296.0) & $14_1) {
          break block1
         }
         $16_1 = 0;
        }
        switch (($11_1 > Math_fround(255.0) ? 255 : $14_1 ? $16_1 : 0) | 0) {
        case 0:
         break block2;
        case 1:
        case 2:
        case 3:
         break block3;
        case 4:
         break block4;
        default:
         break block5;
        };
       }
       $8_1 = +HEAPF32[$0_1 + 8 >> 2];
       $1_1 = +HEAPF32[$0_1 + 12 >> 2];
       if ($7_1 * $8_1 + $6_1 * $1_1 < $10 * -1.2) {
        break block6
       }
       $2_1 = Math_sqrt($7_1 * $7_1 + $6_1 * $6_1) - $10;
       $7_1 = ($7_1 * $1_1 - $6_1 * $8_1) / 5.0;
       $6_1 = Math_floor($7_1);
       $8_1 = $124($6_1 * 127.1 + 2805.2999999999997 + 74.7) * 43758.5453;
       $8_1 = $8_1 - Math_floor($8_1) + -.5;
       $1_1 = $7_1 - $6_1;
       $6_1 = $124(($6_1 + 1.0) * 127.1 + 2805.2999999999997 + 74.7) * 43758.5453;
       $6_1 = $2_1 + ($8_1 + $1_1 * ($6_1 - Math_floor($6_1) + -.5 - $8_1)) * -1.4;
       $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
       $7_1 = ($6_1 > 0.0 ? $6_1 : 0.0) * 2.4 + +HEAPF32[$0_1 + 24 >> 2];
       if ($3_1 <= $7_1) {
        break block6
       }
       $6_1 = ($5_1 + -4.0) / 40.0;
       $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
       $6_1 = Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0);
       return $3_1 + $6_1 * $6_1 * (3.0 - ($6_1 + $6_1)) * ($7_1 - $3_1);
      }
      $6_1 = Math_sqrt($7_1 * $7_1 + $6_1 * $6_1) / $10;
      if ($6_1 >= 1.5) {
       break block6
      }
      $7_1 = $5_1 / 7.0;
      $7_1 = $7_1 != $7_1 ? 0.0 : $7_1;
      $7_1 = Math_min($7_1 > 0.0 ? $7_1 : 0.0, 1.0);
      $1_1 = $7_1 * $7_1 * (3.0 - ($7_1 + $7_1));
      $7_1 = ($6_1 + -1.1) / .4;
      $7_1 = 1.0 - $7_1 * $7_1;
      $6_1 = ($6_1 + -.1) / .9;
      $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
      $6_1 = Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0);
      return $3_1 + $1_1 * ($13_1 * .16 * ($7_1 > 0.0 ? $7_1 * $7_1 : 0.0) - (1.0 - $6_1 * $6_1 * (3.0 - ($6_1 + $6_1))) * $13_1);
     }
     $6_1 = Math_sqrt($7_1 * $7_1 + $6_1 * $6_1) / $10;
     if ($6_1 >= 1.0) {
      break block6
     }
     $7_1 = ($5_1 + -20.0) / 50.0;
     $7_1 = $7_1 != $7_1 ? 0.0 : $7_1;
     $7_1 = Math_min($7_1 > 0.0 ? $7_1 : 0.0, 1.0);
     $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
     $6_1 = Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0);
     return $3_1 + $7_1 * $7_1 * (3.0 - ($7_1 + $7_1)) * $13_1 * (1.0 - $6_1 * $6_1 * (3.0 - ($6_1 + $6_1)));
    }
    $8_1 = +Math_fround(HEAPF32[$0_1 + 8 >> 2] - $18_1);
    $12_1 = $8_1;
    $9_1 = $8_1 * $8_1;
    $8_1 = +Math_fround(HEAPF32[$0_1 + 12 >> 2] - $17);
    $9_1 = Math_sqrt($9_1 + $8_1 * $8_1);
    $9_1 = $9_1 != $9_1 ? .01 : $9_1;
    $15_1 = $9_1 > .01 ? $9_1 : .01;
    $19_1 = $12_1 / $15_1;
    $20_1 = $8_1 / $15_1;
    $8_1 = $7_1 * $19_1 + $6_1 * $20_1;
    $9_1 = $8_1 - $15_1;
    $12_1 = -$8_1;
    $12_1 = $12_1 != $12_1 ? $9_1 : $12_1;
    $9_1 = $9_1 != $9_1 ? $12_1 : $9_1;
    $9_1 = $9_1 < $12_1 ? $12_1 : $9_1;
    $9_1 = $9_1 != $9_1 ? 0.0 : $9_1;
    $9_1 = $9_1 > 0.0 ? $9_1 : 0.0;
    $6_1 = $6_1 * $19_1 - $7_1 * $20_1;
    block11 : {
     block13 : {
      block12 : {
       block10 : {
        block9 : {
         block8 : {
          if (!($11_1 < Math_fround(1.5))) {
           if ($11_1 < Math_fround(2.5)) {
            break block8
           }
           if ($8_1 < -.5) {
            break block6
           }
           if ($8_1 > $15_1) {
            break block6
           }
           $2_1 = $8_1 / 3.4;
           $1_1 = Math_floor($2_1);
           $7_1 = +HEAPF32[$0_1 + 52 >> 2] * 311.7;
           $9_1 = $124($1_1 * 127.1 + $7_1 + 74.7);
           $12_1 = $124(($1_1 + 1.0) * 127.1 + $7_1 + 74.7);
           if ($8_1 > $5_1 * .9) {
            break block6
           }
           $7_1 = $8_1 / 5.0;
           $7_1 = $7_1 != $7_1 ? 0.0 : $7_1;
           $7_1 = Math_min($7_1 > 0.0 ? $7_1 : 0.0, 1.0);
           $5_1 = $7_1 * $7_1 * (3.0 - ($7_1 + $7_1));
           $7_1 = $9_1 * 43758.5453;
           $7_1 = $7_1 - Math_floor($7_1) + -.5;
           $2_1 = $2_1 - $1_1;
           $1_1 = $12_1 * 43758.5453;
           $1_1 = Math_abs($6_1 + $5_1 * (($7_1 + $2_1 * ($1_1 - Math_floor($1_1) + -.5 - $7_1)) * -2.3));
           $6_1 = $8_1 != $8_1 ? 0.0 : $8_1;
           $6_1 = 1.0 - ($6_1 > 0.0 ? $6_1 : 0.0) / $15_1;
           $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
           $7_1 = $6_1 > 0.0 ? $6_1 : 0.0;
           $6_1 = $1_1 / (($7_1 * .75 + .25) * $10);
           if ($6_1 >= 1.0) {
            break block6
           }
           $11_1 = HEAPF32[$0_1 + 24 >> 2];
           if ($11_1 > Math_fround(-90.0)) {
            break block9
           }
           $7_1 = ($7_1 * .65 + .35) * $13_1;
           break block10;
          }
          $6_1 = Math_sqrt($6_1 * $6_1 + $9_1 * $9_1) / $10;
          if ($6_1 >= 1.5) {
           break block6
          }
          $11_1 = HEAPF32[$0_1 + 24 >> 2];
          $9_1 = 1.0;
          if (!($4_1 < 0.0)) {
           break block11
          }
          $9_1 = 1.0;
          if (Math_abs($1_1) >= 320.0) {
           break block11
          }
          $9_1 = 1.0;
          if (Math_abs($2_1) >= 320.0) {
           break block11
          }
          $7_1 = ($1_1 + 320.0) * .4;
          $0_1 = $7_1 >= 0.0;
          if (!($0_1 & $7_1 < 4294967296.0)) {
           break block12
          }
          $14_1 = ~~$7_1 >>> 0;
          break block13;
         }
         $7_1 = $8_1 != $8_1 ? 0.0 : $8_1;
         $7_1 = ($5_1 - ($7_1 > 0.0 ? $7_1 : 0.0) * +HEAPF32[$0_1 + 52 >> 2]) / 26.0;
         if ($7_1 <= 0.0) {
          break block6
         }
         $4_1 = Math_abs($6_1) - $10;
         $1_1 = $6_1 > 0.0 ? 1246.8 : 935.0999999999999;
         $2_1 = $8_1 / 6.0;
         $6_1 = Math_floor($2_1);
         $10 = $124($1_1 + $6_1 * 127.1 + 74.7) * 43758.5453;
         $10 = $10 - Math_floor($10) + -.5;
         $2_1 = $2_1 - $6_1;
         $6_1 = $124($1_1 + ($6_1 + 1.0) * 127.1 + 74.7) * 43758.5453;
         $6_1 = $4_1 + ($10 + $2_1 * ($6_1 - Math_floor($6_1) + -.5 - $10)) * -1.6;
         $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
         $1_1 = $6_1 > 0.0 ? $6_1 : 0.0;
         $6_1 = $1_1 / 5.0;
         $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
         $6_1 = Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0);
         $2_1 = $6_1 * $6_1 * (3.0 - ($6_1 + $6_1)) * 1.2;
         $6_1 = $8_1 / $15_1;
         $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
         $4_1 = Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0);
         $6_1 = +HEAPF32[$0_1 + 24 >> 2];
         $8_1 = $2_1 + (Math_sqrt($9_1 * $9_1 + $1_1 * $1_1) * 2.6 + ($4_1 * ($13_1 - $6_1) + $6_1));
         if ($3_1 <= $8_1) {
          break block6
         }
         $6_1 = $7_1 != $7_1 ? 0.0 : $7_1;
         $6_1 = Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0);
         return $3_1 + $6_1 * $6_1 * (3.0 - ($6_1 + $6_1)) * ($8_1 - $3_1);
        }
        $7_1 = $4_1 - +$11_1;
        $7_1 = $7_1 != $7_1 ? .4 : $7_1;
        $7_1 = Math_min($7_1 > .4 ? $7_1 : .4, 4.5);
       }
       $6_1 = ($6_1 + -.35) / .65;
       $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
       $6_1 = Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0);
       return $3_1 - (1.0 - $6_1 * $6_1 * (3.0 - ($6_1 + $6_1))) * $7_1;
      }
      $14_1 = 0;
     }
     $0_1 = $7_1 > 4294967295.0 ? -1 : $0_1 ? $14_1 : 0;
     $7_1 = ($2_1 + 320.0) * .4;
     $14_1 = $7_1 >= 0.0;
     $0_1 = $0_1 + (($7_1 > 4294967295.0 ? -1 : $14_1 ? ($7_1 < 4294967296.0 & $7_1 >= 0.0 ? ~~$7_1 >>> 0 : 0) : 0) << 8) | 0;
     if ($0_1 >>> 0 >= 65536) {
      break block16
     }
     $9_1 = HEAPU8[$0_1 + 1074296 | 0] == 1 ? .35 : 1.0;
    }
    $7_1 = $8_1 / ($10 * 4.0);
    $7_1 = $7_1 != $7_1 ? 0.0 : $7_1;
    $7_1 = Math_min($7_1 > 0.0 ? $7_1 : 0.0, 1.0);
    $2_1 = $7_1 * $7_1 * (3.0 - ($7_1 + $7_1)) * .7 + .3;
    $7_1 = ($6_1 + -1.1) / .4;
    $7_1 = 1.0 - $7_1 * $7_1;
    $5_1 = $7_1 > 0.0 ? $7_1 * $7_1 : 0.0;
    $8_1 = $13_1 * .45;
    $1_1 = $4_1 - +$11_1;
    $1_1 = $1_1 != $1_1 ? $8_1 : $1_1;
    $8_1 = $8_1 != $8_1 ? $1_1 : $8_1;
    $7_1 = $13_1 * 2.6;
    $8_1 = $1_1 > $8_1 ? $1_1 : $8_1;
    $8_1 = $8_1 != $8_1 ? $7_1 : $8_1;
    $7_1 = $7_1 != $7_1 ? $8_1 : $7_1;
    $7_1 = ($7_1 > $8_1 ? $8_1 : $7_1) * $9_1;
    $8_1 = $7_1 != $7_1 ? 2.0 : $7_1;
    $6_1 = ($6_1 + -.3) / .7;
    $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
    $6_1 = Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0);
    $3_1 = $3_1 + $2_1 * ($5_1 * (($8_1 < 2.0 ? $8_1 : 2.0) * .17) - (1.0 - $6_1 * $6_1 * (3.0 - ($6_1 + $6_1))) * $7_1);
   }
   return $3_1;
  }
  $1($0_1, 65536, 1048892);
  wasm2js_trap();
 }
 
 function $7($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0.0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0.0, $9_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  $2_1 = -120.0;
  block6 : {
   $7_1 = $8($0_1, $1_1);
   block : {
    if ($7_1 < -120.0) {
     break block
    }
    $3_1 = Math_abs($1_1);
    $8_1 = Math_abs($0_1);
    block1 : {
     if ($8_1 >= 320.0) {
      break block1
     }
     if ($3_1 >= 320.0) {
      break block1
     }
     $2_1 = ($0_1 + 320.0) * .4;
     $4_1 = $2_1 >= 0.0;
     block3 : {
      if ($2_1 < 4294967296.0 & $4_1) {
       $6_1 = ~~$2_1 >>> 0;
       break block3;
      }
      $6_1 = 0;
     }
     $4_1 = $2_1 > 4294967295.0 ? -1 : $4_1 ? $6_1 : 0;
     $2_1 = ($1_1 + 320.0) * .4;
     $9_1 = $2_1 >= 0.0;
     if ($2_1 < 4294967296.0 & $2_1 >= 0.0) {
      $6_1 = ~~$2_1 >>> 0
     } else {
      $6_1 = 0
     }
     $4_1 = $4_1 + (($2_1 > 4294967295.0 ? -1 : $9_1 ? $6_1 : 0) << 8) | 0;
     if ($4_1 >>> 0 >= 65536) {
      break block6
     }
     $2_1 = 0.0;
     if (!($7_1 < 0.0)) {
      break block1
     }
     if (HEAPU8[$4_1 + 1074296 | 0] == 1) {
      break block
     }
    }
    $2_1 = $8_1 != $8_1 ? $3_1 : $8_1;
    $3_1 = $3_1 != $3_1 ? $2_1 : $3_1;
    block8 : {
     if (!(($2_1 > $3_1 ? $2_1 : $3_1) < 1150.0)) {
      $2_1 = $0(1154824, 65536, 256, 14.0e3, $0_1, $1_1);
      break block8;
     }
     $2_1 = $0(1416968, 921600, 960, 1200.0, $0_1, $1_1);
    }
    $3($5_1, $0_1, $1_1, $2_1, $7_1);
    $2_1 = HEAP32[$5_1 >> 2] ? HEAPF64[$5_1 + 8 >> 3] : $7_1;
   }
   global$0 = $5_1 + 16 | 0;
   return $2_1;
  }
  $1($4_1, 65536, 1048892);
  wasm2js_trap();
 }
 
 function $8($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0.0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = Math_fround(0);
  $2_1 = Math_abs($1_1);
  $3_1 = Math_abs($0_1);
  $3_1 = $3_1 != $3_1 ? $2_1 : $3_1;
  $2_1 = $2_1 != $2_1 ? $3_1 : $2_1;
  $2_1 = $2_1 < $3_1 ? $3_1 : $2_1;
  block1 : {
   if (!($2_1 < 1150.0)) {
    $3_1 = $0(1154824, 65536, 256, 14.0e3, $0_1, $1_1);
    break block1;
   }
   $3_1 = $0(1416968, 921600, 960, 1200.0, $0_1, $1_1);
  }
  if ($2_1 > 565.0) {
   return $3_1
  }
  $6_1 = HEAP32[287422];
  if (!$6_1) {
   return $3_1
  }
  $7_1 = Math_fround($1_1);
  $8_1 = Math_fround($0_1);
  $2_1 = $3_1;
  while (1) {
   block5 : {
    if (($4_1 | 0) != 9856) {
     $5_1 = Math_fround($8_1 - HEAPF32[$4_1 + 1139872 >> 2]);
     $9_1 = Math_fround($5_1 * $5_1);
     $5_1 = Math_fround($7_1 - HEAPF32[$4_1 + 1139876 >> 2]);
     if (!(HEAPF32[$4_1 + 1139880 >> 2] > Math_fround($9_1 + Math_fround($5_1 * $5_1)))) {
      break block5
     }
     if (HEAPF32[$4_1 + 1139860 >> 2] == Math_fround(3.0)) {
      break block5
     }
     $2_1 = $6($4_1 + 1139832 | 0, $0_1, $1_1, $2_1, $3_1, 1.0e6);
     break block5;
    }
    $1(176, 176, 1048876);
    wasm2js_trap();
   }
   $4_1 = $4_1 + 56 | 0;
   $6_1 = $6_1 - 1 | 0;
   if ($6_1) {
    continue
   }
   break;
  };
  return $2_1;
 }
 
 function $9($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0.0, $6_1 = 0, $7_1 = 0, $8_1 = 0.0, $9_1 = 0;
  $7_1 = global$0 - 16 | 0;
  global$0 = $7_1;
  block7 : {
   $8_1 = $8($0_1, $1_1);
   $2_1 = 2;
   block1 : {
    if ($8_1 < -120.0) {
     break block1
    }
    $4_1 = Math_abs($1_1);
    block2 : {
     $5_1 = Math_abs($0_1);
     if ($5_1 >= 320.0) {
      break block2
     }
     if ($4_1 >= 320.0) {
      break block2
     }
     $3_1 = ($0_1 + 320.0) * .4;
     $2_1 = $3_1 >= 0.0;
     block4 : {
      if ($3_1 < 4294967296.0 & $2_1) {
       $6_1 = ~~$3_1 >>> 0;
       break block4;
      }
      $6_1 = 0;
     }
     $2_1 = $3_1 > 4294967295.0 ? -1 : $2_1 ? $6_1 : 0;
     $3_1 = ($1_1 + 320.0) * .4;
     $9_1 = $3_1 >= 0.0;
     if ($3_1 < 4294967296.0 & $3_1 >= 0.0) {
      $6_1 = ~~$3_1 >>> 0
     } else {
      $6_1 = 0
     }
     $2_1 = $2_1 + (($3_1 > 4294967295.0 ? -1 : $9_1 ? $6_1 : 0) << 8) | 0;
     if ($2_1 >>> 0 >= 65536) {
      break block7
     }
     if (!($8_1 < 0.0)) {
      break block2
     }
     if (HEAPU8[$2_1 + 1074296 | 0] != 1) {
      break block2
     }
     $2_1 = 1;
     break block1;
    }
    $5_1 = $5_1 != $5_1 ? $4_1 : $5_1;
    $4_1 = $4_1 != $4_1 ? $5_1 : $4_1;
    block9 : {
     if (!(($4_1 < $5_1 ? $5_1 : $4_1) < 1150.0)) {
      $3_1 = $0(1154824, 65536, 256, 14.0e3, $0_1, $1_1);
      break block9;
     }
     $3_1 = $0(1416968, 921600, 960, 1200.0, $0_1, $1_1);
    }
    $3($7_1, $0_1, $1_1, $3_1, $8_1);
    $2_1 = HEAPU8[$7_1 | 0];
   }
   global$0 = $7_1 + 16 | 0;
   return $2_1;
  }
  $1($2_1, 65536, 1048892);
  wasm2js_trap();
 }
 
 function $11() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0.0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0, $9_1 = 0, $10 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0, $17 = 0.0, $18_1 = 0.0, $19_1 = 0.0, $20_1 = 0, $21_1 = 0.0, $22_1 = 0.0, $23_1 = 0.0, $24_1 = 0, $25_1 = 0.0, $26_1 = 0.0, $27_1 = 0, $28_1 = 0.0, $29_1 = 0.0, $30_1 = 0, $31_1 = 0, $32 = 0.0, $33_1 = 0.0, $34_1 = 0.0, $35_1 = 0.0, $36_1 = 0, $37 = 0.0, $38_1 = 0.0, $39 = 0.0, $40 = 0.0;
  $9_1 = global$0 + -64 | 0;
  global$0 = $9_1;
  HEAPF64[742692] = HEAPF64[132100];
  HEAPF64[742694] = HEAPF64[132105];
  HEAPF64[742697] = HEAPF64[132140];
  HEAPF64[742698] = HEAPF64[132141];
  HEAPF64[742699] = HEAPF64[132142];
  HEAPF64[742691] = HEAPU32[264198];
  HEAPF64[742693] = HEAPU32[264208];
  HEAPF64[742695] = HEAP32[264212];
  HEAPF64[742696] = HEAPU8[1057152];
  HEAPF64[742700] = HEAPF64[132143];
  HEAPF64[742703] = HEAPF64[132149];
  HEAPF64[742701] = HEAPU8[1057153];
  HEAPF64[742702] = HEAPU8[1057200];
  $1_1 = 5944008;
  while (1) {
   HEAPF64[$1_1 >> 3] = (HEAPU8[$0_1 + 1056852 | 0] == 1 | (HEAPU8[$0_1 + 1056853 | 0] == 1 ? 2 : 0) | (HEAPU8[$0_1 + 1056854 | 0] == 1 ? 4 : 0) | (HEAPU8[$0_1 + 1056855 | 0] == 1 ? 8 : 0) | (HEAPU8[$0_1 + 1056856 | 0] == 1 ? 16 : 0) | (HEAPU8[$0_1 + 1056857 | 0] == 1 ? 32 : 0) | (HEAPU8[$0_1 + 1056858 | 0] == 1 ? 64 : 0) | (HEAPU8[$0_1 + 1056859 | 0] == 1 ? 128 : 0) | (HEAPU8[$0_1 + 1056860 | 0] == 1 ? 256 : 0) | (HEAPU8[$0_1 + 1056861 | 0] == 1 ? 512 : 0) | (HEAPU8[$0_1 + 1056862 | 0] == 1 ? 1024 : 0) | (HEAPU8[$0_1 + 1056863 | 0] == 1 ? 2048 : 0) | (HEAPU8[$0_1 + 1056864 | 0] == 1 ? 4096 : 0) | (HEAPU8[$0_1 + 1056865 | 0] == 1 ? 8192 : 0) | (HEAPU8[$0_1 + 1056866 | 0] == 1 ? 16384 : 0) | (HEAPU8[$0_1 + 1056867 | 0] == 1 ? 32768 : 0) | (HEAPU8[$0_1 + 1056868 | 0] == 1 ? 65536 : 0) | (HEAPU8[$0_1 + 1056869 | 0] == 1 ? 131072 : 0) | (HEAPU8[$0_1 + 1056870 | 0] == 1 ? 262144 : 0) | (HEAPU8[$0_1 + 1056871 | 0] == 1 ? 524288 : 0) | (HEAPU8[$0_1 + 1056872 | 0] == 1 ? 1048576 : 0) | (HEAPU8[$0_1 + 1056873 | 0] == 1 ? 2097152 : 0) | (HEAPU8[$0_1 + 1056874 | 0] == 1 ? 4194304 : 0) | (HEAPU8[$0_1 + 1056875 | 0] == 1 ? 8388608 : 0) | (HEAPU8[$0_1 + 1056876 | 0] == 1 ? 16777216 : 0) | (HEAPU8[$0_1 + 1056877 | 0] == 1 ? 33554432 : 0) | (HEAPU8[$0_1 + 1056878 | 0] == 1 ? 67108864 : 0) | (HEAPU8[$0_1 + 1056879 | 0] == 1 ? 134217728 : 0) | (HEAPU8[$0_1 + 1056880 | 0] == 1 ? 268435456 : 0) | (HEAPU8[$0_1 + 1056881 | 0] == 1 ? 536870912 : 0) | (HEAPU8[$0_1 + 1056882 | 0] == 1 ? 1073741824 : 0) | (HEAPU8[$0_1 + 1056883 | 0] == 1 ? -2147483648 : 0)) >>> 0;
   $1_1 = $1_1 + 8 | 0;
   $0_1 = $0_1 + 32 | 0;
   if (($0_1 | 0) != 192) {
    continue
   }
   break;
  };
  $0_1 = 0;
  $1_1 = HEAP32[264279];
  HEAP32[1486024] = HEAP32[264278];
  HEAP32[1486025] = $1_1;
  $2_1 = HEAP32[264277];
  HEAP32[1486022] = HEAP32[264276];
  HEAP32[1486023] = $2_1;
  $1_1 = HEAP32[264275];
  HEAP32[1486020] = HEAP32[264274];
  HEAP32[1486021] = $1_1;
  $2_1 = HEAP32[264273];
  HEAP32[1486018] = HEAP32[264272];
  HEAP32[1486019] = $2_1;
  $1_1 = HEAP32[264271];
  HEAP32[1486016] = HEAP32[264270];
  HEAP32[1486017] = $1_1;
  $2_1 = HEAP32[264269];
  HEAP32[1486014] = HEAP32[264268];
  HEAP32[1486015] = $2_1;
  HEAPF64[743015] = HEAPF64[131833];
  HEAPF64[743016] = HEAPF64[131834];
  HEAPF64[743017] = HEAPU8[1054715];
  $1_1 = HEAP32[263661];
  HEAP32[1486038] = HEAP32[263660];
  HEAP32[1486039] = $1_1;
  $2_1 = HEAP32[263663];
  HEAP32[1486040] = HEAP32[263662];
  HEAP32[1486041] = $2_1;
  $1_1 = HEAP32[263665];
  HEAP32[1486042] = HEAP32[263664];
  HEAP32[1486043] = $1_1;
  HEAPF64[743023] = HEAPF64[131899];
  HEAPF64[743024] = HEAPF64[131900];
  $2_1 = HEAP32[263793];
  HEAP32[1486054] = HEAP32[263792];
  HEAP32[1486055] = $2_1;
  $1_1 = HEAP32[263795];
  HEAP32[1486056] = HEAP32[263794];
  HEAP32[1486057] = $1_1;
  $2_1 = HEAP32[263797];
  HEAP32[1486058] = HEAP32[263796];
  HEAP32[1486059] = $2_1;
  HEAPF64[743018] = HEAPU8[1054716];
  HEAPF64[743025] = HEAPU8[1055243];
  HEAPF64[743026] = HEAPU8[1055244];
  HEAP32[1486e3] = 0;
  HEAP32[1486001] = 0;
  block2 : {
   block1 : {
    block : {
     if (HEAPU8[1057392] != 1) {
      break block
     }
     if ($12() & 255) {
      break block
     }
     $4_1 = HEAPF64[132171];
     if (!(Math_abs($4_1) < .36)) {
      break block
     }
     $2_1 = HEAPU8[1057393];
     $1_1 = 1 - $2_1 | 0;
     if ($1_1 >>> 0 > 1) {
      break block1
     }
     if ($2_1 >>> 0 >= 2) {
      break block2
     }
     $6_1 = Math_imul($1_1, 528) + 1054200 | 0;
     $8_1 = HEAPF64[($1_1 << 3) + 1057208 >> 3] > 0.0 ? Math_imul($1_1, 24) + 1057224 | 0 : $6_1;
     $1_1 = Math_imul($2_1, 528);
     $3_1 = HEAPF64[$8_1 >> 3] - HEAPF64[$1_1 + 1054200 >> 3];
     $7_1 = HEAPF64[$8_1 + 16 >> 3] - HEAPF64[$1_1 + 1054216 >> 3];
     $5_1 = Math_sqrt($3_1 * $3_1 + $7_1 * $7_1);
     block4 : {
      if ($5_1 > .5) {
       $7_1 = $7_1 / $5_1;
       $3_1 = $3_1 / $5_1;
       break block4;
      }
      $3_1 = HEAPF64[($1_1 + 1054200 | 0) + 48 >> 3];
      $7_1 = $120($3_1);
      $3_1 = $124($3_1);
     }
     $5_1 = HEAPF64[132170];
     $1_1 = HEAP32[$6_1 + 20 >> 2];
     $2_1 = $9_1;
     HEAP32[$2_1 + 56 >> 2] = HEAP32[$6_1 + 16 >> 2];
     HEAP32[$2_1 + 60 >> 2] = $1_1;
     $1_1 = $2_1;
     $2_1 = HEAP32[$6_1 + 12 >> 2];
     HEAP32[$1_1 + 48 >> 2] = HEAP32[$6_1 + 8 >> 2];
     HEAP32[$1_1 + 52 >> 2] = $2_1;
     $2_1 = $1_1;
     $1_1 = HEAP32[$6_1 + 4 >> 2];
     HEAP32[$2_1 + 40 >> 2] = HEAP32[$6_1 >> 2];
     HEAP32[$2_1 + 44 >> 2] = $1_1;
     $5_1 = $5_1 < 0.0 ? -1.0 : 1.0;
     $1_1 = HEAPU8[1057394];
     $13($2_1 + 8 | 0, $2_1 + 40 | 0, $3_1 * $5_1, $7_1 * $5_1, HEAPF64[((($1_1 | 0) == 1 ? ($4_1 > .8 ? 2 : $4_1 < -.45 ? 2 : 1) : $1_1 >>> 0 >= 3 ? 3 : $1_1) << 3) + 1048912 >> 3] * 1.5);
     HEAPF64[743e3] = HEAPF64[$2_1 + 32 >> 3] > 0.0 ? 2.0 : 1.0;
    }
    HEAPF64[743171] = HEAPF64[132151];
    HEAPF64[743172] = HEAPF64[132153];
    HEAPF64[743173] = HEAPF64[132154];
    HEAPF64[743174] = HEAPF64[132155];
    HEAPF64[743175] = HEAPF64[132152];
    HEAPF64[743176] = HEAPF64[132156];
    HEAPF64[743177] = HEAPF64[132157];
    HEAPF64[743178] = HEAPF64[132158];
    HEAPF64[743192] = HEAPF64[132166] / 780.0;
    HEAPF64[743193] = HEAPF64[131813];
    HEAPF64[743194] = HEAPF64[131879];
    $1_1 = HEAP32[263681];
    $4_1 = +($1_1 << 8 >> 24) / 127.0;
    $3_1 = +($1_1 >> 24) / 127.0;
    block5 : {
     if ($4_1 * $4_1 + $3_1 * $3_1 < .16) {
      break block5
     }
     if (!(Math_abs($3_1) >= Math_abs($4_1))) {
      $0_1 = $4_1 < 0.0 ? 3 : 4;
      break block5;
     }
     $0_1 = $3_1 > 0.0 ? 1 : 2;
    }
    HEAPF64[743197] = $0_1 >>> 0;
    $1_1 = HEAP32[263813];
    $4_1 = +($1_1 << 8 >> 24) / 127.0;
    $3_1 = +($1_1 >> 24) / 127.0;
    $2_1 = 0;
    block7 : {
     if ($4_1 * $4_1 + $3_1 * $3_1 < .16) {
      break block7
     }
     if (!(Math_abs($3_1) >= Math_abs($4_1))) {
      $2_1 = $4_1 < 0.0 ? 3 : 4;
      break block7;
     }
     $2_1 = $3_1 > 0.0 ? 1 : 2;
    }
    HEAPF64[743198] = $2_1 >>> 0;
    HEAPF64[742993] = HEAPF64[132168];
    HEAPF64[742994] = HEAPF64[132169];
    $0_1 = HEAPU8[1057392];
    HEAPF64[742991] = $0_1 >>> 0;
    HEAPF64[742992] = HEAPU8[1057393];
    $4_1 = +HEAPU8[1054708];
    HEAPF64[743199] = +HEAPU8[1054709] * 4.0 + ($4_1 + $4_1 + +HEAPU8[1054710]);
    $4_1 = +HEAPU8[1055236];
    HEAPF64[743200] = +HEAPU8[1055237] * 4.0 + ($4_1 + $4_1 + +HEAPU8[1055238]);
    HEAPF64[742995] = HEAPF64[132170];
    HEAPF64[742996] = HEAPF64[132171];
    HEAPF64[742997] = HEAPU8[1057395];
    if (($0_1 | 0) == 1) {
     $3_1 = +(($12() & 255) >>> 0)
    } else {
     $3_1 = 0.0
    }
    HEAPF64[742998] = $3_1;
    HEAPF64[743181] = HEAPF64[132145];
    $2_1 = HEAP32[264293];
    HEAP32[1486366] = HEAP32[264292];
    HEAP32[1486367] = $2_1;
    $1_1 = HEAP32[264295];
    HEAP32[1486368] = HEAP32[264294];
    HEAP32[1486369] = $1_1;
    $2_1 = HEAP32[264297];
    HEAP32[1486370] = HEAP32[264296];
    HEAP32[1486371] = $2_1;
    $1_1 = HEAP32[264319];
    HEAP32[1486372] = HEAP32[264318];
    HEAP32[1486373] = $1_1;
    $2_1 = HEAP32[264321];
    HEAP32[1486374] = HEAP32[264320];
    HEAP32[1486375] = $2_1;
    $1_1 = HEAP32[264323];
    HEAP32[1486376] = HEAP32[264322];
    HEAP32[1486377] = $1_1;
    HEAPF64[742999] = HEAPU8[1057394];
    HEAPF64[743195] = HEAPU8[1054706];
    HEAPF64[743196] = HEAPU8[1055234];
    HEAPF64[743182] = HEAPU8[1057320];
    $2_1 = HEAP32[264329];
    HEAP32[1486382] = HEAP32[264328];
    HEAP32[1486383] = $2_1;
    $1_1 = HEAP32[264327];
    HEAP32[1486380] = HEAP32[264326];
    HEAP32[1486381] = $1_1;
    $2_1 = HEAP32[264325];
    HEAP32[1486378] = HEAP32[264324];
    HEAP32[1486379] = $2_1;
    $0_1 = HEAPU8[1054704];
    $1_1 = HEAPU8[1054705];
    $4_1 = HEAPF64[131775];
    $3_1 = HEAPF64[131776];
    $7_1 = HEAPF64[131777];
    $5_1 = HEAPF64[131778];
    $10 = HEAPF64[131779];
    $11_1 = HEAPF64[131780];
    $12_1 = HEAPF64[131781];
    $13_1 = HEAPF64[131782];
    $6_1 = HEAPU8[1054688];
    $14_1 = HEAPF64[131783];
    $2_1 = HEAPU8[1054690];
    $15_1 = HEAPF64[131785];
    $16_1 = HEAPF64[131786];
    $17 = HEAPF64[131787];
    $18_1 = HEAPF64[131788];
    $19_1 = HEAPF64[131790];
    $8_1 = HEAPU8[1054693];
    $20_1 = HEAPU8[1054691];
    $21_1 = HEAPF64[131794];
    $22_1 = HEAPF64[131795];
    $23_1 = HEAPF64[131796];
    $24_1 = HEAPU8[1054692];
    $25_1 = HEAPF64[131804];
    $26_1 = HEAPF64[131811];
    $27_1 = HEAPU8[1054697];
    $28_1 = HEAPF64[131789];
    $29_1 = HEAPF64[131810];
    $30_1 = HEAPU8[1054689];
    $31_1 = HEAPU8[1054702];
    $32 = HEAPF64[131797];
    $33_1 = HEAPF64[131806];
    $34_1 = HEAPF64[131791];
    $35_1 = HEAPF64[131792];
    $36_1 = HEAPU8[1054703];
    $37 = HEAPF64[131807];
    $38_1 = HEAPF64[131808];
    $39 = HEAPF64[131798];
    $40 = HEAPF64[131799];
    HEAPF64[742746] = HEAPF64[131800];
    HEAPF64[742745] = $40;
    HEAPF64[742744] = $39;
    HEAPF64[742742] = $38_1;
    HEAPF64[742741] = $37;
    HEAPF64[742740] = $36_1 >>> 0;
    HEAPF64[742739] = $35_1;
    HEAPF64[742738] = $34_1;
    HEAPF64[742737] = $33_1;
    HEAPF64[742736] = $32;
    HEAPF64[742735] = $31_1 >>> 0;
    HEAPF64[742734] = $30_1 >>> 0;
    HEAPF64[742733] = $29_1;
    HEAPF64[742732] = $28_1;
    HEAPF64[742731] = $27_1 >>> 0;
    HEAPF64[742730] = $26_1;
    HEAPF64[742729] = $25_1;
    HEAPF64[742728] = $24_1 >>> 0;
    HEAPF64[742727] = $23_1;
    HEAPF64[742726] = $22_1;
    HEAPF64[742725] = $21_1;
    HEAPF64[742724] = $20_1 >>> 0;
    HEAPF64[742723] = $8_1 >>> 0;
    HEAPF64[742722] = $19_1;
    HEAPF64[742721] = $18_1;
    HEAPF64[742720] = $17;
    HEAPF64[742719] = $16_1;
    HEAPF64[742718] = $15_1;
    HEAPF64[742717] = $2_1 >>> 0;
    HEAPF64[742716] = $14_1;
    HEAPF64[742715] = $6_1 >>> 0;
    HEAPF64[742714] = $13_1;
    HEAPF64[742713] = $12_1;
    HEAPF64[742712] = $11_1;
    HEAPF64[742711] = $10;
    HEAPF64[742710] = $5_1;
    HEAPF64[742709] = $7_1;
    HEAPF64[742708] = $3_1;
    HEAPF64[742707] = $4_1;
    HEAPF64[742743] = +($1_1 >>> 0) * 10.0 + +($0_1 >>> 0);
    $0_1 = HEAPU8[1055232];
    $1_1 = HEAPU8[1055233];
    $6_1 = HEAPU8[1055216];
    $2_1 = HEAPU8[1055218];
    $8_1 = HEAPU8[1055221];
    $20_1 = HEAPU8[1055219];
    $24_1 = HEAPU8[1055220];
    $27_1 = HEAPU8[1055225];
    $30_1 = HEAPU8[1055217];
    $31_1 = HEAPU8[1055230];
    $36_1 = HEAPU8[1055231];
    $4_1 = HEAPF64[131841];
    $3_1 = HEAPF64[131842];
    $7_1 = HEAPF64[131843];
    $5_1 = HEAPF64[131844];
    $10 = HEAPF64[131845];
    $11_1 = HEAPF64[131846];
    $12_1 = HEAPF64[131847];
    $13_1 = HEAPF64[131848];
    $14_1 = HEAPF64[131849];
    $15_1 = HEAPF64[131851];
    $16_1 = HEAPF64[131852];
    $17 = HEAPF64[131853];
    $18_1 = HEAPF64[131854];
    $19_1 = HEAPF64[131856];
    $21_1 = HEAPF64[131860];
    $22_1 = HEAPF64[131861];
    $23_1 = HEAPF64[131862];
    $25_1 = HEAPF64[131870];
    $26_1 = HEAPF64[131877];
    $28_1 = HEAPF64[131855];
    $29_1 = HEAPF64[131876];
    $32 = HEAPF64[131863];
    $33_1 = HEAPF64[131872];
    $34_1 = HEAPF64[131857];
    $35_1 = HEAPF64[131858];
    $37 = HEAPF64[131873];
    $38_1 = HEAPF64[131874];
    $39 = HEAPF64[131864];
    $40 = HEAPF64[131865];
    HEAPF64[742786] = HEAPF64[131866];
    HEAPF64[742785] = $40;
    HEAPF64[742784] = $39;
    HEAPF64[742782] = $38_1;
    HEAPF64[742781] = $37;
    HEAPF64[742779] = $35_1;
    HEAPF64[742778] = $34_1;
    HEAPF64[742777] = $33_1;
    HEAPF64[742776] = $32;
    HEAPF64[742773] = $29_1;
    HEAPF64[742772] = $28_1;
    HEAPF64[742770] = $26_1;
    HEAPF64[742769] = $25_1;
    HEAPF64[742767] = $23_1;
    HEAPF64[742766] = $22_1;
    HEAPF64[742765] = $21_1;
    HEAPF64[742762] = $19_1;
    HEAPF64[742761] = $18_1;
    HEAPF64[742760] = $17;
    HEAPF64[742759] = $16_1;
    HEAPF64[742758] = $15_1;
    HEAPF64[742756] = $14_1;
    HEAPF64[742754] = $13_1;
    HEAPF64[742753] = $12_1;
    HEAPF64[742752] = $11_1;
    HEAPF64[742751] = $10;
    HEAPF64[742750] = $5_1;
    HEAPF64[742749] = $7_1;
    HEAPF64[742748] = $3_1;
    HEAPF64[742747] = $4_1;
    HEAPF64[742780] = $36_1 >>> 0;
    HEAPF64[742775] = $31_1 >>> 0;
    HEAPF64[742774] = $30_1 >>> 0;
    HEAPF64[742771] = $27_1 >>> 0;
    HEAPF64[742768] = $24_1 >>> 0;
    HEAPF64[742764] = $20_1 >>> 0;
    HEAPF64[742763] = $8_1 >>> 0;
    HEAPF64[742757] = $2_1 >>> 0;
    HEAPF64[742755] = $6_1 >>> 0;
    HEAPF64[742783] = +($1_1 >>> 0) * 10.0 + +($0_1 >>> 0);
    $0_1 = -1536;
    while (1) {
     HEAPF64[$0_1 + 5943872 >> 3] = HEAPF64[$0_1 + 1056792 >> 3];
     HEAPF64[$0_1 + 5943880 >> 3] = HEAPF64[$0_1 + 1056800 >> 3];
     HEAPF64[$0_1 + 5943888 >> 3] = HEAPF64[$0_1 + 1056808 >> 3];
     HEAPF64[$0_1 + 5943896 >> 3] = HEAPF64[$0_1 + 1056816 >> 3];
     HEAPF64[$0_1 + 5943904 >> 3] = HEAPF64[$0_1 + 1056824 >> 3];
     HEAPF64[$0_1 + 5943912 >> 3] = HEAPF64[$0_1 + 1056832 >> 3];
     HEAPF64[$0_1 + 5943864 >> 3] = HEAPU8[$0_1 + 1056848 | 0];
     HEAPF64[$0_1 + 5943920 >> 3] = HEAPU8[$0_1 + 1056851 | 0];
     $0_1 = $0_1 - -64 | 0;
     if ($0_1) {
      continue
     }
     break;
    };
    global$0 = $9_1 - -64 | 0;
    return;
   }
   $1($1_1, 2, 1049408);
   wasm2js_trap();
  }
  $1($2_1, 2, 1049424);
  wasm2js_trap();
 }
 
 function $12() {
  var $0_1 = 0.0, $1_1 = 0, $2_1 = 0.0, $3_1 = 0.0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7_1 = 0, $8_1 = 0.0, $9_1 = 0, $10 = 0.0, $11_1 = 0.0;
  block6 : {
   block4 : {
    block11 : {
     $7_1 = HEAPU8[1057393];
     $1_1 = 1 - $7_1 | 0;
     if ($1_1 >>> 0 <= 1) {
      $4_1 = Math_imul($1_1, 528);
      $5_1 = HEAPF64[$4_1 + 1054280 >> 3];
      if (!($5_1 <= 0.0)) {
       $9_1 = 1;
       $6_1 = HEAPU8[1057394];
       if (($6_1 | 0) == 1) {
        $0_1 = HEAPF64[132171];
        $6_1 = $0_1 > .8 ? 2 : $0_1 < -.45 ? 2 : 1;
       }
       $6_1 = $6_1 >>> 0 >= 3 ? 3 : $6_1;
       $0_1 = HEAPF64[132166];
       block3 : {
        if ($0_1 >= 1716.0000000000002) {
         break block3
        }
        $9_1 = 2;
        if ($0_1 >= 1248.0) {
         break block3
        }
        $9_1 = $0_1 >= 780.0 ? 3 : 9;
       }
       if ($6_1 >>> 0 < $9_1 >>> 0) {
        break block4
       }
      }
      block8 : {
       $4_1 = $4_1 + 1054200 | 0;
       $0_1 = HEAPF64[$4_1 + 8 >> 3];
       block7 : {
        if ($0_1 > 4.0e4) {
         $5_1 = HEAPF64[132171];
         $1_1 = 0;
         if ($5_1 > .8) {
          break block6
         }
         if ($5_1 < -.45) {
          break block7
         }
         return 3;
        }
        $3_1 = HEAPF64[132171];
        if ($3_1 > .8) {
         break block8
        }
        $5_1 = HEAPF64[$4_1 >> 3];
        if (!($3_1 < -.45)) {
         if ($0_1 > 1500.0) {
          return 3
         }
         if ($7_1 >>> 0 >= 2) {
          break block11
         }
         $4_1 = HEAPF64[($1_1 << 3) + 1057208 >> 3] > 0.0 ? Math_imul($1_1, 24) + 1057224 | 0 : $4_1;
         $1_1 = Math_imul($7_1, 528);
         $0_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$1_1 + 1054200 >> 3];
         $3_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$1_1 + 1054216 >> 3];
         $2_1 = Math_sqrt($0_1 * $0_1 + $3_1 * $3_1);
         block13 : {
          if ($2_1 > .5) {
           $8_1 = $3_1 / $2_1;
           $2_1 = $0_1 / $2_1;
           break block13;
          }
          $0_1 = HEAPF64[($1_1 + 1054200 | 0) + 48 >> 3];
          $8_1 = $120($0_1);
          $2_1 = $124($0_1);
         }
         $0_1 = 1.0;
         $3_1 = HEAPF64[132170] < 0.0 ? -1.0 : 1.0;
         $8_1 = $8_1 * $3_1;
         wasm2js_scratch_store_f64(0.0);
         $1_1 = wasm2js_scratch_load_i32(1) | 0;
         $4_1 = wasm2js_scratch_load_i32(0) | 0;
         $6_1 = $1_1 & 2147483647;
         wasm2js_scratch_store_f64(+$3_1);
         $1_1 = wasm2js_scratch_load_i32(1) | 0;
         wasm2js_scratch_load_i32(0) | 0;
         wasm2js_scratch_store_i32(0, $4_1 | 0);
         wasm2js_scratch_store_i32(1, $6_1 | $1_1 & -2147483648);
         $10 = +wasm2js_scratch_load_f64();
         $2_1 = $2_1 * $3_1;
         $3_1 = 0.0;
         $11_1 = $2_1;
         $5_1 = $5_1 * -.0012;
         $2_1 = Math_sqrt($5_1 * $5_1 + 1.0);
         if ($2_1 > 1.0e-09) {
          $0_1 = 1.0 / $2_1;
          $3_1 = $0_1 * 0.0;
          $2_1 = $5_1 * $0_1;
         } else {
          $2_1 = 0.0
         }
         return $11_1 * $2_1 + $10 * $3_1 + $8_1 * $0_1 > -.4 ? 3 : 4;
        }
        if ($0_1 > 1500.0) {
         break block7
        }
        if (($9($5_1, HEAPF64[$4_1 + 16 >> 3]) & 255) != 2) {
         break block4
        }
       }
       return 4;
      }
      return $5_1 <= 0.0 ? 2 : $0_1 > 1500.0 ? 2 : HEAPU8[1057394] > 3 ? 2 : 1;
     }
     $1($1_1, 2, 1049064);
     wasm2js_trap();
    }
    $1($7_1, 2, 1049424);
    wasm2js_trap();
   }
   $1_1 = 0;
  }
  return $1_1;
 }
 
 function $13($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0.0, $7_1 = 0.0, $8_1 = 0.0, $9_1 = 0, $10 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0, $15_1 = 0.0, $16_1 = 0, $17 = 0.0, $18_1 = 0.0, $19_1 = 0, $20_1 = 0.0, $21_1 = 0.0, $22_1 = 0.0, $23_1 = 0.0, $24_1 = 0.0, $25_1 = 0.0, $26_1 = 0.0;
  $6_1 = Math_sqrt($2_1 * $2_1 + $3_1 * $3_1);
  $6_1 = $6_1 != $6_1 ? 1.0e-06 : $6_1;
  $7_1 = $6_1 > 1.0e-06 ? $6_1 : 1.0e-06;
  $6_1 = $3_1 / $7_1;
  $7_1 = $2_1 / $7_1;
  $2_1 = HEAPF64[$1_1 + 8 >> 3];
  if (($2_1 > 4.0e4 | 0) != ($2_1 > 1500.0 | 0)) {
   HEAP32[$0_1 + 24 >> 2] = 0;
   HEAP32[$0_1 + 28 >> 2] = 0;
   HEAPF64[$0_1 + 16 >> 3] = $6_1;
   HEAP32[$0_1 + 8 >> 2] = 0;
   HEAP32[$0_1 + 12 >> 2] = 0;
   HEAPF64[$0_1 >> 3] = $7_1;
   return;
  }
  $19_1 = HEAP32[1275842];
  block2 : {
   if (!$19_1) {
    $12_1 = $6_1;
    $13_1 = $7_1;
    break block2;
   }
   $23_1 = $4_1 + 100.0;
   $24_1 = $2_1 + 1.0;
   $25_1 = HEAPF64[$1_1 + 16 >> 3];
   $26_1 = HEAPF64[$1_1 >> 3];
   $17 = 9.0;
   $13_1 = $7_1;
   $12_1 = $6_1;
   while (1) {
    $16_1 = $9_1 >>> 0 <= 192 ? 192 : $9_1;
    $1_1 = Math_imul($9_1, 88) + 1057400 | 0;
    block11 : {
     block7 : {
      block3 : {
       block9 : {
        while (1) {
         $5_1 = $9_1;
         if (($5_1 | 0) == ($16_1 | 0)) {
          break block3
         }
         $3_1 = HEAPF64[$1_1 + 72 >> 3];
         block5 : {
          if ($3_1 < 4294967296.0 & $3_1 >= 0.0) {
           $9_1 = ~~$3_1 >>> 0;
           break block5;
          }
          $9_1 = 0;
         }
         $14_1 = $9_1;
         $9_1 = $5_1 + 1 | 0;
         block6 : {
          if (!HEAPU8[$5_1 + 1056852 | 0]) {
           break block6
          }
          $5_1 = $3_1 > 4294967295.0 ? -1 : $3_1 >= 0.0 ? $14_1 : 0;
          $14_1 = ($5_1 | 0) == 2;
          if ($14_1 ^ $2_1 > 4.0e4) {
           break block6
          }
          if ($5_1 >>> 0 > 2) {
           break block7
          }
          $5_1 = Math_imul($5_1, 24);
          $3_1 = 0.0;
          $3_1 = $24_1 - ($14_1 ? HEAPF64[($5_1 + 1057048 | 0) + 8 >> 3] : $3_1);
          if ($3_1 > HEAPF64[$1_1 + 56 >> 3]) {
           break block6
          }
          if (HEAPF64[$1_1 + 48 >> 3] + -6.0 > $3_1) {
           break block6
          }
          $20_1 = HEAPF64[$5_1 + 1057048 >> 3] + HEAPF64[$1_1 >> 3] - $26_1;
          $21_1 = HEAPF64[$5_1 + 1057064 >> 3] + HEAPF64[$1_1 + 8 >> 3] - $25_1;
          $3_1 = $7_1 * $20_1 + $6_1 * $21_1;
          if ($3_1 < -100.0) {
           break block6
          }
          if (!($3_1 > $23_1)) {
           break block9
          }
         }
         $1_1 = $1_1 + 88 | 0;
         if ($9_1 >>> 0 < $19_1 >>> 0) {
          continue
         }
         break;
        };
        HEAPF64[$0_1 + 24 >> 3] = $10;
        HEAPF64[$0_1 + 16 >> 3] = $12_1;
        HEAP32[$0_1 + 8 >> 2] = 0;
        HEAP32[$0_1 + 12 >> 2] = 0;
        HEAPF64[$0_1 >> 3] = $13_1;
        return;
       }
       $22_1 = HEAPF64[$1_1 + 32 >> 3];
       $16_1 = $22_1 > .1;
       $14_1 = $16_1 ? 5 : 1;
       $5_1 = 0;
       while (1) {
        block16 : {
         block12 : {
          block13 : {
           if (!$16_1) {
            $8_1 = $20_1 + HEAPF64[$1_1 + 16 >> 3] * 0.0;
            $11_1 = $21_1 + HEAPF64[$1_1 + 24 >> 3] * 0.0;
            $3_1 = $7_1 * $8_1 + $6_1 * $11_1;
            if ($3_1 < 9.0) {
             break block11
            }
            if ($3_1 > $4_1) {
             break block11
            }
            $15_1 = Math_abs($6_1 * $8_1 - $7_1 * $11_1);
            if ($15_1 < HEAPF64[$1_1 + 40 >> 3] * .7) {
             break block12
            }
            if ($3_1 * .176 < $15_1) {
             break block11
            }
            break block13;
           }
           $18_1 = HEAPF64[$1_1 + 64 >> 3];
           while (1) {
            block15 : {
             block14 : {
              if (!($18_1 > 1.5)) {
               break block14
              }
              switch ($5_1 | 0) {
              case 0:
              case 4:
               break block14;
              default:
               break block15;
              };
             }
             $3_1 = $22_1 * (+($5_1 | 0) * .5 + -1.0);
             $8_1 = $20_1 + $3_1 * HEAPF64[$1_1 + 16 >> 3];
             $11_1 = $21_1 + $3_1 * HEAPF64[$1_1 + 24 >> 3];
             $3_1 = $7_1 * $8_1 + $6_1 * $11_1;
             if ($3_1 < 9.0) {
              break block15
             }
             if ($3_1 > $4_1) {
              break block15
             }
             $15_1 = Math_abs($6_1 * $8_1 - $7_1 * $11_1);
             if ($15_1 < HEAPF64[$1_1 + 40 >> 3] * .7) {
              break block12
             }
             if (!($3_1 * .176 < $15_1)) {
              break block13
             }
            }
            $5_1 = $5_1 + 1 | 0;
            if (($14_1 | 0) > ($5_1 | 0)) {
             continue
            }
            break;
           };
           break block11;
          }
          $5_1 = $5_1 + 1 | 0;
          $18_1 = $3_1 / $4_1 + ($15_1 / $3_1 * 3.0 + .25);
          if (!($17 > $18_1)) {
           break block16
          }
          $10 = Math_sqrt($8_1 * $8_1 + $11_1 * $11_1);
          $12_1 = $11_1 / $10;
          $13_1 = $8_1 / $10;
          $10 = $3_1;
          $17 = $18_1;
          break block16;
         }
         $5_1 = $5_1 + 1 | 0;
         $8_1 = $3_1 / $4_1;
         if (!($17 > $8_1)) {
          break block16
         }
         $17 = $8_1 + 0.0;
         $10 = $3_1;
         $12_1 = $6_1;
         $13_1 = $7_1;
        }
        if (($5_1 | 0) < ($14_1 | 0)) {
         continue
        }
        break;
       };
       break block11;
      }
      HEAPF64[$0_1 + 24 >> 3] = $10;
      HEAPF64[$0_1 + 16 >> 3] = $12_1;
      HEAP32[$0_1 + 8 >> 2] = 0;
      HEAP32[$0_1 + 12 >> 2] = 0;
      HEAPF64[$0_1 >> 3] = $13_1;
      $1($16_1, 192, 1049280);
      wasm2js_trap();
     }
     HEAPF64[$0_1 + 24 >> 3] = $10;
     HEAPF64[$0_1 + 16 >> 3] = $12_1;
     HEAP32[$0_1 + 8 >> 2] = 0;
     HEAP32[$0_1 + 12 >> 2] = 0;
     HEAPF64[$0_1 >> 3] = $13_1;
     $1($5_1, 3, 1049296);
     wasm2js_trap();
    }
    if ($9_1 >>> 0 < $19_1 >>> 0) {
     continue
    }
    break;
   };
  }
  HEAPF64[$0_1 + 24 >> 3] = $10;
  HEAPF64[$0_1 + 16 >> 3] = $12_1;
  HEAP32[$0_1 + 8 >> 2] = 0;
  HEAP32[$0_1 + 12 >> 2] = 0;
  HEAPF64[$0_1 >> 3] = $13_1;
 }
 
 function $14($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7_1 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10 = 0, $11_1 = 0, $12_1 = 0.0, $13_1 = 0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0, $17 = 0, $18_1 = 0, $19_1 = 0.0, $20_1 = 0.0;
  $11_1 = global$0 - 32 | 0;
  global$0 = $11_1;
  $5_1 = Math_imul($0_1, 528);
  HEAP32[$5_1 + 1054568 >> 2] = 0;
  HEAP32[$5_1 + 1054572 >> 2] = 0;
  $3_1 = $5_1 + 1054200 | 0;
  block1 : {
   if (HEAPU8[$5_1 + 1054703 | 0] == 1) {
    HEAP8[$3_1 + 495 | 0] = 0;
    HEAP32[$3_1 + 72 >> 2] = 0;
    HEAP32[$3_1 + 76 >> 2] = -1074790400;
    HEAP32[$3_1 + 64 >> 2] = 0;
    HEAP32[$3_1 + 68 >> 2] = 0;
    HEAP8[$3_1 + 488 | 0] = 20;
    HEAP32[$3_1 + 248 >> 2] = 0;
    HEAP32[$3_1 + 252 >> 2] = 0;
    break block1;
   }
   block3 : {
    if ($1_1) {
     HEAP8[$3_1 + 495 | 0] = 0;
     HEAP32[$3_1 + 72 >> 2] = 0;
     HEAP32[$3_1 + 76 >> 2] = -1074790400;
     HEAP32[$3_1 + 64 >> 2] = 0;
     HEAP32[$3_1 + 68 >> 2] = 0;
     HEAP8[$3_1 + 488 | 0] = 15;
     HEAP32[$3_1 + 248 >> 2] = 0;
     HEAP32[$3_1 + 252 >> 2] = 0;
     $17 = HEAPU8[$3_1 + 506 | 0];
     break block3;
    }
    $2_1 = HEAPF64[$3_1 + 24 >> 3];
    $12_1 = HEAPF64[$3_1 + 32 >> 3];
    $7_1 = HEAPF64[$3_1 + 40 >> 3];
    $6_1 = Math_sqrt($2_1 * $2_1 + $12_1 * $12_1 + $7_1 * $7_1);
    $17 = HEAPU8[$3_1 + 506 | 0];
    $9_1 = ($17 | 0) == 1 ? 0.0 : 16.0;
    if ($6_1 > $9_1) {
     $6_1 = $9_1 / $6_1;
     HEAPF64[$3_1 + 40 >> 3] = $7_1 * $6_1;
     HEAPF64[$3_1 + 32 >> 3] = $12_1 * $6_1;
     HEAPF64[$3_1 + 24 >> 3] = $2_1 * $6_1;
    }
    HEAP8[$3_1 + 495 | 0] = 0;
    HEAP32[$3_1 + 72 >> 2] = 0;
    HEAP32[$3_1 + 76 >> 2] = -1074790400;
    HEAP32[$3_1 + 64 >> 2] = 0;
    HEAP32[$3_1 + 68 >> 2] = 0;
    HEAP8[$3_1 + 488 | 0] = 16;
    HEAP32[$3_1 + 248 >> 2] = 0;
    HEAP32[$3_1 + 252 >> 2] = 0;
    $1_1 = HEAP32[287424];
    if ($1_1 >>> 0 < 64) {
     $5_1 = Math_imul($1_1, 80);
     HEAP32[$5_1 + 1149712 >> 2] = $0_1 ^ 1;
     HEAP32[$5_1 + 1149708 >> 2] = $0_1;
     HEAP32[$5_1 + 1149704 >> 2] = 26;
     $10 = HEAP32[$3_1 + 4 >> 2];
     HEAP32[$5_1 + 1149720 >> 2] = HEAP32[$3_1 >> 2];
     HEAP32[$5_1 + 1149724 >> 2] = $10;
     $10 = HEAP32[$3_1 + 12 >> 2];
     HEAP32[$5_1 + 1149728 >> 2] = HEAP32[$3_1 + 8 >> 2];
     HEAP32[$5_1 + 1149732 >> 2] = $10;
     $10 = HEAP32[$3_1 + 20 >> 2];
     HEAP32[$5_1 + 1149736 >> 2] = HEAP32[$3_1 + 16 >> 2];
     HEAP32[$5_1 + 1149740 >> 2] = $10;
     HEAP32[$5_1 + 1149744 >> 2] = 0;
     HEAP32[$5_1 + 1149748 >> 2] = 0;
     HEAP32[$5_1 + 1149752 >> 2] = 0;
     HEAP32[$5_1 + 1149756 >> 2] = 0;
     HEAP32[$5_1 + 1149760 >> 2] = 0;
     HEAP32[$5_1 + 1149764 >> 2] = 0;
     HEAP32[$5_1 + 1149776 >> 2] = 0;
     HEAP32[$5_1 + 1149780 >> 2] = 1072693248;
     HEAP32[$5_1 + 1149768 >> 2] = 858993459;
     HEAP32[$5_1 + 1149772 >> 2] = 1071854387;
     HEAP32[287424] = $1_1 + 1;
     $1_1 = HEAP32[264301] + 1 | 0;
     HEAP32[$5_1 + 1149716 >> 2] = $1_1;
     HEAP32[264301] = $1_1;
    }
    if (HEAPU8[$3_1 + 510 | 0] != 1) {
     break block3
    }
    HEAP32[$3_1 + 64 >> 2] = 0;
    HEAP32[$3_1 + 68 >> 2] = 1076363264;
   }
   HEAP8[$3_1 + 510 | 0] = 0;
   HEAP8[$3_1 + 506 | 0] = 0;
   $2_1 = HEAPF64[$3_1 + 312 >> 3];
   $2_1 = $2_1 != $2_1 ? 14.0 : $2_1;
   HEAPF64[$3_1 + 312 >> 3] = $2_1 > 14.0 ? $2_1 : 14.0;
   $18_1 = $0_1 ^ 1;
   $5_1 = Math_imul($18_1, 528);
   $1_1 = $5_1 + 1054200 | 0;
   $4_1 = HEAPU8[$5_1 + 1054688 | 0];
   $2_1 = HEAPF64[$5_1 + 1054216 >> 3];
   $12_1 = HEAPF64[$5_1 + 1054200 >> 3];
   block7 : {
    if (($17 | 0) != 1) {
     $9_1 = HEAPF64[$3_1 >> 3];
     $7_1 = $12_1 - $9_1;
     $12_1 = HEAPF64[$3_1 + 8 >> 3];
     $6_1 = HEAPF64[$1_1 + 8 >> 3] - $12_1;
     $8_1 = $7_1 * $7_1 + $6_1 * $6_1;
     $6_1 = HEAPF64[$3_1 + 16 >> 3];
     $2_1 = $2_1 - $6_1;
     if (Math_sqrt($8_1 + $2_1 * $2_1) < 420.0) {
      break block1
     }
     if ($4_1 >>> 0 > 23) {
      break block7
     }
     if (1 << $4_1 & 11812864) {
      break block1
     }
     break block7;
    }
    HEAP32[264332] = 0;
    HEAP32[264333] = 0;
    if (1 << $4_1 & 11812864 ? $4_1 >>> 0 <= 23 : 0) {
     break block1
    }
    $6_1 = HEAPF64[$3_1 + 16 >> 3];
    $2_1 = $2_1 - $6_1;
    $9_1 = HEAPF64[$3_1 >> 3];
    $7_1 = $12_1 - $9_1;
    $12_1 = HEAPF64[$3_1 + 8 >> 3];
   }
   $14_1 = 1.0;
   $8_1 = HEAPF64[$3_1 + 152 >> 3];
   $16_1 = -$8_1;
   $20_1 = $8_1 * $8_1;
   $8_1 = HEAPF64[$3_1 + 168 >> 3];
   $4_1 = Math_sqrt($20_1 + $8_1 * $8_1) < .2;
   $7_1 = $4_1 ? $7_1 : $16_1;
   $2_1 = $4_1 ? $2_1 : -$8_1;
   $4_1 = Math_sqrt($7_1 * $7_1 + $2_1 * $2_1) < .2;
   $7_1 = $4_1 ? 0.0 : $7_1;
   $2_1 = $4_1 ? 1.0 : $2_1;
   $8_1 = Math_sqrt($7_1 * $7_1 + $2_1 * $2_1);
   if ($8_1 > 1.0e-09) {
    $8_1 = 1.0 / $8_1;
    $14_1 = $2_1 * $8_1;
    $19_1 = $8_1 * 0.0;
    $15_1 = $7_1 * $8_1;
   }
   $7_1 = $9_1 + $15_1 * 12.5;
   $8_1 = $6_1 + $14_1 * 12.5;
   block10 : {
    if ($12_1 > 1500.0) {
     break block10
    }
    HEAPF64[$11_1 + 24 >> 3] = $8_1;
    HEAPF64[$11_1 + 8 >> 3] = $7_1;
    $2_1 = $12_1 + $19_1 * 12.5;
    HEAPF64[$11_1 + 16 >> 3] = $2_1;
    if ($2_1 > 4.0e4 ^ $2_1 > 1500.0) {
     break block10
    }
    $4_1 = 0;
    $13_1 = HEAP32[1275842];
    if (!$13_1) {
     break block10
    }
    $10 = 1057472;
    block11 : {
     while (1) {
      if (($4_1 | 0) == 192) {
       break block11
      }
      block13 : {
       block12 : {
        if (HEAPU8[$4_1 + 1056852 | 0] != 1) {
         break block12
        }
        if ((!(HEAPF64[$10 >> 3] > 1.5) | 0) == ($2_1 > 4.0e4 | 0)) {
         break block12
        }
        if ($15($4_1, $11_1 + 8 | 0, 1.0)) {
         break block13
        }
       }
       $10 = $10 + 88 | 0;
       $4_1 = $4_1 + 1 | 0;
       if (($4_1 | 0) != ($13_1 | 0)) {
        continue
       }
       break block10;
      }
      break;
     };
     $2_1 = $12_1 + 0.0;
     HEAPF64[$11_1 + 16 >> 3] = $2_1;
     $8_1 = $6_1 + ($15_1 * .867423225594017 + $14_1 * .49757104789172696) * 12.5;
     HEAPF64[$11_1 + 24 >> 3] = $8_1;
     $7_1 = $9_1 + ($15_1 * .49757104789172696 - $14_1 * .867423225594017) * 12.5;
     HEAPF64[$11_1 + 8 >> 3] = $7_1;
     if ($12_1 > 4.0e4) {
      break block10
     }
     $4_1 = 0;
     $13_1 = HEAP32[1275842];
     if (!$13_1) {
      break block10
     }
     $10 = 1057472;
     while (1) {
      if (($4_1 | 0) == 192) {
       break block11
      }
      block15 : {
       block14 : {
        if (HEAPU8[$4_1 + 1056852 | 0] != 1) {
         break block14
        }
        if (HEAPF64[$10 >> 3] > 1.5) {
         break block14
        }
        if ($15($4_1, $11_1 + 8 | 0, 1.0)) {
         break block15
        }
       }
       $10 = $10 + 88 | 0;
       $4_1 = $4_1 + 1 | 0;
       if (($4_1 | 0) == ($13_1 | 0)) {
        break block10
       }
       continue;
      }
      break;
     };
     HEAPF64[$11_1 + 16 >> 3] = $2_1;
     $8_1 = $6_1 + ($15_1 * .8632093666488737 + $14_1 * -.5048461045998576) * 12.5;
     HEAPF64[$11_1 + 24 >> 3] = $8_1;
     $7_1 = $9_1 + ($15_1 * -.5048461045998576 - $14_1 * .8632093666488737) * 12.5;
     HEAPF64[$11_1 + 8 >> 3] = $7_1;
     $4_1 = 0;
     $13_1 = HEAP32[1275842];
     if (!$13_1) {
      break block10
     }
     $10 = 1057472;
     while (1) {
      if (($4_1 | 0) == 192) {
       break block11
      }
      block17 : {
       block16 : {
        if (HEAPU8[$4_1 + 1056852 | 0] != 1) {
         break block16
        }
        if (HEAPF64[$10 >> 3] > 1.5) {
         break block16
        }
        if ($15($4_1, $11_1 + 8 | 0, 1.0)) {
         break block17
        }
       }
       $10 = $10 + 88 | 0;
       $4_1 = $4_1 + 1 | 0;
       if (($4_1 | 0) == ($13_1 | 0)) {
        break block10
       }
       continue;
      }
      break;
     };
     HEAPF64[$11_1 + 16 >> 3] = $2_1;
     $8_1 = $6_1 + ($15_1 * -.008407247367149063 + $14_1 * -.999964658471342) * 12.5;
     HEAPF64[$11_1 + 24 >> 3] = $8_1;
     $7_1 = $9_1 + ($15_1 * -.999964658471342 + $14_1 * .008407247367149063) * 12.5;
     HEAPF64[$11_1 + 8 >> 3] = $7_1;
     $4_1 = 0;
     $13_1 = HEAP32[1275842];
     if (!$13_1) {
      break block10
     }
     $10 = 1057472;
     while (1) {
      if (($4_1 | 0) == 192) {
       break block11
      }
      block19 : {
       block18 : {
        if (HEAPU8[$4_1 + 1056852 | 0] != 1) {
         break block18
        }
        if (HEAPF64[$10 >> 3] > 1.5) {
         break block18
        }
        if ($15($4_1, $11_1 + 8 | 0, 1.0)) {
         break block19
        }
       }
       $10 = $10 + 88 | 0;
       $4_1 = $4_1 + 1 | 0;
       if (($4_1 | 0) == ($13_1 | 0)) {
        break block10
       }
       continue;
      }
      break;
     };
     HEAPF64[$11_1 + 16 >> 3] = $2_1;
     $8_1 = $6_1 + ($15_1 * -.8715757724135882 + $14_1 * -.4902608213406994) * 12.5;
     HEAPF64[$11_1 + 24 >> 3] = $8_1;
     $7_1 = $9_1 + ($15_1 * -.4902608213406994 + $14_1 * .8715757724135882) * 12.5;
     HEAPF64[$11_1 + 8 >> 3] = $7_1;
     $4_1 = 0;
     $13_1 = HEAP32[1275842];
     if (!$13_1) {
      break block10
     }
     $10 = 1057472;
     while (1) {
      if (($4_1 | 0) == 192) {
       break block11
      }
      block21 : {
       block20 : {
        if (HEAPU8[$4_1 + 1056852 | 0] != 1) {
         break block20
        }
        if (HEAPF64[$10 >> 3] > 1.5) {
         break block20
        }
        if ($15($4_1, $11_1 + 8 | 0, 1.0)) {
         break block21
        }
       }
       $10 = $10 + 88 | 0;
       $4_1 = $4_1 + 1 | 0;
       if (($4_1 | 0) == ($13_1 | 0)) {
        break block10
       }
       continue;
      }
      break;
     };
     HEAPF64[$11_1 + 16 >> 3] = $2_1;
     $8_1 = $6_1 + ($14_1 * .5120854772418407 - $15_1 * .858934493426592) * 12.5;
     HEAPF64[$11_1 + 24 >> 3] = $8_1;
     $7_1 = $9_1 + ($15_1 * .5120854772418407 + $14_1 * .858934493426592) * 12.5;
     HEAPF64[$11_1 + 8 >> 3] = $7_1;
     $4_1 = 0;
     $13_1 = HEAP32[1275842];
     if (!$13_1) {
      break block10
     }
     $10 = 1057472;
     while (1) {
      if (($4_1 | 0) == 192) {
       break block11
      }
      block23 : {
       block22 : {
        if (HEAPU8[$4_1 + 1056852 | 0] != 1) {
         break block22
        }
        if (HEAPF64[$10 >> 3] > 1.5) {
         break block22
        }
        if ($15($4_1, $11_1 + 8 | 0, 1.0)) {
         break block23
        }
       }
       $10 = $10 + 88 | 0;
       $4_1 = $4_1 + 1 | 0;
       if (($4_1 | 0) == ($13_1 | 0)) {
        break block10
       }
       continue;
      }
      break;
     };
     $7_1 = $9_1 + ($15_1 * .9998586363834151 - $14_1 * .0168139004843506) * 12.5;
     $8_1 = $6_1 + ($15_1 * .0168139004843506 + $14_1 * .9998586363834151) * 12.5;
     break block10;
    }
    $1(192, 192, 1048968);
    wasm2js_trap();
   }
   $2_1 = $7($7_1, $8_1);
   $9_1 = $7($9_1, $6_1);
   HEAPF64[$1_1 + 16 >> 3] = $8_1;
   HEAPF64[$1_1 >> 3] = $7_1;
   $4_1 = $5_1 + 1054224 | 0;
   HEAP32[$4_1 >> 2] = 0;
   HEAP32[$4_1 + 4 >> 2] = 0;
   HEAP32[$4_1 + 8 >> 2] = 0;
   HEAP32[$4_1 + 12 >> 2] = 0;
   HEAP32[$4_1 + 16 >> 2] = 0;
   HEAP32[$4_1 + 20 >> 2] = 0;
   $5_1 = $5_1 + 1054328 | 0;
   HEAP32[$5_1 >> 2] = 0;
   HEAP32[$5_1 + 4 >> 2] = 0;
   HEAP32[$5_1 + 8 >> 2] = 0;
   HEAP32[$5_1 + 12 >> 2] = 0;
   $6_1 = $12_1 != $12_1 ? $2_1 : $12_1;
   $16_1 = $2_1 != $2_1 ? $6_1 : $2_1;
   $12_1 = $12_1 - $9_1 < 3.0 ? $2_1 : $6_1 > $16_1 ? $6_1 : $16_1;
   HEAPF64[$1_1 + 8 >> 3] = $12_1;
   if ($12_1 - $7($7_1, $8_1) > 4.0) {
    HEAP8[$1_1 + 508 | 0] = 1
   }
   HEAP8[$1_1 + 495 | 0] = 0;
   HEAP32[$1_1 + 72 >> 2] = 0;
   HEAP32[$1_1 + 76 >> 2] = -1074790400;
   HEAP32[$1_1 + 64 >> 2] = 0;
   HEAP32[$1_1 + 68 >> 2] = 0;
   HEAP8[$1_1 + 488 | 0] = 1;
   HEAP32[$1_1 + 248 >> 2] = 0;
   HEAP32[$1_1 + 252 >> 2] = 0;
   HEAP32[$1_1 + 312 >> 2] = 0;
   HEAP32[$1_1 + 316 >> 2] = 1078460416;
   HEAP32[$1_1 + 112 >> 2] = 0;
   HEAP32[$1_1 + 116 >> 2] = 1076363264;
   $5_1 = HEAPF64[($0_1 << 3) + 1057208 >> 3] > 0.0 ? Math_imul($0_1, 24) + 1057224 | 0 : $3_1;
   $2_1 = HEAPF64[$5_1 >> 3] - HEAPF64[$1_1 >> 3];
   $6_1 = HEAPF64[$5_1 + 8 >> 3] - HEAPF64[$1_1 + 8 >> 3];
   $9_1 = HEAPF64[$5_1 + 16 >> 3] - HEAPF64[$1_1 + 16 >> 3];
   $16_1 = Math_sqrt($2_1 * $2_1 + $6_1 * $6_1 + $9_1 * $9_1);
   if (!($16_1 < .4)) {
    $2_1 = $127($2_1, $9_1);
    $9_1 = HEAPF64[$1_1 + 48 >> 3];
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
    HEAPF64[$1_1 + 48 >> 3] = $9_1 + $2_1;
    $2_1 = $125($6_1 / $16_1);
    $6_1 = HEAPF64[$1_1 + 56 >> 3];
    HEAPF64[$1_1 + 56 >> 3] = $6_1 + ($2_1 - $6_1);
   }
   $5_1 = HEAPF64[($18_1 << 3) + 1057208 >> 3] > 0.0 ? Math_imul($18_1, 24) + 1057224 | 0 : $1_1;
   $2_1 = HEAPF64[$5_1 >> 3] - HEAPF64[$3_1 >> 3];
   $6_1 = HEAPF64[$5_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
   $9_1 = HEAPF64[$5_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
   $16_1 = Math_sqrt($2_1 * $2_1 + $6_1 * $6_1 + $9_1 * $9_1);
   if (!($16_1 < .4)) {
    $2_1 = $127($2_1, $9_1);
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
    $2_1 = $125($6_1 / $16_1);
    $6_1 = HEAPF64[$3_1 + 56 >> 3];
    HEAPF64[$3_1 + 56 >> 3] = $6_1 + ($2_1 - $6_1);
   }
   $5_1 = HEAP32[287424];
   if ($5_1 >>> 0 >= 64) {
    break block1
   }
   $3_1 = Math_imul($5_1, 80);
   HEAP32[$3_1 + 1149776 >> 2] = 0;
   HEAP32[$3_1 + 1149780 >> 2] = 0;
   HEAPF64[$3_1 + 1149760 >> 3] = $14_1;
   HEAPF64[$3_1 + 1149752 >> 3] = $19_1;
   HEAPF64[$3_1 + 1149744 >> 3] = $15_1;
   HEAPF64[$3_1 + 1149736 >> 3] = $8_1;
   HEAPF64[$3_1 + 1149728 >> 3] = $12_1;
   HEAPF64[$3_1 + 1149720 >> 3] = $7_1;
   HEAP32[$3_1 + 1149712 >> 2] = $0_1;
   HEAP32[$3_1 + 1149708 >> 2] = $18_1;
   HEAP32[$3_1 + 1149704 >> 2] = 40;
   HEAP32[287424] = $5_1 + 1;
   $5_1 = HEAP32[264301] + 1 | 0;
   HEAP32[$3_1 + 1149716 >> 2] = $5_1;
   HEAP32[264301] = $5_1;
   HEAPF64[$3_1 + 1149768 >> 3] = ($17 | 0) == 1 ? 1.0 : 0.0;
  }
  global$0 = $11_1 + 32 | 0;
 }
 
 function $15($0_1, $1_1, $2_1) {
  var $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0.0, $6_1 = 0.0, $7_1 = 0.0, $8_1 = 0, $9_1 = 0.0, $10 = 0.0, $11_1 = 0, $12_1 = 0.0, $13_1 = 0, $14_1 = 0, $15_1 = 0.0, $16_1 = 0.0;
  block4 : {
   $14_1 = Math_imul($0_1, 88);
   $3_1 = HEAPF64[$14_1 + 1057472 >> 3];
   $0_1 = $3_1 >= 0.0;
   block1 : {
    if ($3_1 < 4294967296.0 & $0_1) {
     $8_1 = ~~$3_1 >>> 0;
     break block1;
    }
    $8_1 = 0;
   }
   $8_1 = $3_1 > 4294967295.0 ? -1 : $0_1 ? $8_1 : 0;
   if ($8_1 >>> 0 <= 2) {
    $11_1 = Math_imul($8_1, 24);
    $0_1 = $14_1 + 1057400 | 0;
    $6_1 = HEAPF64[$1_1 >> 3] - HEAPF64[$11_1 + 1057048 >> 3] - HEAPF64[$0_1 >> 3];
    $4_1 = HEAPF64[$0_1 + 32 >> 3];
    $7_1 = HEAPF64[$0_1 + 40 >> 3];
    $3_1 = $2_1 + ($4_1 + $7_1 * 1.35);
    if (Math_abs($6_1) > $3_1) {
     return 0
    }
    $5_1 = HEAPF64[$1_1 + 16 >> 3] - HEAPF64[$11_1 + 1057064 >> 3] - HEAPF64[$0_1 + 8 >> 3];
    if (!($3_1 < Math_abs($5_1))) {
     break block4
    }
    return 0;
   }
   $1($8_1, 3, 1049232);
   wasm2js_trap();
  }
  $3_1 = HEAPF64[$1_1 + 8 >> 3] - (($8_1 | 0) == 2 ? HEAPF64[($11_1 + 1057048 | 0) + 8 >> 3] : 0.0);
  $15_1 = HEAPF64[$0_1 + 56 >> 3];
  if ($3_1 > $15_1) {
   return 0
  }
  $12_1 = HEAPF64[$0_1 + 48 >> 3];
  if ($3_1 < $12_1 - ($8_1 ? 0.0 : 30.0)) {
   return 0
  }
  $10 = HEAPF64[$0_1 + 16 >> 3];
  $16_1 = HEAPF64[$0_1 + 24 >> 3];
  $9_1 = $5_1 * $10 - $6_1 * $16_1;
  $6_1 = $6_1 * $10 + $5_1 * $16_1;
  $3_1 = $3_1 - $12_1;
  block8 : {
   $5_1 = HEAPF64[$0_1 + 64 >> 3];
   if (!($5_1 > 1.5)) {
    $10 = $9_1 * $9_1;
    $5_1 = -$4_1;
    $9_1 = $6_1 != $6_1 ? $5_1 : $6_1;
    $5_1 = $5_1 != $5_1 ? $9_1 : $5_1;
    $5_1 = $5_1 < $9_1 ? $9_1 : $5_1;
    $5_1 = $5_1 != $5_1 ? $4_1 : $5_1;
    $4_1 = $4_1 != $4_1 ? $5_1 : $4_1;
    $4_1 = $6_1 - ($4_1 > $5_1 ? $5_1 : $4_1);
    $3_1 = $3_1 / ($15_1 - $12_1);
    $3_1 = $3_1 != $3_1 ? 0.0 : $3_1;
    $13_1 = Math_sqrt($10 + $4_1 * $4_1) < $2_1 + $7_1 * (Math_min($3_1 > 0.0 ? $3_1 : 0.0, 1.0) * -.45 + 1.25);
    break block8;
   }
   $4_1 = HEAPF64[$0_1 + 80 >> 3];
   $2_1 = $2_1 / $4_1;
   $7_1 = $3_1 / $4_1;
   $3_1 = Math_abs($9_1) / $4_1;
   $4_1 = $6_1 / $4_1;
   block10 : {
    if (!($5_1 > 2.5)) {
     if ($2_1 + 17.0 > $3_1) {
      break block10
     }
     return 0;
    }
    if (!($2_1 + 3.1 > $3_1)) {
     break block8
    }
    $3_1 = $4_1 / ($2_1 + 13.4);
    $5_1 = $3_1 * $3_1;
    $3_1 = ($7_1 + 1.0) / 18.0;
    if (!($5_1 + $3_1 * $3_1 < 1.0)) {
     break block8
    }
    $3_1 = $4_1 / (6.3 - $2_1);
    $2_1 = $3_1 * $3_1;
    $3_1 = ($7_1 + -.5) / 10.2;
    return $2_1 + $3_1 * $3_1 > 1.0;
   }
   $3_1 = ($4_1 + 10.0) / 24.0;
   $2_1 = $3_1 * $3_1;
   $3_1 = ($7_1 + -10.0) / 26.0;
   if (!($2_1 + $3_1 * $3_1 > 1.0)) {
    return 0
   }
   $13_1 = 1;
   $3_1 = ($4_1 + 4.0) / 66.0;
   $2_1 = $3_1 * $3_1;
   $3_1 = ($7_1 + 6.0) / 80.0;
   if ($2_1 + $3_1 * $3_1 < 1.0) {
    break block8
   }
   $3_1 = ($4_1 + 66.0) / 30.0;
   $2_1 = $3_1 * $3_1;
   $3_1 = ($7_1 + 4.0) / 20.0;
   if ($2_1 + $3_1 * $3_1 < 1.0) {
    break block8
   }
   if (!($4_1 > 8.0)) {
    return 0
   }
   $13_1 = 0;
   if (!($4_1 < 132.0)) {
    break block8
   }
   $3_1 = (($4_1 + -20.0) / 118.0 + -.05) / .95;
   $3_1 = $3_1 != $3_1 ? 0.0 : $3_1;
   $3_1 = Math_min($3_1 > 0.0 ? $3_1 : 0.0, 1.0);
   return (1.0 - $3_1 * $3_1 * (3.0 - ($3_1 + $3_1))) * 56.0 + -6.0 > $7_1;
  }
  return $13_1;
 }
 
 function $16($0_1, $1_1, $2_1) {
  var $3_1 = 0.0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0.0, $7_1 = 0.0, $8_1 = 0, $9_1 = 0, $10 = 0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0, $14_1 = 0;
  $9_1 = global$0 - 32 | 0;
  global$0 = $9_1;
  $3_1 = Math_sqrt($1_1 * $1_1 + $2_1 * $2_1);
  block1 : {
   if ($3_1 < 5.0) {
    $2_1 = .8;
    $1_1 = -.6;
    break block1;
   }
   $2_1 = $2_1 / $3_1;
   $1_1 = $1_1 / $3_1;
  }
  $3_1 = $3_1 != $3_1 ? 116.0 : $3_1;
  $11_1 = Math_min($3_1 > 116.0 ? $3_1 : 116.0, 172.0);
  block11 : {
   while (1) {
    $6_1 = $11_1 * $1_1;
    $3_1 = Math_abs($6_1);
    block8 : {
     block12 : {
      block7 : {
       $12_1 = $2_1;
       $7_1 = $11_1 * $2_1;
       $2_1 = Math_abs($7_1);
       block2 : {
        if ($2_1 >= 320.0) {
         break block2
        }
        if ($3_1 >= 320.0) {
         break block2
        }
        $5_1 = ($6_1 + 320.0) * .4;
        $4_1 = $5_1 >= 0.0;
        if ($5_1 < 4294967296.0 & $5_1 >= 0.0) {
         $8_1 = ~~$5_1 >>> 0
        } else {
         $8_1 = 0
        }
        $4_1 = $5_1 > 4294967295.0 ? -1 : $4_1 ? $8_1 : 0;
        $5_1 = ($7_1 + 320.0) * .4;
        $8_1 = $5_1 >= 0.0;
        if ($5_1 < 4294967296.0 & $5_1 >= 0.0) {
         $10 = ~~$5_1 >>> 0
        } else {
         $10 = 0
        }
        $4_1 = $4_1 + (($5_1 > 4294967295.0 ? -1 : $8_1 ? $10 : 0) << 8) | 0;
        if ($4_1 >>> 0 >= 65536) {
         break block7
        }
        if (HEAPU8[$4_1 + 1074296 | 0] == 1) {
         break block8
        }
       }
       $3_1 = $3_1 != $3_1 ? $2_1 : $3_1;
       $2_1 = $2_1 != $2_1 ? $3_1 : $2_1;
       block10 : {
        if (($2_1 < $3_1 ? $3_1 : $2_1) < 1150.0) {
         if (!($0(1416968, 921600, 960, 1200.0, $6_1, $7_1) < 6.0)) {
          break block8
         }
         $3_1 = $0(1416968, 921600, 960, 1200.0, $6_1, $7_1);
         break block10;
        }
        if (!($0(1154824, 65536, 256, 14.0e3, $6_1, $7_1) < 6.0)) {
         break block8
        }
        $3_1 = $0(1154824, 65536, 256, 14.0e3, $6_1, $7_1);
       }
       HEAPF64[$9_1 + 24 >> 3] = $7_1;
       HEAPF64[$9_1 + 8 >> 3] = $6_1;
       $3_1 = $3_1 + 1.0;
       HEAPF64[$9_1 + 16 >> 3] = $3_1;
       $10 = $3_1 > 4.0e4;
       if ($10 ^ $3_1 > 1500.0) {
        break block11
       }
       $13_1 = HEAP32[1275842];
       if (!$13_1) {
        break block11
       }
       $4_1 = 0;
       $8_1 = 1057472;
       while (1) {
        if (($4_1 | 0) == 192) {
         break block12
        }
        block13 : {
         if (HEAPU8[$4_1 + 1056852 | 0] != 1) {
          break block13
         }
         if ((!(HEAPF64[$8_1 >> 3] > 1.5) | 0) == ($10 | 0)) {
          break block13
         }
         if ($15($4_1, $9_1 + 8 | 0, 4.0)) {
          break block8
         }
        }
        $8_1 = $8_1 + 88 | 0;
        $4_1 = $4_1 + 1 | 0;
        if (($4_1 | 0) != ($13_1 | 0)) {
         continue
        }
        break;
       };
       break block11;
      }
      $1($4_1, 65536, 1048892);
      wasm2js_trap();
     }
     $1(192, 192, 1048968);
     wasm2js_trap();
    }
    $2_1 = $12_1 * .8775825618903728 + $1_1 * .479425538604203;
    $1_1 = $1_1 * .8775825618903728 - $12_1 * .479425538604203;
    $14_1 = $14_1 + 1 | 0;
    if (($14_1 | 0) != 12) {
     continue
    }
    break;
   };
   $7_1 = $11_1 * $2_1;
   $6_1 = $11_1 * $1_1;
  }
  HEAPF64[$0_1 + 8 >> 3] = $7_1;
  HEAPF64[$0_1 >> 3] = $6_1;
  global$0 = $9_1 + 32 | 0;
 }
 
 function $18($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7_1 = 0.0, $8_1 = 0, $9_1 = 0.0, $10 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0, $17 = 0, $18_1 = 0.0, $19_1 = 0.0, $20_1 = 0, $21_1 = 0.0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0;
  $3_1 = Math_imul($0_1, 528);
  $25_1 = HEAPU8[$3_1 + 1054694 | 0];
  $8_1 = $25_1 & $1_1;
  block : {
   if (!$8_1) {
    break block
   }
   $5_1 = HEAP32[$3_1 + 1054724 >> 2];
   $24_1 = HEAPU8[$3_1 + 1054699 | 0];
   $16_1 = HEAPF64[$3_1 + 1054304 >> 3];
   $9_1 = HEAPF64[$3_1 + 1054296 >> 3];
   $7_1 = HEAPF64[$3_1 + 1054288 >> 3];
   $2_1 = $0_1 ^ 1;
   $17 = Math_imul($2_1, 528);
   $22_1 = $17 + 1054200 | 0;
   $23_1 = HEAPF64[($2_1 << 3) + 1057208 >> 3] > 0.0 ? Math_imul($2_1, 24) + 1057224 | 0 : $22_1;
   $1_1 = $3_1 + 1054200 | 0;
   $11_1 = HEAPF64[$23_1 >> 3] - HEAPF64[$1_1 >> 3];
   $10 = $11_1 * $11_1;
   $15_1 = HEAPF64[$23_1 + 8 >> 3] - HEAPF64[$1_1 + 8 >> 3];
   $18_1 = HEAPF64[$1_1 + 16 >> 3];
   $12_1 = HEAPF64[$23_1 + 16 >> 3] - $18_1;
   $19_1 = $12_1 * $12_1;
   $6_1 = Math_sqrt($10 + $15_1 * $15_1 + $19_1);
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
               $20_1 = HEAPU8[$17 + 1054688 | 0];
               if (($20_1 | 0) == 14) {
                $21_1 = HEAPF64[$17 + 1054264 >> 3];
                $2_1 = HEAPU8[$22_1 + 503 | 0] | HEAPU8[$22_1 + 506 | 0];
                $3_1 = HEAPF64[$22_1 + 264 >> 3] < 2.5;
                $17 = $7_1 > 90.0;
                block2 : {
                 if (!$17) {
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
                if (HEAP32[264208] != 1) {
                 break block
                }
                HEAP8[$1_1 + 488 | 0] = 4;
                HEAP8[$1_1 + 495 | 0] = 0;
                HEAP32[$1_1 + 72 >> 2] = 0;
                HEAP32[$1_1 + 76 >> 2] = -1074790400;
                HEAP32[$1_1 + 64 >> 2] = 0;
                HEAP32[$1_1 + 68 >> 2] = 0;
                HEAP32[$1_1 + 248 >> 2] = 0;
                HEAP32[$1_1 + 252 >> 2] = 0;
                HEAP8[$1_1 + 514 | 0] = 1;
                HEAP8[$1_1 + 493 | 0] = 0;
                HEAP8[$1_1 + 494 | 0] = 0;
                HEAP8[$1_1 + 491 | 0] = 0;
                HEAPF64[$1_1 + 120 >> 3] = HEAPF64[$1_1 + 128 >> 3];
                break block8;
               }
               if (($8_1 | 0) != 4) {
                break block9
               }
               break block10;
              }
              if (!(!($2_1 & 255) & ($17 & $21_1 > 3.0) & $3_1)) {
               break block10
              }
              HEAPF64[$1_1 + 88 >> 3] = $7_1 + -90.0;
              $2_1 = Math_imul($0_1, 528);
              HEAP8[$2_1 + 1054695 | 0] = 0;
              HEAP32[$2_1 + 1054272 >> 2] = 0;
              HEAP32[$2_1 + 1054276 >> 2] = -1074790400;
              HEAP32[$2_1 + 1054264 >> 2] = 0;
              HEAP32[$2_1 + 1054268 >> 2] = 0;
              HEAP8[$2_1 + 1054688 | 0] = 17;
              HEAP32[$2_1 + 1054448 >> 2] = 0;
              HEAP32[$2_1 + 1054452 >> 2] = 0;
              HEAP8[$2_1 + 1054691 | 0] = 0;
              $5_1 = HEAP32[$2_1 + 1054204 >> 2];
              HEAP32[$2_1 + 1054384 >> 2] = HEAP32[$2_1 + 1054200 >> 2];
              HEAP32[$2_1 + 1054388 >> 2] = $5_1;
              $5_1 = HEAP32[$2_1 + 1054212 >> 2];
              HEAP32[$2_1 + 1054392 >> 2] = HEAP32[$2_1 + 1054208 >> 2];
              HEAP32[$2_1 + 1054396 >> 2] = $5_1;
              $5_1 = HEAP32[$2_1 + 1054220 >> 2];
              HEAP32[$2_1 + 1054400 >> 2] = HEAP32[$2_1 + 1054216 >> 2];
              HEAP32[$2_1 + 1054404 >> 2] = $5_1;
              $3_1 = HEAP32[287424];
              if ($3_1 >>> 0 < 64) {
               $4_1 = Math_imul($3_1, 80);
               $8_1 = $0_1 ^ 1;
               HEAP32[$4_1 + 1149712 >> 2] = $8_1;
               HEAP32[$4_1 + 1149708 >> 2] = $0_1;
               HEAP32[$4_1 + 1149704 >> 2] = 20;
               $2_1 = $2_1 + 1054200 | 0;
               $0_1 = HEAP32[$2_1 >> 2];
               $5_1 = HEAP32[$2_1 + 4 >> 2];
               HEAP32[$4_1 + 1149720 >> 2] = $0_1;
               HEAP32[$4_1 + 1149724 >> 2] = $5_1;
               $5_1 = HEAP32[$2_1 + 12 >> 2];
               HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$2_1 + 8 >> 2];
               HEAP32[$4_1 + 1149732 >> 2] = $5_1;
               $5_1 = HEAP32[$2_1 + 20 >> 2];
               HEAP32[$4_1 + 1149736 >> 2] = HEAP32[$2_1 + 16 >> 2];
               HEAP32[$4_1 + 1149740 >> 2] = $5_1;
               $2_1 = HEAP32[264301] + 1 | 0;
               HEAP32[$4_1 + 1149716 >> 2] = $2_1;
               HEAP32[264301] = $2_1;
               $2_1 = Math_imul($8_1, 528);
               $0_1 = HEAP32[$2_1 + 1054352 >> 2];
               $5_1 = HEAP32[$2_1 + 1054356 >> 2];
               HEAP32[$4_1 + 1149744 >> 2] = $0_1;
               HEAP32[$4_1 + 1149748 >> 2] = $5_1;
               $5_1 = HEAP32[$2_1 + 1054364 >> 2];
               HEAP32[$4_1 + 1149752 >> 2] = HEAP32[$2_1 + 1054360 >> 2];
               HEAP32[$4_1 + 1149756 >> 2] = $5_1;
               $5_1 = HEAP32[$2_1 + 1054372 >> 2];
               HEAP32[$4_1 + 1149760 >> 2] = HEAP32[$2_1 + 1054368 >> 2];
               HEAP32[$4_1 + 1149764 >> 2] = $5_1;
               HEAP32[$4_1 + 1149776 >> 2] = 0;
               HEAP32[$4_1 + 1149780 >> 2] = 0;
               HEAP32[$4_1 + 1149768 >> 2] = 0;
               HEAP32[$4_1 + 1149772 >> 2] = 1072693248;
               HEAP32[287424] = $3_1 + 1;
              }
              break block11;
             }
             $3_1 = HEAPU8[$3_1 + 1054700 | 0];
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
             if (HEAP32[264208] != 1) {
              break block13
             }
             if (HEAPU8[1057152]) {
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
            $19($0_1);
            return 0;
           }
           if (($3_1 & 255) == 3 & ($24_1 | 0) != 0) {
            break block16
           }
           if (!($6_1 < 4.6)) {
            HEAP8[$1_1 + 495 | 0] = 0;
            HEAP32[$1_1 + 72 >> 2] = 0;
            HEAP32[$1_1 + 76 >> 2] = -1074790400;
            HEAP32[$1_1 + 64 >> 2] = 0;
            HEAP32[$1_1 + 68 >> 2] = 0;
            HEAP8[$1_1 + 488 | 0] = 2;
            HEAP32[$1_1 + 248 >> 2] = 0;
            HEAP32[$1_1 + 252 >> 2] = 0;
            $4_1 = HEAP32[287424];
            if ($4_1 >>> 0 >= 64) {
             break block11
            }
            $3_1 = Math_imul($4_1, 80);
            HEAP32[$3_1 + 1149712 >> 2] = $2_1;
            HEAP32[$3_1 + 1149708 >> 2] = $0_1;
            HEAP32[$3_1 + 1149704 >> 2] = 28;
            $5_1 = HEAP32[$1_1 + 4 >> 2];
            HEAP32[$3_1 + 1149720 >> 2] = HEAP32[$1_1 >> 2];
            HEAP32[$3_1 + 1149724 >> 2] = $5_1;
            $2_1 = HEAP32[$1_1 + 12 >> 2];
            HEAP32[$3_1 + 1149728 >> 2] = HEAP32[$1_1 + 8 >> 2];
            HEAP32[$3_1 + 1149732 >> 2] = $2_1;
            $5_1 = HEAP32[$1_1 + 20 >> 2];
            HEAP32[$3_1 + 1149736 >> 2] = HEAP32[$1_1 + 16 >> 2];
            HEAP32[$3_1 + 1149740 >> 2] = $5_1;
            HEAP32[$3_1 + 1149744 >> 2] = 0;
            HEAP32[$3_1 + 1149748 >> 2] = 0;
            HEAP32[$3_1 + 1149752 >> 2] = 0;
            HEAP32[$3_1 + 1149756 >> 2] = 0;
            HEAP32[$3_1 + 1149760 >> 2] = 0;
            HEAP32[$3_1 + 1149764 >> 2] = 0;
            HEAP32[$3_1 + 1149776 >> 2] = 0;
            HEAP32[$3_1 + 1149780 >> 2] = 0;
            HEAPF64[$3_1 + 1149768 >> 3] = $6_1;
            HEAP32[287424] = $4_1 + 1;
            $0_1 = HEAP32[264301] + 1 | 0;
            HEAP32[$3_1 + 1149716 >> 2] = $0_1;
            HEAP32[264301] = $0_1;
            break block11;
           }
           HEAP8[$1_1 + 495 | 0] = 0;
           HEAP32[$1_1 + 72 >> 2] = 0;
           HEAP32[$1_1 + 76 >> 2] = -1074790400;
           HEAP32[$1_1 + 64 >> 2] = 0;
           HEAP32[$1_1 + 68 >> 2] = 0;
           HEAP8[$1_1 + 488 | 0] = 3;
           HEAP16[$1_1 + 490 >> 1] = 0;
           break block11;
          }
          $20($0_1);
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
         HEAP8[$1_1 + 509 | 0] = 0;
         if (!($7_1 < 55.0)) {
          HEAPF64[$1_1 + 88 >> 3] = $7_1 + -55.0
         }
         block23 : {
          block24 : {
           switch (HEAPU8[$1_1 + 489 | 0]) {
           case 0:
            if ($7_1 < 55.0) {
             break block23
            }
            if (!($3_1 & $6_1 < 70.0)) {
             break block23
            }
            $21($0_1);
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
          HEAP32[$5_1 + 1057240 >> 2] = HEAP32[$1_1 + 16 >> 2];
          HEAP32[$5_1 + 1057244 >> 2] = $2_1;
          $5_1 = HEAP32[$1_1 + 12 >> 2];
          $2_1 = $8_1;
          HEAP32[$2_1 + 1057232 >> 2] = HEAP32[$1_1 + 8 >> 2];
          HEAP32[$2_1 + 1057236 >> 2] = $5_1;
          $5_1 = $2_1;
          $2_1 = HEAP32[$1_1 + 4 >> 2];
          HEAP32[$5_1 + 1057224 >> 2] = HEAP32[$1_1 >> 2];
          HEAP32[$5_1 + 1057228 >> 2] = $2_1;
          $5_1 = $0_1 << 3;
          HEAP32[$5_1 + 1057208 >> 2] = 0;
          HEAP32[$5_1 + 1057212 >> 2] = 1078263808;
         }
         if (!(($7_1 < 55.0 ^ -1) & $6_1 < 3.9 & $3_1 & Math_abs($15_1) < 2.5)) {
          $4_1 = $9_1 == 0.0 & $4_1;
          $6_1 = HEAPF64[$23_1 + 16 >> 3] - $18_1;
          $10 = Math_sqrt($10 + $6_1 * $6_1);
          block28 : {
           if ($10 > .5) {
            $6_1 = $6_1 / $10;
            $10 = $11_1 / $10;
            break block28;
           }
           $10 = HEAPF64[$1_1 + 48 >> 3];
           $6_1 = $120($10);
           $10 = $124($10);
          }
          $18_1 = 1.0;
          $19_1 = 0.0;
          $16_1 = 0.0;
          $13_1 = $4_1 ? 0.0 : $13_1;
          $14_1 = $4_1 ? 1.0 : $14_1;
          $12_1 = $3_1 ? $12_1 : $13_1 * $10 + $14_1 * $6_1;
          $15_1 = $3_1 ? $15_1 : $9_1;
          $11_1 = $3_1 ? $11_1 : $14_1 * $10 - $13_1 * $6_1;
          $6_1 = Math_sqrt($12_1 * $12_1 + ($15_1 * $15_1 + $11_1 * $11_1));
          if ($6_1 > 1.0e-09) {
           $6_1 = 1.0 / $6_1;
           $18_1 = $12_1 * $6_1;
           $19_1 = $11_1 * $6_1;
           $16_1 = $15_1 * $6_1;
          }
          HEAP8[$1_1 + 495 | 0] = 0;
          HEAP32[$1_1 + 72 >> 2] = 0;
          HEAP32[$1_1 + 76 >> 2] = -1074790400;
          HEAP32[$1_1 + 64 >> 2] = 0;
          HEAP32[$1_1 + 68 >> 2] = 0;
          HEAP8[$1_1 + 488 | 0] = 10;
          HEAP32[$1_1 + 248 >> 2] = 0;
          HEAP32[$1_1 + 252 >> 2] = 0;
          HEAPF64[$1_1 + 168 >> 3] = $18_1;
          HEAPF64[$1_1 + 160 >> 3] = $16_1;
          HEAPF64[$1_1 + 152 >> 3] = $19_1;
          $4_1 = $7_1 < 55.0;
          HEAPF64[$1_1 + 176 >> 3] = $4_1 ? 38.0 : 62.0;
          HEAPF64[$1_1 + 112 >> 3] = $4_1 ? 0.0 : $3_1 ? 6.0 : 9.0;
          HEAP8[$1_1 + 509 | 0] = $3_1 & ($4_1 ^ 1);
          if ($9_1 > 0.0) {
           HEAP8[$1_1 + 508 | 0] = 1
          }
          $8_1 = HEAP32[287424];
          if ($8_1 >>> 0 > 63) {
           break block11
          }
          $4_1 = Math_imul($8_1, 80);
          HEAP32[$4_1 + 1149712 >> 2] = $0_1;
          HEAP32[$4_1 + 1149708 >> 2] = $0_1;
          HEAP32[$4_1 + 1149704 >> 2] = 19;
          $5_1 = HEAP32[$1_1 + 4 >> 2];
          $2_1 = $4_1;
          HEAP32[$2_1 + 1149720 >> 2] = HEAP32[$1_1 >> 2];
          HEAP32[$2_1 + 1149724 >> 2] = $5_1;
          $2_1 = HEAP32[$1_1 + 12 >> 2];
          HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$1_1 + 8 >> 2];
          HEAP32[$4_1 + 1149732 >> 2] = $2_1;
          $5_1 = HEAP32[$1_1 + 20 >> 2];
          $2_1 = $4_1;
          HEAP32[$2_1 + 1149736 >> 2] = HEAP32[$1_1 + 16 >> 2];
          HEAP32[$2_1 + 1149740 >> 2] = $5_1;
          HEAP32[$2_1 + 1149776 >> 2] = 0;
          HEAP32[$2_1 + 1149780 >> 2] = 0;
          HEAPF64[$2_1 + 1149760 >> 3] = $18_1;
          HEAPF64[$2_1 + 1149752 >> 3] = $16_1;
          HEAPF64[$2_1 + 1149744 >> 3] = $19_1;
          HEAP32[287424] = $8_1 + 1;
          $0_1 = HEAP32[264301] + 1 | 0;
          HEAP32[$2_1 + 1149716 >> 2] = $0_1;
          HEAP32[264301] = $0_1;
          HEAPF64[$2_1 + 1149768 >> 3] = $7_1 < 55.0 ? .5 : $3_1 ? 2.0 : 1.0;
          break block11;
         }
         HEAP8[$1_1 + 495 | 0] = 0;
         HEAP32[$1_1 + 72 >> 2] = 0;
         HEAP32[$1_1 + 76 >> 2] = -1074790400;
         HEAP32[$1_1 + 64 >> 2] = 0;
         HEAP32[$1_1 + 68 >> 2] = 0;
         HEAP8[$1_1 + 488 | 0] = 10;
         HEAP32[$1_1 + 248 >> 2] = 0;
         HEAP32[$1_1 + 252 >> 2] = 0;
         HEAP32[$1_1 + 160 >> 2] = 0;
         HEAP32[$1_1 + 164 >> 2] = 0;
         HEAP8[$1_1 + 509 | 0] = 2;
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
         $7_1 = Math_sqrt($10 + $19_1);
         $7_1 = $7_1 != $7_1 ? .01 : $7_1;
         $7_1 = $7_1 > .01 ? $7_1 : .01;
         HEAPF64[$1_1 + 176 >> 3] = $7_1;
         HEAPF64[$1_1 + 168 >> 3] = -$12_1 / $7_1;
         HEAPF64[$1_1 + 152 >> 3] = -$11_1 / $7_1;
         $2_1 = 1;
         block31 : {
          if ($13_1 > .2) {
           break block31
          }
          $2_1 = 0;
          if ($13_1 < -.2) {
           break block31
          }
          $2_1 = HEAPU8[$1_1 + 502 | 0] ^ 1;
         }
         HEAP8[$1_1 + 502 | 0] = $2_1;
         block33 : {
          if (!($6_1 > 1.0e-09)) {
           $12_1 = 1.0;
           $11_1 = 0.0;
           $7_1 = 0.0;
           break block33;
          }
          $6_1 = 1.0 / $6_1;
          $12_1 = $12_1 * $6_1;
          $11_1 = $11_1 * $6_1;
          $7_1 = $15_1 * $6_1;
         }
         $4_1 = HEAP32[287424];
         if ($4_1 >>> 0 > 63) {
          break block11
         }
         $3_1 = Math_imul($4_1, 80);
         HEAP32[$3_1 + 1149712 >> 2] = $0_1;
         HEAP32[$3_1 + 1149708 >> 2] = $0_1;
         HEAP32[$3_1 + 1149704 >> 2] = 19;
         $5_1 = HEAP32[$1_1 + 4 >> 2];
         HEAP32[$3_1 + 1149720 >> 2] = HEAP32[$1_1 >> 2];
         HEAP32[$3_1 + 1149724 >> 2] = $5_1;
         $2_1 = HEAP32[$1_1 + 12 >> 2];
         HEAP32[$3_1 + 1149728 >> 2] = HEAP32[$1_1 + 8 >> 2];
         HEAP32[$3_1 + 1149732 >> 2] = $2_1;
         $5_1 = HEAP32[$1_1 + 20 >> 2];
         HEAP32[$3_1 + 1149736 >> 2] = HEAP32[$1_1 + 16 >> 2];
         HEAP32[$3_1 + 1149740 >> 2] = $5_1;
         HEAP32[$3_1 + 1149776 >> 2] = 0;
         HEAP32[$3_1 + 1149780 >> 2] = 0;
         HEAP32[$3_1 + 1149768 >> 2] = 0;
         HEAP32[$3_1 + 1149772 >> 2] = 1074266112;
         HEAPF64[$3_1 + 1149760 >> 3] = $12_1;
         HEAPF64[$3_1 + 1149752 >> 3] = $7_1;
         HEAPF64[$3_1 + 1149744 >> 3] = $11_1;
         HEAP32[287424] = $4_1 + 1;
         $0_1 = HEAP32[264301] + 1 | 0;
         HEAP32[$3_1 + 1149716 >> 2] = $0_1;
         HEAP32[264301] = $0_1;
         break block11;
        }
        if ($16_1 <= 60.0) {
         break block
        }
        HEAP8[$1_1 + 495 | 0] = 0;
        HEAP32[$1_1 + 72 >> 2] = 0;
        HEAP32[$1_1 + 76 >> 2] = -1074790400;
        HEAP32[$1_1 + 64 >> 2] = 0;
        HEAP32[$1_1 + 68 >> 2] = 0;
        HEAP8[$1_1 + 488 | 0] = 11;
        HEAP32[$1_1 + 248 >> 2] = 0;
        HEAP32[$1_1 + 252 >> 2] = 0;
        HEAP32[$1_1 + 144 >> 2] = 0;
        HEAP32[$1_1 + 148 >> 2] = 1075052544;
        if (($25_1 | 0) != 8) {
         break block11
        }
        HEAP8[$1_1 + 494 | 0] = 0;
        break block11;
       }
       if (!($7_1 <= 45.0)) {
        break block34
       }
       $19($0_1);
       return 0;
      }
      HEAP8[$1_1 + 495 | 0] = 0;
      HEAP32[$1_1 + 72 >> 2] = 0;
      HEAP32[$1_1 + 76 >> 2] = -1074790400;
      HEAP32[$1_1 + 64 >> 2] = 0;
      HEAP32[$1_1 + 68 >> 2] = 0;
      HEAP8[$1_1 + 488 | 0] = 4;
      HEAP32[$1_1 + 248 >> 2] = 0;
      HEAP32[$1_1 + 252 >> 2] = 0;
      HEAP32[$1_1 + 120 >> 2] = 0;
      HEAP32[$1_1 + 124 >> 2] = 0;
      HEAP8[$1_1 + 514 | 0] = 0;
      HEAP8[$1_1 + 493 | 0] = 0;
      HEAP8[$1_1 + 494 | 0] = 0;
      HEAP8[$1_1 + 491 | 0] = 0;
      break block11;
     }
     HEAP8[$1_1 + 495 | 0] = 0;
     HEAP32[$1_1 + 72 >> 2] = 0;
     HEAP32[$1_1 + 76 >> 2] = -1074790400;
     HEAP32[$1_1 + 64 >> 2] = 0;
     HEAP32[$1_1 + 68 >> 2] = 0;
     HEAP8[$1_1 + 488 | 0] = 7;
     HEAP32[$1_1 + 248 >> 2] = 0;
     HEAP32[$1_1 + 252 >> 2] = 0;
     HEAPF64[$1_1 + 88 >> 3] = $7_1 + -45.0;
     HEAP8[$1_1 + 502 | 0] = HEAPU8[$1_1 + 502 | 0] ^ 1;
    }
    HEAP8[$1_1 + 494 | 0] = 0;
   }
   $4_1 = 1;
  }
  return $4_1;
 }
 
 function $19($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $2_1 = Math_imul($0_1, 528);
  $4_1 = HEAPU8[$2_1 + 1054694 | 0];
  HEAP8[$2_1 + 1054694 | 0] = 0;
  $3_1 = HEAP32[287424];
  if ($3_1 >>> 0 < 64) {
   $1_1 = Math_imul($3_1, 80);
   HEAP32[$1_1 + 1149712 >> 2] = $0_1;
   HEAP32[$1_1 + 1149708 >> 2] = $0_1;
   HEAP32[$1_1 + 1149704 >> 2] = 42;
   $0_1 = $2_1 + 1054200 | 0;
   $2_1 = HEAP32[$0_1 + 4 >> 2];
   HEAP32[$1_1 + 1149720 >> 2] = HEAP32[$0_1 >> 2];
   HEAP32[$1_1 + 1149724 >> 2] = $2_1;
   $2_1 = HEAP32[$0_1 + 12 >> 2];
   HEAP32[$1_1 + 1149728 >> 2] = HEAP32[$0_1 + 8 >> 2];
   HEAP32[$1_1 + 1149732 >> 2] = $2_1;
   $2_1 = HEAP32[$0_1 + 20 >> 2];
   HEAP32[$1_1 + 1149736 >> 2] = HEAP32[$0_1 + 16 >> 2];
   HEAP32[$1_1 + 1149740 >> 2] = $2_1;
   HEAP32[$1_1 + 1149744 >> 2] = 0;
   HEAP32[$1_1 + 1149748 >> 2] = 0;
   HEAP32[$1_1 + 1149752 >> 2] = 0;
   HEAP32[$1_1 + 1149756 >> 2] = 0;
   HEAP32[$1_1 + 1149760 >> 2] = 0;
   HEAP32[$1_1 + 1149764 >> 2] = 0;
   HEAP32[$1_1 + 1149776 >> 2] = 0;
   HEAP32[$1_1 + 1149780 >> 2] = 0;
   HEAP32[287424] = $3_1 + 1;
   $0_1 = HEAP32[264301] + 1 | 0;
   HEAP32[$1_1 + 1149716 >> 2] = $0_1;
   HEAP32[264301] = $0_1;
   HEAPF64[$1_1 + 1149768 >> 3] = $4_1 >>> 0;
  }
 }
 
 function $20($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0, $9_1 = 0.0;
  HEAP32[264304] = 0;
  HEAP32[264305] = 0;
  HEAP32[264302] = 0;
  HEAP32[264303] = 0;
  HEAP8[1057200] = 0;
  HEAP8[1056784] = 0;
  HEAP8[1056720] = 0;
  HEAP8[1056656] = 0;
  HEAP8[1056592] = 0;
  HEAP8[1056528] = 0;
  HEAP8[1056464] = 0;
  HEAP8[1056400] = 0;
  HEAP8[1056336] = 0;
  HEAP8[1056272] = 0;
  HEAP8[1056208] = 0;
  HEAP8[1056144] = 0;
  HEAP8[1056080] = 0;
  HEAP8[1056016] = 0;
  HEAP8[1055952] = 0;
  HEAP8[1055888] = 0;
  HEAP8[1055824] = 0;
  HEAP8[1055760] = 0;
  HEAP8[1055696] = 0;
  HEAP8[1055632] = 0;
  HEAP8[1055568] = 0;
  HEAP8[1055504] = 0;
  HEAP8[1055440] = 0;
  HEAP8[1055376] = 0;
  HEAP8[1055312] = 0;
  $6_1 = Math_imul($0_1, 528);
  $2_1 = $6_1 + 1054200 | 0;
  $8_1 = $0_1 ^ 1;
  $3_1 = Math_imul($8_1, 528) + 1054200 | 0;
  $1_1 = HEAPF64[($8_1 << 3) + 1057208 >> 3] > 0.0 ? Math_imul($8_1, 24) + 1057224 | 0 : $3_1;
  $5_1 = HEAPF64[$1_1 >> 3] - HEAPF64[$6_1 + 1054200 >> 3];
  $7_1 = HEAPF64[$1_1 + 16 >> 3] - HEAPF64[$6_1 + 1054216 >> 3];
  $9_1 = Math_sqrt($5_1 * $5_1 + $7_1 * $7_1);
  block1 : {
   if ($9_1 > .5) {
    $7_1 = $7_1 / $9_1;
    $5_1 = $5_1 / $9_1;
    break block1;
   }
   $5_1 = HEAPF64[$2_1 + 48 >> 3];
   $7_1 = $120($5_1);
   $5_1 = $124($5_1);
  }
  HEAPF64[132161] = $7_1;
  HEAP32[264320] = 0;
  HEAP32[264321] = 0;
  HEAPF64[132159] = $5_1;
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
  HEAP8[$2_1 + 488 | 0] = 18;
  HEAP8[$2_1 + 495 | 0] = 0;
  $1_1 = $2_1;
  HEAP32[$1_1 + 72 >> 2] = 0;
  HEAP32[$1_1 + 76 >> 2] = -1074790400;
  HEAP32[$1_1 + 64 >> 2] = 0;
  HEAP32[$1_1 + 68 >> 2] = 0;
  HEAP32[$1_1 + 248 >> 2] = 0;
  HEAP32[$1_1 + 252 >> 2] = 0;
  HEAP8[$3_1 + 488 | 0] = 23;
  HEAP8[$3_1 + 495 | 0] = 0;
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
  HEAP8[1057153] = $0_1;
  HEAP8[1057152] = 1;
  HEAP32[264286] = 0;
  HEAP32[264287] = 0;
  $1_1 = HEAP32[$2_1 + 4 >> 2];
  HEAP32[264280] = HEAP32[$2_1 >> 2];
  HEAP32[264281] = $1_1;
  $4_1 = HEAP32[$2_1 + 12 >> 2];
  HEAP32[264282] = HEAP32[$2_1 + 8 >> 2];
  HEAP32[264283] = $4_1;
  $1_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[264284] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[264285] = $1_1;
  $4_1 = HEAP32[$3_1 + 4 >> 2];
  HEAP32[264292] = HEAP32[$3_1 >> 2];
  HEAP32[264293] = $4_1;
  $1_1 = HEAP32[$3_1 + 12 >> 2];
  HEAP32[264294] = HEAP32[$3_1 + 8 >> 2];
  HEAP32[264295] = $1_1;
  $4_1 = HEAP32[$3_1 + 20 >> 2];
  HEAP32[264296] = HEAP32[$3_1 + 16 >> 2];
  HEAP32[264297] = $4_1;
  HEAP32[264290] = 0;
  HEAP32[264291] = 0;
  HEAP32[264202] = 0;
  HEAP32[264203] = 0;
  HEAP32[264200] = 0;
  HEAP32[264201] = 1072693248;
  $1_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[264328] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[264329] = $1_1;
  $4_1 = HEAP32[$2_1 + 12 >> 2];
  HEAP32[264326] = HEAP32[$2_1 + 8 >> 2];
  HEAP32[264327] = $4_1;
  $1_1 = HEAP32[$2_1 + 4 >> 2];
  HEAP32[264324] = HEAP32[$2_1 >> 2];
  HEAP32[264325] = $1_1;
  HEAP8[1057320] = 0;
  $6_1 = HEAP32[287424];
  if ($6_1 >>> 0 < 64) {
   $3_1 = Math_imul($6_1, 80);
   HEAP32[$3_1 + 1149712 >> 2] = $8_1;
   HEAP32[$3_1 + 1149708 >> 2] = $0_1;
   HEAP32[$3_1 + 1149704 >> 2] = 22;
   $4_1 = HEAP32[$2_1 + 4 >> 2];
   $1_1 = $3_1;
   HEAP32[$1_1 + 1149720 >> 2] = HEAP32[$2_1 >> 2];
   HEAP32[$1_1 + 1149724 >> 2] = $4_1;
   $1_1 = HEAP32[$2_1 + 12 >> 2];
   HEAP32[$3_1 + 1149728 >> 2] = HEAP32[$2_1 + 8 >> 2];
   HEAP32[$3_1 + 1149732 >> 2] = $1_1;
   $4_1 = HEAP32[$2_1 + 20 >> 2];
   $1_1 = $3_1;
   HEAP32[$1_1 + 1149736 >> 2] = HEAP32[$2_1 + 16 >> 2];
   HEAP32[$1_1 + 1149740 >> 2] = $4_1;
   HEAP32[$1_1 + 1149768 >> 2] = 0;
   HEAP32[$1_1 + 1149772 >> 2] = 1072693248;
   HEAPF64[$1_1 + 1149760 >> 3] = $7_1;
   HEAP32[$1_1 + 1149752 >> 2] = 0;
   HEAP32[$1_1 + 1149756 >> 2] = 0;
   HEAPF64[$1_1 + 1149744 >> 3] = $5_1;
   $0_1 = HEAP32[264301] + 1 | 0;
   HEAP32[264301] = $0_1;
   HEAP32[$1_1 + 1149716 >> 2] = $0_1;
   HEAPF64[$1_1 + 1149776 >> 3] = HEAPU8[$2_1 + 489 | 0];
   HEAP32[287424] = $6_1 + 1;
  }
 }
 
 function $21($0_1) {
  var $1_1 = 0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7_1 = 0, $8_1 = 0.0, $9_1 = 0.0, $10 = 0.0, $11_1 = 0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0, $16_1 = 0, $17 = 0, $18_1 = 0.0;
  $5_1 = Math_imul($0_1, 528);
  $1_1 = $5_1 + 1054200 | 0;
  $11_1 = $0_1 ^ 1;
  $16_1 = Math_imul($11_1, 24) + 1057224 | 0;
  $4_1 = Math_imul($11_1, 528) + 1054200 | 0;
  $17 = $11_1 << 3;
  $7_1 = HEAPF64[$17 + 1057208 >> 3] > 0.0 ? $16_1 : $4_1;
  $2_1 = HEAPF64[$7_1 >> 3] - HEAPF64[$5_1 + 1054200 >> 3];
  $8_1 = HEAPF64[$7_1 + 16 >> 3] - HEAPF64[$5_1 + 1054216 >> 3];
  $9_1 = Math_sqrt($2_1 * $2_1 + $8_1 * $8_1);
  block1 : {
   if ($9_1 > .5) {
    $12_1 = $8_1 / $9_1;
    $13_1 = $2_1 / $9_1;
    break block1;
   }
   $2_1 = HEAPF64[$1_1 + 48 >> 3];
   $12_1 = $120($2_1);
   $13_1 = $124($2_1);
  }
  $9_1 = $12_1 * 2.4 + HEAPF64[$4_1 + 16 >> 3];
  $8_1 = HEAPF64[$4_1 + 8 >> 3] + 0.0;
  $14_1 = $13_1 * 2.4 + HEAPF64[$4_1 >> 3];
  $7_1 = HEAP32[287424];
  if ($7_1 >>> 0 <= 63) {
   $5_1 = Math_imul($7_1, 80);
   HEAP32[$5_1 + 1149712 >> 2] = $11_1;
   HEAP32[$5_1 + 1149708 >> 2] = $0_1;
   HEAP32[$5_1 + 1149704 >> 2] = 20;
   $15_1 = HEAP32[$1_1 + 4 >> 2];
   $3_1 = $5_1;
   HEAP32[$3_1 + 1149720 >> 2] = HEAP32[$1_1 >> 2];
   HEAP32[$3_1 + 1149724 >> 2] = $15_1;
   $3_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$5_1 + 1149728 >> 2] = HEAP32[$1_1 + 8 >> 2];
   HEAP32[$5_1 + 1149732 >> 2] = $3_1;
   $15_1 = HEAP32[$1_1 + 20 >> 2];
   $3_1 = $5_1;
   HEAP32[$3_1 + 1149736 >> 2] = HEAP32[$1_1 + 16 >> 2];
   HEAP32[$3_1 + 1149740 >> 2] = $15_1;
   HEAP32[$3_1 + 1149768 >> 2] = 0;
   HEAP32[$3_1 + 1149772 >> 2] = 0;
   HEAPF64[$3_1 + 1149760 >> 3] = $12_1;
   HEAP32[$3_1 + 1149752 >> 2] = 0;
   HEAP32[$3_1 + 1149756 >> 2] = 0;
   HEAPF64[$3_1 + 1149744 >> 3] = $13_1;
   HEAP32[$3_1 + 1149776 >> 2] = 0;
   HEAP32[$3_1 + 1149780 >> 2] = 0;
   HEAP32[287424] = $7_1 + 1;
   $7_1 = HEAP32[264301] + 1 | 0;
   HEAP32[$3_1 + 1149716 >> 2] = $7_1;
   HEAP32[264301] = $7_1;
  }
  $5_1 = $17 + 1057208 | 0;
  HEAPF64[$1_1 + 16 >> 3] = $9_1;
  HEAPF64[$1_1 + 8 >> 3] = $8_1;
  HEAPF64[$1_1 >> 3] = $14_1;
  $2_1 = $7($14_1, $9_1);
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
  if ($2_1 - $7(HEAPF64[$1_1 >> 3], HEAPF64[$1_1 + 16 >> 3]) > 4.0) {
   HEAP8[$1_1 + 508 | 0] = 1
  }
  HEAP8[$1_1 + 495 | 0] = 0;
  HEAP32[$1_1 + 72 >> 2] = 0;
  HEAP32[$1_1 + 76 >> 2] = -1074790400;
  HEAP32[$1_1 + 64 >> 2] = 0;
  HEAP32[$1_1 + 68 >> 2] = 0;
  HEAP8[$1_1 + 488 | 0] = 1;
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
  $10 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$1_1 + 16 >> 3];
  $18_1 = Math_sqrt($2_1 * $2_1 + $6_1 * $6_1 + $10 * $10);
  if (!($18_1 < .4)) {
   $2_1 = $127($2_1, $10);
   $10 = HEAPF64[$1_1 + 48 >> 3];
   $2_1 = $2_1 - $10;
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
   HEAPF64[$1_1 + 48 >> 3] = $10 + $2_1;
   $2_1 = $125($6_1 / $18_1);
   $6_1 = HEAPF64[$1_1 + 56 >> 3];
   HEAPF64[$1_1 + 56 >> 3] = $6_1 + ($2_1 - $6_1);
  }
  $4_1 = HEAP32[287424];
  if ($4_1 >>> 0 < 64) {
   $1_1 = Math_imul($4_1, 80);
   HEAP32[$1_1 + 1149776 >> 2] = 0;
   HEAP32[$1_1 + 1149780 >> 2] = 0;
   HEAP32[$1_1 + 1149768 >> 2] = 0;
   HEAP32[$1_1 + 1149772 >> 2] = 1073741824;
   HEAPF64[$1_1 + 1149760 >> 3] = $12_1;
   HEAP32[$1_1 + 1149752 >> 2] = 0;
   HEAP32[$1_1 + 1149756 >> 2] = 0;
   HEAPF64[$1_1 + 1149744 >> 3] = $13_1;
   HEAPF64[$1_1 + 1149736 >> 3] = $9_1;
   HEAPF64[$1_1 + 1149728 >> 3] = $8_1;
   HEAPF64[$1_1 + 1149720 >> 3] = $14_1;
   HEAP32[$1_1 + 1149712 >> 2] = $11_1;
   HEAP32[$1_1 + 1149708 >> 2] = $0_1;
   HEAP32[$1_1 + 1149704 >> 2] = 20;
   HEAP32[287424] = $4_1 + 1;
   $4_1 = HEAP32[264301] + 1 | 0;
   HEAP32[$1_1 + 1149716 >> 2] = $4_1;
   HEAP32[264301] = $4_1;
  }
 }
 
 function $22($0_1) {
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
 
 function $23($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1) {
  var $10 = 0.0, $11_1 = 0, $12_1 = 0.0, $13_1 = 0, $14_1 = 0.0, $15_1 = 0.0;
  block7 : {
   $13_1 = HEAP32[287422];
   block : {
    if ($9_1 + $13_1 >>> 0 > 175) {
     break block
    }
    $10 = Math_abs($2_1);
    $12_1 = Math_abs($1_1);
    $12_1 = $12_1 != $12_1 ? $10 : $12_1;
    $10 = $10 != $10 ? $12_1 : $10;
    if (($10 < $12_1 ? $12_1 : $10) > 505.0) {
     break block
    }
    $10 = 0.0;
    $12_1 = $1_1;
    $14_1 = $2_1;
    block6 : {
     block5 : {
      block4 : {
       block1 : {
        block2 : {
         block3 : {
          $11_1 = $0_1 & 255;
          switch ($11_1 - 1 | 0) {
          case 0:
           break block2;
          case 1:
          case 2:
           break block3;
          default:
           break block1;
          };
         }
         $10 = $1_1 - $3_1;
         $12_1 = $10 * $10;
         $10 = $2_1 - $4_1;
         $10 = Math_sqrt($12_1 + $10 * $10) * .5;
         $14_1 = ($2_1 + $4_1) * .5;
         $12_1 = ($1_1 + $3_1) * .5;
         switch ($11_1 - 2 | 0) {
         case 0:
          break block4;
         case 1:
          break block5;
         default:
          break block1;
         };
        }
        $10 = $1_1 - $3_1;
        $12_1 = $10 * $10;
        $10 = $2_1 - $4_1;
        $10 = Math_sqrt($12_1 + $10 * $10) * .5;
        $14_1 = ($2_1 + $4_1) * .5;
        $12_1 = ($1_1 + $3_1) * .5;
       }
       $15_1 = $5_1 * 1.5;
       break block6;
      }
      $15_1 = $5_1 + 42.0;
      break block6;
     }
     $15_1 = $5_1 + 3.0;
    }
    if ($13_1 >>> 0 > 175) {
     break block7
    }
    $11_1 = Math_imul($13_1, 56);
    HEAPF32[$11_1 + 1139832 >> 2] = $1_1;
    HEAPF32[$11_1 + 1139884 >> 2] = $8_1;
    HEAPF32[$11_1 + 1139876 >> 2] = $14_1;
    HEAPF32[$11_1 + 1139872 >> 2] = $12_1;
    HEAP32[$11_1 + 1139868 >> 2] = 0;
    HEAPF32[$11_1 + 1139856 >> 2] = $7_1;
    HEAPF32[$11_1 + 1139852 >> 2] = $6_1;
    HEAPF32[$11_1 + 1139848 >> 2] = $5_1;
    HEAPF32[$11_1 + 1139844 >> 2] = $4_1;
    HEAPF32[$11_1 + 1139840 >> 2] = $3_1;
    HEAPF32[$11_1 + 1139836 >> 2] = $2_1;
    HEAPF32[$11_1 + 1139864 >> 2] = HEAPU32[264198];
    HEAPF32[$11_1 + 1139860 >> 2] = ($0_1 & 255) >>> 0;
    HEAP32[287422] = HEAP32[287422] + 1;
    $2_1 = $10 + $15_1 + .5;
    HEAPF32[$11_1 + 1139880 >> 2] = $2_1 * $2_1;
    $11_1 = $13_1 + 1 | 0;
   }
   return $11_1;
  }
  $1($13_1, 176, 1048984);
  wasm2js_trap();
 }
 
 function $24($0_1) {
  var $1_1 = 0;
  $1_1 = Math_imul($0_1, 528);
  $0_1 = $1_1 + 1054200 | 0;
  if (HEAPF64[$1_1 + 1054208 >> 3] - $7(HEAPF64[$1_1 + 1054200 >> 3], HEAPF64[$1_1 + 1054216 >> 3]) > 4.0) {
   HEAP8[$0_1 + 508 | 0] = 1
  }
  HEAP8[$0_1 + 495 | 0] = 0;
  HEAP32[$0_1 + 72 >> 2] = 0;
  HEAP32[$0_1 + 76 >> 2] = -1074790400;
  HEAP32[$0_1 + 64 >> 2] = 0;
  HEAP32[$0_1 + 68 >> 2] = 0;
  HEAP8[$0_1 + 488 | 0] = 1;
  HEAP32[$0_1 + 248 >> 2] = 0;
  HEAP32[$0_1 + 252 >> 2] = 0;
 }
 
 function $25($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0, $4_1 = 0.0, $5_1 = 0.0, $6_1 = 0.0;
  $3_1 = $0_1 ^ 1;
  $3_1 = HEAPF64[($3_1 << 3) + 1057208 >> 3] > 0.0 ? Math_imul($3_1, 24) + 1057224 | 0 : Math_imul($3_1, 528) + 1054200 | 0;
  $0_1 = Math_imul($0_1, 528);
  $2_1 = HEAPF64[$3_1 >> 3] - HEAPF64[$0_1 + 1054200 >> 3];
  $4_1 = HEAPF64[$3_1 + 8 >> 3] - HEAPF64[$0_1 + 1054208 >> 3];
  $5_1 = HEAPF64[$3_1 + 16 >> 3] - HEAPF64[$0_1 + 1054216 >> 3];
  $6_1 = Math_sqrt($2_1 * $2_1 + $4_1 * $4_1 + $5_1 * $5_1);
  if (!($6_1 < .4)) {
   $2_1 = $127($2_1, $5_1);
   $0_1 = $0_1 + 1054200 | 0;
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
   $2_1 = $125($4_1 / $6_1);
   $4_1 = HEAPF64[$0_1 + 56 >> 3];
   HEAPF64[$0_1 + 56 >> 3] = $4_1 + $1_1 * ($2_1 - $4_1);
  }
 }
 
 function $26($0_1, $1_1, $2_1) {
  var $3_1 = 0.0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0.0, $7_1 = 0.0, $8_1 = 0.0, $9_1 = Math_fround(0), $10 = Math_fround(0), $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0;
  HEAP8[$0_1 + 1056852 | 0] = 0;
  $0_1 = Math_imul($0_1, 88);
  block : {
   if (HEAPF64[$0_1 + 1057472 >> 3] > .5) {
    break block
   }
   $11_1 = HEAPF64[$0_1 + 1057480 >> 3];
   $6_1 = HEAPF64[$0_1 + 1057408 >> 3];
   $7_1 = HEAPF64[$0_1 + 1057400 >> 3];
   $4_1 = $0_1 + 1057400 | 0;
   $5_1 = HEAPF64[$0_1 + 1057440 >> 3];
   $14_1 = HEAPF64[$4_1 + 64 >> 3] < 2.5 & $5_1 > 9.0;
   block5 : {
    block7 : {
     block3 : {
      block4 : {
       $3_1 = HEAPF64[$4_1 + 32 >> 3] * .92;
       if (!($3_1 > 6.0)) {
        $12_1 = HEAPF64[$0_1 + 1057456 >> 3];
        $13_1 = HEAPF64[$0_1 + 1057448 >> 3];
        $4_1 = HEAP32[287422];
        block2 : {
         if ($4_1 - 146 >>> 0 < 4294967120) {
          break block2
         }
         $3_1 = Math_abs($6_1);
         $8_1 = Math_abs($7_1);
         $8_1 = $8_1 != $8_1 ? $3_1 : $8_1;
         $3_1 = $3_1 != $3_1 ? $8_1 : $3_1;
         if (($3_1 < $8_1 ? $8_1 : $3_1) > 505.0) {
          break block2
         }
         if ($4_1 >>> 0 > 175) {
          break block3
         }
         $0_1 = Math_imul($4_1, 56);
         $9_1 = Math_fround($7_1);
         HEAPF32[$0_1 + 1139832 >> 2] = $9_1;
         HEAP32[$0_1 + 1139884 >> 2] = 0;
         $10 = Math_fround($6_1);
         HEAPF32[$0_1 + 1139876 >> 2] = $10;
         HEAPF32[$0_1 + 1139872 >> 2] = $9_1;
         HEAP32[$0_1 + 1139868 >> 2] = 0;
         HEAP32[$0_1 + 1139856 >> 2] = 0;
         HEAP32[$0_1 + 1139860 >> 2] = 1082130432;
         HEAPF32[$0_1 + 1139852 >> 2] = $11_1 * ($14_1 ? 5.5 : 1.1);
         $3_1 = $5_1 * 1.6 + 2.0;
         HEAPF32[$0_1 + 1139848 >> 2] = $3_1;
         HEAP32[$0_1 + 1139840 >> 2] = 0;
         HEAP32[$0_1 + 1139844 >> 2] = 0;
         HEAPF32[$0_1 + 1139836 >> 2] = $10;
         HEAPF32[$0_1 + 1139864 >> 2] = HEAPU32[264198];
         $3_1 = $3_1 + .5;
         HEAPF32[$0_1 + 1139880 >> 2] = $3_1 * $3_1;
         $4_1 = HEAP32[287422] + 1 | 0;
         HEAP32[287422] = $4_1;
        }
        $3_1 = ($12_1 - $13_1) * .8;
        if (!($3_1 > 9.0)) {
         break block
        }
        if (!($3_1 > $5_1 * 3.0)) {
         break block
        }
        if ($4_1 - 130 >>> 0 < 4294967120) {
         break block
        }
        $5_1 = Math_sqrt($1_1 * $1_1 + $2_1 * $2_1);
        $5_1 = $5_1 != $5_1 ? .001 : $5_1;
        $12_1 = $5_1 > .001 ? $5_1 : .001;
        $5_1 = $6_1 + $2_1 / $12_1 * $3_1 * .55;
        $2_1 = Math_abs($5_1);
        $7_1 = $7_1 + $1_1 / $12_1 * $3_1 * .55;
        $1_1 = Math_abs($7_1);
        $1_1 = $1_1 != $1_1 ? $2_1 : $1_1;
        $2_1 = $2_1 != $2_1 ? $1_1 : $2_1;
        if (($1_1 > $2_1 ? $1_1 : $2_1) > 505.0) {
         break block
        }
        if ($4_1 >>> 0 >= 176) {
         break block4
        }
        $11_1 = $11_1 * ($14_1 ? 3.0 : .9);
        $1_1 = $3_1 * .42;
        break block5;
       }
       $4_1 = HEAP32[287422];
       if ($4_1 - 146 >>> 0 < 4294967120) {
        break block
       }
       $11_1 = $11_1 * ($14_1 ? 5.0 : 1.2);
       $1_1 = $5_1 * 1.5 + $3_1 * .4 + 1.5;
       $5_1 = HEAPF64[$0_1 + 1057424 >> 3] * $3_1 * .55;
       $13_1 = $6_1 + $5_1;
       $2_1 = Math_abs($13_1);
       $12_1 = HEAPF64[$0_1 + 1057416 >> 3] * $3_1 * .55;
       $8_1 = $7_1 + $12_1;
       $3_1 = Math_abs($8_1);
       $3_1 = $3_1 != $3_1 ? $2_1 : $3_1;
       $2_1 = $2_1 != $2_1 ? $3_1 : $2_1;
       if (!(($2_1 < $3_1 ? $3_1 : $2_1) > 505.0)) {
        if ($4_1 >>> 0 >= 176) {
         break block7
        }
        $0_1 = Math_imul($4_1, 56);
        $9_1 = Math_fround($8_1);
        HEAPF32[$0_1 + 1139832 >> 2] = $9_1;
        HEAP32[$0_1 + 1139884 >> 2] = 0;
        $10 = Math_fround($13_1);
        HEAPF32[$0_1 + 1139876 >> 2] = $10;
        HEAPF32[$0_1 + 1139872 >> 2] = $9_1;
        HEAP32[$0_1 + 1139868 >> 2] = 0;
        HEAP32[$0_1 + 1139856 >> 2] = 0;
        HEAP32[$0_1 + 1139860 >> 2] = 1082130432;
        HEAPF32[$0_1 + 1139852 >> 2] = $11_1;
        HEAPF32[$0_1 + 1139848 >> 2] = $1_1;
        HEAP32[$0_1 + 1139840 >> 2] = 0;
        HEAP32[$0_1 + 1139844 >> 2] = 0;
        HEAPF32[$0_1 + 1139836 >> 2] = $10;
        HEAPF32[$0_1 + 1139864 >> 2] = HEAPU32[264198];
        $2_1 = $1_1 + .5;
        HEAPF32[$0_1 + 1139880 >> 2] = $2_1 * $2_1;
        $0_1 = HEAP32[287422];
        $4_1 = $0_1 + 1 | 0;
        HEAP32[287422] = $4_1;
        if ($0_1 - 145 >>> 0 < 4294967120) {
         break block
        }
       }
       $5_1 = $6_1 - $5_1;
       $2_1 = Math_abs($5_1);
       $7_1 = $7_1 - $12_1;
       $6_1 = Math_abs($7_1);
       $6_1 = $6_1 != $6_1 ? $2_1 : $6_1;
       $2_1 = $2_1 != $2_1 ? $6_1 : $2_1;
       if (($2_1 < $6_1 ? $6_1 : $2_1) > 505.0) {
        break block
       }
       if ($4_1 >>> 0 < 176) {
        break block5
       }
       $1($4_1, 176, 1048984);
       wasm2js_trap();
      }
      $1($4_1, 176, 1048984);
      wasm2js_trap();
     }
     $1($4_1, 176, 1048984);
     wasm2js_trap();
    }
    $1($4_1, 176, 1048984);
    wasm2js_trap();
   }
   $0_1 = Math_imul($4_1, 56);
   $9_1 = Math_fround($7_1);
   HEAPF32[$0_1 + 1139832 >> 2] = $9_1;
   HEAP32[$0_1 + 1139884 >> 2] = 0;
   $10 = Math_fround($5_1);
   HEAPF32[$0_1 + 1139876 >> 2] = $10;
   HEAPF32[$0_1 + 1139872 >> 2] = $9_1;
   HEAP32[$0_1 + 1139868 >> 2] = 0;
   HEAP32[$0_1 + 1139856 >> 2] = 0;
   HEAP32[$0_1 + 1139860 >> 2] = 1082130432;
   HEAPF32[$0_1 + 1139852 >> 2] = $11_1;
   HEAPF32[$0_1 + 1139848 >> 2] = $1_1;
   HEAP32[$0_1 + 1139840 >> 2] = 0;
   HEAP32[$0_1 + 1139844 >> 2] = 0;
   HEAPF32[$0_1 + 1139836 >> 2] = $10;
   HEAPF32[$0_1 + 1139864 >> 2] = HEAPU32[264198];
   $2_1 = $1_1 + .5;
   HEAPF32[$0_1 + 1139880 >> 2] = $2_1 * $2_1;
   HEAP32[287422] = HEAP32[287422] + 1;
  }
 }
 
 function $27($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0.0, $9_1 = 0.0;
  $3_1 = global$0 - 96 | 0;
  global$0 = $3_1;
  $5_1 = Math_imul($1_1, 528);
  $4_1 = HEAPF64[$5_1 + 1054464 >> 3];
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
     $1_1 = Math_imul($0_1, 528);
     $6_1 = HEAPU8[$1_1 + 1054699 | 0];
     $7_1 = HEAPF64[(($6_1 >>> 0 >= 3 ? 3 : $6_1) << 3) + $3_1 >> 3];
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
     $8_1 = HEAPF64[($3_1 + 32 | 0) + (HEAPU8[$1_1 + 1054689 | 0] % 5 << 3) >> 3];
     HEAP32[$3_1 + 88 >> 2] = 515396076;
     HEAP32[$3_1 + 92 >> 2] = 1072819077;
     HEAP32[$3_1 + 80 >> 2] = 0;
     HEAP32[$3_1 + 84 >> 2] = 1072955392;
     HEAP32[$3_1 + 72 >> 2] = 0;
     HEAP32[$3_1 + 76 >> 2] = 1072693248;
     $0_1 = HEAPU8[$1_1 + 1054704 | 0];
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
     $0_1 = $5_1 + 1054200 | 0;
     $5_1 = HEAPU8[$0_1 + 504 | 0];
     if ($5_1 >>> 0 < 3) {
      break block2
     }
     $1($5_1, 3, 1049032);
     wasm2js_trap();
    }
    $1($0_1, 2, 1049e3);
    wasm2js_trap();
   }
   $1($0_1, 3, 1049016);
   wasm2js_trap();
  }
  $2_1 = $2_1 * (1.0 / ($4_1 * .35 + 1.0)) * ($7_1 * .36 * $8_1 * $9_1) * HEAPF64[($3_1 + 32 | 0) + ($5_1 << 3) >> 3];
  $1_1 = $1_1 + 1054200 | 0;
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
 
 function $28($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7_1 = 0, $8_1 = 0.0, $9_1 = 0.0, $10 = 0.0;
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  $1_1 = Math_imul($0_1, 528);
  $2_1 = HEAP32[$1_1 + 1054208 >> 2];
  $3_1 = HEAP32[$1_1 + 1054212 >> 2];
  HEAP32[$4_1 + 16 >> 2] = $2_1;
  HEAP32[$4_1 + 20 >> 2] = $3_1;
  $3_1 = HEAP32[$1_1 + 1054220 >> 2];
  HEAP32[$4_1 + 24 >> 2] = HEAP32[$1_1 + 1054216 >> 2];
  HEAP32[$4_1 + 28 >> 2] = $3_1;
  $3_1 = HEAP32[$1_1 + 1054204 >> 2];
  HEAP32[$4_1 + 8 >> 2] = HEAP32[$1_1 + 1054200 >> 2];
  HEAP32[$4_1 + 12 >> 2] = $3_1;
  block1 : {
   $5_1 = HEAPF64[$4_1 + 16 >> 3];
   block : {
    if ($5_1 > 4.0e4 ^ $5_1 > 1500.0) {
     break block
    }
    $7_1 = HEAP32[1275842];
    if (!$7_1) {
     break block
    }
    $2_1 = $1_1 + 1054200 | 0;
    $1_1 = 1057472;
    while (1) {
     if (($6_1 | 0) == 192) {
      break block1
     }
     block3 : {
      block2 : {
       if (HEAPU8[$6_1 + 1056852 | 0] != 1) {
        break block2
       }
       if ((!(HEAPF64[$1_1 >> 3] > 1.5) | 0) == ($5_1 > 4.0e4 | 0)) {
        break block2
       }
       if ($15($6_1, $4_1 + 8 | 0, .5)) {
        break block3
       }
      }
      $1_1 = $1_1 + 88 | 0;
      $6_1 = $6_1 + 1 | 0;
      if (($6_1 | 0) != ($7_1 | 0)) {
       continue
      }
      break block;
     }
     break;
    };
    $26($6_1, HEAPF64[$2_1 + 24 >> 3], HEAPF64[$2_1 + 40 >> 3]);
    $5_1 = HEAPF64[$2_1 + 24 >> 3];
    $8_1 = HEAPF64[$2_1 + 32 >> 3];
    $9_1 = HEAPF64[$2_1 + 40 >> 3];
    $10 = Math_sqrt($5_1 * $5_1 + $8_1 * $8_1 + $9_1 * $9_1);
    block5 : {
     if (!($10 > 1.0e-09)) {
      $9_1 = 1.0;
      $5_1 = 0.0;
      $8_1 = 0.0;
      break block5;
     }
     $10 = 1.0 / $10;
     $9_1 = $9_1 * $10;
     $5_1 = $5_1 * $10;
     $8_1 = $8_1 * $10;
    }
    $7_1 = HEAP32[287424];
    if ($7_1 >>> 0 > 63) {
     break block
    }
    $1_1 = Math_imul($7_1, 80);
    HEAP32[$1_1 + 1149712 >> 2] = $0_1 ^ 1;
    HEAP32[$1_1 + 1149708 >> 2] = $0_1;
    HEAP32[$1_1 + 1149704 >> 2] = 9;
    $3_1 = HEAP32[$2_1 + 4 >> 2];
    HEAP32[$1_1 + 1149720 >> 2] = HEAP32[$2_1 >> 2];
    HEAP32[$1_1 + 1149724 >> 2] = $3_1;
    $3_1 = HEAP32[$2_1 + 12 >> 2];
    HEAP32[$1_1 + 1149728 >> 2] = HEAP32[$2_1 + 8 >> 2];
    HEAP32[$1_1 + 1149732 >> 2] = $3_1;
    $3_1 = HEAP32[$2_1 + 20 >> 2];
    HEAP32[$1_1 + 1149736 >> 2] = HEAP32[$2_1 + 16 >> 2];
    HEAP32[$1_1 + 1149740 >> 2] = $3_1;
    HEAP32[$1_1 + 1149776 >> 2] = 0;
    HEAP32[$1_1 + 1149780 >> 2] = 1074266112;
    HEAPF64[$1_1 + 1149768 >> 3] = $6_1 >>> 0;
    HEAPF64[$1_1 + 1149760 >> 3] = $9_1;
    HEAPF64[$1_1 + 1149752 >> 3] = $8_1;
    HEAPF64[$1_1 + 1149744 >> 3] = $5_1;
    HEAP32[287424] = $7_1 + 1;
    $6_1 = HEAP32[264301] + 1 | 0;
    HEAP32[$1_1 + 1149716 >> 2] = $6_1;
    HEAP32[264301] = $6_1;
   }
   global$0 = $4_1 + 32 | 0;
   return;
  }
  $1(192, 192, 1048968);
  wasm2js_trap();
 }
 
 function $29($0_1) {
  var $1_1 = 0.0, $2_1 = 0.0, $3_1 = 0.0, $4_1 = Math_fround(0), $5_1 = Math_fround(0), $6_1 = 0, $7_1 = 0.0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0, $17 = Math_fround(0), $18_1 = 0, $19_1 = 0.0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0.0, $25_1 = Math_fround(0), $26_1 = Math_fround(0), $27_1 = 0.0, $28_1 = 0.0, $29_1 = 0.0, $30_1 = 0, $31_1 = Math_fround(0), $32 = Math_fround(0), $33_1 = 0.0, $34_1 = 0.0, $35_1 = 0.0, $36_1 = 0.0, $37 = 0.0, $38_1 = 0.0, $39 = Math_fround(0), $40 = Math_fround(0), $41_1 = 0;
  block54 : {
   $0_1 = Math_imul($0_1, 56);
   block : {
    if (HEAPF32[$0_1 + 1139860 >> 2] > Math_fround(1.5)) {
     break block
    }
    if (HEAPF32[$0_1 + 1139868 >> 2] > Math_fround(0.0)) {
     break block
    }
    $8_1 = HEAPF32[$0_1 + 1139848 >> 2];
    $31_1 = HEAPF32[$0_1 + 1139836 >> 2];
    $10 = +$31_1;
    $12_1 = Math_abs($10);
    $41_1 = $0_1 + 1139832 | 0;
    block9 : {
     block1 : {
      $32 = HEAPF32[$0_1 + 1139832 >> 2];
      $11_1 = +$32;
      $15_1 = Math_abs($11_1);
      if ($15_1 >= 320.0) {
       break block1
      }
      if ($12_1 >= 320.0) {
       break block1
      }
      $1_1 = ($11_1 + 320.0) * .4;
      $0_1 = $1_1 >= 0.0;
      $18_1 = ~~$1_1 >>> 0;
      block3 : {
       if ($1_1 < 4294967296.0 & $0_1) {
        break block3
       }
       $18_1 = 0;
      }
      $0_1 = $1_1 > 4294967295.0 ? -1 : $0_1 ? $18_1 : 0;
      $1_1 = ($10 + 320.0) * .4;
      $6_1 = $1_1 >= 0.0;
      $0_1 = $0_1 + (($1_1 > 4294967295.0 ? -1 : $6_1 ? ($1_1 < 4294967296.0 & $1_1 >= 0.0 ? ~~$1_1 >>> 0 : 0) : 0) << 8) | 0;
      if ($0_1 >>> 0 < 65536) {
       if (HEAPU8[$0_1 + 1074296 | 0] != 1) {
        break block1
       }
       $1_1 = $15_1 != $15_1 ? $12_1 : $15_1;
       $3_1 = $12_1 != $12_1 ? $1_1 : $12_1;
       block8 : {
        if (!(($1_1 > $3_1 ? $1_1 : $3_1) < 1150.0)) {
         $2_1 = $0(1154824, 65536, 256, 14.0e3, $11_1, $10);
         break block8;
        }
        $2_1 = $0(1416968, 921600, 960, 1200.0, $11_1, $10);
       }
       if (!($2_1 < 0.0)) {
        break block1
       }
       $9_1 = Math_fround(HEAPU32[264198]);
       break block9;
      }
      $1($0_1, 65536, 1048892);
      wasm2js_trap();
     }
     $29_1 = +$8_1;
     $33_1 = $29_1 * .8;
     $34_1 = $29_1 + 27.0;
     if (!($33_1 < $34_1)) {
      break block
     }
     $19_1 = 9.0e9;
     while (1) {
      $1_1 = +($30_1 >>> 0) * .26179938;
      $35_1 = $124($1_1);
      $36_1 = $120($1_1);
      block10 : {
       $13_1 = $33_1;
       if (!($19_1 > $13_1)) {
        break block10
       }
       block16 : {
        block17 : {
         block18 : {
          block19 : {
           block25 : {
            block26 : {
             block27 : {
              block28 : {
               block41 : {
                while (1) {
                 $3_1 = $35_1 * $13_1 + $10;
                 $16_1 = Math_abs($3_1);
                 $7_1 = $36_1 * $13_1 + $11_1;
                 $24_1 = Math_abs($7_1);
                 $1_1 = $24_1 != $24_1 ? $16_1 : $24_1;
                 $2_1 = $16_1 != $16_1 ? $1_1 : $16_1;
                 $37 = $1_1 > $2_1 ? $1_1 : $2_1;
                 $18_1 = $37 < 1150.0;
                 block20 : {
                  if (!$18_1) {
                   $1_1 = ($7_1 / 14.0e3 * .5 + .5) * 255.0;
                   $1_1 = $1_1 != $1_1 ? 0.0 : $1_1;
                   $1_1 = Math_min($1_1 > 0.0 ? $1_1 : 0.0, 254.999);
                   $0_1 = $1_1 >= 0.0;
                   $6_1 = $1_1 > 4294967295.0 ? -1 : $0_1 ? ($1_1 < 4294967296.0 & $1_1 >= 0.0 ? ~~$1_1 >>> 0 : 0) : 0;
                   $2_1 = ($3_1 / 14.0e3 * .5 + .5) * 255.0;
                   $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                   $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 254.999);
                   $0_1 = $2_1 >= 0.0;
                   $20_1 = $2_1 > 4294967295.0 ? -1 : $0_1 ? ($2_1 < 4294967296.0 & $2_1 >= 0.0 ? ~~$2_1 >>> 0 : 0) : 0;
                   $0_1 = $6_1 + ($20_1 << 8) | 0;
                   if ($0_1 >>> 0 > 65535) {
                    break block16
                   }
                   $21_1 = $0_1 + 1 | 0;
                   if (($0_1 | 0) == 65535) {
                    break block17
                   }
                   $22_1 = $0_1 + 256 | 0;
                   if ($0_1 >>> 0 >= 65280) {
                    break block18
                   }
                   $23_1 = $0_1 + 257 | 0;
                   if (($0_1 | 0) == 65279) {
                    break block19
                   }
                   $1_1 = $1_1 - +($6_1 >>> 0);
                   $14_1 = 1.0 - $1_1;
                   $38_1 = $14_1 * +HEAPF32[($22_1 << 2) + 1154824 >> 2];
                   $2_1 = $2_1 - +($20_1 >>> 0);
                   $14_1 = (1.0 - $2_1) * ($14_1 * +HEAPF32[($0_1 << 2) + 1154824 >> 2] + $1_1 * +HEAPF32[($21_1 << 2) + 1154824 >> 2]);
                   $0_1 = ($23_1 << 2) + 1154824 | 0;
                   break block20;
                  }
                  $1_1 = ($7_1 / 1200.0 * .5 + .5) * 959.0;
                  $1_1 = $1_1 != $1_1 ? 0.0 : $1_1;
                  $1_1 = Math_min($1_1 > 0.0 ? $1_1 : 0.0, 958.999);
                  $0_1 = $1_1 >= 0.0;
                  $6_1 = $1_1 > 4294967295.0 ? -1 : $0_1 ? ($1_1 < 4294967296.0 & $1_1 >= 0.0 ? ~~$1_1 >>> 0 : 0) : 0;
                  $2_1 = ($3_1 / 1200.0 * .5 + .5) * 959.0;
                  $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                  $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 958.999);
                  $0_1 = $2_1 >= 0.0;
                  $20_1 = $2_1 > 4294967295.0 ? -1 : $0_1 ? ($2_1 < 4294967296.0 & $2_1 >= 0.0 ? ~~$2_1 >>> 0 : 0) : 0;
                  $0_1 = $6_1 + Math_imul($20_1, 960) | 0;
                  if ($0_1 >>> 0 > 921599) {
                   break block25
                  }
                  $21_1 = $0_1 + 1 | 0;
                  if (($0_1 | 0) == 921599) {
                   break block26
                  }
                  $22_1 = $0_1 + 960 | 0;
                  if ($0_1 >>> 0 >= 920640) {
                   break block27
                  }
                  $23_1 = $0_1 + 961 | 0;
                  if (($0_1 | 0) == 920639) {
                   break block28
                  }
                  $1_1 = $1_1 - +($6_1 >>> 0);
                  $14_1 = 1.0 - $1_1;
                  $38_1 = $14_1 * +HEAPF32[($22_1 << 2) + 1416968 >> 2];
                  $2_1 = $2_1 - +($20_1 >>> 0);
                  $14_1 = (1.0 - $2_1) * ($14_1 * +HEAPF32[($0_1 << 2) + 1416968 >> 2] + $1_1 * +HEAPF32[($21_1 << 2) + 1416968 >> 2]);
                  $0_1 = ($23_1 << 2) + 1416968 | 0;
                 }
                 $2_1 = $14_1 + $2_1 * ($38_1 + $1_1 * +HEAPF32[$0_1 >> 2]);
                 block30 : {
                  if ($37 > 565.0) {
                   $1_1 = $2_1;
                   break block30;
                  }
                  $6_1 = HEAP32[287422];
                  if (!$6_1) {
                   $1_1 = $2_1;
                   break block30;
                  }
                  $4_1 = Math_fround($3_1);
                  $5_1 = Math_fround($7_1);
                  $0_1 = 0;
                  $1_1 = $2_1;
                  while (1) {
                   block33 : {
                    block34 : {
                     if (($0_1 | 0) != 9856) {
                      $8_1 = Math_fround($5_1 - HEAPF32[$0_1 + 1139872 >> 2]);
                      $9_1 = Math_fround($8_1 * $8_1);
                      $8_1 = Math_fround($4_1 - HEAPF32[$0_1 + 1139876 >> 2]);
                      if (!(HEAPF32[$0_1 + 1139880 >> 2] > Math_fround($9_1 + Math_fround($8_1 * $8_1)))) {
                       break block33
                      }
                      if (HEAPF32[$0_1 + 1139860 >> 2] != Math_fround(3.0)) {
                       break block34
                      }
                      break block33;
                     }
                     $1(176, 176, 1048876);
                     wasm2js_trap();
                    }
                    $1_1 = $6($0_1 + 1139832 | 0, $7_1, $3_1, $1_1, $2_1, 1.0e6);
                   }
                   $0_1 = $0_1 + 56 | 0;
                   $6_1 = $6_1 - 1 | 0;
                   if ($6_1) {
                    continue
                   }
                   break;
                  };
                 }
                 block47 : {
                  block35 : {
                   if ($1_1 < -120.0) {
                    break block35
                   }
                   block42 : {
                    block36 : {
                     if ($24_1 >= 320.0) {
                      break block36
                     }
                     if ($16_1 >= 320.0) {
                      break block36
                     }
                     $2_1 = ($7_1 + 320.0) * .4;
                     $0_1 = $2_1 >= 0.0;
                     $0_1 = $2_1 > 4294967295.0 ? -1 : $0_1 ? ($2_1 < 4294967296.0 & $2_1 >= 0.0 ? ~~$2_1 >>> 0 : 0) : 0;
                     $2_1 = ($3_1 + 320.0) * .4;
                     $6_1 = $2_1 >= 0.0;
                     $0_1 = $0_1 + (($2_1 > 4294967295.0 ? -1 : $6_1 ? ($2_1 < 4294967296.0 & $2_1 >= 0.0 ? ~~$2_1 >>> 0 : 0) : 0) << 8) | 0;
                     if ($0_1 >>> 0 >= 65536) {
                      break block41
                     }
                     if (!($1_1 < 0.0)) {
                      break block36
                     }
                     if (HEAPU8[$0_1 + 1074296 | 0] == 1) {
                      break block42
                     }
                    }
                    block44 : {
                     if (!$18_1) {
                      $2_1 = $0(1154824, 65536, 256, 14.0e3, $7_1, $3_1);
                      break block44;
                     }
                     $2_1 = $0(1416968, 921600, 960, 1200.0, $7_1, $3_1);
                    }
                    $6_1 = HEAP32[287422];
                    block46 : {
                     if (!$6_1) {
                      $7_1 = -1.0e9;
                      break block46;
                     }
                     if ($6_1 >>> 0 > 176) {
                      break block47
                     }
                     $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                     $2_1 = ($2_1 < 0.0 ? $2_1 : 0.0) + -.12;
                     $39 = Math_fround($3_1);
                     $40 = Math_fround($7_1);
                     $16_1 = +HEAPU32[287423];
                     $7_1 = -1.0e9;
                     $0_1 = 1139832;
                     while (1) {
                      $8_1 = HEAPF32[$0_1 + 36 >> 2];
                      block48 : {
                       if (!($8_1 > Math_fround(0.0))) {
                        break block48
                       }
                       $4_1 = HEAPF32[$0_1 + 28 >> 2];
                       if (!($4_1 < Math_fround(1.5))) {
                        break block48
                       }
                       $5_1 = Math_fround($40 - HEAPF32[$0_1 + 40 >> 2]);
                       $9_1 = Math_fround($5_1 * $5_1);
                       $5_1 = Math_fround($39 - HEAPF32[$0_1 + 44 >> 2]);
                       if (!(HEAPF32[$0_1 + 48 >> 2] > Math_fround($9_1 + Math_fround($5_1 * $5_1)))) {
                        break block48
                       }
                       $17 = HEAPF32[$0_1 >> 2];
                       $5_1 = Math_fround($40 - $17);
                       $25_1 = HEAPF32[$0_1 + 4 >> 2];
                       $26_1 = Math_fround($39 - $25_1);
                       block50 : {
                        if ($4_1 < Math_fround(.5)) {
                         $9_1 = Math_fround(Math_fround($5_1 * $5_1) + Math_fround($26_1 * $26_1));
                         $4_1 = HEAPF32[$0_1 + 16 >> 2];
                         $5_1 = Math_fround($4_1 * Math_fround(1.149999976158142));
                         if (!($9_1 < Math_fround($5_1 * $5_1))) {
                          break block48
                         }
                         break block50;
                        }
                        $4_1 = Math_fround(HEAPF32[$0_1 + 8 >> 2] - $17);
                        $9_1 = $4_1;
                        $17 = Math_fround(HEAPF32[$0_1 + 12 >> 2] - $25_1);
                        $25_1 = Math_fround(Math_fround($5_1 * $4_1) + Math_fround($26_1 * $17));
                        $4_1 = Math_fround(Math_fround($4_1 * $4_1) + Math_fround($17 * $17));
                        $4_1 = $4_1 != $4_1 ? Math_fround(1.0000000474974513e-03) : $4_1;
                        $4_1 = Math_fround($25_1 / ($4_1 > Math_fround(1.0000000474974513e-03) ? $4_1 : Math_fround(1.0000000474974513e-03)));
                        $4_1 = $4_1 != $4_1 ? Math_fround(0.0) : $4_1;
                        $4_1 = Math_fround(Math_min($4_1 > Math_fround(0.0) ? $4_1 : Math_fround(0.0), Math_fround(1.0)));
                        $5_1 = Math_fround($5_1 - Math_fround($9_1 * $4_1));
                        $4_1 = Math_fround($26_1 - Math_fround($17 * $4_1));
                        $9_1 = Math_fround(Math_fround($5_1 * $5_1) + Math_fround($4_1 * $4_1));
                        $4_1 = HEAPF32[$0_1 + 16 >> 2];
                        $5_1 = Math_fround($4_1 * Math_fround(1.350000023841858));
                        if (!($9_1 < Math_fround($5_1 * $5_1))) {
                         break block48
                        }
                       }
                       $3_1 = $16_1 - +$8_1;
                       $5_1 = Math_fround(Math_abs(HEAPF32[$0_1 + 20 >> 2]));
                       $8_1 = $5_1 != $5_1 ? Math_fround(9.0) : $5_1;
                       $3_1 = $3_1 / (+Math_fround(Math_fround($4_1 * $4_1) * ($8_1 < Math_fround(9.0) ? $8_1 : Math_fround(9.0))) * .35 + 50.0);
                       $3_1 = $3_1 != $3_1 ? 0.0 : $3_1;
                       $3_1 = Math_min($3_1 > 0.0 ? $3_1 : 0.0, 1.0);
                       $3_1 = $2_1 - (+$5_1 + 1.0) * (1.0 - $3_1 * $3_1 * (3.0 - ($3_1 + $3_1)));
                       if (!($7_1 < $3_1)) {
                        break block48
                       }
                       $7_1 = $3_1;
                      }
                      $0_1 = $0_1 + 56 | 0;
                      $6_1 = $6_1 - 1 | 0;
                      if ($6_1) {
                       continue
                      }
                      break;
                     };
                    }
                    if (!($1_1 < $7_1)) {
                     break block35
                    }
                   }
                   $1_1 = $13_1 + 5.0;
                   $27_1 = $35_1 * $1_1 + $10;
                   $28_1 = $36_1 * $1_1 + $11_1;
                   $19_1 = $13_1;
                   break block10;
                  }
                  $13_1 = $13_1 + 1.6;
                  if (!($34_1 > $13_1)) {
                   break block10
                  }
                  if (!($13_1 < $19_1)) {
                   break block10
                  }
                  continue;
                 }
                 break;
                };
                $1(176, 176, 1048844);
                wasm2js_trap();
               }
               $1($0_1, 65536, 1048892);
               wasm2js_trap();
              }
              $1($23_1, 921600, 1048812);
              wasm2js_trap();
             }
             $1($22_1, 921600, 1048812);
             wasm2js_trap();
            }
            $1($21_1, 921600, 1048812);
            wasm2js_trap();
           }
           $1($0_1, 921600, 1048812);
           wasm2js_trap();
          }
          $1($23_1, 65536, 1048812);
          wasm2js_trap();
         }
         $1($22_1, 65536, 1048812);
         wasm2js_trap();
        }
        $1($21_1, 65536, 1048812);
        wasm2js_trap();
       }
       $1($0_1, 65536, 1048812);
       wasm2js_trap();
      }
      $30_1 = $30_1 + 1 | 0;
      if (($30_1 | 0) != 24) {
       continue
      }
      break;
     };
     if ($19_1 > 9.0e8) {
      break block
     }
     $1_1 = $15_1 != $15_1 ? $12_1 : $15_1;
     $3_1 = $12_1 != $12_1 ? $1_1 : $12_1;
     block52 : {
      if (!(($1_1 > $3_1 ? $1_1 : $3_1) < 1150.0)) {
       $1_1 = $0(1154824, 65536, 256, 14.0e3, $11_1, $10);
       break block52;
      }
      $1_1 = $0(1416968, 921600, 960, 1200.0, $11_1, $10);
     }
     $8_1 = Math_fround(HEAPU32[264198]);
     block53 : {
      if (!($29_1 * 1.05 < $19_1)) {
       break block53
      }
      $0_1 = HEAP32[264199];
      $0_1 = $0_1 << 13 ^ $0_1;
      $0_1 = $0_1 >>> 17 ^ $0_1;
      $6_1 = $0_1 << 5 ^ $0_1;
      HEAP32[264199] = $6_1;
      $0_1 = HEAP32[287422];
      if ($0_1 - 170 >>> 0 < 4294967120) {
       break block53
      }
      $3_1 = Math_abs($27_1);
      $7_1 = Math_abs($28_1);
      $7_1 = $7_1 != $7_1 ? $3_1 : $7_1;
      $3_1 = $3_1 != $3_1 ? $7_1 : $3_1;
      if (($3_1 < $7_1 ? $7_1 : $3_1) > 505.0) {
       break block53
      }
      if ($0_1 >>> 0 > 175) {
       break block54
      }
      $0_1 = Math_imul($0_1, 56);
      HEAPF32[$0_1 + 1139832 >> 2] = $28_1;
      HEAPF32[$0_1 + 1139884 >> 2] = +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08 * 50.0;
      HEAP32[$0_1 + 1139868 >> 2] = 0;
      HEAPF32[$0_1 + 1139864 >> 2] = $8_1;
      HEAP32[$0_1 + 1139860 >> 2] = 1077936128;
      $1_1 = $1_1 != $1_1 ? 0.0 : $1_1;
      HEAPF32[$0_1 + 1139856 >> 2] = ($1_1 < 0.0 ? $1_1 : 0.0) + -1.15;
      HEAP32[$0_1 + 1139848 >> 2] = 1071225242;
      HEAP32[$0_1 + 1139852 >> 2] = 1070386381;
      HEAPF32[$0_1 + 1139844 >> 2] = $31_1;
      HEAPF32[$0_1 + 1139840 >> 2] = $32;
      HEAPF32[$0_1 + 1139836 >> 2] = $27_1;
      HEAPF32[$0_1 + 1139876 >> 2] = ($27_1 + $10) * .5;
      HEAPF32[$0_1 + 1139872 >> 2] = ($28_1 + $11_1) * .5;
      HEAP32[287422] = HEAP32[287422] + 1;
      $1_1 = $27_1 - $10;
      $2_1 = $1_1 * $1_1;
      $1_1 = $28_1 - $11_1;
      $1_1 = Math_sqrt($2_1 + $1_1 * $1_1) * .5 + 4.7 + .5;
      HEAPF32[$0_1 + 1139880 >> 2] = $1_1 * $1_1;
     }
     $9_1 = Math_fround(Math_fround($19_1 * 1.1) + $8_1);
    }
    HEAPF32[$41_1 + 36 >> 2] = $9_1;
   }
   return;
  }
  $1($0_1, 176, 1048984);
  wasm2js_trap();
 }
 
 function $30($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0.0, $7_1 = 0.0, $8_1 = 0.0;
  block2 : {
   block1 : {
    $5_1 = Math_imul($0_1, 528);
    if (!HEAPU8[$5_1 + 1054699 | 0]) {
     $5_1 = $5_1 + 1054200 | 0;
     $2_1 = $2_1 - 1 | 0;
     if (($2_1 & 255) >>> 0 < 3) {
      break block1
     }
     $6_1 = .17;
     $7_1 = .985;
     break block2;
    }
    $31($0_1, $1_1, $2_1, $3_1, 1048944);
    return;
   }
   $2_1 = $2_1 << 3 & 2040;
   $6_1 = HEAPF64[$2_1 + 1053496 >> 3];
   $7_1 = HEAPF64[$2_1 + 1053472 >> 3];
  }
  HEAP32[264344] = 0;
  HEAP32[264345] = 0;
  HEAPF64[132171] = $6_1;
  HEAPF64[132170] = $7_1;
  HEAPF64[132169] = $4_1;
  HEAP32[264336] = 0;
  HEAP32[264337] = 0;
  HEAP32[264346] = 0;
  HEAP32[264347] = 0;
  HEAP8[1057394] = $3_1;
  HEAP8[1057393] = $0_1;
  HEAP8[1057392] = 1;
  HEAP32[264202] = 0;
  HEAP32[264203] = 0;
  HEAP32[264200] = -343597384;
  HEAP32[264201] = 1067366481;
  HEAP8[1057395] = $4_1 < 30.0;
  HEAP32[264349] = 0;
  $0_1 = $0_1 ^ 1;
  $0_1 = HEAPF64[($0_1 << 3) + 1057208 >> 3] > 0.0 ? Math_imul($0_1, 24) + 1057224 | 0 : Math_imul($0_1, 528) + 1054200 | 0;
  $4_1 = HEAPF64[$0_1 >> 3] - HEAPF64[$5_1 >> 3];
  $6_1 = HEAPF64[$0_1 + 16 >> 3] - HEAPF64[$5_1 + 16 >> 3];
  $7_1 = Math_sqrt($4_1 * $4_1 + $6_1 * $6_1);
  block4 : {
   if ($7_1 > .5) {
    $6_1 = $6_1 / $7_1;
    $7_1 = $4_1 / $7_1;
    break block4;
   }
   $4_1 = HEAPF64[$5_1 + 48 >> 3];
   $6_1 = $120($4_1);
   $7_1 = $124($4_1);
  }
  $3_1 = Math_imul($1_1, 528);
  HEAP8[$3_1 + 1054695 | 0] = 0;
  $2_1 = $3_1;
  HEAP32[$2_1 + 1054272 >> 2] = 0;
  HEAP32[$2_1 + 1054276 >> 2] = -1074790400;
  HEAP32[$2_1 + 1054264 >> 2] = 0;
  HEAP32[$2_1 + 1054268 >> 2] = 0;
  HEAP8[$2_1 + 1054688 | 0] = 13;
  HEAP32[$2_1 + 1054448 >> 2] = 0;
  HEAP32[$2_1 + 1054452 >> 2] = 0;
  $0_1 = $2_1 + 1054200 | 0;
  $4_1 = HEAPF64[$2_1 + 1054208 >> 3];
  if (!($4_1 > 1500.0)) {
   $8_1 = $7(HEAPF64[$0_1 >> 3], HEAPF64[$0_1 + 16 >> 3]);
   $4_1 = $4_1 != $4_1 ? $8_1 : $4_1;
   $8_1 = $8_1 != $8_1 ? $4_1 : $8_1;
   HEAPF64[$0_1 + 8 >> 3] = $4_1 > $8_1 ? $4_1 : $8_1;
  }
  HEAP32[$0_1 + 32 >> 2] = 0;
  HEAP32[$0_1 + 36 >> 2] = 1075314688;
  HEAPF64[$0_1 + 40 >> 3] = $6_1 * 5.0 + 0.0;
  HEAPF64[$0_1 + 24 >> 3] = $7_1 * 5.0 + 0.0;
  HEAP8[$0_1 + 490 | 0] = 4;
  HEAP32[$0_1 + 144 >> 2] = 0;
  HEAP32[$0_1 + 148 >> 2] = 1078198272;
  HEAP32[$0_1 + 272 >> 2] = 0;
  HEAP32[$0_1 + 276 >> 2] = 0;
  HEAPF64[$5_1 + 32 >> 3] = HEAPF64[$5_1 + 32 >> 3] * .2;
  HEAPF64[$5_1 + 40 >> 3] = HEAPF64[$5_1 + 40 >> 3] * .2;
  HEAPF64[$5_1 + 24 >> 3] = HEAPF64[$5_1 + 24 >> 3] * .2;
 }
 
 function $31($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0.0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0, $9_1 = 0.0, $10 = 0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0, $17 = 0.0, $18_1 = 0.0, $19_1 = 0, $20_1 = 0.0, $21_1 = 0.0, $22_1 = 0, $23_1 = 0.0, $24_1 = 0.0, $25_1 = 0, $26_1 = 0.0, $27_1 = 0.0, $28_1 = 0, $29_1 = 0.0, $30_1 = 0, $31_1 = 0, $32 = 0.0, $33_1 = 0.0;
  $10 = global$0 + -64 | 0;
  global$0 = $10;
  block17 : {
   block12 : {
    block16 : {
     block13 : {
      block1 : {
       $6_1 = 1 - $0_1 | 0;
       if ($6_1 >>> 0 <= 1) {
        if ($0_1 >>> 0 >= 2) {
         break block1
        }
        $8_1 = Math_imul($0_1, 528);
        $16_1 = $8_1 + 1054200 | 0;
        $6_1 = HEAPF64[($6_1 << 3) + 1057208 >> 3] > 0.0 ? Math_imul($6_1, 24) + 1057224 | 0 : Math_imul($6_1, 528) + 1054200 | 0;
        $11_1 = HEAPF64[$6_1 >> 3] - HEAPF64[$8_1 + 1054200 >> 3];
        $5_1 = HEAPF64[$6_1 + 16 >> 3] - HEAPF64[$8_1 + 1054216 >> 3];
        $12_1 = Math_sqrt($11_1 * $11_1 + $5_1 * $5_1);
        block3 : {
         if ($12_1 > .5) {
          $5_1 = $5_1 / $12_1;
          $11_1 = $11_1 / $12_1;
          break block3;
         }
         $11_1 = HEAPF64[$16_1 + 48 >> 3];
         $5_1 = $120($11_1);
         $11_1 = $124($11_1);
        }
        $12_1 = HEAPF64[$16_1 + 112 >> 3];
        $6_1 = Math_imul($1_1, 528);
        $27_1 = HEAPF64[$6_1 + 1054280 >> 3];
        block5 : {
         if ($27_1 <= 0.0) {
          $28_1 = $12_1 >= 29.0;
          $22_1 = 3;
          $8_1 = 1;
          break block5;
         }
         $8_1 = $3_1 & 255;
         $22_1 = $8_1 >>> 0 >= 3 ? 3 : $8_1;
         $16_1 = $12_1 >= 29.0;
         if ($16_1) {
          $28_1 = 1;
          $8_1 = 1;
          break block5;
         }
         $28_1 = $16_1 | $8_1 >>> 0 < 4;
         $12_1 = HEAPF64[132166];
         $3_1 = 1;
         block8 : {
          if ($12_1 >= 1716.0000000000002) {
           break block8
          }
          $3_1 = 2;
          if ($12_1 >= 1248.0) {
           break block8
          }
          $3_1 = $12_1 >= 780.0 ? 3 : 9;
         }
         $8_1 = $3_1 >>> 0 <= $22_1 >>> 0;
        }
        block15 : {
         block14 : {
          block11 : {
           $3_1 = $2_1 & 255;
           if (($3_1 | 0) == 9) {
            $14_1 = HEAPF64[$4_1 + 8 >> 3];
            if ($14_1 > .8) {
             break block11
            }
            $16_1 = 0;
            if (!($14_1 < -.45)) {
             break block12
            }
            break block13;
           }
           $12_1 = HEAPF64[$4_1 >> 3];
           $14_1 = HEAPF64[$4_1 + 8 >> 3];
           $15_1 = $12_1 * $12_1 + $14_1 * $14_1;
           $12_1 = HEAPF64[$4_1 + 16 >> 3];
           $25_1 = Math_sqrt($15_1 + $12_1 * $12_1) > .5;
           $12_1 = 0.0;
           $16_1 = $2_1;
           switch ($3_1 - 1 | 0) {
           case 0:
            break block11;
           case 1:
            break block13;
           case 2:
            break block14;
           case 3:
            break block15;
           default:
            break block16;
           };
          }
          $5_1 = $5_1 * .02;
          $11_1 = $11_1 * .02;
          $12_1 = 1.0;
          $16_1 = 1;
          break block16;
         }
         $15_1 = $5_1 * .25 - $11_1;
         $11_1 = $11_1 * .25 + $5_1;
         $16_1 = 3;
         $5_1 = $15_1;
         break block16;
        }
        $15_1 = $11_1 + $5_1 * .25;
        $11_1 = $11_1 * .25 - $5_1;
        $16_1 = 4;
        $5_1 = $15_1;
        break block16;
       }
       $1($6_1, 2, 1049408);
       wasm2js_trap();
      }
      $1($0_1, 2, 1049424);
      wasm2js_trap();
     }
     $5_1 = $5_1 * .1;
     $11_1 = $11_1 * .1;
     $12_1 = -1.0;
     $16_1 = 2;
    }
    if (($2_1 & 255) == 9) {
     break block12
    }
    $3_1 = 0;
    if (!$25_1) {
     break block17
    }
   }
   $5_1 = HEAPF64[$4_1 + 16 >> 3];
   $11_1 = HEAPF64[$4_1 >> 3];
   $12_1 = $14_1;
   $3_1 = $25_1;
  }
  $14_1 = Math_sqrt($11_1 * $11_1 + $12_1 * $12_1 + $5_1 * $5_1);
  block19 : {
   if (!($14_1 > 1.0e-09)) {
    $17 = 1.0;
    $15_1 = 0.0;
    break block19;
   }
   $14_1 = 1.0 / $14_1;
   $17 = $5_1 * $14_1;
   $18_1 = $12_1 * $14_1;
   $15_1 = $11_1 * $14_1;
  }
  $4_1 = ($16_1 - 1 & 255) >>> 0 < 2 | $8_1 ? 0 : Math_abs($18_1) < .36;
  $14_1 = HEAPF64[$6_1 + 1054216 >> 3];
  $12_1 = HEAPF64[$6_1 + 1054200 >> 3];
  $11_1 = HEAPF64[$6_1 + 1054208 >> 3];
  if (!($11_1 > 1500.0)) {
   $30_1 = ($9($12_1, $14_1) & 255) == 2
  }
  $25_1 = $11_1 > 1500.0;
  $6_1 = $6_1 + 1054200 | 0;
  $16($10 + 8 | 0, $12_1, $14_1);
  $5_1 = HEAPF64[$10 + 16 >> 3];
  $7_1 = HEAPF64[$10 + 8 >> 3];
  $29_1 = 1.0;
  if ($4_1) {
   HEAPF64[$10 + 56 >> 3] = $14_1;
   HEAPF64[$10 + 48 >> 3] = $11_1;
   HEAPF64[$10 + 40 >> 3] = $12_1;
   $18_1 = HEAPF64[($22_1 << 3) + 1048912 >> 3];
   $13($10 + 8 | 0, $10 + 40 | 0, $15_1, $17, $18_1 * 1.5);
   $15_1 = (HEAPF64[$10 + 32 >> 3] + 26.0) / $18_1;
   $15_1 = $15_1 != $15_1 ? 1.0 : $15_1;
   $29_1 = Math_sqrt(Math_min($15_1 > 1.0 ? $15_1 : 1.0, 1.55));
   $18_1 = HEAPF64[$10 + 16 >> 3];
   $17 = HEAPF64[$10 + 24 >> 3];
   $15_1 = HEAPF64[$10 + 8 >> 3];
  }
  $31_1 = !$25_1;
  HEAP8[$6_1 + 515 | 0] = $4_1;
  HEAP16[$6_1 + 516 >> 1] = 0;
  HEAP32[$6_1 + 464 >> 2] = 0;
  HEAP32[$6_1 + 468 >> 2] = 0;
  HEAP8[$6_1 + 493 | 0] = $22_1;
  HEAPF64[$6_1 + 168 >> 3] = $17;
  HEAPF64[$6_1 + 160 >> 3] = $18_1;
  HEAPF64[$6_1 + 152 >> 3] = $15_1;
  HEAP8[$6_1 + 496 | 0] = 0;
  HEAPF64[$6_1 + 200 >> 3] = $14_1;
  HEAPF64[$6_1 + 192 >> 3] = $11_1;
  HEAPF64[$6_1 + 184 >> 3] = $12_1;
  HEAP32[$6_1 + 288 >> 2] = 0;
  HEAP32[$6_1 + 292 >> 2] = 0;
  HEAP32[$6_1 + 120 >> 2] = 0;
  HEAP32[$6_1 + 124 >> 2] = -1070333952;
  HEAP32[$6_1 + 272 >> 2] = 0;
  HEAP32[$6_1 + 276 >> 2] = 0;
  HEAP8[$6_1 + 503 | 0] = $27_1 <= 0.0;
  block48 : {
   block55 : {
    block31 : {
     block46 : {
      block32 : {
       block34 : {
        block29 : {
         block30 : {
          block26 : {
           block27 : {
            $19_1 = $16_1 & 255;
            if (!(($19_1 | 0) == 1 | $3_1)) {
             $3_1 = $8_1 & $11_1 > 1500.0;
             if (!(!$3_1 & ($8_1 & $30_1 | ($19_1 | 0) != 2))) {
              HEAP8[$6_1 + 492 | 0] = 2;
              if ($3_1) {
               break block26
              }
              if ($11_1 > 1500.0) {
               break block27
              }
              $5_1 = 10.0;
              $19_1 = 0;
              if (($2_1 & 255) == 9) {
               $5_1 = $11_1 - $7($12_1, $14_1);
               $5_1 = $5_1 != $5_1 ? 1.2 : $5_1;
               $5_1 = ($5_1 > 1.2 ? $5_1 : 1.2) / -$18_1;
               $5_1 = $5_1 != $5_1 ? 90.0 : $5_1;
               $5_1 = $5_1 < 90.0 ? $5_1 : 90.0;
              }
              $7_1 = $12_1 + $15_1 * $5_1;
              $5_1 = $14_1 + $17 * $5_1;
              $9_1 = $7($7_1, $5_1);
              break block29;
             }
             $19_1 = 0;
             HEAP8[$6_1 + 492 | 0] = 0;
             if ($8_1 & $31_1) {
              break block30
             }
             break block31;
            }
            HEAP8[$6_1 + 492 | 0] = $3_1 ^ 1;
            if ($3_1) {
             break block32
            }
            if ($11_1 > 4.0e4) {
             $5_1 = $11_1 + 46.0 + +((Math_imul($22_1, 28) & 252) >>> 0);
             $19_1 = 0;
             break block34;
            }
            $4_1 = $25_1 & ($11_1 > 4.0e4 ^ -1);
            if (!$8_1) {
             $5_1 = ($4_1 ? 36.0 : 0.0) + ($11_1 + 26.0 + +(($22_1 << 4 & 240) >>> 0));
             $19_1 = 0;
             break block34;
            }
            $19_1 = 1;
            $8_1 = $28_1 ^ 1 | $4_1;
            $23_1 = $8_1 ? 2.0 : 1.0;
            $5_1 = $8_1 ? 74.0e3 : 3100.0;
            break block34;
           }
           $9_1 = $11_1 + -70.0 - +((Math_imul($22_1, 40) & 248) >>> 0);
           $5_1 = $14_1 + $17 * 60.0;
           $7_1 = $12_1 + $15_1 * 60.0;
           $19_1 = 0;
           break block29;
          }
          if (($16_1 & 255) == 2) {
           $19_1 = 1;
           $23_1 = 4.0;
           $9_1 = $7($7_1, $5_1);
           break block29;
          }
          $9_1 = -120.0;
          $5_1 = 1500.0;
          $19_1 = 1;
          $23_1 = 3.0;
          $7_1 = $12_1 + $15_1 * 700.0;
          $7_1 = $7_1 != $7_1 ? -900.0 : $7_1;
          $7_1 = Math_min($7_1 > -900.0 ? $7_1 : -900.0, 900.0);
          $13_1 = $8($7_1, 1500.0);
          if ($13_1 < -120.0) {
           break block29
          }
          $5_1 = Math_abs($7_1);
          $5_1 = $5_1 != $5_1 ? 1500.0 : $5_1;
          block38 : {
           if (!(($5_1 > 1500.0 ? $5_1 : 1500.0) < 1150.0)) {
            $9_1 = $0(1154824, 65536, 256, 14.0e3, $7_1, 1500.0);
            break block38;
           }
           $9_1 = $0(1416968, 921600, 960, 1200.0, $7_1, 1500.0);
          }
          $5_1 = 1500.0;
          $3($10 + 8 | 0, $7_1, 1500.0, $9_1, $13_1);
          $9_1 = HEAP32[$10 + 8 >> 2] ? HEAPF64[$10 + 16 >> 3] : $13_1;
          break block29;
         }
         $9_1 = 1.0;
         $13_1 = $12_1 * -.0012;
         $20_1 = Math_sqrt($13_1 * $13_1 + 1.0);
         if ($20_1 > 1.0e-09) {
          $9_1 = 1.0 / $20_1;
          $24_1 = $9_1 * 0.0;
          $23_1 = $13_1 * $9_1;
         }
         block42 : {
          $16_1 = $16_1 & 255;
          if (($16_1 | 0) == 2) {
           $13_1 = 1.0;
           $20_1 = 0.0;
           $23_1 = $5_1 - $14_1;
           $24_1 = $7_1 - $12_1;
           $9_1 = Math_abs($14_1 - $5_1);
           $9_1 = $9_1 != $9_1 ? 1.0 : $9_1;
           $9_1 = ($9_1 > 1.0 ? $9_1 : 1.0) * .05;
           $26_1 = Math_sqrt($23_1 * $23_1 + ($24_1 * $24_1 + $9_1 * $9_1));
           if ($26_1 > 1.0e-09) {
            $21_1 = 1.0 / $26_1;
            $13_1 = $23_1 * $21_1;
            $20_1 = $9_1 * $21_1;
            $21_1 = $24_1 * $21_1;
           }
           HEAPF64[$6_1 + 168 >> 3] = $13_1;
           HEAPF64[$6_1 + 160 >> 3] = $20_1;
           HEAPF64[$6_1 + 152 >> 3] = $21_1;
           break block42;
          }
          if (!$16_1) {
           $32 = $9_1;
           $13_1 = Math_sqrt($15_1 * $15_1 + $17 * $17);
           if ($13_1 > 1.0e-09) {
            $13_1 = 1.0 / $13_1;
            $26_1 = $13_1 * 0.0;
            $33_1 = $15_1 * $13_1;
            $32 = $9_1 * ($17 * $13_1);
           }
           $20_1 = $18_1;
           $13_1 = $17;
           $21_1 = $15_1;
           if (!($32 + ($24_1 * $26_1 + $23_1 * $33_1) > -.4)) {
            break block42
           }
          }
          $20_1 = 0.0;
          $7_1 = 0.0;
          $13_1 = $16_1 ? .86 : .6;
          $5_1 = $15_1 + $13_1 * ($23_1 - $15_1);
          $9_1 = $17 + $13_1 * ($9_1 - $17);
          $9_1 = Math_sqrt($5_1 * $5_1 + $18_1 * $18_1 + $9_1 * $9_1);
          if ($9_1 > 1.0e-09) {
           $7_1 = 1.0 / $9_1;
           $20_1 = $18_1 * $7_1;
           $7_1 = $5_1 * $7_1 * 760.0;
          }
          $5_1 = $14_1 + 700.0;
          $5_1 = $5_1 != $5_1 ? 1080.0 : $5_1;
          $5_1 = Math_min($5_1 > 1080.0 ? $5_1 : 1080.0, 1750.0);
          $7_1 = $12_1 + $7_1;
          $7_1 = $7_1 != $7_1 ? -900.0 : $7_1;
          $7_1 = Math_min($7_1 > -900.0 ? $7_1 : -900.0, 900.0);
          $9_1 = -120.0;
          $23_1 = 3.0;
          break block46;
         }
         $9_1 = 0.0;
         $23_1 = 4.0;
         if ($14_1 > 420.0 | $30_1) {
          break block46
         }
         $7_1 = $127($21_1, $13_1);
         $5_1 = $14_1 + $120($7_1) * 330.0;
         $7_1 = $12_1 + $124($7_1) * 330.0;
         break block46;
        }
        HEAPF64[$6_1 + 224 >> 3] = $5_1;
        HEAPF64[$6_1 + 216 >> 3] = $9_1;
        HEAPF64[$6_1 + 208 >> 3] = $7_1;
        $5_1 = $11_1 - $9_1;
        if ($5_1 > 3.0e4) {
         HEAPF64[$6_1 + 232 >> 3] = 122;
         break block48;
        }
        if ($5_1 > 1.0e3) {
         HEAPF64[$6_1 + 232 >> 3] = 80;
         break block48;
        }
        $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
        HEAPF64[$6_1 + 232 >> 3] = Math_min($5_1 > 0.0 ? $5_1 : 0.0, 260.0) * .26 + 10.0;
        break block48;
       }
       HEAPF64[$6_1 + 216 >> 3] = $5_1;
       HEAPF64[$6_1 + 224 >> 3] = $14_1 + $17 * 60.0;
       HEAPF64[$6_1 + 208 >> 3] = $12_1 + $15_1 * 60.0;
       $5_1 = $5_1 - $11_1;
       if ($5_1 > 3.0e4) {
        HEAPF64[$6_1 + 232 >> 3] = 120;
        break block48;
       }
       if ($5_1 > 1.0e3) {
        HEAPF64[$6_1 + 232 >> 3] = 84;
        break block48;
       }
       HEAPF64[$6_1 + 232 >> 3] = $5_1 * .08 + 34.0;
       break block48;
      }
      if (!($8_1 & $31_1)) {
       $19_1 = 0;
       break block31;
      }
      $5_1 = $14_1 + $17 * 900.0;
      $9_1 = $5_1;
      $7_1 = $12_1 + $15_1 * 900.0;
      $5_1 = Math_sqrt($7_1 * $7_1 + $5_1 * $5_1);
      $5_1 = $5_1 != $5_1 ? 1.0 : $5_1;
      $5_1 = 2.0e3 / ($5_1 > 1.0 ? $5_1 : 1.0);
      $5_1 = $5_1 != $5_1 ? 1.0 : $5_1;
      $13_1 = $5_1 < 1.0 ? $5_1 : 1.0;
      $5_1 = $9_1 * $13_1;
      $9_1 = ($11_1 + $18_1 * 900.0) * $13_1;
      $7_1 = $7_1 * $13_1;
      $23_1 = 3.0;
      $20_1 = $18_1;
     }
     HEAPF64[$6_1 + 224 >> 3] = $5_1;
     HEAPF64[$6_1 + 216 >> 3] = $9_1;
     HEAPF64[$6_1 + 208 >> 3] = $7_1;
     $9_1 = 1.0;
     $13_1 = 0.0;
     $21_1 = 0.0;
     $24_1 = 1.0;
     $7_1 = $7_1 - $12_1;
     $5_1 = $5_1 - $14_1;
     $26_1 = Math_sqrt($7_1 * $7_1 + $5_1 * $5_1);
     if ($26_1 > 1.0e-09) {
      $21_1 = 1.0 / $26_1;
      $24_1 = $5_1 * $21_1;
      $21_1 = $7_1 * $21_1;
     }
     $5_1 = 0.0;
     $7_1 = Math_sqrt($20_1 * $20_1 + $21_1 * $21_1 + $24_1 * $24_1);
     if ($7_1 > 1.0e-09) {
      $7_1 = 1.0 / $7_1;
      $9_1 = $24_1 * $7_1;
      $13_1 = $21_1 * $7_1;
      $5_1 = $20_1 * $7_1;
     }
     HEAPF64[$6_1 + 168 >> 3] = $9_1;
     HEAPF64[$6_1 + 160 >> 3] = $5_1;
     HEAPF64[$6_1 + 152 >> 3] = $13_1;
     $19_1 = 1;
     break block55;
    }
    $9_1 = $17;
    $5_1 = $18_1;
    $13_1 = $15_1;
   }
   block58 : {
    block61 : {
     block60 : {
      block57 : {
       if ($8_1) {
        $20_1 = 430.0
       } else {
        if ($4_1) {
         break block57
        }
        HEAP32[$10 + 32 >> 2] = 0;
        HEAP32[$10 + 36 >> 2] = 1080033280;
        HEAP32[$10 + 24 >> 2] = 0;
        HEAP32[$10 + 28 >> 2] = 1079443456;
        HEAP32[$10 + 16 >> 2] = 0;
        HEAP32[$10 + 20 >> 2] = 1078657024;
        HEAP32[$10 + 8 >> 2] = 0;
        HEAP32[$10 + 12 >> 2] = 0;
        $20_1 = HEAPF64[($10 + 8 | 0) + ($22_1 << 3) >> 3];
       }
       HEAPF64[$6_1 + 176 >> 3] = $20_1;
       if ($4_1 | $11_1 > 1500.0) {
        break block58
       }
       $7_1 = .1;
       block59 : {
        if (($8_1 | ($2_1 & 255) != 9) & 1) {
         break block59
        }
        if (!($11_1 - $7($12_1, $14_1) > 4.0)) {
         break block59
        }
        $7_1 = -.45;
       }
       $9_1 = HEAPF64[$6_1 + 168 >> 3];
       $13_1 = HEAPF64[$6_1 + 152 >> 3];
       $5_1 = HEAPF64[$6_1 + 160 >> 3];
       if (!($7_1 > $5_1)) {
        break block58
       }
       $5_1 = Math_sqrt(($8_1 ? 2.5000000000000005e-03 : .028900000000000006) + $13_1 * $13_1 + $9_1 * $9_1);
       if ($5_1 > 1.0e-09) {
        break block60
       }
       $13_1 = 0.0;
       $5_1 = 0.0;
       $9_1 = 1.0;
       break block61;
      }
      HEAP32[$10 + 32 >> 2] = 0;
      HEAP32[$10 + 36 >> 2] = 1080770560;
      HEAP32[$10 + 24 >> 2] = 0;
      HEAP32[$10 + 28 >> 2] = 1080360960;
      HEAP32[$10 + 16 >> 2] = 0;
      HEAP32[$10 + 20 >> 2] = 1079803904;
      HEAP32[$10 + 8 >> 2] = 0;
      HEAP32[$10 + 12 >> 2] = 0;
      HEAPF64[$6_1 + 176 >> 3] = $29_1 * HEAPF64[($10 + 8 | 0) + ($22_1 << 3) >> 3];
      break block58;
     }
     $7_1 = 1.0 / $5_1;
     $5_1 = ($8_1 ? .05 : .17) * $7_1;
     $13_1 = $13_1 * $7_1;
     $9_1 = $9_1 * $7_1;
    }
    HEAPF64[$6_1 + 168 >> 3] = $9_1;
    HEAPF64[$6_1 + 160 >> 3] = $5_1;
    HEAPF64[$6_1 + 152 >> 3] = $13_1;
   }
   $7_1 = HEAPF64[$6_1 + 176 >> 3];
   HEAPF64[$6_1 + 40 >> 3] = $9_1 * $7_1;
   HEAPF64[$6_1 + 32 >> 3] = $5_1 * $7_1;
   HEAPF64[$6_1 + 24 >> 3] = $13_1 * $7_1;
   if ($8_1) {
    HEAP8[$6_1 + 493 | 0] = 3;
    HEAPF64[$6_1 + 232 >> 3] = $11_1 > 1500.0 ? 100.0 : 134.0;
    break block48;
   }
   block64 : {
    if (!$4_1) {
     HEAP32[$10 + 32 >> 2] = 0;
     HEAP32[$10 + 36 >> 2] = 1079050240;
     HEAP32[$10 + 24 >> 2] = 0;
     HEAP32[$10 + 28 >> 2] = 1078788096;
     HEAP32[$10 + 16 >> 2] = 0;
     HEAP32[$10 + 20 >> 2] = 1078460416;
     HEAP32[$10 + 8 >> 2] = 0;
     HEAP32[$10 + 12 >> 2] = 0;
     $5_1 = HEAPF64[($10 + 8 | 0) + ($22_1 << 3) >> 3];
     break block64;
    }
    HEAP32[$10 + 32 >> 2] = 0;
    HEAP32[$10 + 36 >> 2] = 1079312384;
    HEAP32[$10 + 24 >> 2] = 0;
    HEAP32[$10 + 28 >> 2] = 1079115776;
    HEAP32[$10 + 16 >> 2] = 0;
    HEAP32[$10 + 20 >> 2] = 1078853632;
    HEAP32[$10 + 8 >> 2] = 0;
    HEAP32[$10 + 12 >> 2] = 0;
    $5_1 = $29_1 * HEAPF64[($10 + 8 | 0) + ($22_1 << 3) >> 3];
   }
   HEAPF64[$6_1 + 232 >> 3] = $5_1;
   $8_1 = HEAPU8[$6_1 + 493 | 0];
   HEAP8[$6_1 + 493 | 0] = $8_1 >>> 0 >= 2 ? 2 : $8_1;
  }
  HEAP8[$6_1 + 510 | 0] = 0;
  HEAP8[$6_1 + 506 | 0] = $19_1;
  block65 : {
   if (!$19_1) {
    break block65
   }
   $7_1 = HEAPF64[$6_1 + 224 >> 3];
   $9_1 = HEAPF64[$6_1 + 208 >> 3];
   $5_1 = HEAPF64[$6_1 + 216 >> 3];
   if ($5_1 > 4.0e4) {
    $2_1 = 2
   } else {
    if ($5_1 > 1500.0) {
     break block65
    }
    if (($9($9_1, $7_1) & 255) != 2) {
     break block65
    }
    $5_1 = 0.0;
    $2_1 = 1;
   }
   $8_1 = Math_imul($2_1, 24);
   HEAPF64[$8_1 + 1057064 >> 3] = $7_1;
   HEAPF64[$8_1 + 1057056 >> 3] = $5_1;
   HEAPF64[$8_1 + 1057048 >> 3] = $9_1;
   $3_1 = HEAP32[1275842];
   if (!$3_1) {
    break block65
   }
   $8_1 = -16896;
   $16_1 = 1056852;
   $4_1 = 0;
   while (1) {
    block72 : {
     block71 : {
      if ($8_1) {
       $5_1 = HEAPF64[$8_1 + 1074368 >> 3];
       $25_1 = $5_1 >= 0.0;
       if (($2_1 | 0) == (($5_1 > 4294967295.0 ? -1 : $25_1 ? ($5_1 < 4294967296.0 & $5_1 >= 0.0 ? ~~$5_1 >>> 0 : 0) : 0) | 0)) {
        break block71
       }
       break block72;
      }
      $1(192, 192, 1049080);
      wasm2js_trap();
     }
     HEAP8[$16_1 | 0] = 1;
    }
    if (($3_1 | 0) == ($4_1 | 1)) {
     break block65
    }
    $5_1 = HEAPF64[$8_1 + 1074456 >> 3];
    $25_1 = $5_1 >= 0.0;
    if ((($5_1 > 4294967295.0 ? -1 : $25_1 ? ($5_1 < 4294967296.0 & $5_1 >= 0.0 ? ~~$5_1 >>> 0 : 0) : 0) | 0) == ($2_1 | 0)) {
     HEAP8[$16_1 + 1 | 0] = 1
    }
    $16_1 = $16_1 + 2 | 0;
    $8_1 = $8_1 + 176 | 0;
    $4_1 = $4_1 + 2 | 0;
    if (($3_1 | 0) != ($4_1 | 0)) {
     continue
    }
    break;
   };
  }
  HEAP8[$6_1 + 495 | 0] = 0;
  HEAP32[$6_1 + 72 >> 2] = 0;
  HEAP32[$6_1 + 76 >> 2] = -1074790400;
  HEAP32[$6_1 + 64 >> 2] = 0;
  HEAP32[$6_1 + 68 >> 2] = 0;
  HEAP8[$6_1 + 488 | 0] = 14;
  HEAP32[$6_1 + 248 >> 2] = 0;
  HEAP32[$6_1 + 252 >> 2] = 0;
  block77 : {
   if ($19_1) {
    $5_1 = $23_1 * .1 + 3.0;
    break block77;
   }
   $5_1 = Math_min(+($22_1 >>> 0), 1.9);
  }
  block79 : {
   block81 : {
    block80 : {
     $4_1 = HEAP32[287424];
     if ($4_1 >>> 0 <= 63) {
      $16_1 = HEAPU8[$6_1 + 492 | 0];
      $8_1 = Math_imul($4_1, 80);
      HEAPF64[$8_1 + 1149736 >> 3] = $14_1;
      HEAPF64[$8_1 + 1149728 >> 3] = $11_1;
      HEAPF64[$8_1 + 1149720 >> 3] = $12_1;
      HEAP32[$8_1 + 1149712 >> 2] = $1_1;
      HEAP32[$8_1 + 1149708 >> 2] = $0_1;
      HEAP32[$8_1 + 1149704 >> 2] = 4;
      $6_1 = $6_1 + 152 | 0;
      $3_1 = HEAP32[$6_1 >> 2];
      $2_1 = HEAP32[$6_1 + 4 >> 2];
      HEAP32[$8_1 + 1149744 >> 2] = $3_1;
      HEAP32[$8_1 + 1149748 >> 2] = $2_1;
      $2_1 = HEAP32[$6_1 + 12 >> 2];
      HEAP32[$8_1 + 1149752 >> 2] = HEAP32[$6_1 + 8 >> 2];
      HEAP32[$8_1 + 1149756 >> 2] = $2_1;
      $2_1 = HEAP32[$6_1 + 20 >> 2];
      HEAP32[$8_1 + 1149760 >> 2] = HEAP32[$6_1 + 16 >> 2];
      HEAP32[$8_1 + 1149764 >> 2] = $2_1;
      $7_1 = +($16_1 >>> 0);
      HEAPF64[$8_1 + 1149776 >> 3] = $7_1;
      HEAPF64[$8_1 + 1149768 >> 3] = $5_1;
      $16_1 = $4_1 + 1 | 0;
      HEAP32[287424] = $16_1;
      $2_1 = HEAP32[264301];
      $6_1 = $2_1 + 1 | 0;
      HEAP32[$8_1 + 1149716 >> 2] = $6_1;
      HEAP32[264301] = $6_1;
      if (!($27_1 <= 0.0)) {
       break block79
      }
      if (($4_1 | 0) != 63) {
       break block80
      }
      break block81;
     }
     if ($27_1 <= 0.0) {
      break block81
     }
     break block79;
    }
    $6_1 = Math_imul($16_1, 80);
    HEAPF64[$6_1 + 1149776 >> 3] = $7_1;
    HEAPF64[$6_1 + 1149768 >> 3] = $22_1 >>> 0;
    HEAPF64[$6_1 + 1149760 >> 3] = $17;
    HEAPF64[$6_1 + 1149752 >> 3] = $18_1;
    HEAPF64[$6_1 + 1149744 >> 3] = $15_1;
    HEAPF64[$6_1 + 1149736 >> 3] = $14_1;
    HEAPF64[$6_1 + 1149728 >> 3] = $11_1;
    HEAPF64[$6_1 + 1149720 >> 3] = $12_1;
    $8_1 = $2_1 + 2 | 0;
    HEAP32[$6_1 + 1149716 >> 2] = $8_1;
    HEAP32[$6_1 + 1149712 >> 2] = $1_1;
    HEAP32[$6_1 + 1149708 >> 2] = $0_1;
    HEAP32[$6_1 + 1149704 >> 2] = 25;
    HEAP32[264301] = $8_1;
    HEAP32[287424] = $4_1 + 2;
   }
   HEAP32[264212] = $0_1;
   HEAP32[264210] = 0;
   HEAP32[264211] = 0;
   HEAP32[264208] = 2;
  }
  global$0 = $10 - -64 | 0;
 }
 
 function $33($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0.0, $4_1 = 0, $5_1 = 0.0;
  $4_1 = $1_1 ^ 1;
  $4_1 = HEAPF64[($4_1 << 3) + 1057208 >> 3] > 0.0 ? Math_imul($4_1, 24) + 1057224 | 0 : Math_imul($4_1, 528) + 1054200 | 0;
  $1_1 = Math_imul($1_1, 528);
  $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$1_1 + 1054200 >> 3];
  $3_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$1_1 + 1054216 >> 3];
  $5_1 = Math_sqrt($2_1 * $2_1 + $3_1 * $3_1);
  block1 : {
   if ($5_1 > .5) {
    $3_1 = $3_1 / $5_1;
    $2_1 = $2_1 / $5_1;
    break block1;
   }
   $2_1 = HEAPF64[($1_1 + 1054200 | 0) + 48 >> 3];
   $3_1 = $120($2_1);
   $2_1 = $124($2_1);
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
 
 function $34($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0.0, $6_1 = 0.0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10 = 0.0, $11_1 = 0, $12_1 = Math_fround(0), $13_1 = Math_fround(0), wasm2js_i32$0 = 0, wasm2js_f64$0 = 0.0;
  $2_1 = Math_imul($0_1, 528);
  $5_1 = HEAPF64[$2_1 + 1054200 >> 3];
  $6_1 = HEAPF64[$2_1 + 1054216 >> 3];
  $4_1 = $7($5_1, $6_1);
  HEAP32[$2_1 + 1054224 >> 2] = 0;
  HEAP32[$2_1 + 1054228 >> 2] = 0;
  HEAPF64[$2_1 + 1054208 >> 3] = $4_1;
  HEAP32[$2_1 + 1054232 >> 2] = 0;
  HEAP32[$2_1 + 1054236 >> 2] = 0;
  HEAP32[$2_1 + 1054240 >> 2] = 0;
  HEAP32[$2_1 + 1054244 >> 2] = 0;
  HEAP8[$2_1 + 1054708 | 0] = 0;
  HEAP8[$2_1 + 1054697 | 0] = 1;
  HEAP8[$2_1 + 1054698 | 0] = 0;
  $9_1 = $2_1 + 1054200 | 0;
  $7_1 = $9($5_1, $6_1) & 255;
  if ($7_1) {
   $2_1 = $9_1;
   HEAP32[$2_1 + 280 >> 2] = 0;
   HEAP32[$2_1 + 284 >> 2] = 1072693248;
   $11_1 = ($7_1 | 0) == 1 ? 6 : ($7_1 | 0) == 2 ? 8 : 5;
  } else {
   $11_1 = 5
  }
  $8_1 = HEAP32[287424];
  if ($8_1 >>> 0 < 64) {
   $2_1 = Math_imul($8_1, 80);
   HEAP32[$2_1 + 1149776 >> 2] = 0;
   HEAP32[$2_1 + 1149780 >> 2] = 1072693248;
   HEAPF64[$2_1 + 1149768 >> 3] = $1_1;
   HEAP32[$2_1 + 1149760 >> 2] = 0;
   HEAP32[$2_1 + 1149764 >> 2] = 0;
   HEAP32[$2_1 + 1149752 >> 2] = 0;
   HEAP32[$2_1 + 1149756 >> 2] = -1074790400;
   HEAP32[$2_1 + 1149744 >> 2] = 0;
   HEAP32[$2_1 + 1149748 >> 2] = 0;
   HEAPF64[$2_1 + 1149736 >> 3] = $6_1;
   HEAPF64[$2_1 + 1149728 >> 3] = $4_1;
   HEAPF64[$2_1 + 1149720 >> 3] = $5_1;
   HEAP32[$2_1 + 1149712 >> 2] = $0_1;
   HEAP32[$2_1 + 1149708 >> 2] = $0_1 ^ 1;
   HEAP32[$2_1 + 1149704 >> 2] = $11_1;
   HEAP32[287424] = $8_1 + 1;
   $8_1 = HEAP32[264301] + 1 | 0;
   HEAP32[$2_1 + 1149716 >> 2] = $8_1;
   HEAP32[264301] = $8_1;
  }
  block3 : {
   if ($7_1) {
    break block3
   }
   if (HEAPU8[$9_1 + 510 | 0]) {
    break block3
   }
   $4_1 = Math_abs($6_1);
   $3_1 = Math_abs($5_1);
   $3_1 = $3_1 != $3_1 ? $4_1 : $3_1;
   $4_1 = $4_1 != $4_1 ? $3_1 : $4_1;
   $4_1 = $3_1 > $4_1 ? $3_1 : $4_1;
   block5 : {
    if (!($4_1 < 1150.0)) {
     $3_1 = $0(1154824, 65536, 256, 14.0e3, $5_1, $6_1);
     break block5;
    }
    $3_1 = $0(1416968, 921600, 960, 1200.0, $5_1, $6_1);
   }
   $10 = $8($5_1, $6_1);
   $2_1 = HEAP32[264199];
   $2_1 = $2_1 << 13 ^ $2_1;
   $2_1 = $2_1 >>> 17 ^ $2_1;
   $8_1 = $2_1 << 5 ^ $2_1;
   HEAP32[264199] = $8_1;
   block6 : {
    if ($4_1 > 505.0) {
     break block6
    }
    $7_1 = HEAP32[287422];
    if ($7_1 - 172 >>> 0 < 4294967120) {
     break block6
    }
    block9 : {
     block8 : {
      if ($7_1 >>> 0 < 176) {
       $2_1 = Math_imul($7_1, 56);
       $12_1 = Math_fround($5_1);
       HEAPF32[$2_1 + 1139832 >> 2] = $12_1;
       HEAPF32[$2_1 + 1139884 >> 2] = +($8_1 >>> 8 >>> 0) * 5.9604644775390625e-08 * 40.0;
       $13_1 = Math_fround($6_1);
       HEAPF32[$2_1 + 1139876 >> 2] = $13_1;
       HEAPF32[$2_1 + 1139872 >> 2] = $12_1;
       HEAP32[$2_1 + 1139868 >> 2] = 0;
       HEAP32[$2_1 + 1139856 >> 2] = 0;
       HEAP32[$2_1 + 1139860 >> 2] = 0;
       $4_1 = ($1_1 * 1.75 + 2.5) * ($1_1 > 2.0 ? 1.25 : 1.0);
       $3_1 = $3_1 - $10;
       $3_1 = $3_1 != $3_1 ? 0.0 : $3_1;
       $3_1 = (($3_1 > 0.0 ? $3_1 : 0.0) + -3.0) / -6.0 + 1.0;
       $3_1 = $3_1 != $3_1 ? .15 : $3_1;
       $10 = $4_1 * .34 * Math_min($3_1 > .15 ? $3_1 : .15, 1.0);
       HEAPF32[$2_1 + 1139852 >> 2] = $10;
       HEAPF32[$2_1 + 1139848 >> 2] = $4_1;
       HEAP32[$2_1 + 1139840 >> 2] = 0;
       HEAP32[$2_1 + 1139844 >> 2] = 0;
       HEAPF32[$2_1 + 1139836 >> 2] = $13_1;
       HEAPF32[$2_1 + 1139864 >> 2] = HEAPU32[264198];
       HEAP32[287422] = HEAP32[287422] + 1;
       $3_1 = $4_1 * 1.5 + .5;
       HEAPF32[$2_1 + 1139880 >> 2] = $3_1 * $3_1;
       if ($1_1 > .9) {
        break block8
       }
       break block9;
      }
      $1($7_1, 176, 1048984);
      wasm2js_trap();
     }
     $35($5_1, $6_1, $4_1, $10, $1_1);
    }
    $29($7_1);
   }
   (wasm2js_i32$0 = $9_1, wasm2js_f64$0 = $7($5_1, $6_1)), HEAPF64[wasm2js_i32$0 + 8 >> 3] = wasm2js_f64$0;
  }
  $2_1 = HEAPU8[$9_1 + 510 | 0];
  block10 : {
   if (!($1_1 > 1.6)) {
    break block10
   }
   if ($2_1 & 255) {
    break block10
   }
   $2_1 = 0;
   HEAP32[$2_1 + 1056816 >> 2] = -1717986918;
   HEAP32[$2_1 + 1056820 >> 2] = 1069128089;
   HEAP32[0 + 1056808 >> 2] = 0;
   HEAP32[$2_1 + 1056812 >> 2] = 1075838976;
   HEAP32[0 + 1056824 >> 2] = 1889785610;
   HEAP32[$2_1 + 1056828 >> 2] = 1070008893;
   HEAP32[0 + 1056800 >> 2] = -1717986918;
   HEAP32[$2_1 + 1056804 >> 2] = 1069128089;
  }
  $14($0_1, ($2_1 & 255) != 1);
 }
 
 function $35($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0.0, $9_1 = 0, $10 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0.0;
  $5_1 = HEAP32[264199];
  $5_1 = $5_1 << 13 ^ $5_1;
  $5_1 = $5_1 >>> 17 ^ $5_1;
  $5_1 = $5_1 << 5 ^ $5_1;
  HEAP32[264199] = $5_1;
  $10 = +($5_1 >>> 8 >>> 0) * 5.9604644775390625e-08 * 6.2831853;
  $11_1 = $3_1 * .55;
  $12_1 = $2_1 * .55;
  $13_1 = $4_1 * .16 + .5;
  $9_1 = $4_1 > 2.0 ? 6 : 4;
  $14_1 = +($9_1 >>> 0);
  $4_1 = 0.0;
  while (1) {
   $5_1 = HEAP32[264199];
   $5_1 = $5_1 << 13 ^ $5_1;
   $5_1 = $5_1 >>> 17 ^ $5_1;
   $5_1 = $5_1 << 5 ^ $5_1;
   $6_1 = $5_1 << 13 ^ $5_1;
   $6_1 = $6_1 >>> 17 ^ $6_1;
   $6_1 = $6_1 << 5 ^ $6_1;
   $7_1 = $6_1 << 13 ^ $6_1;
   $7_1 = $7_1 >>> 17 ^ $7_1;
   $7_1 = $7_1 << 5 ^ $7_1;
   HEAP32[264199] = $7_1;
   $8_1 = $10 + (+($5_1 >>> 8 >>> 0) * 5.9604644775390625e-08 * .6 + $4_1) * 6.2831853 / $14_1;
   $3_1 = $124($8_1);
   $8_1 = $120($8_1);
   $15_1 = $0_1 + $2_1 * $8_1 * .55;
   $16_1 = $8_1;
   $8_1 = $12_1 + $2_1 * (+($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08 * 1.7 + 1.6);
   $23(3, $15_1, $1_1 + $2_1 * $3_1 * .55, $0_1 + $16_1 * $8_1, $1_1 + $3_1 * $8_1, $13_1, $11_1, -99.0, +($7_1 >>> 8 >>> 0) * 5.9604644775390625e-08 * 50.0, 44);
   $4_1 = $4_1 + 1.0;
   $9_1 = $9_1 - 1 | 0;
   if ($9_1) {
    continue
   }
   break;
  };
 }
 
 function $36($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = Math_imul($0_1, 528);
  HEAP8[$3_1 + 1054695 | 0] = 0;
  HEAP32[$3_1 + 1054272 >> 2] = 0;
  HEAP32[$3_1 + 1054276 >> 2] = -1074790400;
  HEAP32[$3_1 + 1054264 >> 2] = 0;
  HEAP32[$3_1 + 1054268 >> 2] = 0;
  HEAP8[$3_1 + 1054688 | 0] = 22;
  HEAP32[$3_1 + 1054448 >> 2] = 0;
  HEAP32[$3_1 + 1054452 >> 2] = 0;
  HEAP32[$3_1 + 1054344 >> 2] = 0;
  HEAP32[$3_1 + 1054348 >> 2] = 0;
  HEAP32[$3_1 + 1054304 >> 2] = 0;
  HEAP32[$3_1 + 1054308 >> 2] = 1082081280;
  HEAPF64[$3_1 + 1054240 >> 3] = HEAPF64[$2_1 + 16 >> 3] * 9.0;
  HEAPF64[$3_1 + 1054232 >> 3] = HEAPF64[$2_1 + 8 >> 3] * 9.0;
  HEAPF64[$3_1 + 1054224 >> 3] = HEAPF64[$2_1 >> 3] * 9.0;
  $4_1 = HEAP32[287424];
  if ($4_1 >>> 0 < 64) {
   $3_1 = Math_imul($4_1, 80);
   HEAP32[$3_1 + 1149712 >> 2] = $0_1;
   HEAP32[$3_1 + 1149708 >> 2] = $0_1 ^ 1;
   HEAP32[$3_1 + 1149704 >> 2] = 18;
   $0_1 = HEAP32[$1_1 + 4 >> 2];
   HEAP32[$3_1 + 1149720 >> 2] = HEAP32[$1_1 >> 2];
   HEAP32[$3_1 + 1149724 >> 2] = $0_1;
   $0_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$3_1 + 1149728 >> 2] = HEAP32[$1_1 + 8 >> 2];
   HEAP32[$3_1 + 1149732 >> 2] = $0_1;
   $0_1 = HEAP32[$1_1 + 20 >> 2];
   HEAP32[$3_1 + 1149736 >> 2] = HEAP32[$1_1 + 16 >> 2];
   HEAP32[$3_1 + 1149740 >> 2] = $0_1;
   $1_1 = $2_1;
   $2_1 = HEAP32[$1_1 >> 2];
   $0_1 = HEAP32[$1_1 + 4 >> 2];
   HEAP32[$3_1 + 1149744 >> 2] = $2_1;
   HEAP32[$3_1 + 1149748 >> 2] = $0_1;
   $0_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$3_1 + 1149752 >> 2] = HEAP32[$1_1 + 8 >> 2];
   HEAP32[$3_1 + 1149756 >> 2] = $0_1;
   $0_1 = HEAP32[$1_1 + 20 >> 2];
   HEAP32[$3_1 + 1149760 >> 2] = HEAP32[$1_1 + 16 >> 2];
   HEAP32[$3_1 + 1149764 >> 2] = $0_1;
   $2_1 = HEAP32[264301] + 1 | 0;
   HEAP32[$3_1 + 1149716 >> 2] = $2_1;
   HEAP32[264301] = $2_1;
   HEAP32[$3_1 + 1149776 >> 2] = 0;
   HEAP32[$3_1 + 1149780 >> 2] = 0;
   HEAP32[$3_1 + 1149768 >> 2] = 0;
   HEAP32[$3_1 + 1149772 >> 2] = 1072693248;
   HEAP32[287424] = $4_1 + 1;
  }
 }
 
 function $38($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7_1 = 0, $8_1 = 0, $9_1 = 0.0;
  $7_1 = Math_imul($0_1, 528);
  $4_1 = $7_1;
  HEAP32[$4_1 + 1054448 >> 2] = 0;
  HEAP32[$4_1 + 1054452 >> 2] = 0;
  HEAP32[$4_1 + 1054272 >> 2] = 0;
  HEAP32[$4_1 + 1054276 >> 2] = -1074790400;
  HEAP32[$4_1 + 1054264 >> 2] = 0;
  HEAP32[$4_1 + 1054268 >> 2] = 0;
  HEAP8[$4_1 + 1054695 | 0] = 0;
  $5_1 = Math_imul($1_1, 528);
  $8_1 = HEAPU8[$5_1 + 1054688 | 0];
  HEAP8[$4_1 + 1054688 | 0] = 12;
  HEAP32[$4_1 + 1054456 >> 2] = 0;
  HEAP32[$4_1 + 1054460 >> 2] = 1079558144;
  $4_1 = $5_1;
  HEAP32[$4_1 + 1054448 >> 2] = 0;
  HEAP32[$4_1 + 1054452 >> 2] = 0;
  HEAP32[$4_1 + 1054272 >> 2] = 0;
  HEAP32[$4_1 + 1054276 >> 2] = -1074790400;
  HEAP32[$4_1 + 1054264 >> 2] = 0;
  HEAP32[$4_1 + 1054268 >> 2] = 0;
  HEAP8[$4_1 + 1054695 | 0] = 0;
  HEAP8[$4_1 + 1054688 | 0] = 22;
  HEAPF64[$4_1 + 1054344 >> 3] = ($8_1 | 0) == 3 ? 16.0 : 0.0;
  $6_1 = HEAPF64[$7_1 + 1054296 >> 3] + 120.0;
  $6_1 = $6_1 != $6_1 ? 1.0e3 : $6_1;
  HEAPF64[$7_1 + 1054296 >> 3] = $6_1 < 1.0e3 ? $6_1 : 1.0e3;
  $6_1 = HEAPF64[$3_1 >> 3];
  $9_1 = HEAPF64[$3_1 + 8 >> 3];
  HEAPF64[$4_1 + 1054240 >> 3] = HEAPF64[$3_1 + 16 >> 3] * -6.0;
  HEAPF64[$4_1 + 1054232 >> 3] = $9_1 * -6.0;
  HEAPF64[$4_1 + 1054224 >> 3] = $6_1 * -6.0;
  $7_1 = HEAP32[287424];
  if ($7_1 >>> 0 < 64) {
   $5_1 = Math_imul($7_1, 80);
   HEAP32[$5_1 + 1149712 >> 2] = $1_1;
   HEAP32[$5_1 + 1149708 >> 2] = $0_1;
   HEAP32[$5_1 + 1149704 >> 2] = 17;
   $4_1 = HEAP32[$2_1 + 4 >> 2];
   HEAP32[$5_1 + 1149720 >> 2] = HEAP32[$2_1 >> 2];
   HEAP32[$5_1 + 1149724 >> 2] = $4_1;
   $0_1 = HEAP32[$2_1 + 12 >> 2];
   $4_1 = $5_1;
   HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$2_1 + 8 >> 2];
   HEAP32[$4_1 + 1149732 >> 2] = $0_1;
   $4_1 = HEAP32[$2_1 + 20 >> 2];
   HEAP32[$5_1 + 1149736 >> 2] = HEAP32[$2_1 + 16 >> 2];
   HEAP32[$5_1 + 1149740 >> 2] = $4_1;
   $2_1 = $3_1;
   $1_1 = HEAP32[$2_1 >> 2];
   $0_1 = HEAP32[$2_1 + 4 >> 2];
   $4_1 = $5_1;
   HEAP32[$4_1 + 1149744 >> 2] = $1_1;
   HEAP32[$4_1 + 1149748 >> 2] = $0_1;
   $4_1 = HEAP32[$2_1 + 12 >> 2];
   HEAP32[$5_1 + 1149752 >> 2] = HEAP32[$2_1 + 8 >> 2];
   HEAP32[$5_1 + 1149756 >> 2] = $4_1;
   $0_1 = HEAP32[$2_1 + 20 >> 2];
   $4_1 = $5_1;
   HEAP32[$4_1 + 1149760 >> 2] = HEAP32[$2_1 + 16 >> 2];
   HEAP32[$4_1 + 1149764 >> 2] = $0_1;
   $3_1 = HEAP32[264301] + 1 | 0;
   HEAP32[$4_1 + 1149716 >> 2] = $3_1;
   HEAP32[264301] = $3_1;
   HEAP32[$4_1 + 1149776 >> 2] = 0;
   HEAP32[$4_1 + 1149780 >> 2] = 0;
   HEAP32[$4_1 + 1149768 >> 2] = 0;
   HEAP32[$4_1 + 1149772 >> 2] = 1072693248;
   HEAP32[287424] = $7_1 + 1;
  }
  $4_1 = 0;
  HEAP32[$4_1 + 1056816 >> 2] = -343597384;
  HEAP32[$4_1 + 1056820 >> 2] = 1068415057;
  HEAP32[0 + 1056808 >> 2] = 0;
  HEAP32[$4_1 + 1056812 >> 2] = 1076887552;
  HEAP32[0 + 1056824 >> 2] = 1889785610;
  HEAP32[$4_1 + 1056828 >> 2] = 1070008893;
  HEAP32[0 + 1056800 >> 2] = -343597384;
  HEAP32[$4_1 + 1056804 >> 2] = 1068415057;
 }
 
 function $41($0_1) {
  var $1_1 = 0;
  block : {
   if (!(HEAPF64[Math_imul($0_1, 528) + 1054296 >> 3] >= 1.0e3)) {
    break block
   }
   if (HEAP32[264208] != 1) {
    break block
   }
   if (HEAPU8[1057152]) {
    break block
   }
   $1_1 = 1;
   $0_1 = HEAPU8[Math_imul($0_1 ^ 1, 528) + 1054688 | 0];
   if ($0_1 >>> 0 > 23) {
    break block
   }
   $1_1 = 4833278 >>> $0_1 | 0;
  }
  return $1_1 & 1;
 }
 
 function $42($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0.0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0.0, $10 = 0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0.0;
  $10 = global$0 - 32 | 0;
  global$0 = $10;
  $2_1 = Math_imul($0_1, 528);
  $3_1 = HEAPF64[$2_1 + 1054216 >> 3];
  $4_1 = HEAPF64[$2_1 + 1054208 >> 3];
  $5_1 = HEAPF64[$2_1 + 1054200 >> 3];
  block1 : {
   block4 : {
    block3 : {
     $8_1 = $0_1 ^ 1;
     $7_1 = $8_1 << 3;
     block2 : {
      if (!(HEAPF64[$7_1 + 1057208 >> 3] > 0.0)) {
       $2_1 = 0;
       $0_1 = Math_imul($8_1, 528);
       $5_1 = HEAPF64[$0_1 + 1054200 >> 3] - $5_1;
       $4_1 = HEAPF64[$0_1 + 1054208 >> 3] - $4_1;
       $3_1 = HEAPF64[$0_1 + 1054216 >> 3] - $3_1;
       if ($1_1 < Math_sqrt($5_1 * $5_1 + $4_1 * $4_1 + $3_1 * $3_1)) {
        break block1
       }
       $0_1 = $0_1 + 1054200 | 0;
       if (HEAPF64[$0_1 + 112 >> 3] > 0.0) {
        break block1
       }
       $2_1 = 1;
       $8_1 = HEAPU8[$0_1 + 488 | 0];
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
      $13_1 = HEAPF64[$6_1 + 1057224 >> 3];
      $5_1 = $13_1 - $5_1;
      $9_1 = $5_1 * $5_1;
      $5_1 = HEAPF64[$6_1 + 1057232 >> 3];
      $4_1 = $5_1 - $4_1;
      $9_1 = $9_1 + $4_1 * $4_1;
      $4_1 = HEAPF64[$6_1 + 1057240 >> 3];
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
    HEAP8[$0_1 + 511 | 0] = HEAPU8[$0_1 + 511 | 0] + 1;
    $2_1 = 2;
    if (!HEAPU8[$0_1 + 499 | 0]) {
     break block1
    }
    $1_1 = HEAPF64[$0_1 + 360 >> 3];
    $1_1 = $1_1 != $1_1 ? 15.0 : $1_1;
    HEAPF64[$0_1 + 360 >> 3] = $1_1 > 15.0 ? $1_1 : 15.0;
    break block1;
   }
   $7_1 = $7_1 + 1057208 | 0;
   HEAP32[$7_1 >> 2] = 0;
   HEAP32[$7_1 + 4 >> 2] = 0;
   $27($8_1, $0_1, 44.0);
   $1_1 = 1.0;
   $3_1 = 0.0;
   $2_1 = $2_1 + 1054200 | 0;
   $6_1 = $6_1 + 1057224 | 0;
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
   $6_1 = HEAP32[287424];
   if ($6_1 >>> 0 < 64) {
    $2_1 = Math_imul($6_1, 80);
    HEAP32[$2_1 + 1149776 >> 2] = 0;
    HEAP32[$2_1 + 1149780 >> 2] = 0;
    HEAP32[$2_1 + 1149768 >> 2] = 0;
    HEAP32[$2_1 + 1149772 >> 2] = 1072693248;
    HEAPF64[$2_1 + 1149760 >> 3] = $1_1;
    HEAPF64[$2_1 + 1149752 >> 3] = $15_1;
    HEAPF64[$2_1 + 1149744 >> 3] = $3_1;
    HEAPF64[$2_1 + 1149736 >> 3] = $4_1 + 0.0;
    HEAPF64[$2_1 + 1149728 >> 3] = $5_1 + 1.1;
    HEAPF64[$2_1 + 1149720 >> 3] = $13_1 + 0.0;
    HEAP32[$2_1 + 1149712 >> 2] = $0_1;
    HEAP32[$2_1 + 1149708 >> 2] = $8_1;
    HEAP32[$2_1 + 1149704 >> 2] = 33;
    HEAP32[287424] = $6_1 + 1;
    $6_1 = HEAP32[264301] + 1 | 0;
    HEAP32[$2_1 + 1149716 >> 2] = $6_1;
    HEAP32[264301] = $6_1;
   }
   $7_1 = 0;
   HEAP32[$7_1 + 1056816 >> 2] = -343597384;
   HEAP32[$7_1 + 1056820 >> 2] = 1068415057;
   HEAP32[0 + 1056808 >> 2] = 0;
   HEAP32[$7_1 + 1056812 >> 2] = 1075970048;
   HEAP32[0 + 1056824 >> 2] = 1889785610;
   HEAP32[$7_1 + 1056828 >> 2] = 1070008893;
   HEAP32[0 + 1056800 >> 2] = -343597384;
   HEAP32[$7_1 + 1056804 >> 2] = 1068415057;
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
   HEAPF64[$10 + 24 >> 3] = $1_1;
   HEAPF64[$10 + 16 >> 3] = $4_1;
   HEAPF64[$10 + 8 >> 3] = $3_1;
   $2_1 = 0;
   $31($8_1, $0_1, 0, 1, $10 + 8 | 0);
  }
  global$0 = $10 + 32 | 0;
  return $2_1;
 }
 
 function $43($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0.0, $6_1 = 0.0, $7_1 = 0, $8_1 = 0.0, $9_1 = 0.0, $10 = 0, $11_1 = 0, $12_1 = 0.0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0.0, $17 = 0.0, $18_1 = 0.0, $19_1 = 0.0, $20_1 = 0.0, $21_1 = 0.0, $22_1 = 0.0, $23_1 = 0.0, $24_1 = 0, $25_1 = 0, $26_1 = 0.0, $27_1 = 0, $28_1 = 0, $29_1 = 0.0, $30_1 = Math_fround(0), $31_1 = 0, $32 = 0, $33_1 = Math_fround(0), $34_1 = 0.0, $35_1 = 0.0, $36_1 = 0, $37 = 0.0, $38_1 = 0, $39 = 0, $40 = 0, $41_1 = 0, $42_1 = 0.0, $43_1 = 0.0, $44_1 = 0.0, $45 = 0.0, $46_1 = 0.0, $47 = Math_fround(0), $48_1 = Math_fround(0), $49 = 0.0, $50_1 = 0.0, $51_1 = 0.0, $52_1 = 0.0, $53_1 = 0.0, wasm2js_i32$0 = 0, wasm2js_f64$0 = 0.0;
  $10 = global$0 - 256 | 0;
  global$0 = $10;
  $24_1 = $0_1 ^ 1;
  $31_1 = Math_imul($24_1, 24) + 1057224 | 0;
  $11_1 = Math_imul($24_1, 528) + 1054200 | 0;
  $28_1 = $24_1 << 3;
  $7_1 = HEAPF64[$28_1 + 1057208 >> 3] > 0.0 ? $31_1 : $11_1;
  $21_1 = HEAPF64[$7_1 + 16 >> 3];
  $16_1 = HEAPF64[$7_1 + 8 >> 3];
  $4_1 = Math_imul($0_1, 528);
  $5_1 = HEAPF64[$4_1 + 1054264 >> 3];
  HEAPF64[$4_1 + 1054272 >> 3] = $5_1;
  HEAPF64[$4_1 + 1054264 >> 3] = $2_1 + $5_1;
  $6_1 = HEAPF64[$4_1 + 1054208 >> 3];
  $3_1 = $4_1 + 1054200 | 0;
  $14_1 = HEAPU8[$4_1 + 1054688 | 0];
  $5_1 = HEAPF64[$4_1 + 1054312 >> 3];
  if ($5_1 > 0.0) {
   HEAPF64[$3_1 + 112 >> 3] = $5_1 - $2_1
  }
  $8_1 = HEAPF64[$7_1 >> 3];
  $12_1 = HEAPF64[$4_1 + 1054200 >> 3];
  $18_1 = HEAPF64[$4_1 + 1054216 >> 3];
  $7_1 = HEAP32[$4_1 + 1054724 >> 2];
  $4_1 = HEAP32[$4_1 + 1054720 >> 2];
  HEAPF64[$3_1 + 272 >> 3] = $2_1 + HEAPF64[$3_1 + 272 >> 3];
  $5_1 = HEAPF64[$3_1 + 280 >> 3] + $2_1 * -.0016;
  $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
  HEAPF64[$3_1 + 280 >> 3] = $5_1 > 0.0 ? $5_1 : 0.0;
  $5_1 = $2_1 * (($14_1 | 0) == 11 ? 0.0 : 2.0) + HEAPF64[$3_1 + 104 >> 3];
  $5_1 = $5_1 != $5_1 ? 1.0e3 : $5_1;
  HEAPF64[$3_1 + 104 >> 3] = $5_1 < 1.0e3 ? $5_1 : 1.0e3;
  $5_1 = HEAPF64[$3_1 + 88 >> 3] + $2_1 * (($14_1 | 0) == 1 ? 2.6 : 1.2) * (HEAPU8[$3_1 + 504 | 0] ? 1.5 : 1.0);
  $5_1 = $5_1 != $5_1 ? 1.0e3 : $5_1;
  HEAPF64[$3_1 + 88 >> 3] = $5_1 < 1.0e3 ? $5_1 : 1.0e3;
  block1 : {
   if (!($6_1 < 1.0)) {
    break block1
   }
   if (!($6_1 > -2.0)) {
    break block1
   }
   if (Math_abs($12_1) >= 320.0) {
    break block1
   }
   if (Math_abs($18_1) >= 320.0) {
    break block1
   }
   $5_1 = ($12_1 + 320.0) * .4;
   $27_1 = $5_1 >= 0.0;
   $15_1 = ~~$5_1 >>> 0;
   block3 : {
    if ($5_1 < 4294967296.0 & $27_1) {
     break block3
    }
    $15_1 = 0;
   }
   $27_1 = $5_1 > 4294967295.0 ? -1 : $27_1 ? $15_1 : 0;
   $5_1 = ($18_1 + 320.0) * .4;
   $25_1 = $5_1 >= 0.0;
   $27_1 = $27_1 + (($5_1 > 4294967295.0 ? -1 : $25_1 ? ($5_1 < 4294967296.0 & $5_1 >= 0.0 ? ~~$5_1 >>> 0 : 0) : 0) << 8) | 0;
   if ($27_1 >>> 0 < 65536) {
    if (HEAPU8[$27_1 + 1074296 | 0] != 1) {
     break block1
    }
    if (!($8($12_1, $18_1) < 0.0)) {
     break block1
    }
    $5_1 = HEAPF64[$3_1 + 280 >> 3];
    $5_1 = $5_1 != $5_1 ? .35 : $5_1;
    HEAPF64[$3_1 + 280 >> 3] = $5_1 > .35 ? $5_1 : .35;
    break block1;
   }
   $1($27_1, 65536, 1048892);
   wasm2js_trap();
  }
  $4_1 = ($4_1 ^ -1) & $7_1;
  $13_1 = $4_1 & 8;
  if ($13_1) {
   HEAP32[$3_1 + 400 >> 2] = 0;
   HEAP32[$3_1 + 404 >> 2] = 0;
  }
  $32 = $7_1 & 8;
  HEAPF64[$3_1 + 256 >> 3] = $32 ? $2_1 + HEAPF64[$3_1 + 256 >> 3] : 0.0;
  HEAPF64[$3_1 + 328 >> 3] = $7_1 & 4 ? HEAPF64[$3_1 + 328 >> 3] + 1.0 : 0.0;
  $5_1 = HEAPF64[$3_1 + 400 >> 3];
  if ($5_1 > 0.0) {
   HEAPF64[$3_1 + 400 >> 3] = $5_1 - $2_1
  }
  block11 : {
   block13 : {
    switch ($14_1 - 13 | 0) {
    default:
     HEAP8[$3_1 + 512 | 0] = 0;
     break;
    case 0:
    case 1:
     break block11;
    case 9:
     break block13;
    };
   }
   if (!(HEAPF64[$3_1 + 272 >> 3] > 90.0)) {
    break block11
   }
   HEAP32[$3_1 + 264 >> 2] = 0;
   HEAP32[$3_1 + 268 >> 2] = 0;
  }
  $27_1 = $7_1 << 8;
  $15_1 = HEAPU8[$3_1 + 489 | 0];
  if (!$15_1) {
   $5_1 = HEAPF64[$3_1 + 80 >> 3];
   $5_1 = $5_1 != $5_1 ? 1.0e3 : $5_1;
   HEAPF64[$3_1 + 80 >> 3] = $5_1 < 1.0e3 ? $5_1 : 1.0e3;
  }
  $25_1 = $7_1 >> 24;
  $27_1 = $27_1 >> 24;
  $36_1 = $4_1 & 1;
  block17 : {
   if (!$36_1) {
    if (!($7_1 & 1)) {
     HEAP32[$3_1 + 128 >> 2] = 0;
     HEAP32[$3_1 + 132 >> 2] = 0;
     break block17;
    }
    $19_1 = HEAPF64[$3_1 + 128 >> 3];
    if (!($19_1 > 0.0)) {
     break block17
    }
    $19_1 = $19_1 + 1.0;
    HEAPF64[$3_1 + 128 >> 3] = $19_1;
    break block17;
   }
   HEAP32[$3_1 + 128 >> 2] = -755914244;
   HEAP32[$3_1 + 132 >> 2] = 1062232653;
   $19_1 = .001;
  }
  $5_1 = +($25_1 | 0);
  $9_1 = +($27_1 | 0);
  block20 : {
   if (!($4_1 & 2)) {
    if (!($7_1 & 2)) {
     HEAP32[$3_1 + 136 >> 2] = 0;
     HEAP32[$3_1 + 140 >> 2] = 0;
     break block20;
    }
    $23_1 = HEAPF64[$3_1 + 136 >> 3];
    if (!($23_1 > 0.0)) {
     break block20
    }
    HEAPF64[$3_1 + 136 >> 3] = $23_1 + 1.0;
    break block20;
   }
   HEAP32[$3_1 + 136 >> 2] = -755914244;
   HEAP32[$3_1 + 140 >> 2] = 1062232653;
  }
  $5_1 = $5_1 / 127.0;
  $9_1 = $9_1 / 127.0;
  block22 : {
   if (!($4_1 & 31)) {
    $23_1 = ($2_1 < .4 ? .2 : 1.0) + HEAPF64[$3_1 + 376 >> 3];
    HEAPF64[$3_1 + 376 >> 3] = $23_1;
    if (!($23_1 > 15.0)) {
     break block22
    }
    HEAP8[$3_1 + 494 | 0] = 0;
    break block22;
   }
   HEAPF64[$3_1 + 392 >> 3] = $5_1;
   HEAPF64[$3_1 + 384 >> 3] = $9_1;
   HEAP32[$3_1 + 376 >> 2] = 0;
   HEAP32[$3_1 + 380 >> 2] = 0;
   $25_1 = 16;
   block23 : {
    if ($4_1 & 16) {
     break block23
    }
    $25_1 = 4;
    if ($4_1 & 4) {
     break block23
    }
    $25_1 = $13_1 ? 8 : $36_1 ? 1 : 2;
   }
   HEAP8[$3_1 + 494 | 0] = $25_1;
  }
  block25 : {
   if (!($4_1 & 96)) {
    if (!HEAPU8[$3_1 + 513 | 0]) {
     break block25
    }
    $23_1 = ($2_1 < .4 ? .2 : 1.0) + HEAPF64[$3_1 + 408 >> 3];
    HEAPF64[$3_1 + 408 >> 3] = $23_1;
    if (!($23_1 > 15.0)) {
     break block25
    }
    HEAP8[$3_1 + 513 | 0] = 0;
    break block25;
   }
   HEAP32[$3_1 + 408 >> 2] = 0;
   HEAP32[$3_1 + 412 >> 2] = 0;
   HEAP8[$3_1 + 513 | 0] = $4_1 & 32 ? 1 : 2;
  }
  block49 : {
   block95 : {
    block102 : {
     block105 : {
      block107 : {
       block106 : {
        block122 : {
         block123 : {
          block124 : {
           block45 : {
            block136 : {
             block142 : {
              block144 : {
               block149 : {
                block161 : {
                 block163 : {
                  block165 : {
                   block167 : {
                    block166 : {
                     block193 : {
                      block170 : {
                       block204 : {
                        block219 : {
                         block220 : {
                          block226 : {
                           block231 : {
                            block236 : {
                             block234 : {
                              block235 : {
                               block216 : {
                                block148 : {
                                 block141 : {
                                  block47 : {
                                   block46 : {
                                    block48 : {
                                     block42 : {
                                      block41 : {
                                       block90 : {
                                        block39 : {
                                         block38 : {
                                          block36 : {
                                           block35 : {
                                            block80 : {
                                             block74 : {
                                              block73 : {
                                               block32 : {
                                                block69 : {
                                                 block68 : {
                                                  block30 : {
                                                   block64 : {
                                                    block60 : {
                                                     block59 : {
                                                      block44 : {
                                                       block43 : {
                                                        block40 : {
                                                         block37 : {
                                                          block34 : {
                                                           block33 : {
                                                            block31 : {
                                                             block29 : {
                                                              block28 : {
                                                               block27 : {
                                                                if (HEAPU8[1057392] != 1) {
                                                                 $27_1 = $28_1 + 1057208 | 0;
                                                                 switch ($14_1 | 0) {
                                                                 case 0:
                                                                  break block27;
                                                                 case 1:
                                                                  break block28;
                                                                 case 2:
                                                                 case 5:
                                                                  break block29;
                                                                 case 3:
                                                                  break block30;
                                                                 case 4:
                                                                  break block31;
                                                                 case 6:
                                                                  break block32;
                                                                 case 7:
                                                                  break block33;
                                                                 case 8:
                                                                  break block34;
                                                                 case 9:
                                                                  break block35;
                                                                 case 10:
                                                                  break block36;
                                                                 case 11:
                                                                  break block37;
                                                                 case 12:
                                                                  break block38;
                                                                 case 13:
                                                                 case 22:
                                                                  break block39;
                                                                 case 14:
                                                                  break block40;
                                                                 case 15:
                                                                  break block41;
                                                                 case 16:
                                                                  break block42;
                                                                 case 17:
                                                                  break block43;
                                                                 case 18:
                                                                  break block44;
                                                                 case 20:
                                                                  break block46;
                                                                 case 21:
                                                                  break block47;
                                                                 case 23:
                                                                  break block48;
                                                                 default:
                                                                  break block45;
                                                                 };
                                                                }
                                                                if (HEAPU8[1057393] == ($0_1 | 0)) {
                                                                 break block49
                                                                }
                                                                $2_1 = HEAPF64[$3_1 + 16 >> 3] + $1_1 * HEAPF64[$3_1 + 40 >> 3];
                                                                HEAPF64[$3_1 + 16 >> 3] = $2_1;
                                                                HEAPF64[$3_1 + 8 >> 3] = HEAPF64[$3_1 + 8 >> 3] + $1_1 * HEAPF64[$3_1 + 32 >> 3];
                                                                $5_1 = HEAPF64[$3_1 >> 3] + $1_1 * HEAPF64[$3_1 + 24 >> 3];
                                                                HEAPF64[$3_1 >> 3] = $5_1;
                                                                $2_1 = $7($5_1, $2_1);
                                                                $5_1 = HEAPF64[$3_1 + 8 >> 3];
                                                                if ($2_1 > $5_1) {
                                                                 HEAPF64[$3_1 + 8 >> 3] = $2_1;
                                                                 $5_1 = $2_1;
                                                                }
                                                                $4_1 = $5_1 < $2_1 + .05;
                                                                HEAP8[$3_1 + 497 | 0] = $4_1;
                                                                HEAP8[$3_1 + 498 | 0] = $4_1 ^ 1;
                                                                break block49;
                                                               }
                                                               $4_1 = HEAPF64[$27_1 >> 3] > 0.0 ? $31_1 : $11_1;
                                                               $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                               $5_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                               $6_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                               $9_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $6_1 * $6_1);
                                                               if (!($9_1 < .4)) {
                                                                $2_1 = $127($2_1, $6_1);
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
                                                                HEAPF64[$3_1 + 48 >> 3] = $6_1 + $2_1 * .2;
                                                                $2_1 = $125($5_1 / $9_1);
                                                                $5_1 = HEAPF64[$3_1 + 56 >> 3];
                                                                HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .2;
                                                               }
                                                               HEAP32[$3_1 + 40 >> 2] = 0;
                                                               HEAP32[$3_1 + 44 >> 2] = 0;
                                                               HEAP32[$3_1 + 32 >> 2] = 0;
                                                               HEAP32[$3_1 + 36 >> 2] = 0;
                                                               HEAP32[$3_1 + 24 >> 2] = 0;
                                                               HEAP32[$3_1 + 28 >> 2] = 0;
                                                               break block45;
                                                              }
                                                              $4_1 = HEAPF64[$27_1 >> 3] > 0.0 ? $31_1 : $11_1;
                                                              $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                              $6_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                              $12_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                              $18_1 = Math_sqrt($2_1 * $2_1 + $6_1 * $6_1 + $12_1 * $12_1);
                                                              if (!($18_1 < .4)) {
                                                               $2_1 = $127($2_1, $12_1);
                                                               $12_1 = HEAPF64[$3_1 + 48 >> 3];
                                                               $2_1 = $2_1 - $12_1;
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
                                                               HEAPF64[$3_1 + 48 >> 3] = $12_1 + $2_1 * .3;
                                                               $2_1 = $125($6_1 / $18_1);
                                                               $6_1 = HEAPF64[$3_1 + 56 >> 3];
                                                               HEAPF64[$3_1 + 56 >> 3] = $6_1 + ($2_1 - $6_1) * .3;
                                                              }
                                                              $44($0_1, $9_1, $5_1, $1_1);
                                                              if (HEAPF64[$3_1 + 368 >> 3] > 118.0) {
                                                               $5_1 = $7_1 & 32 ? 1.0 : $7_1 & 64 ? -1.0 : 0.0;
                                                               $28_1 = 0;
                                                               $4_1 = global$0 - 48 | 0;
                                                               global$0 = $4_1;
                                                               block2 : {
                                                                block5 : {
                                                                 block310 : {
                                                                  block4 : {
                                                                   block111 : {
                                                                    $15_1 = $0_1;
                                                                    $13_1 = Math_imul($0_1, 528);
                                                                    $17 = HEAPF64[$13_1 + 1054208 >> 3];
                                                                    if ($17 > 4.0e4) {
                                                                     if (!($5_1 > 0.0)) {
                                                                      break block111
                                                                     }
                                                                     break block2;
                                                                    }
                                                                    $39 = $5_1 > 0.0;
                                                                    $14_1 = $17 > 1500.0;
                                                                    $24_1 = HEAPU8[Math_imul($15_1 ^ 1, 528) + 1054688 | 0];
                                                                    if ($5_1 < 0.0) {
                                                                     break block310
                                                                    }
                                                                    $41_1 = $14_1 ^ 1;
                                                                    break block4;
                                                                   }
                                                                   $24_1 = HEAPU8[Math_imul($15_1 ^ 1, 528) + 1054688 | 0];
                                                                   if ($5_1 < 0.0) {
                                                                    break block5
                                                                   }
                                                                  }
                                                                  if ($5_1 != 0.0) {
                                                                   break block5
                                                                  }
                                                                  break block2;
                                                                 }
                                                                 if (!$14_1) {
                                                                  break block2
                                                                 }
                                                                }
                                                                if (HEAPF64[132166] < 300.0) {
                                                                 break block2
                                                                }
                                                                $13_1 = $13_1 + 1054200 | 0;
                                                                $2_1 = HEAPF64[$13_1 + 88 >> 3];
                                                                if ($2_1 < 200.0) {
                                                                 break block2
                                                                }
                                                                if (HEAP32[264208] != 1) {
                                                                 break block2
                                                                }
                                                                if (HEAPU8[1057152] == 1) {
                                                                 break block2
                                                                }
                                                                $14_1 = $24_1 - 2 | 0;
                                                                if (($14_1 & 255) >>> 0 < 19 & (299035 >>> $14_1 & 1)) {
                                                                 break block2
                                                                }
                                                                $6_1 = HEAPF64[$13_1 + 16 >> 3];
                                                                $20_1 = HEAPF64[$13_1 >> 3];
                                                                block9 : {
                                                                 if (!$39) {
                                                                  if ($17 > 4.0e4) {
                                                                   HEAPF64[$4_1 + 24 >> 3] = $6_1;
                                                                   HEAP32[$4_1 + 16 >> 2] = 0;
                                                                   HEAP32[$4_1 + 20 >> 2] = 1084766208;
                                                                   HEAPF64[$4_1 + 8 >> 3] = $20_1;
                                                                   $9_1 = 3100.0;
                                                                   $24_1 = 2;
                                                                   break block9;
                                                                  }
                                                                  $16($4_1 + 32 | 0, $20_1, $6_1);
                                                                  $2_1 = HEAPF64[$4_1 + 32 >> 3];
                                                                  $12_1 = HEAPF64[$4_1 + 40 >> 3];
                                                                  $9_1 = $7($2_1, $12_1);
                                                                  HEAPF64[$4_1 + 24 >> 3] = $12_1;
                                                                  HEAPF64[$4_1 + 16 >> 3] = $9_1;
                                                                  HEAPF64[$4_1 + 8 >> 3] = $2_1;
                                                                  $2_1 = HEAPF64[$13_1 + 88 >> 3];
                                                                  $24_1 = 2;
                                                                  break block9;
                                                                 }
                                                                 HEAPF64[$4_1 + 24 >> 3] = $6_1;
                                                                 HEAPF64[$4_1 + 8 >> 3] = $20_1;
                                                                 $9_1 = $41_1 ? 3100.0 : 74.0e3;
                                                                 HEAPF64[$4_1 + 16 >> 3] = $9_1;
                                                                 $24_1 = 1;
                                                                }
                                                                HEAP8[$13_1 + 492 | 0] = $24_1;
                                                                HEAPF64[$13_1 + 200 >> 3] = $6_1;
                                                                HEAPF64[$13_1 + 192 >> 3] = $17;
                                                                HEAPF64[$13_1 + 184 >> 3] = $20_1;
                                                                $28_1 = HEAP32[$4_1 + 12 >> 2];
                                                                HEAP32[$13_1 + 208 >> 2] = HEAP32[$4_1 + 8 >> 2];
                                                                HEAP32[$13_1 + 212 >> 2] = $28_1;
                                                                $28_1 = HEAP32[$4_1 + 20 >> 2];
                                                                HEAP32[$13_1 + 216 >> 2] = HEAP32[$4_1 + 16 >> 2];
                                                                HEAP32[$13_1 + 220 >> 2] = $28_1;
                                                                $28_1 = HEAP32[$4_1 + 28 >> 2];
                                                                HEAP32[$13_1 + 224 >> 2] = HEAP32[$4_1 + 24 >> 2];
                                                                HEAP32[$13_1 + 228 >> 2] = $28_1;
                                                                $28_1 = 1;
                                                                HEAP8[$13_1 + 510 | 0] = 1;
                                                                HEAP8[$13_1 + 506 | 0] = 1;
                                                                HEAP8[$13_1 + 493 | 0] = 2;
                                                                HEAP32[$13_1 + 168 >> 2] = 0;
                                                                HEAP32[$13_1 + 172 >> 2] = 0;
                                                                HEAPF64[$13_1 + 160 >> 3] = $5_1;
                                                                HEAP32[$13_1 + 152 >> 2] = 0;
                                                                HEAP32[$13_1 + 156 >> 2] = 0;
                                                                HEAP8[$13_1 + 503 | 0] = 0;
                                                                HEAPF64[$13_1 + 88 >> 3] = $2_1 + -200.0;
                                                                HEAP8[$13_1 + 515 | 0] = 0;
                                                                HEAP8[$13_1 + 516 | 0] = 0;
                                                                HEAP8[$13_1 + 496 | 0] = 0;
                                                                HEAP32[$13_1 + 288 >> 2] = 0;
                                                                HEAP32[$13_1 + 292 >> 2] = 0;
                                                                HEAP8[$13_1 + 494 | 0] = 0;
                                                                HEAP32[$13_1 + 464 >> 2] = 0;
                                                                HEAP32[$13_1 + 468 >> 2] = 0;
                                                                HEAP32[$13_1 + 368 >> 2] = 0;
                                                                HEAP32[$13_1 + 372 >> 2] = 0;
                                                                HEAP32[$13_1 + 128 >> 2] = 0;
                                                                HEAP32[$13_1 + 132 >> 2] = 0;
                                                                HEAP32[$13_1 + 136 >> 2] = 0;
                                                                HEAP32[$13_1 + 140 >> 2] = 0;
                                                                HEAPF64[$13_1 + 232 >> 3] = Math_abs($9_1 - $17) > 3.0e4 ? 112.0 : 78.0;
                                                                $38_1 = 2;
                                                                $14_1 = $4_1 + 8 | 0;
                                                                $2_1 = HEAPF64[$14_1 + 8 >> 3];
                                                                block10 : {
                                                                 if (!($2_1 > 4.0e4)) {
                                                                  if ($2_1 > 1500.0) {
                                                                   break block10
                                                                  }
                                                                  if (($9(HEAPF64[$14_1 >> 3], HEAPF64[$14_1 + 16 >> 3]) & 255) != 2) {
                                                                   break block10
                                                                  }
                                                                  HEAP32[$14_1 + 8 >> 2] = 0;
                                                                  HEAP32[$14_1 + 12 >> 2] = 0;
                                                                  $38_1 = 1;
                                                                 }
                                                                 $36_1 = HEAP32[$14_1 + 20 >> 2];
                                                                 $24_1 = Math_imul($38_1, 24);
                                                                 HEAP32[$24_1 + 1057064 >> 2] = HEAP32[$14_1 + 16 >> 2];
                                                                 HEAP32[$24_1 + 1057068 >> 2] = $36_1;
                                                                 $25_1 = HEAP32[$14_1 + 12 >> 2];
                                                                 HEAP32[$24_1 + 1057056 >> 2] = HEAP32[$14_1 + 8 >> 2];
                                                                 HEAP32[$24_1 + 1057060 >> 2] = $25_1;
                                                                 $36_1 = HEAP32[$14_1 + 4 >> 2];
                                                                 HEAP32[$24_1 + 1057048 >> 2] = HEAP32[$14_1 >> 2];
                                                                 HEAP32[$24_1 + 1057052 >> 2] = $36_1;
                                                                 $40 = HEAP32[1275842];
                                                                 if (!$40) {
                                                                  break block10
                                                                 }
                                                                 $14_1 = -16896;
                                                                 $25_1 = 1056852;
                                                                 $24_1 = 0;
                                                                 while (1) {
                                                                  block51 : {
                                                                   if ($14_1) {
                                                                    $2_1 = HEAPF64[$14_1 + 1074368 >> 3];
                                                                    $36_1 = $2_1 >= 0.0;
                                                                    if (($38_1 | 0) != (($2_1 > 4294967295.0 ? -1 : $36_1 ? ($2_1 < 4294967296.0 & $2_1 >= 0.0 ? ~~$2_1 >>> 0 : 0) : 0) | 0)) {
                                                                     break block51
                                                                    }
                                                                    HEAP8[$25_1 | 0] = 1;
                                                                    break block51;
                                                                   }
                                                                   $1(192, 192, 1049080);
                                                                   wasm2js_trap();
                                                                  }
                                                                  if (($40 | 0) == ($24_1 | 1)) {
                                                                   break block10
                                                                  }
                                                                  $2_1 = HEAPF64[$14_1 + 1074456 >> 3];
                                                                  $36_1 = $2_1 >= 0.0;
                                                                  if ((($2_1 > 4294967295.0 ? -1 : $36_1 ? ($2_1 < 4294967296.0 & $2_1 >= 0.0 ? ~~$2_1 >>> 0 : 0) : 0) | 0) == ($38_1 | 0)) {
                                                                   HEAP8[$25_1 + 1 | 0] = 1
                                                                  }
                                                                  $25_1 = $25_1 + 2 | 0;
                                                                  $14_1 = $14_1 + 176 | 0;
                                                                  $24_1 = $24_1 + 2 | 0;
                                                                  if (($40 | 0) != ($24_1 | 0)) {
                                                                   continue
                                                                  }
                                                                  break;
                                                                 };
                                                                }
                                                                HEAP8[$13_1 + 495 | 0] = 0;
                                                                HEAP32[$13_1 + 72 >> 2] = 0;
                                                                HEAP32[$13_1 + 76 >> 2] = -1074790400;
                                                                HEAP32[$13_1 + 64 >> 2] = 0;
                                                                HEAP32[$13_1 + 68 >> 2] = 0;
                                                                HEAP8[$13_1 + 488 | 0] = 14;
                                                                HEAP32[$13_1 + 248 >> 2] = 0;
                                                                HEAP32[$13_1 + 252 >> 2] = 0;
                                                                $14_1 = HEAP32[287424];
                                                                if ($14_1 >>> 0 > 63) {
                                                                 break block2
                                                                }
                                                                $13_1 = Math_imul($14_1, 80);
                                                                HEAPF64[$13_1 + 1149776 >> 3] = $39 ? 1.0 : 2.0;
                                                                HEAP32[$13_1 + 1149760 >> 2] = 0;
                                                                HEAP32[$13_1 + 1149764 >> 2] = 0;
                                                                HEAPF64[$13_1 + 1149752 >> 3] = $5_1;
                                                                HEAP32[$13_1 + 1149744 >> 2] = 0;
                                                                HEAP32[$13_1 + 1149748 >> 2] = 0;
                                                                HEAPF64[$13_1 + 1149736 >> 3] = $6_1;
                                                                HEAPF64[$13_1 + 1149728 >> 3] = $17;
                                                                HEAPF64[$13_1 + 1149720 >> 3] = $20_1;
                                                                HEAP32[$13_1 + 1149712 >> 2] = $15_1;
                                                                HEAP32[$13_1 + 1149708 >> 2] = $15_1;
                                                                HEAP32[$13_1 + 1149704 >> 2] = 4;
                                                                HEAP32[287424] = $14_1 + 1;
                                                                $15_1 = HEAP32[264301] + 1 | 0;
                                                                HEAP32[$13_1 + 1149716 >> 2] = $15_1;
                                                                HEAP32[264301] = $15_1;
                                                                HEAPF64[$13_1 + 1149768 >> 3] = $39 ? ($41_1 ? 3.1 : 3.2) : $17 > 4.0e4 ? 3.1 : 3.4;
                                                               }
                                                               global$0 = $4_1 + 48 | 0;
                                                               if ($28_1) {
                                                                break block49
                                                               }
                                                              }
                                                              if ($7_1 & 16) {
                                                               if ($41($0_1)) {
                                                                break block59
                                                               }
                                                              }
                                                              if (!$18($0_1, 31)) {
                                                               break block60
                                                              }
                                                              if (HEAPU8[1057152] != 1) {
                                                               break block45
                                                              }
                                                              break block49;
                                                             }
                                                             $21_1 = HEAPF64[$27_1 >> 3];
                                                             $4_1 = $21_1 > 0.0 ? $31_1 : $11_1;
                                                             $9_1 = HEAPF64[$3_1 >> 3];
                                                             $2_1 = HEAPF64[$4_1 >> 3] - $9_1;
                                                             $12_1 = HEAPF64[$3_1 + 8 >> 3];
                                                             $5_1 = HEAPF64[$4_1 + 8 >> 3] - $12_1;
                                                             $18_1 = HEAPF64[$3_1 + 16 >> 3];
                                                             $6_1 = HEAPF64[$4_1 + 16 >> 3] - $18_1;
                                                             $16_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $6_1 * $6_1);
                                                             if (!($16_1 < .4)) {
                                                              $2_1 = $127($2_1, $6_1);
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
                                                              $2_1 = $125($5_1 / $16_1);
                                                              $5_1 = HEAPF64[$3_1 + 56 >> 3];
                                                              HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .6;
                                                             }
                                                             if (($14_1 | 0) == 5) {
                                                              break block64
                                                             }
                                                             if (!($19_1 > 10.0)) {
                                                              break block64
                                                             }
                                                             HEAP8[$3_1 + 488 | 0] = 4;
                                                             HEAP8[$3_1 + 495 | 0] = 0;
                                                             HEAP32[$3_1 + 72 >> 2] = 0;
                                                             HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                             HEAP32[$3_1 + 64 >> 2] = 0;
                                                             HEAP32[$3_1 + 68 >> 2] = 0;
                                                             HEAP32[$3_1 + 248 >> 2] = 0;
                                                             HEAP32[$3_1 + 252 >> 2] = 0;
                                                             HEAP8[$3_1 + 514 | 0] = 0;
                                                             HEAP8[$3_1 + 493 | 0] = 0;
                                                             HEAP8[$3_1 + 494 | 0] = 0;
                                                             HEAP8[$3_1 + 491 | 0] = 0;
                                                             HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .5;
                                                             HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .5;
                                                             HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .5;
                                                             HEAPF64[$3_1 + 120 >> 3] = HEAPU8[$3_1 + 499 | 0] ? 0.0 : $19_1;
                                                             break block49;
                                                            }
                                                            $19_1 = $16_1 - $6_1;
                                                            $12_1 = $8_1 - $12_1;
                                                            $4_1 = HEAPF64[$27_1 >> 3] > 0.0 ? $31_1 : $11_1;
                                                            $6_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                            $16_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                            $8_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                            $23_1 = Math_sqrt($6_1 * $6_1 + $16_1 * $16_1 + $8_1 * $8_1);
                                                            if (!($23_1 < .4)) {
                                                             $6_1 = $127($6_1, $8_1);
                                                             $8_1 = HEAPF64[$3_1 + 48 >> 3];
                                                             $6_1 = $6_1 - $8_1;
                                                             if ($6_1 > 3.14159265) {
                                                              while (1) {
                                                               $6_1 = $6_1 + -6.2831853;
                                                               if ($6_1 > 3.14159265) {
                                                                continue
                                                               }
                                                               break;
                                                              }
                                                             }
                                                             if ($6_1 < -3.14159265) {
                                                              while (1) {
                                                               $6_1 = $6_1 + 6.2831853;
                                                               if ($6_1 < -3.14159265) {
                                                                continue
                                                               }
                                                               break;
                                                              }
                                                             }
                                                             HEAPF64[$3_1 + 48 >> 3] = $8_1 + $6_1 * .4;
                                                             $6_1 = $125($16_1 / $23_1);
                                                             $16_1 = HEAPF64[$3_1 + 56 >> 3];
                                                             HEAPF64[$3_1 + 56 >> 3] = $16_1 + ($6_1 - $16_1) * .4;
                                                            }
                                                            $19_1 = $19_1 * $19_1;
                                                            $16_1 = $12_1 * $12_1;
                                                            $12_1 = $21_1 - $18_1;
                                                            HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .86;
                                                            HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .86;
                                                            HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .86;
                                                            $6_1 = $2_1 + HEAPF64[$3_1 + 120 >> 3];
                                                            HEAPF64[$3_1 + 120 >> 3] = $6_1;
                                                            if ($9_1 * $9_1 + $5_1 * $5_1 < .16) {
                                                             break block68
                                                            }
                                                            HEAP32[$3_1 + 336 >> 2] = 0;
                                                            HEAP32[$3_1 + 340 >> 2] = 0;
                                                            HEAP8[$3_1 + 491 | 0] = Math_abs($5_1) >= Math_abs($9_1) ? ($5_1 > 0.0 ? 1 : 2) : $9_1 < 0.0 ? 3 : 4;
                                                            break block69;
                                                           }
                                                           $4_1 = HEAPF64[$27_1 >> 3] > 0.0 ? $31_1 : $11_1;
                                                           $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                           $6_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                           $12_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                           $18_1 = Math_sqrt($2_1 * $2_1 + $6_1 * $6_1 + $12_1 * $12_1);
                                                           if (!($18_1 < .4)) {
                                                            $2_1 = $127($2_1, $12_1);
                                                            $12_1 = HEAPF64[$3_1 + 48 >> 3];
                                                            $2_1 = $2_1 - $12_1;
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
                                                            HEAPF64[$3_1 + 48 >> 3] = $12_1 + $2_1 * .5;
                                                            $2_1 = $125($6_1 / $18_1);
                                                            $6_1 = HEAPF64[$3_1 + 56 >> 3];
                                                            HEAPF64[$3_1 + 56 >> 3] = $6_1 + ($2_1 - $6_1) * .5;
                                                           }
                                                           if (HEAPU8[$3_1 + 499 | 0]) {
                                                            break block73
                                                           }
                                                           $44($0_1, $9_1 * .5, $5_1 * .5, $1_1);
                                                           break block74;
                                                          }
                                                          $4_1 = HEAPF64[$27_1 >> 3] > 0.0 ? $31_1 : $11_1;
                                                          $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                          $5_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                          $6_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                          $9_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $6_1 * $6_1);
                                                          if (!($9_1 < .4)) {
                                                           $2_1 = $127($2_1, $6_1);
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
                                                           HEAPF64[$3_1 + 48 >> 3] = $6_1 + $2_1 * .35;
                                                           $2_1 = $125($5_1 / $9_1);
                                                           $5_1 = HEAPF64[$3_1 + 56 >> 3];
                                                           HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .35;
                                                          }
                                                          HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .86;
                                                          HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .86;
                                                          HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .86;
                                                          $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                          block78 : {
                                                           if (!(HEAPF64[$3_1 + 72 >> 3] < 1.0)) {
                                                            break block78
                                                           }
                                                           if (!($2_1 >= 1.0)) {
                                                            break block78
                                                           }
                                                           $14_1 = HEAP32[287424];
                                                           if ($14_1 >>> 0 > 63) {
                                                            break block78
                                                           }
                                                           $4_1 = Math_imul($14_1, 80);
                                                           HEAP32[$4_1 + 1149712 >> 2] = $24_1;
                                                           HEAP32[$4_1 + 1149708 >> 2] = $0_1;
                                                           HEAP32[$4_1 + 1149704 >> 2] = 21;
                                                           $13_1 = HEAP32[$3_1 + 4 >> 2];
                                                           HEAP32[$4_1 + 1149720 >> 2] = HEAP32[$3_1 >> 2];
                                                           HEAP32[$4_1 + 1149724 >> 2] = $13_1;
                                                           $15_1 = HEAP32[$3_1 + 12 >> 2];
                                                           HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                           HEAP32[$4_1 + 1149732 >> 2] = $15_1;
                                                           $13_1 = HEAP32[$3_1 + 20 >> 2];
                                                           HEAP32[$4_1 + 1149736 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                           HEAP32[$4_1 + 1149740 >> 2] = $13_1;
                                                           HEAP32[$4_1 + 1149744 >> 2] = 0;
                                                           HEAP32[$4_1 + 1149748 >> 2] = 0;
                                                           HEAP32[$4_1 + 1149752 >> 2] = 0;
                                                           HEAP32[$4_1 + 1149756 >> 2] = 0;
                                                           HEAP32[$4_1 + 1149760 >> 2] = 0;
                                                           HEAP32[$4_1 + 1149764 >> 2] = 0;
                                                           HEAP32[$4_1 + 1149776 >> 2] = 0;
                                                           HEAP32[$4_1 + 1149780 >> 2] = 0;
                                                           HEAP32[$4_1 + 1149768 >> 2] = 0;
                                                           HEAP32[$4_1 + 1149772 >> 2] = 1074790400;
                                                           HEAP32[287424] = $14_1 + 1;
                                                           $14_1 = HEAP32[264301] + 1 | 0;
                                                           HEAP32[$4_1 + 1149716 >> 2] = $14_1;
                                                           HEAP32[264301] = $14_1;
                                                          }
                                                          if ($2_1 > 32.0) {
                                                           if (!($7_1 & 2)) {
                                                            break block80
                                                           }
                                                           if ($2_1 > 60.0) {
                                                            break block80
                                                           }
                                                          }
                                                          if (!($2_1 > 3.0)) {
                                                           break block45
                                                          }
                                                          if (!$18($0_1, 13)) {
                                                           break block45
                                                          }
                                                          HEAP32[$3_1 + 136 >> 2] = 0;
                                                          HEAP32[$3_1 + 140 >> 2] = 0;
                                                          break block45;
                                                         }
                                                         $4_1 = HEAPF64[$27_1 >> 3] > 0.0 ? $31_1 : $11_1;
                                                         $6_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                         $19_1 = $6_1 * $6_1;
                                                         $21_1 = HEAPF64[$3_1 + 8 >> 3];
                                                         $12_1 = HEAPF64[$4_1 + 8 >> 3] - $21_1;
                                                         $16_1 = HEAPF64[$3_1 + 16 >> 3];
                                                         $2_1 = HEAPF64[$4_1 + 16 >> 3] - $16_1;
                                                         $18_1 = $2_1 * $2_1;
                                                         $8_1 = Math_sqrt($19_1 + $12_1 * $12_1 + $18_1);
                                                         if (!($8_1 < .4)) {
                                                          $2_1 = $127($6_1, $2_1);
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
                                                          HEAPF64[$3_1 + 48 >> 3] = $18_1 + $2_1 * .4;
                                                          $2_1 = $125($12_1 / $8_1);
                                                          $12_1 = HEAPF64[$3_1 + 56 >> 3];
                                                          HEAPF64[$3_1 + 56 >> 3] = $12_1 + ($2_1 - $12_1) * .4;
                                                          $2_1 = HEAPF64[$4_1 + 16 >> 3] - $16_1;
                                                          $18_1 = $2_1 * $2_1;
                                                         }
                                                         $12_1 = Math_sqrt($19_1 + $18_1);
                                                         block85 : {
                                                          if ($12_1 > .5) {
                                                           $2_1 = $2_1 / $12_1;
                                                           $6_1 = $6_1 / $12_1;
                                                           break block85;
                                                          }
                                                          $6_1 = HEAPF64[$3_1 + 48 >> 3];
                                                          $2_1 = $120($6_1);
                                                          $6_1 = $124($6_1);
                                                         }
                                                         $18_1 = HEAPF64[$3_1 + 40 >> 3] * .9;
                                                         HEAPF64[$3_1 + 40 >> 3] = $18_1;
                                                         $12_1 = HEAPF64[$3_1 + 32 >> 3] * .9;
                                                         HEAPF64[$3_1 + 32 >> 3] = $12_1;
                                                         $19_1 = HEAPF64[$3_1 + 24 >> 3] * .9;
                                                         HEAPF64[$3_1 + 24 >> 3] = $19_1;
                                                         if (!HEAPU8[$3_1 + 499 | 0]) {
                                                          $9_1 = $9_1 * 5.0;
                                                          $5_1 = $5_1 * 5.0;
                                                          HEAPF64[$3_1 + 40 >> 3] = ($9_1 * $6_1 + $5_1 * $2_1) * .1 + $18_1;
                                                          HEAPF64[$3_1 + 24 >> 3] = $19_1 + ($5_1 * $6_1 - $9_1 * $2_1) * .1;
                                                         }
                                                         block87 : {
                                                          if (HEAPU8[$3_1 + 497 | 0]) {
                                                           break block87
                                                          }
                                                          if ($21_1 > 1500.0) {
                                                           break block87
                                                          }
                                                          HEAPF64[$3_1 + 32 >> 3] = $12_1 * .9;
                                                         }
                                                         if (HEAPF64[$3_1 + 64 >> 3] > 2.0) {
                                                          if ($18($0_1, 23)) {
                                                           break block49
                                                          }
                                                         }
                                                         if ($32) {
                                                          break block45
                                                         }
                                                         if (!(HEAPF64[$3_1 + 64 >> 3] > HEAPF64[$3_1 + 144 >> 3])) {
                                                          break block45
                                                         }
                                                         $24($0_1);
                                                         break block45;
                                                        }
                                                        block89 : {
                                                         if (HEAPU8[$3_1 + 510 | 0] | HEAPU8[$3_1 + 503 | 0]) {
                                                          break block89
                                                         }
                                                         $2_1 = HEAPF64[$3_1 + 88 >> 3];
                                                         $4_1 = HEAPU8[$3_1 + 506 | 0];
                                                         $5_1 = ($4_1 | 0) == 1 ? 280.0 : 110.0;
                                                         if (!($2_1 > $5_1)) {
                                                          break block89
                                                         }
                                                         $7_1 = ($4_1 | 0) == 1;
                                                         $6_1 = HEAPF64[$3_1 + 64 >> 3];
                                                         if ($7_1 & !($6_1 < 54.0)) {
                                                          break block89
                                                         }
                                                         if (!(($7_1 ? 12.0 : 10.0) < $6_1)) {
                                                          break block89
                                                         }
                                                         if (!(HEAPF64[$3_1 + 464 >> 3] <= 0.0)) {
                                                          break block89
                                                         }
                                                         if (HEAPU8[$3_1 + 494 | 0] & 12) {
                                                          break block90
                                                         }
                                                        }
                                                        $2_1 = $1_1;
                                                        $31_1 = 0;
                                                        $14_1 = global$0 - 32 | 0;
                                                        global$0 = $14_1;
                                                        $13_1 = $0_1;
                                                        $7_1 = Math_imul($13_1, 528);
                                                        $26_1 = HEAPF64[$7_1 + 1054264 >> 3];
                                                        $29_1 = HEAPF64[$7_1 + 1054432 >> 3];
                                                        $6_1 = $26_1 / $29_1;
                                                        $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
                                                        $6_1 = $6_1 > 0.0 ? $6_1 : 0.0;
                                                        $24_1 = $13_1 ^ 1;
                                                        $11_1 = $7_1 + 1054200 | 0;
                                                        $25_1 = HEAPU8[$7_1 + 1054693 | 0];
                                                        $3_1 = HEAPU8[$7_1 + 1054692 | 0];
                                                        $9_1 = HEAPF64[$7_1 + 1054240 >> 3];
                                                        $17 = HEAPF64[$7_1 + 1054232 >> 3];
                                                        $8_1 = HEAPF64[$7_1 + 1054224 >> 3];
                                                        $20_1 = HEAPF64[$7_1 + 1054664 >> 3];
                                                        block : {
                                                         if (!($20_1 > 0.0)) {
                                                          break block
                                                         }
                                                         $1_1 = HEAPF64[$7_1 + 1054656 >> 3];
                                                         $15_1 = HEAP32[$7_1 + 1054648 >> 2];
                                                         $28_1 = HEAP32[$7_1 + 1054652 >> 2];
                                                         $12_1 = HEAPF64[$7_1 + 1054640 >> 3];
                                                         $22_1 = HEAPF64[$7_1 + 1054632 >> 3];
                                                         $21_1 = HEAPF64[$7_1 + 1054616 >> 3];
                                                         $5_1 = HEAPF64[$11_1 + 112 >> 3];
                                                         $5_1 = $5_1 != $5_1 ? 1.5 : $5_1;
                                                         HEAPF64[$11_1 + 112 >> 3] = $5_1 > 1.5 ? $5_1 : 1.5;
                                                         $20_1 = $20_1 - $2_1 * Math_sqrt($8_1 * $8_1 + $17 * $17 + $9_1 * $9_1);
                                                         HEAPF64[$11_1 + 464 >> 3] = $20_1;
                                                         if (!($20_1 <= 0.0)) {
                                                          break block
                                                         }
                                                         HEAP32[$11_1 + 464 >> 2] = 0;
                                                         HEAP32[$11_1 + 468 >> 2] = 0;
                                                         $20_1 = $12_1 - $21_1;
                                                         $5_1 = $1_1 - $22_1;
                                                         $22_1 = Math_sqrt($20_1 * $20_1 + $5_1 * $5_1);
                                                         block214 : {
                                                          if (!($22_1 > 1.0e-09)) {
                                                           $22_1 = 1.0;
                                                           $20_1 = 0.0;
                                                           $5_1 = 0.0;
                                                           break block214;
                                                          }
                                                          $21_1 = 1.0 / $22_1;
                                                          $22_1 = $5_1 * $21_1;
                                                          $20_1 = $20_1 * $21_1;
                                                          $5_1 = $21_1 * 0.0;
                                                         }
                                                         $27_1 = HEAP32[287424];
                                                         if ($27_1 >>> 0 < 64) {
                                                          $4_1 = Math_imul($27_1, 80);
                                                          HEAP32[$4_1 + 1149768 >> 2] = 0;
                                                          HEAP32[$4_1 + 1149772 >> 2] = 1073741824;
                                                          HEAPF64[$4_1 + 1149760 >> 3] = $22_1;
                                                          HEAPF64[$4_1 + 1149752 >> 3] = $5_1;
                                                          HEAPF64[$4_1 + 1149744 >> 3] = $20_1;
                                                          HEAPF64[$4_1 + 1149736 >> 3] = $1_1;
                                                          HEAP32[$4_1 + 1149728 >> 2] = $15_1;
                                                          HEAP32[$4_1 + 1149732 >> 2] = $28_1;
                                                          HEAPF64[$4_1 + 1149720 >> 3] = $12_1;
                                                          HEAP32[$4_1 + 1149712 >> 2] = $13_1;
                                                          HEAP32[$4_1 + 1149708 >> 2] = $24_1;
                                                          HEAP32[$4_1 + 1149704 >> 2] = 43;
                                                          HEAP32[287424] = $27_1 + 1;
                                                          $27_1 = HEAP32[264301] + 1 | 0;
                                                          HEAP32[$4_1 + 1149716 >> 2] = $27_1;
                                                          HEAP32[264301] = $27_1;
                                                          HEAPF64[$4_1 + 1149776 >> 3] = +(($25_1 & 255) >>> 0) * .9 + 4.2;
                                                         }
                                                         HEAP32[264204] = -343597384;
                                                         HEAP32[264205] = 1069463633;
                                                         HEAP32[264202] = 0;
                                                         HEAP32[264203] = 1075052544;
                                                         HEAP32[264206] = 1889785610;
                                                         HEAP32[264207] = 1070008893;
                                                         HEAP32[264200] = -343597384;
                                                         HEAP32[264201] = 1069463633;
                                                        }
                                                        $21_1 = Math_min($6_1, 1.0);
                                                        $15_1 = $7_1 + 1054224 | 0;
                                                        $22_1 = HEAPF64[$7_1 + 1054424 >> 3];
                                                        $12_1 = HEAPF64[$7_1 + 1054416 >> 3];
                                                        $19_1 = HEAPF64[$7_1 + 1054408 >> 3];
                                                        $34_1 = HEAPF64[$7_1 + 1054400 >> 3];
                                                        $1_1 = HEAPF64[$7_1 + 1054392 >> 3];
                                                        $35_1 = HEAPF64[$7_1 + 1054384 >> 3];
                                                        $6_1 = HEAPF64[$7_1 + 1054216 >> 3];
                                                        $5_1 = HEAPF64[$7_1 + 1054208 >> 3];
                                                        $20_1 = HEAPF64[$7_1 + 1054200 >> 3];
                                                        block8 : {
                                                         block14 : {
                                                          block19 : {
                                                           block26 : {
                                                            block360 : {
                                                             block291 : {
                                                              block24 : {
                                                               block342 : {
                                                                block323 : {
                                                                 block314 : {
                                                                  block305 : {
                                                                   block206 : {
                                                                    block15 : {
                                                                     block915 : {
                                                                      block117 : {
                                                                       block1016 : {
                                                                        block517 : {
                                                                         switch ($3_1 - 1 | 0) {
                                                                         case 3:
                                                                          $6_1 = HEAPF64[$7_1 + 1054368 >> 3];
                                                                          $20_1 = HEAPF64[$7_1 + 1054352 >> 3];
                                                                          $0_1 = $15_1;
                                                                          HEAP32[$0_1 + 16 >> 2] = 0;
                                                                          HEAP32[$0_1 + 20 >> 2] = 0;
                                                                          HEAP32[$0_1 + 8 >> 2] = 0;
                                                                          HEAP32[$0_1 + 12 >> 2] = 0;
                                                                          HEAP32[$0_1 >> 2] = 0;
                                                                          HEAP32[$0_1 + 4 >> 2] = 0;
                                                                          HEAP8[$11_1 + 497 | 0] = 0;
                                                                          HEAP8[$11_1 + 498 | 0] = 1;
                                                                          if (!($26_1 >= $29_1)) {
                                                                           break block8
                                                                          }
                                                                          HEAP8[$11_1 + 496 | 0] = 9;
                                                                          HEAP32[$11_1 + 232 >> 2] = 0;
                                                                          HEAP32[$11_1 + 236 >> 2] = 1079738368;
                                                                          HEAP32[$11_1 + 72 >> 2] = 0;
                                                                          HEAP32[$11_1 + 76 >> 2] = 1075970048;
                                                                          HEAP32[$11_1 + 64 >> 2] = 0;
                                                                          HEAP32[$11_1 + 68 >> 2] = 1075970048;
                                                                          HEAP16[$11_1 + 492 >> 1] = 256;
                                                                          HEAP32[$11_1 + 32 >> 2] = 0;
                                                                          HEAP32[$11_1 + 36 >> 2] = 1073217536;
                                                                          HEAPF64[$11_1 + 40 >> 3] = $6_1 * -4.0;
                                                                          HEAPF64[$11_1 + 24 >> 3] = $20_1 * -4.0;
                                                                          break block8;
                                                                         default:
                                                                          $27_1 = HEAPU8[$7_1 + 1054717 | 0];
                                                                          $4_1 = HEAPU8[$7_1 + 1054715 | 0];
                                                                          $3_1 = HEAPU8[$7_1 + 1054706 | 0];
                                                                          $37 = HEAPF64[$7_1 + 1054320 >> 3];
                                                                          if (!($26_1 > 6.0)) {
                                                                           break block915
                                                                          }
                                                                          if ((HEAPU8[$7_1 + 1054703 | 0] | $3_1) & 255) {
                                                                           break block915
                                                                          }
                                                                          $7_1 = HEAP32[$7_1 + 1054724 >> 2];
                                                                          $1_1 = +($7_1 >> 24) / 127.0;
                                                                          $12_1 = +($7_1 << 8 >> 24) / 127.0;
                                                                          $7_1 = HEAPF64[($24_1 << 3) + 1057208 >> 3] > 0.0 ? Math_imul($24_1, 24) + 1057224 | 0 : Math_imul($24_1, 528) + 1054200 | 0;
                                                                          $18_1 = HEAPF64[$7_1 >> 3] - $20_1;
                                                                          $16_1 = HEAPF64[$7_1 + 16 >> 3] - $6_1;
                                                                          $23_1 = Math_sqrt($18_1 * $18_1 + $16_1 * $16_1);
                                                                          if (!($23_1 > .5)) {
                                                                           break block1016
                                                                          }
                                                                          $16_1 = $16_1 / $23_1;
                                                                          $18_1 = $18_1 / $23_1;
                                                                          break block117;
                                                                         case 0:
                                                                          $17 = 1.0 - $21_1;
                                                                          $8_1 = 1.0 - $123($17, 1.7);
                                                                          $9_1 = $12_1 - $1_1;
                                                                          block138 : {
                                                                           if (!($9_1 > 300.0)) {
                                                                            $9_1 = $9_1 * (1.0 - $17 * ($17 * $17));
                                                                            break block138;
                                                                           }
                                                                           $12_1 = $121(($128($9_1) + -2.1972245773362196) * $8_1 + 2.1972245773362196) + (1.0 - $8_1) * -9.0;
                                                                           $12_1 = $12_1 != $12_1 ? $9_1 : $12_1;
                                                                           $9_1 = $9_1 != $9_1 ? $12_1 : $9_1;
                                                                           $9_1 = $9_1 > $12_1 ? $12_1 : $9_1;
                                                                          }
                                                                          HEAP8[$11_1 + 497 | 0] = 0;
                                                                          HEAP8[$11_1 + 498 | 0] = 1;
                                                                          $9_1 = $1_1 + $9_1;
                                                                          HEAPF64[$11_1 + 8 >> 3] = $9_1;
                                                                          HEAPF64[$11_1 + 288 >> 3] = $9_1 - $1_1;
                                                                          $1_1 = $34_1 + ($22_1 - $34_1) * $8_1;
                                                                          HEAPF64[$11_1 + 16 >> 3] = $1_1;
                                                                          $12_1 = $35_1 + ($19_1 - $35_1) * $8_1;
                                                                          HEAPF64[$11_1 >> 3] = $12_1;
                                                                          $2_1 = $2_1 != $2_1 ? 1.0e-05 : $2_1;
                                                                          $2_1 = 1.0 / ($2_1 > 1.0e-05 ? $2_1 : 1.0e-05);
                                                                          HEAPF64[$11_1 + 40 >> 3] = $2_1 * ($1_1 - $6_1);
                                                                          HEAPF64[$11_1 + 32 >> 3] = $2_1 * ($9_1 - $5_1);
                                                                          HEAPF64[$11_1 + 24 >> 3] = $2_1 * ($12_1 - $20_1);
                                                                          $3_1 = HEAP32[287424];
                                                                          if (!($5_1 < 1230.0)) {
                                                                           break block14
                                                                          }
                                                                          if (!($9_1 >= 1230.0)) {
                                                                           break block14
                                                                          }
                                                                          if ($3_1 >>> 0 < 64) {
                                                                           break block15
                                                                          }
                                                                          break block14;
                                                                         case 1:
                                                                          break block517;
                                                                         };
                                                                        }
                                                                        $4_1 = HEAPU8[$7_1 + 1054710 | 0];
                                                                        $9_1 = $1_1 - $12_1;
                                                                        $9_1 = $9_1 != $9_1 ? .01 : $9_1;
                                                                        $17 = $9_1 > .01 ? $9_1 : .01;
                                                                        block179 : {
                                                                         if (!($17 > 300.0)) {
                                                                          $9_1 = $17 * (1.0 - $21_1 * $21_1);
                                                                          break block179;
                                                                         }
                                                                         if (!($21_1 < .86)) {
                                                                          $9_1 = (($21_1 + -.86) / -.14 + 1.0) * 165.0;
                                                                          break block179;
                                                                         }
                                                                         $9_1 = $128($17);
                                                                         $9_1 = $121($9_1 + (5.10594547390058 - $9_1) * $123($21_1 / .86, 1.12));
                                                                        }
                                                                        HEAP8[$11_1 + 497 | 0] = 0;
                                                                        HEAP8[$11_1 + 498 | 0] = 1;
                                                                        $9_1 = $12_1 + $9_1;
                                                                        HEAPF64[$11_1 + 8 >> 3] = $9_1;
                                                                        HEAPF64[$11_1 + 288 >> 3] = $1_1 - $9_1;
                                                                        $1_1 = $34_1 + ($22_1 - $34_1) * $21_1;
                                                                        HEAPF64[$11_1 + 16 >> 3] = $1_1;
                                                                        $8_1 = $35_1 + ($19_1 - $35_1) * $21_1;
                                                                        HEAPF64[$11_1 >> 3] = $8_1;
                                                                        $2_1 = $2_1 != $2_1 ? 1.0e-05 : $2_1;
                                                                        $2_1 = 1.0 / ($2_1 > 1.0e-05 ? $2_1 : 1.0e-05);
                                                                        HEAPF64[$11_1 + 40 >> 3] = $2_1 * ($1_1 - $6_1);
                                                                        HEAPF64[$11_1 + 32 >> 3] = $2_1 * ($9_1 - $5_1);
                                                                        HEAPF64[$11_1 + 24 >> 3] = $2_1 * ($8_1 - $20_1);
                                                                        if (!($5_1 > 1880.0)) {
                                                                         break block19
                                                                        }
                                                                        if (!($9_1 <= 1880.0)) {
                                                                         break block19
                                                                        }
                                                                        $3_1 = HEAP32[287424];
                                                                        if ($3_1 >>> 0 < 64) {
                                                                         break block206
                                                                        }
                                                                        break block19;
                                                                       }
                                                                       $18_1 = HEAPF64[$11_1 + 48 >> 3];
                                                                       $16_1 = $120($18_1);
                                                                       $18_1 = $124($18_1);
                                                                      }
                                                                      $23_1 = $2_1 * 46.0;
                                                                      $9_1 = $9_1 + $23_1 * ($12_1 * $18_1 + $1_1 * $16_1);
                                                                      $17 = $17 + $23_1 * ($1_1 * 0.0 + $12_1 * 0.0);
                                                                      $8_1 = $8_1 + $23_1 * ($1_1 * $18_1 - $12_1 * $16_1);
                                                                     }
                                                                     block2810 : {
                                                                      block2711 : {
                                                                       block2312 : {
                                                                        if (($3_1 & 255) == 1) {
                                                                         if ($5_1 > 1500.0) {
                                                                          $28_1 = 1;
                                                                          if (($4_1 & 255) != 1) {
                                                                           break block2312
                                                                          }
                                                                          break block24;
                                                                         }
                                                                         $16_1 = 1.0 - $121($2_1 * -9.0);
                                                                         $1_1 = ($29_1 - $26_1) / 60.0;
                                                                         $1_1 = $1_1 != $1_1 ? .1 : $1_1;
                                                                         $12_1 = $1_1 > .1 ? $1_1 : .1;
                                                                         $1_1 = ($22_1 - $6_1) / $12_1 * 1.22;
                                                                         $22_1 = $1_1;
                                                                         $12_1 = ($19_1 - $20_1) / $12_1 * 1.22;
                                                                         $1_1 = Math_sqrt($12_1 * $12_1 + $1_1 * $1_1);
                                                                         $1_1 = $1_1 != $1_1 ? 1.0 : $1_1;
                                                                         $1_1 = 560.0 / ($1_1 > 1.0 ? $1_1 : 1.0);
                                                                         $1_1 = $1_1 != $1_1 ? 1.0 : $1_1;
                                                                         $1_1 = $1_1 < 1.0 ? $1_1 : 1.0;
                                                                         $22_1 = $16_1 * ($22_1 * $1_1 - $9_1);
                                                                         $19_1 = $16_1 * ($12_1 * $1_1 - $8_1);
                                                                         $28_1 = ($4_1 & 255) == 1;
                                                                         $12_1 = $9_1 + $22_1;
                                                                         $8_1 = $8_1 + $19_1;
                                                                         if ($29_1 + -14.0 < $26_1) {
                                                                          $1_1 = 420.0
                                                                         } else {
                                                                          $1_1 = ($9($20_1, $6_1) & 255) == 2 ? 120.0 : 42.0
                                                                         }
                                                                         $1_1 = $17 - $2_1 * $1_1;
                                                                         $1_1 = $1_1 != $1_1 ? 62.0 : $1_1;
                                                                         $17 = $1_1 < 62.0 ? $1_1 : 62.0;
                                                                         $31_1 = 1;
                                                                         break block26;
                                                                        }
                                                                        $28_1 = 1;
                                                                        if (($4_1 & 255) == 1) {
                                                                         break block2711
                                                                        }
                                                                        if (!($5_1 > 1500.0)) {
                                                                         break block2810
                                                                        }
                                                                       }
                                                                       $28_1 = 0;
                                                                       $12_1 = 2.6;
                                                                       $1_1 = .4;
                                                                       break block291;
                                                                      }
                                                                      if ($5_1 > 1500.0) {
                                                                       break block24
                                                                      }
                                                                      $1_1 = $121(($26_1 > $29_1 ? 3.2 : $21_1 * ($21_1 * .9) + .1) * -$2_1);
                                                                      $8_1 = $1_1 * $8_1;
                                                                      $16_1 = $8_1 * $8_1;
                                                                      $12_1 = $1_1 * $9_1;
                                                                      $18_1 = $12_1 * $12_1;
                                                                      $19_1 = Math_sqrt($16_1 + $18_1);
                                                                      $9_1 = $7($20_1, $6_1);
                                                                      $1_1 = $5_1 - $9_1;
                                                                      $22_1 = $7($20_1 + $8_1 * .09, $6_1 + $12_1 * .09);
                                                                      if ($21_1 > .76) {
                                                                       break block305
                                                                      }
                                                                      if ($19_1 * .09 * .85 + .8 < $22_1 - $9_1) {
                                                                       break block314
                                                                      }
                                                                      if ($1_1 < 2.6) {
                                                                       break block323
                                                                      }
                                                                      $22_1 = $22_1 + 1.2;
                                                                      if (!($5_1 < $22_1)) {
                                                                       $17 = $121($2_1 * -9.0) * $17;
                                                                       break block342;
                                                                      }
                                                                      $17 = ($22_1 - $5_1) / .09;
                                                                      $17 = $17 != $17 ? 80.0 : $17;
                                                                      $17 = $17 < 80.0 ? $17 : 80.0;
                                                                      break block342;
                                                                     }
                                                                     if (($25_1 & 255) >>> 0 <= 2) {
                                                                      $1_1 = $121(($21_1 * ($21_1 * 1.15) + .16) * -$2_1);
                                                                      $17 = $1_1 * ($17 - $2_1 * ($21_1 * 10.0 + 16.0));
                                                                      $28_1 = 0;
                                                                      break block360;
                                                                     }
                                                                     $17 = $17 - $2_1 * (($9($20_1, $6_1) & 255) == 2 ? 130.0 : $26_1 > 110.0 ? 60.0 : 16.0);
                                                                     $28_1 = 0;
                                                                     $1_1 = $121($2_1 * -.2);
                                                                     break block360;
                                                                    }
                                                                    $7_1 = Math_imul($3_1, 80);
                                                                    HEAP32[$7_1 + 1149776 >> 2] = 0;
                                                                    HEAP32[$7_1 + 1149780 >> 2] = 0;
                                                                    HEAP32[$7_1 + 1149768 >> 2] = 0;
                                                                    HEAP32[$7_1 + 1149772 >> 2] = 1072693248;
                                                                    HEAP32[$7_1 + 1149760 >> 2] = 0;
                                                                    HEAP32[$7_1 + 1149764 >> 2] = 0;
                                                                    HEAP32[$7_1 + 1149752 >> 2] = 0;
                                                                    HEAP32[$7_1 + 1149756 >> 2] = 1072693248;
                                                                    HEAP32[$7_1 + 1149744 >> 2] = 0;
                                                                    HEAP32[$7_1 + 1149748 >> 2] = 0;
                                                                    HEAPF64[$7_1 + 1149736 >> 3] = $1_1;
                                                                    HEAP32[$7_1 + 1149728 >> 2] = 0;
                                                                    HEAP32[$7_1 + 1149732 >> 2] = 1084106752;
                                                                    HEAPF64[$7_1 + 1149720 >> 3] = $12_1;
                                                                    HEAP32[$7_1 + 1149712 >> 2] = $13_1;
                                                                    HEAP32[$7_1 + 1149708 >> 2] = $24_1;
                                                                    HEAP32[$7_1 + 1149704 >> 2] = 10;
                                                                    $3_1 = $3_1 + 1 | 0;
                                                                    HEAP32[287424] = $3_1;
                                                                    $11_1 = HEAP32[264301] + 1 | 0;
                                                                    HEAP32[$7_1 + 1149716 >> 2] = $11_1;
                                                                    HEAP32[264301] = $11_1;
                                                                    break block14;
                                                                   }
                                                                   $7_1 = Math_imul($3_1, 80);
                                                                   HEAP32[$7_1 + 1149776 >> 2] = 0;
                                                                   HEAP32[$7_1 + 1149780 >> 2] = 0;
                                                                   HEAP32[$7_1 + 1149768 >> 2] = 0;
                                                                   HEAP32[$7_1 + 1149772 >> 2] = 1072693248;
                                                                   HEAP32[$7_1 + 1149760 >> 2] = 0;
                                                                   HEAP32[$7_1 + 1149764 >> 2] = 0;
                                                                   HEAP32[$7_1 + 1149752 >> 2] = 0;
                                                                   HEAP32[$7_1 + 1149756 >> 2] = -1074790400;
                                                                   HEAP32[$7_1 + 1149744 >> 2] = 0;
                                                                   HEAP32[$7_1 + 1149748 >> 2] = 0;
                                                                   HEAPF64[$7_1 + 1149736 >> 3] = $1_1;
                                                                   HEAP32[$7_1 + 1149728 >> 2] = 0;
                                                                   HEAP32[$7_1 + 1149732 >> 2] = 1084055552;
                                                                   HEAPF64[$7_1 + 1149720 >> 3] = $8_1;
                                                                   HEAP32[$7_1 + 1149712 >> 2] = $13_1;
                                                                   HEAP32[$7_1 + 1149708 >> 2] = $24_1;
                                                                   HEAP32[$7_1 + 1149704 >> 2] = 10;
                                                                   HEAP32[287424] = $3_1 + 1;
                                                                   $3_1 = HEAP32[264301] + 1 | 0;
                                                                   HEAP32[$7_1 + 1149716 >> 2] = $3_1;
                                                                   HEAP32[264301] = $3_1;
                                                                   break block19;
                                                                  }
                                                                  $17 = $17 + $2_1 * -60.0;
                                                                  break block342;
                                                                 }
                                                                 $17 = $121($2_1 * -14.0) * $17;
                                                                 break block342;
                                                                }
                                                                $17 = $22_1 != $22_1 ? $9_1 : $22_1;
                                                                $22_1 = $9_1 != $9_1 ? $17 : $9_1;
                                                                $17 = (($17 > $22_1 ? $17 : $22_1) + .9 - $5_1) / .09;
                                                                $17 = $17 != $17 ? -16.0 : $17;
                                                                $17 = Math_min($17 > -16.0 ? $17 : -16.0, 80.0);
                                                               }
                                                               $7_1 = $9($20_1, $6_1);
                                                               block4313 : {
                                                                if ($1_1 < 2.6) {
                                                                 $3_1 = $7_1 & 255;
                                                                 block4214 : {
                                                                  block4115 : {
                                                                   block4016 : {
                                                                    if ($21_1 < .985) {
                                                                     if (!($3_1 | $27_1) & $26_1 > 1.0) {
                                                                      break block4016
                                                                     }
                                                                     if (!$27_1) {
                                                                      break block4115
                                                                     }
                                                                     if (($3_1 | 0) == 2) {
                                                                      break block4115
                                                                     }
                                                                     $1_1 = Math_abs($6_1);
                                                                     $22_1 = Math_abs($20_1);
                                                                     $22_1 = $22_1 != $22_1 ? $1_1 : $22_1;
                                                                     $1_1 = $1_1 != $1_1 ? $22_1 : $1_1;
                                                                     if (!(($1_1 < $22_1 ? $22_1 : $1_1) < 505.0)) {
                                                                      break block4115
                                                                     }
                                                                     $7_1 = $27_1 - 1 | 0;
                                                                     if ($27_1 >>> 0 >= 177) {
                                                                      break block4214
                                                                     }
                                                                     $7_1 = Math_imul($7_1, 56);
                                                                     $30_1 = Math_fround($6_1);
                                                                     HEAPF32[$7_1 + 1139844 >> 2] = $30_1;
                                                                     $33_1 = Math_fround($20_1);
                                                                     HEAPF32[$7_1 + 1139840 >> 2] = $33_1;
                                                                     $47 = HEAPF32[$7_1 + 1139836 >> 2];
                                                                     HEAPF32[$7_1 + 1139876 >> 2] = Math_fround($47 + $30_1) * Math_fround(.5);
                                                                     $48_1 = HEAPF32[$7_1 + 1139832 >> 2];
                                                                     HEAPF32[$7_1 + 1139872 >> 2] = Math_fround($48_1 + $33_1) * Math_fround(.5);
                                                                     $33_1 = Math_fround($33_1 - $48_1);
                                                                     $30_1 = Math_fround($30_1 - $47);
                                                                     $1_1 = +HEAPF32[$7_1 + 1139848 >> 2] * 1.5 + Math_sqrt(+Math_fround(Math_fround($33_1 * $33_1) + Math_fround($30_1 * $30_1))) * .5 + .5;
                                                                     HEAPF32[$7_1 + 1139880 >> 2] = $1_1 * $1_1;
                                                                     __inlined_func$10$117 : {
                                                                      $0_1 = 0;
                                                                      block519 : {
                                                                       block21 : {
                                                                        if (Math_abs($20_1) >= 320.0) {
                                                                         break block21
                                                                        }
                                                                        if (Math_abs($6_1) >= 320.0) {
                                                                         break block21
                                                                        }
                                                                        $1_1 = ($20_1 + 320.0) * .4;
                                                                        $0_1 = $1_1 >= 0.0;
                                                                        $4_1 = ~~$1_1 >>> 0;
                                                                        block222 : {
                                                                         if ($1_1 < 4294967296.0 & $0_1) {
                                                                          break block222
                                                                         }
                                                                         $4_1 = 0;
                                                                        }
                                                                        $0_1 = $1_1 > 4294967295.0 ? -1 : $0_1 ? $4_1 : 0;
                                                                        $1_1 = ($6_1 + 320.0) * .4;
                                                                        $4_1 = $1_1 >= 0.0;
                                                                        $0_1 = $0_1 + (($1_1 > 4294967295.0 ? -1 : $4_1 ? ($1_1 < 4294967296.0 & $1_1 >= 0.0 ? ~~$1_1 >>> 0 : 0) : 0) << 8) | 0;
                                                                        if ($0_1 >>> 0 > 65535) {
                                                                         break block519
                                                                        }
                                                                        $0_1 = HEAPU8[$0_1 + 1074296 | 0] == 1;
                                                                       }
                                                                       break __inlined_func$10$117;
                                                                      }
                                                                      $1($0_1, 65536, 1048892);
                                                                      wasm2js_trap();
                                                                     }
                                                                     if (!$0_1) {
                                                                      break block4313
                                                                     }
                                                                     if (!($4($20_1, $6_1) < 0.0)) {
                                                                      break block4313
                                                                     }
                                                                     $7_1 = $7_1 + 1139832 | 0;
                                                                     if (HEAPF32[$7_1 + 36 >> 2] <= Math_fround(0.0)) {
                                                                      HEAPF32[$7_1 + 36 >> 2] = HEAPU32[264198]
                                                                     }
                                                                     HEAP8[$11_1 + 517 | 0] = 0;
                                                                     break block4313;
                                                                    }
                                                                    HEAP8[$11_1 + 517 | 0] = 0;
                                                                    break block4313;
                                                                   }
                                                                   $1_1 = $19_1 != $19_1 ? 1.0 : $19_1;
                                                                   $1_1 = $1_1 > 1.0 ? $1_1 : 1.0;
                                                                   $22_1 = $20_1 - $8_1 / $1_1 * 9.0;
                                                                   $1_1 = $6_1 - $12_1 / $1_1 * 9.0;
                                                                   $7_1 = $9($22_1, $1_1);
                                                                   $4_1 = HEAP32[264199];
                                                                   $4_1 = $4_1 << 13 ^ $4_1;
                                                                   $4_1 = $4_1 >>> 17 ^ $4_1;
                                                                   $4_1 = $4_1 << 5 ^ $4_1;
                                                                   HEAP32[264199] = $4_1;
                                                                   $7_1 = ($7_1 & 255) != 1;
                                                                   $1_1 = $7_1 ? $6_1 : $1_1;
                                                                   $23_1 = $1_1;
                                                                   $27_1 = $25_1 & 255;
                                                                   $1_1 = +(($27_1 >>> 0 <= 1 ? 1 : $27_1) >>> 0);
                                                                   $4_1 = $23(1, $7_1 ? $20_1 : $22_1, $23_1, $20_1, $6_1, $1_1 * .35 + 1.75, $1_1 * .2 + .95, -1.15, +($4_1 >>> 8 >>> 0) * 5.9604644775390625e-08 * 40.0, 14);
                                                                   HEAP8[$11_1 + 517 | 0] = $4_1;
                                                                   if ($7_1) {
                                                                    break block4313
                                                                   }
                                                                   if (!$4_1) {
                                                                    break block4313
                                                                   }
                                                                   HEAPF32[Math_imul($4_1, 56) + 1139812 >> 2] = HEAPU32[264198];
                                                                   break block4313;
                                                                  }
                                                                  HEAP8[$11_1 + 517 | 0] = 0;
                                                                  break block4313;
                                                                 }
                                                                 $1($7_1, 176, 1049376);
                                                                 wasm2js_trap();
                                                                }
                                                                HEAP8[$11_1 + 517 | 0] = 0;
                                                                break block26;
                                                               }
                                                               if (!($26_1 - $37 > 9.0)) {
                                                                break block26
                                                               }
                                                               if (!$3_1) {
                                                                break block26
                                                               }
                                                               HEAP32[$11_1 + 280 >> 2] = 0;
                                                               HEAP32[$11_1 + 284 >> 2] = 1072693248;
                                                               HEAPF64[$11_1 + 120 >> 3] = $26_1;
                                                               $1_1 = Math_sqrt($18_1 + ($16_1 + $17 * $17));
                                                               block4617 : {
                                                                if (!($1_1 > 1.0e-09)) {
                                                                 $1_1 = 1.0;
                                                                 $19_1 = 0.0;
                                                                 $22_1 = 0.0;
                                                                 break block4617;
                                                                }
                                                                $22_1 = 1.0 / $1_1;
                                                                $1_1 = $12_1 * $22_1;
                                                                $19_1 = $17 * $22_1;
                                                                $22_1 = $8_1 * $22_1;
                                                               }
                                                               $4_1 = HEAP32[287424];
                                                               if ($4_1 >>> 0 > 63) {
                                                                break block26
                                                               }
                                                               $7_1 = Math_imul($4_1, 80);
                                                               HEAPF64[$7_1 + 1149776 >> 3] = $3_1 >>> 0;
                                                               HEAP32[$7_1 + 1149768 >> 2] = -858993459;
                                                               HEAP32[$7_1 + 1149772 >> 2] = 1072483532;
                                                               HEAPF64[$7_1 + 1149760 >> 3] = $1_1;
                                                               HEAPF64[$7_1 + 1149752 >> 3] = $19_1;
                                                               HEAPF64[$7_1 + 1149744 >> 3] = $22_1;
                                                               HEAPF64[$7_1 + 1149736 >> 3] = $6_1;
                                                               HEAPF64[$7_1 + 1149728 >> 3] = $9_1;
                                                               HEAPF64[$7_1 + 1149720 >> 3] = $20_1;
                                                               HEAP32[$7_1 + 1149712 >> 2] = $13_1;
                                                               HEAP32[$7_1 + 1149708 >> 2] = $24_1;
                                                               HEAP32[$7_1 + 1149704 >> 2] = 7;
                                                               HEAP32[287424] = $4_1 + 1;
                                                               $3_1 = HEAP32[264301] + 1 | 0;
                                                               HEAP32[$7_1 + 1149716 >> 2] = $3_1;
                                                               HEAP32[264301] = $3_1;
                                                               break block26;
                                                              }
                                                              $12_1 = .9;
                                                              $1_1 = .1;
                                                             }
                                                             $1_1 = $121(($21_1 * ($21_1 * $12_1) + $1_1) * -$2_1);
                                                             $17 = $17 * $1_1;
                                                            }
                                                            $8_1 = $8_1 * $1_1;
                                                            $12_1 = $9_1 * $1_1;
                                                           }
                                                           $1_1 = Math_ceil($2_1 * Math_sqrt($8_1 * $8_1 + $17 * $17 + $12_1 * $12_1) / 3.0);
                                                           $1_1 = $1_1 != $1_1 ? 1.0 : $1_1;
                                                           $1_1 = $1_1 > 1.0 ? $1_1 : 1.0;
                                                           $3_1 = $1_1 >= -2147483648.0;
                                                           $36_1 = $5_1 > 1500.0;
                                                           $49 = +(($25_1 & 255) >>> 0);
                                                           $4_1 = 0;
                                                           $32 = $1_1 == $1_1 ? ($1_1 > 2147483647.0 ? 2147483647 : $3_1 ? (Math_abs($1_1) < 2147483648.0 ? ~~$1_1 : -2147483648) : -2147483648) : 0;
                                                           block101 : {
                                                            block4918 : {
                                                             if (($32 | 0) <= 0) {
                                                              break block4918
                                                             }
                                                             $9_1 = $2_1 / +($32 >>> 0);
                                                             if (!($36_1 & ($5_1 > 4.0e4 ^ -1))) {
                                                              $44_1 = $28_1 ? .92 : $31_1 ? .92 : .8;
                                                              $38_1 = $25_1 & 255;
                                                              $39 = $38_1 >>> 0 > 2 & $26_1 < 135.0;
                                                              $50_1 = $49 * .15 + .55;
                                                              $41_1 = $28_1 & $21_1 > .76;
                                                              $40 = $31_1 & $29_1 + -8.0 > $26_1;
                                                              $27_1 = 0;
                                                              $1_1 = $5_1;
                                                              while (1) {
                                                               $6_1 = $9_1 * $12_1 + $6_1;
                                                               HEAPF64[$14_1 + 16 >> 3] = $6_1;
                                                               $2_1 = $9_1 * $17 + $1_1;
                                                               HEAPF64[$14_1 + 8 >> 3] = $2_1;
                                                               $20_1 = $9_1 * $8_1 + $20_1;
                                                               HEAPF64[$14_1 >> 3] = $20_1;
                                                               $25_1 = $2_1 > 4.0e4;
                                                               block5123 : {
                                                                if ($25_1 ^ $2_1 > 1500.0) {
                                                                 break block5123
                                                                }
                                                                $4_1 = HEAP32[1275842];
                                                                if (!$4_1) {
                                                                 break block5123
                                                                }
                                                                $7_1 = 0;
                                                                $3_1 = 1057472;
                                                                block58 : {
                                                                 block57 : {
                                                                  block52 : {
                                                                   while (1) {
                                                                    if (($7_1 | 0) == 192) {
                                                                     break block52
                                                                    }
                                                                    block54 : {
                                                                     block53 : {
                                                                      if (HEAPU8[$7_1 + 1056852 | 0] != 1) {
                                                                       break block53
                                                                      }
                                                                      if ((!(HEAPF64[$3_1 >> 3] > 1.5) | 0) == ($25_1 | 0)) {
                                                                       break block53
                                                                      }
                                                                      if ($15($7_1, $14_1, .4)) {
                                                                       break block54
                                                                      }
                                                                     }
                                                                     $3_1 = $3_1 + 88 | 0;
                                                                     $7_1 = $7_1 + 1 | 0;
                                                                     if (($7_1 | 0) != ($4_1 | 0)) {
                                                                      continue
                                                                     }
                                                                     break block5123;
                                                                    }
                                                                    break;
                                                                   };
                                                                   $26($7_1, $8_1, $12_1);
                                                                   $4_1 = HEAPU8[$11_1 + 516 | 0];
                                                                   $3_1 = $4_1 + 1 | 0;
                                                                   HEAP8[$11_1 + 516 | 0] = $3_1 >>> 0 >= 255 ? 255 : $3_1;
                                                                   $1_1 = Math_sqrt($8_1 * $8_1 + $17 * $17 + $12_1 * $12_1);
                                                                   block56 : {
                                                                    if (!($1_1 > 1.0e-09)) {
                                                                     $1_1 = 1.0;
                                                                     $19_1 = 0.0;
                                                                     $22_1 = 0.0;
                                                                     break block56;
                                                                    }
                                                                    $22_1 = 1.0 / $1_1;
                                                                    $1_1 = $12_1 * $22_1;
                                                                    $19_1 = $17 * $22_1;
                                                                    $22_1 = $8_1 * $22_1;
                                                                   }
                                                                   $25_1 = HEAP32[287424];
                                                                   if ($25_1 >>> 0 < 64) {
                                                                    break block57
                                                                   }
                                                                   break block58;
                                                                  }
                                                                  $1(192, 192, 1048968);
                                                                  wasm2js_trap();
                                                                 }
                                                                 $3_1 = Math_imul($25_1, 80);
                                                                 HEAP32[$3_1 + 1149776 >> 2] = 0;
                                                                 HEAP32[$3_1 + 1149780 >> 2] = 0;
                                                                 HEAPF64[$3_1 + 1149768 >> 3] = $7_1 >>> 0;
                                                                 HEAPF64[$3_1 + 1149760 >> 3] = $1_1;
                                                                 HEAPF64[$3_1 + 1149752 >> 3] = $19_1;
                                                                 HEAPF64[$3_1 + 1149744 >> 3] = $22_1;
                                                                 HEAPF64[$3_1 + 1149736 >> 3] = $6_1;
                                                                 HEAPF64[$3_1 + 1149728 >> 3] = $2_1;
                                                                 HEAPF64[$3_1 + 1149720 >> 3] = $20_1;
                                                                 HEAP32[$3_1 + 1149712 >> 2] = $13_1;
                                                                 HEAP32[$3_1 + 1149708 >> 2] = $24_1;
                                                                 HEAP32[$3_1 + 1149704 >> 2] = 9;
                                                                 HEAP32[287424] = $25_1 + 1;
                                                                 $7_1 = HEAP32[264301] + 1 | 0;
                                                                 HEAP32[$3_1 + 1149716 >> 2] = $7_1;
                                                                 HEAP32[264301] = $7_1;
                                                                }
                                                                $12_1 = $44_1 * $12_1;
                                                                $17 = $44_1 * $17;
                                                                $8_1 = $44_1 * $8_1;
                                                                block61 : {
                                                                 if (HEAPF64[132100] > .3) {
                                                                  if (!$4_1) {
                                                                   HEAP32[264204] = 1202590843;
                                                                   HEAP32[264205] = 1069841121;
                                                                   HEAP32[264202] = 0;
                                                                   HEAP32[264203] = 1075052544;
                                                                   HEAP32[264206] = 1889785610;
                                                                   HEAP32[264207] = 1070008893;
                                                                   HEAP32[264200] = 1202590843;
                                                                   HEAP32[264201] = 1069841121;
                                                                   break block61;
                                                                  }
                                                                  HEAP32[264204] = 1546188227;
                                                                  HEAP32[264205] = 1070973583;
                                                                  HEAP32[264202] = 0;
                                                                  HEAP32[264203] = 1074266112;
                                                                  HEAP32[264206] = 1889785610;
                                                                  HEAP32[264207] = 1070008893;
                                                                  HEAP32[264200] = 1546188227;
                                                                  HEAP32[264201] = 1070973583;
                                                                 }
                                                                 if ($4_1 >>> 0 >= 3) {
                                                                  break block5123
                                                                 }
                                                                }
                                                                if (HEAPF64[$11_1 + 80 >> 3] <= 1.0) {
                                                                 break block5123
                                                                }
                                                                $27($24_1, $13_1, 16.0);
                                                                $1_1 = HEAPF64[$11_1 + 80 >> 3];
                                                                $1_1 = $1_1 != $1_1 ? 1.0 : $1_1;
                                                                HEAPF64[$11_1 + 80 >> 3] = $1_1 > 1.0 ? $1_1 : 1.0;
                                                               }
                                                               block84 : {
                                                                block62 : {
                                                                 if ($5_1 > 4.0e4) {
                                                                  break block62
                                                                 }
                                                                 $19_1 = $7($20_1, $6_1);
                                                                 $7_1 = $9($20_1, $6_1);
                                                                 block63 : {
                                                                  $45 = $8_1 * $8_1;
                                                                  $46_1 = $12_1 * $12_1;
                                                                  $16_1 = Math_sqrt($45 + $46_1);
                                                                  if (!($16_1 > 42.0)) {
                                                                   break block63
                                                                  }
                                                                  if (!($19_1 + -.4 > $2_1)) {
                                                                   break block63
                                                                  }
                                                                  $18_1 = $8_1 / $16_1;
                                                                  $51_1 = $18_1 * 3.0;
                                                                  $23_1 = $12_1 / $16_1;
                                                                  $52_1 = $23_1 * 3.0;
                                                                  if (!($19_1 - $7($20_1 - $51_1, $6_1 - $52_1) > 2.2 | $19_1 - $2_1 > 3.0)) {
                                                                   break block63
                                                                  }
                                                                  block6921 : {
                                                                   block71 : {
                                                                    block70 : {
                                                                     block6822 : {
                                                                      block66 : {
                                                                       $37 = $31_1 ? 560.0 : $16_1 * .62;
                                                                       if ($37 >= 3.0) {
                                                                        $1_1 = 3.0;
                                                                        while (1) {
                                                                         $42_1 = $20_1 + $18_1 * $1_1;
                                                                         $43_1 = $6_1 + $23_1 * $1_1;
                                                                         $53_1 = $7($42_1, $43_1);
                                                                         $22_1 = $1_1 * .12;
                                                                         $22_1 = $22_1 != $22_1 ? 14.0 : $22_1;
                                                                         if ($53_1 + .7 < $2_1 + (($22_1 < 14.0 ? $22_1 : 14.0) + 1.0)) {
                                                                          break block66
                                                                         }
                                                                         $1_1 = $1_1 + 3.0;
                                                                         if ($37 >= $1_1) {
                                                                          continue
                                                                         }
                                                                         break;
                                                                        };
                                                                       }
                                                                       if ($31_1) {
                                                                        break block63
                                                                       }
                                                                       $5_1 = $2_1 + .1;
                                                                       block67 : {
                                                                        if (!($7($20_1, $6_1) > $5_1)) {
                                                                         break block67
                                                                        }
                                                                        $1_1 = $18_1 * .6;
                                                                        $20_1 = $20_1 - $1_1;
                                                                        $9_1 = $23_1 * .6;
                                                                        $6_1 = $6_1 - $9_1;
                                                                        if (!($7($20_1, $6_1) > $5_1)) {
                                                                         break block67
                                                                        }
                                                                        $20_1 = $20_1 - $1_1;
                                                                        $6_1 = $6_1 - $9_1;
                                                                        if (!($7($20_1, $6_1) > $5_1)) {
                                                                         break block67
                                                                        }
                                                                        $20_1 = $20_1 - $1_1;
                                                                        $6_1 = $6_1 - $9_1;
                                                                        if (!($7($20_1, $6_1) > $5_1)) {
                                                                         break block67
                                                                        }
                                                                        $20_1 = $20_1 - $1_1;
                                                                        $6_1 = $6_1 - $9_1;
                                                                        if (!($7($20_1, $6_1) > $5_1)) {
                                                                         break block67
                                                                        }
                                                                        $20_1 = $20_1 - $1_1;
                                                                        $6_1 = $6_1 - $9_1;
                                                                        if (!($7($20_1, $6_1) > $5_1)) {
                                                                         break block67
                                                                        }
                                                                        $20_1 = $20_1 - $1_1;
                                                                        $6_1 = $6_1 - $9_1;
                                                                        if (!($7($20_1, $6_1) > $5_1)) {
                                                                         break block67
                                                                        }
                                                                        $20_1 = $20_1 - $1_1;
                                                                        $6_1 = $6_1 - $9_1;
                                                                        if (!($7($20_1, $6_1) > $5_1)) {
                                                                         break block67
                                                                        }
                                                                        $20_1 = $20_1 - $1_1;
                                                                        $6_1 = $6_1 - $9_1;
                                                                        if (!($7($20_1, $6_1) > $5_1)) {
                                                                         break block67
                                                                        }
                                                                        $20_1 = $20_1 - $1_1;
                                                                        $6_1 = $6_1 - $9_1;
                                                                        if (!($7($20_1, $6_1) > $5_1)) {
                                                                         break block67
                                                                        }
                                                                        $6_1 = $6_1 - $9_1;
                                                                        $20_1 = $20_1 - $1_1;
                                                                       }
                                                                       HEAPF64[$11_1 + 16 >> 3] = $6_1;
                                                                       HEAPF64[$11_1 + 8 >> 3] = $2_1;
                                                                       HEAPF64[$11_1 >> 3] = $20_1;
                                                                       $0_1 = $15_1;
                                                                       HEAP32[$0_1 >> 2] = 0;
                                                                       HEAP32[$0_1 + 4 >> 2] = 0;
                                                                       HEAP32[$0_1 + 8 >> 2] = 0;
                                                                       HEAP32[$0_1 + 12 >> 2] = 0;
                                                                       HEAP32[$0_1 + 16 >> 2] = 0;
                                                                       HEAP32[$0_1 + 20 >> 2] = 0;
                                                                       HEAP8[$11_1 + 492 | 0] = 4;
                                                                       HEAP32[$11_1 + 72 >> 2] = 0;
                                                                       HEAP32[$11_1 + 76 >> 2] = -1074790400;
                                                                       HEAP32[$11_1 + 64 >> 2] = 0;
                                                                       HEAP32[$11_1 + 68 >> 2] = 0;
                                                                       HEAP8[$11_1 + 515 | 0] = 0;
                                                                       HEAP8[$11_1 + 506 | 0] = 0;
                                                                       HEAPF64[$11_1 + 168 >> 3] = $23_1;
                                                                       HEAP32[$11_1 + 160 >> 2] = 0;
                                                                       HEAP32[$11_1 + 164 >> 2] = 0;
                                                                       HEAPF64[$11_1 + 152 >> 3] = $18_1;
                                                                       $7_1 = HEAPU8[$11_1 + 493 | 0];
                                                                       $5_1 = +(($7_1 >>> 0 <= 1 ? 1 : $7_1) >>> 0);
                                                                       HEAPF64[$11_1 + 232 >> 3] = $5_1 * 5.0 + 30.0;
                                                                       $3_1 = HEAP32[287424];
                                                                       if ($3_1 >>> 0 < 64) {
                                                                        break block6822
                                                                       }
                                                                       break block6921;
                                                                      }
                                                                      $1_1 = $53_1 + .9;
                                                                      $1_1 = $1_1 != $1_1 ? $2_1 : $1_1;
                                                                      $22_1 = $2_1 != $2_1 ? $1_1 : $2_1;
                                                                      $37 = $20_1 - $18_1 * 4.0;
                                                                      $18_1 = +HEAPU8[$11_1 + 493 | 0] * .9 + 4.2;
                                                                      $22_1 = $1_1 > $22_1 ? $1_1 : $22_1;
                                                                      $1_1 = $16_1 != $16_1 ? 60.0 : $16_1;
                                                                      if (!$23(2, $37, $6_1 - $23_1 * 4.0, $51_1 + $42_1, $52_1 + $43_1, $18_1, $22_1 + -1.0, $2_1 + -1.0, 60.0 / ($1_1 > 60.0 ? $1_1 : 60.0), 2)) {
                                                                       break block63
                                                                      }
                                                                      HEAPF64[$11_1 + 456 >> 3] = $43_1;
                                                                      HEAPF64[$11_1 + 448 >> 3] = $22_1;
                                                                      HEAPF64[$11_1 + 440 >> 3] = $42_1;
                                                                      HEAPF64[$11_1 + 432 >> 3] = $6_1;
                                                                      HEAPF64[$11_1 + 424 >> 3] = $2_1;
                                                                      HEAPF64[$11_1 + 416 >> 3] = $20_1;
                                                                      HEAPF64[$11_1 + 16 >> 3] = $6_1;
                                                                      HEAPF64[$11_1 >> 3] = $20_1;
                                                                      HEAPF64[$11_1 + 8 >> 3] = $2_1;
                                                                      $7_1 = HEAPU8[$11_1 + 516 | 0] + 1 | 0;
                                                                      HEAP8[$11_1 + 516 | 0] = $7_1 >>> 0 >= 255 ? 255 : $7_1;
                                                                      $1_1 = $43_1 - $6_1;
                                                                      $9_1 = $42_1 - $20_1;
                                                                      $12_1 = $22_1 - $2_1;
                                                                      $5_1 = Math_sqrt($1_1 * $1_1 + ($9_1 * $9_1 + $12_1 * $12_1));
                                                                      HEAPF64[$11_1 + 472 >> 3] = $5_1;
                                                                      HEAPF64[$11_1 + 464 >> 3] = $5_1;
                                                                      $5_1 = HEAPF64[$11_1 + 64 >> 3] + $5_1 * -.1;
                                                                      $5_1 = $5_1 != $5_1 ? 4.0 : $5_1;
                                                                      HEAPF64[$11_1 + 64 >> 3] = $5_1 > 4.0 ? $5_1 : 4.0;
                                                                      $3_1 = HEAP32[287424];
                                                                      if ($3_1 >>> 0 < 64) {
                                                                       break block70
                                                                      }
                                                                      break block71;
                                                                     }
                                                                     $7_1 = Math_imul($3_1, 80);
                                                                     HEAP32[$7_1 + 1149768 >> 2] = 0;
                                                                     HEAP32[$7_1 + 1149772 >> 2] = 0;
                                                                     HEAPF64[$7_1 + 1149760 >> 3] = $23_1;
                                                                     HEAP32[$7_1 + 1149752 >> 2] = 0;
                                                                     HEAP32[$7_1 + 1149756 >> 2] = 0;
                                                                     HEAPF64[$7_1 + 1149744 >> 3] = $18_1;
                                                                     HEAPF64[$7_1 + 1149736 >> 3] = $6_1;
                                                                     HEAPF64[$7_1 + 1149728 >> 3] = $2_1;
                                                                     HEAPF64[$7_1 + 1149720 >> 3] = $20_1;
                                                                     HEAP32[$7_1 + 1149712 >> 2] = $13_1;
                                                                     HEAP32[$7_1 + 1149708 >> 2] = $24_1;
                                                                     HEAP32[$7_1 + 1149704 >> 2] = 43;
                                                                     HEAP32[287424] = $3_1 + 1;
                                                                     $3_1 = HEAP32[264301] + 1 | 0;
                                                                     HEAP32[$7_1 + 1149716 >> 2] = $3_1;
                                                                     HEAP32[264301] = $3_1;
                                                                     HEAPF64[$7_1 + 1149776 >> 3] = $16_1 / 260.0 + ($5_1 * .3 + .8);
                                                                     break block6921;
                                                                    }
                                                                    $7_1 = Math_imul($3_1, 80);
                                                                    HEAPF64[$7_1 + 1149776 >> 3] = $18_1;
                                                                    HEAP32[$7_1 + 1149768 >> 2] = 0;
                                                                    HEAP32[$7_1 + 1149772 >> 2] = 1072693248;
                                                                    HEAPF64[$7_1 + 1149760 >> 3] = $1_1;
                                                                    HEAPF64[$7_1 + 1149752 >> 3] = $12_1;
                                                                    HEAPF64[$7_1 + 1149744 >> 3] = $9_1;
                                                                    HEAPF64[$7_1 + 1149736 >> 3] = $6_1;
                                                                    HEAPF64[$7_1 + 1149728 >> 3] = $2_1;
                                                                    HEAPF64[$7_1 + 1149720 >> 3] = $20_1;
                                                                    HEAP32[$7_1 + 1149712 >> 2] = $13_1;
                                                                    HEAP32[$7_1 + 1149708 >> 2] = $24_1;
                                                                    HEAP32[$7_1 + 1149704 >> 2] = 43;
                                                                    HEAP32[287424] = $3_1 + 1;
                                                                    $3_1 = HEAP32[264301] + 1 | 0;
                                                                    HEAP32[$7_1 + 1149716 >> 2] = $3_1;
                                                                    HEAP32[264301] = $3_1;
                                                                   }
                                                                   if (HEAPF64[132100] > .3) {
                                                                    HEAP32[264204] = -1717986918;
                                                                    HEAP32[264205] = 1069128089;
                                                                    HEAP32[264202] = 0;
                                                                    HEAP32[264203] = 1075314688;
                                                                    HEAP32[264206] = 1889785610;
                                                                    HEAP32[264207] = 1070008893;
                                                                    HEAP32[264200] = -1717986918;
                                                                    HEAP32[264201] = 1069128089;
                                                                   }
                                                                   if (HEAPF64[$11_1 + 80 >> 3] <= 1.0) {
                                                                    break block8
                                                                   }
                                                                   $27($24_1, $13_1, 26.0);
                                                                   $6_1 = HEAPF64[$11_1 + 80 >> 3];
                                                                   $6_1 = $6_1 != $6_1 ? 1.0 : $6_1;
                                                                   HEAPF64[$11_1 + 80 >> 3] = $6_1 > 1.0 ? $6_1 : 1.0;
                                                                   break block8;
                                                                  }
                                                                  block7824 : {
                                                                   block7425 : {
                                                                    $7_1 = HEAP32[287422];
                                                                    block7326 : {
                                                                     if ($7_1 - 174 >>> 0 < 4294967120) {
                                                                      break block7326
                                                                     }
                                                                     $12_1 = $23_1 * 1.5 + $6_1;
                                                                     $1_1 = Math_abs($12_1);
                                                                     $8_1 = $18_1 * 1.5 + $20_1;
                                                                     $9_1 = Math_abs($8_1);
                                                                     $9_1 = $9_1 != $9_1 ? $1_1 : $9_1;
                                                                     $1_1 = $1_1 != $1_1 ? $9_1 : $1_1;
                                                                     if (($1_1 < $9_1 ? $9_1 : $1_1) > 505.0) {
                                                                      break block7326
                                                                     }
                                                                     if ($7_1 >>> 0 > 175) {
                                                                      break block7425
                                                                     }
                                                                     $7_1 = Math_imul($7_1, 56);
                                                                     $30_1 = Math_fround($8_1);
                                                                     HEAPF32[$7_1 + 1139832 >> 2] = $30_1;
                                                                     HEAP32[$7_1 + 1139884 >> 2] = 0;
                                                                     $33_1 = Math_fround($12_1);
                                                                     HEAPF32[$7_1 + 1139876 >> 2] = $33_1;
                                                                     HEAPF32[$7_1 + 1139872 >> 2] = $30_1;
                                                                     HEAP32[$7_1 + 1139868 >> 2] = 0;
                                                                     HEAP32[$7_1 + 1139860 >> 2] = 1084227584;
                                                                     HEAPF32[$7_1 + 1139856 >> 2] = $2_1 + -.6;
                                                                     HEAP32[$7_1 + 1139852 >> 2] = 0;
                                                                     $1_1 = $5_1 * .7 + 3.0;
                                                                     HEAPF32[$7_1 + 1139848 >> 2] = $1_1;
                                                                     HEAPF32[$7_1 + 1139844 >> 2] = $23_1;
                                                                     HEAPF32[$7_1 + 1139840 >> 2] = $18_1;
                                                                     HEAPF32[$7_1 + 1139836 >> 2] = $33_1;
                                                                     HEAPF32[$7_1 + 1139864 >> 2] = HEAPU32[264198];
                                                                     HEAP32[287422] = HEAP32[287422] + 1;
                                                                     $1_1 = $1_1 + 44.0 + .5;
                                                                     HEAPF32[$7_1 + 1139880 >> 2] = $1_1 * $1_1;
                                                                    }
                                                                    $1_1 = $6_1 - $23_1 * 9.0;
                                                                    $6_1 = Math_abs($1_1);
                                                                    $9_1 = $20_1 - $18_1 * 9.0;
                                                                    $20_1 = Math_abs($9_1);
                                                                    $20_1 = $20_1 != $20_1 ? $6_1 : $20_1;
                                                                    $6_1 = $6_1 != $6_1 ? $20_1 : $6_1;
                                                                    $20_1 = $6_1 < $20_1 ? $20_1 : $6_1;
                                                                    block76 : {
                                                                     if (!($20_1 < 1150.0)) {
                                                                      $6_1 = $0(1154824, 65536, 256, 14.0e3, $9_1, $1_1);
                                                                      break block76;
                                                                     }
                                                                     $6_1 = $0(1416968, 921600, 960, 1200.0, $9_1, $1_1);
                                                                    }
                                                                    block77 : {
                                                                     if (!(Math_abs($6_1 - $2_1) < 12.0)) {
                                                                      break block77
                                                                     }
                                                                     if ($20_1 > 505.0) {
                                                                      break block77
                                                                     }
                                                                     $7_1 = HEAP32[287422];
                                                                     if ($7_1 - 164 >>> 0 < 4294967120) {
                                                                      break block77
                                                                     }
                                                                     if ($7_1 >>> 0 > 175) {
                                                                      break block7824
                                                                     }
                                                                     $7_1 = Math_imul($7_1, 56);
                                                                     $30_1 = Math_fround($9_1);
                                                                     HEAPF32[$7_1 + 1139832 >> 2] = $30_1;
                                                                     HEAP32[$7_1 + 1139884 >> 2] = 0;
                                                                     $33_1 = Math_fround($1_1);
                                                                     HEAPF32[$7_1 + 1139876 >> 2] = $33_1;
                                                                     HEAPF32[$7_1 + 1139872 >> 2] = $30_1;
                                                                     HEAP32[$7_1 + 1139868 >> 2] = 0;
                                                                     HEAP32[$7_1 + 1139856 >> 2] = 0;
                                                                     HEAP32[$7_1 + 1139860 >> 2] = 1082130432;
                                                                     HEAPF32[$7_1 + 1139852 >> 2] = $5_1 * .4 + 2.0;
                                                                     $6_1 = $5_1 + $5_1 + 11.0;
                                                                     HEAPF32[$7_1 + 1139848 >> 2] = $6_1;
                                                                     HEAP32[$7_1 + 1139840 >> 2] = 0;
                                                                     HEAP32[$7_1 + 1139844 >> 2] = 0;
                                                                     HEAPF32[$7_1 + 1139836 >> 2] = $33_1;
                                                                     HEAPF32[$7_1 + 1139864 >> 2] = HEAPU32[264198];
                                                                     $6_1 = $6_1 + .5;
                                                                     HEAPF32[$7_1 + 1139880 >> 2] = $6_1 * $6_1;
                                                                     HEAP32[287422] = HEAP32[287422] + 1;
                                                                    }
                                                                    HEAP32[264204] = -1717986918;
                                                                    HEAP32[264205] = 1068079513;
                                                                    HEAP32[264202] = 0;
                                                                    HEAP32[264203] = 1076232192;
                                                                    HEAP32[264206] = 1889785610;
                                                                    HEAP32[264207] = 1070008893;
                                                                    HEAP32[264200] = -1717986918;
                                                                    HEAP32[264201] = 1068079513;
                                                                    if (HEAPF64[$11_1 + 80 >> 3] <= 1.0) {
                                                                     break block8
                                                                    }
                                                                    $27($24_1, $13_1, 34.0);
                                                                    $6_1 = HEAPF64[$11_1 + 80 >> 3];
                                                                    $6_1 = $6_1 != $6_1 ? 1.0 : $6_1;
                                                                    HEAPF64[$11_1 + 80 >> 3] = $6_1 > 1.0 ? $6_1 : 1.0;
                                                                    break block8;
                                                                   }
                                                                   $1($7_1, 176, 1048984);
                                                                   wasm2js_trap();
                                                                  }
                                                                  $1($7_1, 176, 1048984);
                                                                  wasm2js_trap();
                                                                 }
                                                                 block99 : {
                                                                  block100 : {
                                                                   block98 : {
                                                                    block86 : {
                                                                     block82 : {
                                                                      block81 : {
                                                                       block83 : {
                                                                        $1_1 = $19_1 + .35;
                                                                        if (!($26_1 < 8.0 & $1_1 > $2_1)) {
                                                                         $7_1 = $7_1 & 255;
                                                                         $3_1 = $1_1 > $2_1;
                                                                         if ($3_1 & $40) {
                                                                          break block81
                                                                         }
                                                                         if ($7_1) {
                                                                          break block82
                                                                         }
                                                                         if ($3_1 & $41_1) {
                                                                          break block83
                                                                         }
                                                                         break block82;
                                                                        }
                                                                        $2_1 = $17 != $17 ? 5.0 : $17;
                                                                        $17 = $2_1 > 5.0 ? $2_1 : 5.0;
                                                                        break block84;
                                                                       }
                                                                       if (!(HEAPU8[$11_1 + 496 | 0] | $16_1 < 84.0)) {
                                                                        break block82
                                                                       }
                                                                       $1_1 = $19_1 + .1;
                                                                       break block86;
                                                                      }
                                                                      block8727 : {
                                                                       if (!($26_1 - HEAPF64[$11_1 + 120 >> 3] > 9.0)) {
                                                                        break block8727
                                                                       }
                                                                       HEAPF64[$11_1 + 120 >> 3] = $26_1;
                                                                       block9028 : {
                                                                        if (!$7_1) {
                                                                         $16_1 = 1.0;
                                                                         $23_1 = 0.0;
                                                                         $2_1 = 0.0;
                                                                         $22_1 = 0.0;
                                                                         $18_1 = 1.0;
                                                                         $37 = Math_sqrt($45 + $17 * $17 + $46_1);
                                                                         if ($37 > 1.0e-09) {
                                                                          $2_1 = 1.0 / $37;
                                                                          $18_1 = $12_1 * $2_1;
                                                                          $22_1 = $17 * $2_1;
                                                                          $2_1 = $8_1 * $2_1;
                                                                         }
                                                                         $4_1 = HEAP32[287424];
                                                                         $25_1 = 5;
                                                                         if ($4_1 >>> 0 < 64) {
                                                                          break block9028
                                                                         }
                                                                         break block8727;
                                                                        }
                                                                        HEAP32[$11_1 + 280 >> 2] = 0;
                                                                        HEAP32[$11_1 + 284 >> 2] = 1072693248;
                                                                        $2_1 = Math_sqrt($45 + $17 * $17 + $46_1);
                                                                        block92 : {
                                                                         if (!($2_1 > 1.0e-09)) {
                                                                          $18_1 = 1.0;
                                                                          $22_1 = 0.0;
                                                                          $2_1 = 0.0;
                                                                          break block92;
                                                                         }
                                                                         $2_1 = 1.0 / $2_1;
                                                                         $18_1 = $12_1 * $2_1;
                                                                         $22_1 = $17 * $2_1;
                                                                         $2_1 = $8_1 * $2_1;
                                                                        }
                                                                        $4_1 = HEAP32[287424];
                                                                        if ($4_1 >>> 0 > 63) {
                                                                         break block8727
                                                                        }
                                                                        $17 = $16_1 / 130.0;
                                                                        $17 = $17 != $17 ? .8 : $17;
                                                                        $16_1 = Math_min($17 > .8 ? $17 : .8, 3.0);
                                                                        $23_1 = +($7_1 >>> 0);
                                                                        $25_1 = 7;
                                                                       }
                                                                       $3_1 = Math_imul($4_1, 80);
                                                                       HEAPF64[$3_1 + 1149776 >> 3] = $23_1;
                                                                       HEAPF64[$3_1 + 1149768 >> 3] = $16_1;
                                                                       HEAPF64[$3_1 + 1149760 >> 3] = $18_1;
                                                                       HEAPF64[$3_1 + 1149752 >> 3] = $22_1;
                                                                       HEAPF64[$3_1 + 1149744 >> 3] = $2_1;
                                                                       HEAPF64[$3_1 + 1149736 >> 3] = $6_1;
                                                                       HEAPF64[$3_1 + 1149728 >> 3] = $19_1;
                                                                       HEAPF64[$3_1 + 1149720 >> 3] = $20_1;
                                                                       HEAP32[$3_1 + 1149712 >> 2] = $13_1;
                                                                       HEAP32[$3_1 + 1149708 >> 2] = $24_1;
                                                                       HEAP32[$3_1 + 1149704 >> 2] = $25_1;
                                                                       HEAP32[287424] = $4_1 + 1;
                                                                       $4_1 = HEAP32[264301] + 1 | 0;
                                                                       HEAP32[$3_1 + 1149716 >> 2] = $4_1;
                                                                       HEAP32[264301] = $4_1;
                                                                      }
                                                                      $17 = 26.0;
                                                                      $2_1 = $7($20_1 + $8_1 * .22, $6_1 + $12_1 * .22);
                                                                      if (($7_1 | 0) == 2) {
                                                                       break block84
                                                                      }
                                                                      $2_1 = $2_1 != $2_1 ? -120.0 : $2_1;
                                                                      $2_1 = ($2_1 > -120.0 ? $2_1 : -120.0) - $19_1;
                                                                      $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                                                      $2_1 = ($2_1 > 0.0 ? $2_1 : 0.0) / .22 * 1.05 + 9.0;
                                                                      $2_1 = $2_1 != $2_1 ? 62.0 : $2_1;
                                                                      $17 = $2_1 < 62.0 ? $2_1 : 62.0;
                                                                      break block84;
                                                                     }
                                                                     if (!$3_1) {
                                                                      break block62
                                                                     }
                                                                     block93 : {
                                                                      if ($38_1 >>> 0 < 3) {
                                                                       break block93
                                                                      }
                                                                      if (($7_1 | 0) != 2) {
                                                                       break block93
                                                                      }
                                                                      if (!($16_1 > 60.0)) {
                                                                       break block93
                                                                      }
                                                                      $3_1 = HEAPU8[$11_1 + 496 | 0];
                                                                      if ($3_1 >>> 0 > 13) {
                                                                       break block93
                                                                      }
                                                                      $7_1 = $3_1 >>> 0 <= 10 ? 10 : $3_1;
                                                                      HEAP8[$11_1 + 496 | 0] = $7_1 + 1;
                                                                      HEAP32[$14_1 + 24 >> 2] = 0;
                                                                      HEAP32[$14_1 + 28 >> 2] = 1076363264;
                                                                      HEAP32[$14_1 + 16 >> 2] = 0;
                                                                      HEAP32[$14_1 + 20 >> 2] = 1077018624;
                                                                      HEAP32[$14_1 + 8 >> 2] = 0;
                                                                      HEAP32[$14_1 + 12 >> 2] = 1077411840;
                                                                      HEAP32[$14_1 >> 2] = 0;
                                                                      HEAP32[$14_1 + 4 >> 2] = 1077805056;
                                                                      $17 = HEAPF64[(($7_1 << 3) + $14_1 | 0) - 80 >> 3];
                                                                      HEAP32[$11_1 + 280 >> 2] = 0;
                                                                      HEAP32[$11_1 + 284 >> 2] = 1072693248;
                                                                      $12_1 = $12_1 * .7;
                                                                      $8_1 = $8_1 * .7;
                                                                      $2_1 = Math_sqrt($12_1 * $12_1 + ($8_1 * $8_1 + $17 * $17));
                                                                      block9529 : {
                                                                       if (!($2_1 > 1.0e-09)) {
                                                                        $2_1 = 1.0;
                                                                        $18_1 = 0.0;
                                                                        $22_1 = 0.0;
                                                                        break block9529;
                                                                       }
                                                                       $22_1 = 1.0 / $2_1;
                                                                       $2_1 = $12_1 * $22_1;
                                                                       $18_1 = $17 * $22_1;
                                                                       $22_1 = $8_1 * $22_1;
                                                                      }
                                                                      $3_1 = HEAP32[287424];
                                                                      if ($3_1 >>> 0 > 63) {
                                                                       break block84
                                                                      }
                                                                      $7_1 = Math_imul($3_1, 80);
                                                                      HEAP32[$7_1 + 1149776 >> 2] = 0;
                                                                      HEAP32[$7_1 + 1149780 >> 2] = 1073741824;
                                                                      HEAPF64[$7_1 + 1149760 >> 3] = $2_1;
                                                                      HEAPF64[$7_1 + 1149752 >> 3] = $18_1;
                                                                      HEAPF64[$7_1 + 1149744 >> 3] = $22_1;
                                                                      HEAPF64[$7_1 + 1149736 >> 3] = $6_1;
                                                                      HEAPF64[$7_1 + 1149728 >> 3] = $19_1;
                                                                      HEAPF64[$7_1 + 1149720 >> 3] = $20_1;
                                                                      HEAP32[$7_1 + 1149712 >> 2] = $13_1;
                                                                      HEAP32[$7_1 + 1149708 >> 2] = $24_1;
                                                                      HEAP32[$7_1 + 1149704 >> 2] = 7;
                                                                      HEAP32[287424] = $3_1 + 1;
                                                                      $3_1 = HEAP32[264301] + 1 | 0;
                                                                      HEAP32[$7_1 + 1149716 >> 2] = $3_1;
                                                                      HEAP32[264301] = $3_1;
                                                                      $2_1 = $16_1 / 130.0;
                                                                      $2_1 = $2_1 != $2_1 ? .8 : $2_1;
                                                                      HEAPF64[$7_1 + 1149768 >> 3] = Math_min($2_1 > .8 ? $2_1 : .8, 3.0);
                                                                      break block84;
                                                                     }
                                                                     if (!($7_1 ? $16_1 > 34.0 : 0)) {
                                                                      $17 = 0.0;
                                                                      $4_1 = 1;
                                                                      if (!$7_1) {
                                                                       break block98
                                                                      }
                                                                      break block99;
                                                                     }
                                                                     $3_1 = HEAPU8[$11_1 + 496 | 0];
                                                                     if ($3_1 >>> 0 < 9) {
                                                                      break block100
                                                                     }
                                                                    }
                                                                    $8_1 = 0.0;
                                                                    $4_1 = 1;
                                                                    $17 = 0.0;
                                                                    $12_1 = 0.0;
                                                                    break block101;
                                                                   }
                                                                   block10630 : {
                                                                    block10531 : {
                                                                     block104 : {
                                                                      block103 : {
                                                                       $7_1 = $16_1 > 40.0;
                                                                       if (!($7_1 & $39)) {
                                                                        if (!$7_1) {
                                                                         break block99
                                                                        }
                                                                        $7_1 = HEAPU8[$11_1 + 496 | 0];
                                                                        if ($7_1 >>> 0 > 5) {
                                                                         break block99
                                                                        }
                                                                        HEAP8[$11_1 + 496 | 0] = $7_1 + 1;
                                                                        $12_1 = $12_1 * .8;
                                                                        $8_1 = $8_1 * .8;
                                                                        $2_1 = $16_1 * .06;
                                                                        $2_1 = $2_1 != $2_1 ? 11.0 : $2_1;
                                                                        $17 = $2_1 < 11.0 ? $2_1 : 11.0;
                                                                        $2_1 = Math_sqrt($12_1 * $12_1 + ($8_1 * $8_1 + $17 * $17));
                                                                        if ($2_1 > 1.0e-09) {
                                                                         break block103
                                                                        }
                                                                        $2_1 = 1.0;
                                                                        $16_1 = 0.0;
                                                                        $22_1 = 0.0;
                                                                        break block104;
                                                                       }
                                                                       $2_1 = $16_1 * .8;
                                                                       $17 = $7($20_1 + $8_1 * .22, $6_1 + $12_1 * .22) - $19_1;
                                                                       $17 = $17 != $17 ? 0.0 : $17;
                                                                       $17 = ($17 > 0.0 ? $17 : 0.0) / .22 * 1.1 + 12.0;
                                                                       $17 = $17 != $17 ? $2_1 : $17;
                                                                       $2_1 = $2_1 != $2_1 ? $17 : $2_1;
                                                                       $17 = $2_1 > $17 ? $17 : $2_1;
                                                                       $12_1 = $12_1 * .95;
                                                                       $8_1 = $8_1 * .95;
                                                                       if (!($26_1 - HEAPF64[$11_1 + 120 >> 3] > 9.0)) {
                                                                        break block84
                                                                       }
                                                                       HEAPF64[$11_1 + 120 >> 3] = $26_1;
                                                                       $2_1 = Math_sqrt($12_1 * $12_1 + ($8_1 * $8_1 + $17 * $17));
                                                                       if ($2_1 > 1.0e-09) {
                                                                        break block10531
                                                                       }
                                                                       $2_1 = 1.0;
                                                                       $16_1 = 0.0;
                                                                       $22_1 = 0.0;
                                                                       break block10630;
                                                                      }
                                                                      $22_1 = 1.0 / $2_1;
                                                                      $2_1 = $12_1 * $22_1;
                                                                      $16_1 = $17 * $22_1;
                                                                      $22_1 = $8_1 * $22_1;
                                                                     }
                                                                     $3_1 = HEAP32[287424];
                                                                     if ($3_1 >>> 0 > 63) {
                                                                      break block84
                                                                     }
                                                                     $7_1 = Math_imul($3_1, 80);
                                                                     HEAP32[$7_1 + 1149776 >> 2] = 0;
                                                                     HEAP32[$7_1 + 1149780 >> 2] = 0;
                                                                     HEAPF64[$7_1 + 1149768 >> 3] = $50_1;
                                                                     HEAPF64[$7_1 + 1149760 >> 3] = $2_1;
                                                                     HEAPF64[$7_1 + 1149752 >> 3] = $16_1;
                                                                     HEAPF64[$7_1 + 1149744 >> 3] = $22_1;
                                                                     HEAPF64[$7_1 + 1149736 >> 3] = $6_1;
                                                                     HEAPF64[$7_1 + 1149728 >> 3] = $19_1;
                                                                     HEAPF64[$7_1 + 1149720 >> 3] = $20_1;
                                                                     HEAP32[$7_1 + 1149712 >> 2] = $13_1;
                                                                     HEAP32[$7_1 + 1149708 >> 2] = $24_1;
                                                                     HEAP32[$7_1 + 1149704 >> 2] = 5;
                                                                     HEAP32[287424] = $3_1 + 1;
                                                                     $3_1 = HEAP32[264301] + 1 | 0;
                                                                     HEAP32[$7_1 + 1149716 >> 2] = $3_1;
                                                                     HEAP32[264301] = $3_1;
                                                                     break block84;
                                                                    }
                                                                    $22_1 = 1.0 / $2_1;
                                                                    $2_1 = $12_1 * $22_1;
                                                                    $16_1 = $17 * $22_1;
                                                                    $22_1 = $8_1 * $22_1;
                                                                   }
                                                                   $3_1 = HEAP32[287424];
                                                                   if ($3_1 >>> 0 > 63) {
                                                                    break block84
                                                                   }
                                                                   $7_1 = Math_imul($3_1, 80);
                                                                   HEAP32[$7_1 + 1149776 >> 2] = 0;
                                                                   HEAP32[$7_1 + 1149780 >> 2] = 0;
                                                                   HEAPF64[$7_1 + 1149768 >> 3] = $50_1;
                                                                   HEAPF64[$7_1 + 1149760 >> 3] = $2_1;
                                                                   HEAPF64[$7_1 + 1149752 >> 3] = $16_1;
                                                                   HEAPF64[$7_1 + 1149744 >> 3] = $22_1;
                                                                   HEAPF64[$7_1 + 1149736 >> 3] = $6_1;
                                                                   HEAPF64[$7_1 + 1149728 >> 3] = $19_1;
                                                                   HEAPF64[$7_1 + 1149720 >> 3] = $20_1;
                                                                   HEAP32[$7_1 + 1149712 >> 2] = $13_1;
                                                                   HEAP32[$7_1 + 1149708 >> 2] = $24_1;
                                                                   HEAP32[$7_1 + 1149704 >> 2] = 5;
                                                                   HEAP32[287424] = $3_1 + 1;
                                                                   $3_1 = HEAP32[264301] + 1 | 0;
                                                                   HEAP32[$7_1 + 1149716 >> 2] = $3_1;
                                                                   HEAP32[264301] = $3_1;
                                                                   break block84;
                                                                  }
                                                                  HEAP32[$11_1 + 280 >> 2] = 0;
                                                                  HEAP32[$11_1 + 284 >> 2] = 1072693248;
                                                                  HEAP8[$11_1 + 496 | 0] = $3_1 + 1;
                                                                  $12_1 = $12_1 * .86;
                                                                  $8_1 = $8_1 * .86;
                                                                  $2_1 = $16_1 * .085;
                                                                  $2_1 = $2_1 != $2_1 ? 15.0 : $2_1;
                                                                  $17 = $2_1 < 15.0 ? $2_1 : 15.0;
                                                                  $2_1 = Math_sqrt($12_1 * $12_1 + ($8_1 * $8_1 + $17 * $17));
                                                                  block108 : {
                                                                   if (!($2_1 > 1.0e-09)) {
                                                                    $2_1 = 1.0;
                                                                    $18_1 = 0.0;
                                                                    $22_1 = 0.0;
                                                                    break block108;
                                                                   }
                                                                   $22_1 = 1.0 / $2_1;
                                                                   $2_1 = $12_1 * $22_1;
                                                                   $18_1 = $17 * $22_1;
                                                                   $22_1 = $8_1 * $22_1;
                                                                  }
                                                                  $4_1 = HEAP32[287424];
                                                                  if ($4_1 >>> 0 > 63) {
                                                                   break block84
                                                                  }
                                                                  $3_1 = Math_imul($4_1, 80);
                                                                  HEAPF64[$3_1 + 1149776 >> 3] = $7_1 >>> 0;
                                                                  HEAPF64[$3_1 + 1149760 >> 3] = $2_1;
                                                                  HEAPF64[$3_1 + 1149752 >> 3] = $18_1;
                                                                  HEAPF64[$3_1 + 1149744 >> 3] = $22_1;
                                                                  HEAPF64[$3_1 + 1149736 >> 3] = $6_1;
                                                                  HEAPF64[$3_1 + 1149728 >> 3] = $19_1;
                                                                  HEAPF64[$3_1 + 1149720 >> 3] = $20_1;
                                                                  HEAP32[$3_1 + 1149712 >> 2] = $13_1;
                                                                  HEAP32[$3_1 + 1149708 >> 2] = $24_1;
                                                                  HEAP32[$3_1 + 1149704 >> 2] = 7;
                                                                  HEAP32[287424] = $4_1 + 1;
                                                                  $7_1 = HEAP32[264301] + 1 | 0;
                                                                  HEAP32[$3_1 + 1149716 >> 2] = $7_1;
                                                                  HEAP32[264301] = $7_1;
                                                                  $2_1 = $16_1 / 150.0;
                                                                  $2_1 = $2_1 != $2_1 ? .4 : $2_1;
                                                                  HEAPF64[$3_1 + 1149768 >> 3] = Math_min($2_1 > .4 ? $2_1 : .4, 2.0);
                                                                  break block84;
                                                                 }
                                                                 $8_1 = 0.0;
                                                                 $12_1 = 0.0;
                                                                 break block101;
                                                                }
                                                                $1_1 = $2_1;
                                                               }
                                                               $27_1 = $27_1 + 1 | 0;
                                                               if (($32 | 0) != ($27_1 | 0)) {
                                                                continue
                                                               }
                                                               break;
                                                              };
                                                              $4_1 = 0;
                                                              break block101;
                                                             }
                                                             $7_1 = $32 & 3;
                                                             $2_1 = $9_1 * $12_1;
                                                             $1_1 = $9_1 * $17;
                                                             $9_1 = $9_1 * $8_1;
                                                             if ($32 >>> 0 >= 4) {
                                                              $3_1 = $32 & 2147483644;
                                                              while (1) {
                                                               $6_1 = $2_1 + ($2_1 + ($2_1 + ($2_1 + $6_1)));
                                                               $5_1 = $1_1 + ($1_1 + ($1_1 + ($1_1 + $5_1)));
                                                               $20_1 = $9_1 + ($9_1 + ($9_1 + ($9_1 + $20_1)));
                                                               $3_1 = $3_1 - 4 | 0;
                                                               if ($3_1) {
                                                                continue
                                                               }
                                                               break;
                                                              };
                                                              if (!$7_1) {
                                                               break block4918
                                                              }
                                                             }
                                                             while (1) {
                                                              $6_1 = $2_1 + $6_1;
                                                              $5_1 = $1_1 + $5_1;
                                                              $20_1 = $9_1 + $20_1;
                                                              $7_1 = $7_1 - 1 | 0;
                                                              if ($7_1) {
                                                               continue
                                                              }
                                                              break;
                                                             };
                                                            }
                                                            $1_1 = $5_1;
                                                           }
                                                           HEAPF64[$11_1 + 40 >> 3] = $12_1;
                                                           HEAPF64[$11_1 + 32 >> 3] = $17;
                                                           HEAPF64[$11_1 + 24 >> 3] = $8_1;
                                                           HEAP8[$11_1 + 497 | 0] = 0;
                                                           HEAP8[$11_1 + 498 | 0] = 1;
                                                           HEAPF64[$11_1 + 16 >> 3] = $6_1;
                                                           HEAPF64[$11_1 + 8 >> 3] = $1_1;
                                                           HEAPF64[$11_1 >> 3] = $20_1;
                                                           $5_1 = $20_1 - $35_1;
                                                           $2_1 = $5_1 * $5_1;
                                                           $5_1 = $6_1 - $34_1;
                                                           HEAPF64[$11_1 + 288 >> 3] = Math_sqrt($2_1 + $5_1 * $5_1);
                                                           block11124 : {
                                                            if (!$4_1) {
                                                             if (!($21_1 >= 1.0)) {
                                                              break block8
                                                             }
                                                             if ($31_1 & ($29_1 + 45.0 < $26_1 ^ -1)) {
                                                              break block8
                                                             }
                                                             if (!($28_1 & (!$36_1 & $29_1 + 50.0 > $26_1))) {
                                                              break block11124
                                                             }
                                                             if (!($1_1 - $7($20_1, $6_1) < 9.0)) {
                                                              break block11124
                                                             }
                                                             break block8;
                                                            }
                                                            $34($13_1, $49 * .35 + .7);
                                                            break block8;
                                                           }
                                                           $14($13_1, 0);
                                                           break block8;
                                                          }
                                                          if (!($21_1 >= 1.0)) {
                                                           break block8
                                                          }
                                                          block113 : {
                                                           if (!($7($19_1, $22_1) + 4.0 < $12_1)) {
                                                            if (($4_1 & 255) != 1) {
                                                             break block113
                                                            }
                                                            $34($13_1, 1.4);
                                                            break block8;
                                                           }
                                                           $14($13_1, 0);
                                                           break block8;
                                                          }
                                                          if ($17 > 3.0e4) {
                                                           $34($13_1, 3.0);
                                                           break block8;
                                                          }
                                                          if ($17 > 1.0e3) {
                                                           $34($13_1, 2.2);
                                                           break block8;
                                                          }
                                                          $7_1 = $25_1 & 255;
                                                          $6_1 = $7_1 >>> 0 > 2 ? 2.2 : +($7_1 >>> 0) * .3 + .9;
                                                          $20_1 = $17 * .02 + 1.0;
                                                          $20_1 = $20_1 != $20_1 ? $6_1 : $20_1;
                                                          $6_1 = $6_1 != $6_1 ? $20_1 : $6_1;
                                                          $34($13_1, $6_1 < $20_1 ? $20_1 : $6_1);
                                                          break block8;
                                                         }
                                                         block116 : {
                                                          if (!($5_1 < 3.0e4)) {
                                                           break block116
                                                          }
                                                          if (!($9_1 >= 3.0e4)) {
                                                           break block116
                                                          }
                                                          if ($3_1 >>> 0 >= 64) {
                                                           break block116
                                                          }
                                                          $7_1 = Math_imul($3_1, 80);
                                                          HEAP32[$7_1 + 1149776 >> 2] = 0;
                                                          HEAP32[$7_1 + 1149780 >> 2] = 0;
                                                          HEAP32[$7_1 + 1149768 >> 2] = 0;
                                                          HEAP32[$7_1 + 1149772 >> 2] = 1072693248;
                                                          HEAP32[$7_1 + 1149760 >> 2] = 0;
                                                          HEAP32[$7_1 + 1149764 >> 2] = 0;
                                                          HEAP32[$7_1 + 1149752 >> 2] = 0;
                                                          HEAP32[$7_1 + 1149756 >> 2] = 1072693248;
                                                          HEAP32[$7_1 + 1149744 >> 2] = 0;
                                                          HEAP32[$7_1 + 1149748 >> 2] = 0;
                                                          HEAPF64[$7_1 + 1149736 >> 3] = $1_1;
                                                          HEAPF64[$7_1 + 1149728 >> 3] = $9_1;
                                                          HEAPF64[$7_1 + 1149720 >> 3] = $12_1;
                                                          HEAP32[$7_1 + 1149712 >> 2] = $13_1;
                                                          HEAP32[$7_1 + 1149708 >> 2] = $24_1;
                                                          HEAP32[$7_1 + 1149704 >> 2] = 11;
                                                          HEAP32[287424] = $3_1 + 1;
                                                          $3_1 = HEAP32[264301] + 1 | 0;
                                                          HEAP32[$7_1 + 1149716 >> 2] = $3_1;
                                                          HEAP32[264301] = $3_1;
                                                         }
                                                         if (!($21_1 >= 1.0)) {
                                                          break block8
                                                         }
                                                         $14($13_1, 0);
                                                        }
                                                        global$0 = $14_1 + 32 | 0;
                                                        break block49;
                                                       }
                                                       $5_1 = HEAPF64[$3_1 + 64 >> 3];
                                                       $15_1 = HEAP32[$11_1 + 28 >> 2];
                                                       HEAP32[$10 + 152 >> 2] = HEAP32[$11_1 + 24 >> 2];
                                                       HEAP32[$10 + 156 >> 2] = $15_1;
                                                       $13_1 = HEAP32[$11_1 + 36 >> 2];
                                                       HEAP32[$10 + 160 >> 2] = HEAP32[$11_1 + 32 >> 2];
                                                       HEAP32[$10 + 164 >> 2] = $13_1;
                                                       $15_1 = HEAP32[$11_1 + 44 >> 2];
                                                       HEAP32[$10 + 168 >> 2] = HEAP32[$11_1 + 40 >> 2];
                                                       HEAP32[$10 + 172 >> 2] = $15_1;
                                                       if (HEAPU8[$11_1 + 506 | 0] == 1) {
                                                        if (HEAPF64[$3_1 + 8 >> 3] - $7(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                                                         HEAP8[$3_1 + 508 | 0] = 1
                                                        }
                                                        HEAP8[$3_1 + 495 | 0] = 0;
                                                        HEAP32[$3_1 + 72 >> 2] = 0;
                                                        HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                        HEAP32[$3_1 + 64 >> 2] = 0;
                                                        HEAP32[$3_1 + 68 >> 2] = 0;
                                                        HEAP8[$3_1 + 488 | 0] = 1;
                                                        HEAP32[$3_1 + 248 >> 2] = 0;
                                                        HEAP32[$3_1 + 252 >> 2] = 0;
                                                        break block49;
                                                       }
                                                       $28_1 = HEAPU8[$11_1 + 503 | 0];
                                                       $14_1 = HEAPU8[$11_1 + 492 | 0];
                                                       $2_1 = HEAPF64[$11_1 + 464 >> 3];
                                                       $9_1 = HEAPF64[$11_1 + 456 >> 3];
                                                       $16_1 = HEAPF64[$11_1 + 448 >> 3];
                                                       $8_1 = HEAPF64[$11_1 + 440 >> 3];
                                                       $6_1 = HEAPF64[$11_1 + 168 >> 3];
                                                       $1_1 = HEAPF64[$11_1 + 160 >> 3];
                                                       $12_1 = HEAPF64[$11_1 + 152 >> 3];
                                                       $18_1 = HEAPF64[$11_1 + 16 >> 3];
                                                       $19_1 = HEAPF64[$11_1 + 8 >> 3];
                                                       $21_1 = HEAPF64[$11_1 >> 3];
                                                       $4_1 = HEAPU8[$11_1 + 488 | 0];
                                                       block97 : {
                                                        block9834 : {
                                                         block96 : {
                                                          block94 : {
                                                           if ($5_1 < 14.0) {
                                                            if (($4_1 - 14 & 255) >>> 0 > 2) {
                                                             break block94
                                                            }
                                                           }
                                                           $17 = 1.0;
                                                           switch ($14_1 - 1 | 0) {
                                                           case 0:
                                                            break block95;
                                                           case 1:
                                                            break block96;
                                                           case 3:
                                                            break block9834;
                                                           default:
                                                            break block97;
                                                           };
                                                          }
                                                          if (HEAPF64[$3_1 + 8 >> 3] - $7(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
                                                           HEAP8[$3_1 + 508 | 0] = 1
                                                          }
                                                          HEAP8[$3_1 + 495 | 0] = 0;
                                                          HEAP32[$3_1 + 72 >> 2] = 0;
                                                          HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                          HEAP32[$3_1 + 64 >> 2] = 0;
                                                          HEAP32[$3_1 + 68 >> 2] = 0;
                                                          HEAP8[$3_1 + 488 | 0] = 1;
                                                          HEAP32[$3_1 + 248 >> 2] = 0;
                                                          HEAP32[$3_1 + 252 >> 2] = 0;
                                                          break block49;
                                                         }
                                                         $17 = -1.0;
                                                         break block95;
                                                        }
                                                        $20_1 = -$6_1;
                                                        $17 = -$1_1;
                                                        $22_1 = -$12_1;
                                                        break block95;
                                                       }
                                                       $20_1 = $6_1;
                                                       $17 = $1_1;
                                                       $22_1 = $12_1;
                                                       break block95;
                                                      }
                                                      HEAP32[$3_1 + 24 >> 2] = 0;
                                                      HEAP32[$3_1 + 28 >> 2] = 0;
                                                      HEAP32[$3_1 + 32 >> 2] = 0;
                                                      HEAP32[$3_1 + 36 >> 2] = 0;
                                                      HEAP32[$3_1 + 40 >> 2] = 0;
                                                      HEAP32[$3_1 + 44 >> 2] = 0;
                                                      HEAP32[$11_1 + 24 >> 2] = 0;
                                                      HEAP32[$11_1 + 28 >> 2] = 0;
                                                      HEAP32[$11_1 + 32 >> 2] = 0;
                                                      HEAP32[$11_1 + 36 >> 2] = 0;
                                                      HEAP32[$11_1 + 40 >> 2] = 0;
                                                      HEAP32[$11_1 + 44 >> 2] = 0;
                                                      HEAP32[$3_1 + 112 >> 2] = 0;
                                                      HEAP32[$3_1 + 116 >> 2] = 1074266112;
                                                      HEAP32[$11_1 + 112 >> 2] = 0;
                                                      HEAP32[$11_1 + 116 >> 2] = 1074266112;
                                                      $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                      HEAPF64[132145] = $2_1;
                                                      $14_1 = ($15_1 >>> 0) % 5 | 0;
                                                      if ($2_1 < 52.0) {
                                                       break block49
                                                      }
                                                      $19_1 = HEAPF64[($14_1 << 3) + 1049096 >> 3];
                                                      $8_1 = HEAPF64[$3_1 + 72 >> 3];
                                                      if (!($8_1 < 52.0 & $2_1 >= 52.0)) {
                                                       $12_1 = HEAPF64[132164];
                                                       $6_1 = HEAPF64[132163];
                                                       $18_1 = HEAPF64[132162];
                                                       $9_1 = HEAPF64[132148];
                                                       $5_1 = HEAPF64[132147];
                                                       $1_1 = HEAPF64[132146];
                                                       break block102;
                                                      }
                                                      $9_1 = HEAPF64[$11_1 + 16 >> 3];
                                                      $1_1 = HEAPF64[$11_1 >> 3];
                                                      $5_1 = HEAPF64[$11_1 + 8 >> 3];
                                                      if (!($5_1 > 4.0e4)) {
                                                       $4_1 = $5_1 > 1500.0;
                                                       if (($14_1 | 0) != 1) {
                                                        $27_1 = $4_1 ^ 1;
                                                        break block105;
                                                       }
                                                       $27_1 = 0;
                                                       if ($4_1) {
                                                        break block106
                                                       }
                                                       $27_1 = 1;
                                                       if ($9($1_1, $9_1) & 255) {
                                                        break block106
                                                       }
                                                       break block107;
                                                      }
                                                      $27_1 = 0;
                                                      if (($14_1 | 0) == 1) {
                                                       break block106
                                                      }
                                                      break block105;
                                                     }
                                                     $20($0_1);
                                                     break block49;
                                                    }
                                                    $2_1 = HEAPF64[$3_1 + 136 >> 3];
                                                    $5_1 = HEAPF64[$3_1 + 88 >> 3];
                                                    block11135 : {
                                                     block110 : {
                                                      if (!(($32 | 0) != 0 & HEAPF64[$3_1 + 104 >> 3] > 60.0)) {
                                                       $6_1 = HEAPF64[$3_1 + 128 >> 3];
                                                       if ($6_1 > 10.0) {
                                                        break block110
                                                       }
                                                       if (!($2_1 > 18.0)) {
                                                        break block45
                                                       }
                                                       HEAP32[$3_1 + 136 >> 2] = 0;
                                                       HEAP32[$3_1 + 140 >> 2] = 0;
                                                       if ($5_1 > 260.0) {
                                                        break block11135
                                                       }
                                                       $19($0_1);
                                                       break block45;
                                                      }
                                                      HEAP8[$3_1 + 495 | 0] = 0;
                                                      HEAP32[$3_1 + 72 >> 2] = 0;
                                                      HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                      HEAP32[$3_1 + 64 >> 2] = 0;
                                                      HEAP32[$3_1 + 68 >> 2] = 0;
                                                      HEAP8[$3_1 + 488 | 0] = 11;
                                                      HEAP32[$3_1 + 248 >> 2] = 0;
                                                      HEAP32[$3_1 + 252 >> 2] = 0;
                                                      HEAP32[$3_1 + 144 >> 2] = 0;
                                                      HEAP32[$3_1 + 148 >> 2] = 1075052544;
                                                      if (HEAPU8[$3_1 + 494 | 0] != 8) {
                                                       break block45
                                                      }
                                                      HEAP8[$3_1 + 494 | 0] = 0;
                                                      break block45;
                                                     }
                                                     HEAP8[$3_1 + 488 | 0] = 4;
                                                     HEAP8[$3_1 + 495 | 0] = 0;
                                                     HEAP32[$3_1 + 72 >> 2] = 0;
                                                     HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                     HEAP32[$3_1 + 64 >> 2] = 0;
                                                     HEAP32[$3_1 + 68 >> 2] = 0;
                                                     HEAP32[$3_1 + 248 >> 2] = 0;
                                                     HEAP32[$3_1 + 252 >> 2] = 0;
                                                     HEAP8[$3_1 + 514 | 0] = 0;
                                                     HEAP8[$3_1 + 493 | 0] = 0;
                                                     HEAP8[$3_1 + 494 | 0] = 0;
                                                     HEAP8[$3_1 + 491 | 0] = 0;
                                                     HEAPF64[$3_1 + 120 >> 3] = HEAPU8[$3_1 + 499 | 0] ? 0.0 : $6_1;
                                                     break block45;
                                                    }
                                                    HEAP8[$3_1 + 495 | 0] = 0;
                                                    HEAP32[$3_1 + 72 >> 2] = 0;
                                                    HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                    HEAP32[$3_1 + 64 >> 2] = 0;
                                                    HEAP32[$3_1 + 68 >> 2] = 0;
                                                    HEAP8[$3_1 + 488 | 0] = 8;
                                                    HEAP32[$3_1 + 248 >> 2] = 0;
                                                    HEAP32[$3_1 + 252 >> 2] = 0;
                                                    break block45;
                                                   }
                                                   if (HEAPF64[$3_1 + 64 >> 3] > 2.0) {
                                                    if ($18($0_1, ($14_1 | 0) != 5 ? 30 : 28)) {
                                                     break block49
                                                    }
                                                    $18_1 = HEAPF64[$3_1 + 16 >> 3];
                                                    $12_1 = HEAPF64[$3_1 + 8 >> 3];
                                                    $21_1 = HEAPF64[$27_1 >> 3];
                                                    $9_1 = HEAPF64[$3_1 >> 3];
                                                   }
                                                   $26_1 = 9.0;
                                                   $4_1 = $21_1 > 0.0 ? $31_1 : $11_1;
                                                   $16_1 = HEAPF64[$4_1 >> 3] - $9_1;
                                                   $8_1 = HEAPF64[$4_1 + 8 >> 3] - $12_1;
                                                   $23_1 = HEAPF64[$4_1 + 16 >> 3] - $18_1;
                                                   $2_1 = Math_sqrt($16_1 * $16_1 + $8_1 * $8_1 + $23_1 * $23_1);
                                                   $5_1 = ($2_1 + -250.0) / 2250.0;
                                                   $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
                                                   $5_1 = Math_min($5_1 > 0.0 ? $5_1 : 0.0, 1.0);
                                                   $17 = $5_1 * $5_1 * (3.0 - ($5_1 + $5_1));
                                                   $5_1 = $2_1 * 9.0 * $17;
                                                   $6_1 = 0.0;
                                                   $19_1 = 1.0;
                                                   block114 : {
                                                    if (($14_1 | 0) != 5) {
                                                     $26_1 = 7.0;
                                                     $5_1 = $5_1 != $5_1 ? 60.0 : $5_1;
                                                     $22_1 = $5_1 > 60.0 ? $5_1 : 60.0;
                                                     break block114;
                                                    }
                                                    $5_1 = $5_1 != $5_1 ? 98.0 : $5_1;
                                                    $22_1 = $5_1 > 98.0 ? $5_1 : 98.0;
                                                   }
                                                   $5_1 = HEAPF64[$3_1 + 64 >> 3] / $26_1;
                                                   $5_1 = $5_1 != $5_1 ? 0.0 : $5_1;
                                                   $5_1 = Math_min($5_1 > 0.0 ? $5_1 : 0.0, 1.0);
                                                   $5_1 = $5_1 * $5_1 * (3.0 - ($5_1 + $5_1));
                                                   $5_1 = $5_1 != $5_1 ? .12 : $5_1;
                                                   $22_1 = $22_1 * ($5_1 > .12 ? $5_1 : .12);
                                                   $5_1 = 1.0;
                                                   block115 : {
                                                    if (($14_1 | 0) == 5) {
                                                     break block115
                                                    }
                                                    $5_1 = 1.0;
                                                    if (!(HEAPF64[$3_1 + 128 >> 3] > 0.0)) {
                                                     break block115
                                                    }
                                                    $5_1 = .45;
                                                   }
                                                   $5_1 = $22_1 * $5_1;
                                                   $21_1 = 0.0;
                                                   if ($2_1 > 1.0e-09) {
                                                    $21_1 = 1.0 / $2_1;
                                                    $19_1 = $23_1 * $21_1;
                                                    $6_1 = $8_1 * $21_1;
                                                    $21_1 = $16_1 * $21_1;
                                                   }
                                                   $16_1 = $5_1 * $19_1;
                                                   HEAPF64[$3_1 + 40 >> 3] = $16_1;
                                                   $8_1 = $5_1 * $6_1;
                                                   HEAPF64[$3_1 + 32 >> 3] = $8_1;
                                                   $23_1 = $5_1 * $21_1;
                                                   HEAPF64[$3_1 + 24 >> 3] = $23_1;
                                                   $22_1 = $2_1 - $1_1 * $5_1;
                                                   $4_1 = ($14_1 | 0) != 5;
                                                   $5_1 = $4_1 ? 2.5 : 3.0;
                                                   if (!($22_1 < $5_1)) {
                                                    $2_1 = $18_1 + $1_1 * $16_1;
                                                    HEAPF64[$3_1 + 16 >> 3] = $2_1;
                                                    HEAPF64[$3_1 + 8 >> 3] = $12_1 + $1_1 * $8_1;
                                                    $5_1 = $9_1 + $1_1 * $23_1;
                                                    HEAPF64[$3_1 >> 3] = $5_1;
                                                    $2_1 = $7($5_1, $2_1) + .3;
                                                    if ($2_1 > HEAPF64[$3_1 + 8 >> 3]) {
                                                     HEAPF64[$3_1 + 8 >> 3] = $2_1
                                                    }
                                                    HEAP8[$3_1 + 497 | 0] = 0;
                                                    HEAP8[$3_1 + 498 | 0] = 1;
                                                    $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                    block121 : {
                                                     if (!($17 > 0.0)) {
                                                      if (($14_1 | 0) != 5) {
                                                       if ($2_1 > 30.0) {
                                                        break block121
                                                       }
                                                       $28($0_1);
                                                       if (!$32) {
                                                        break block49
                                                       }
                                                       break block122;
                                                      }
                                                      if ($2_1 > 52.0) {
                                                       break block121
                                                      }
                                                      $28($0_1);
                                                      break block49;
                                                     }
                                                     if (!($2_1 > 200.0)) {
                                                      break block123
                                                     }
                                                    }
                                                    HEAPF64[$3_1 + 40 >> 3] = $19_1 * 14.0;
                                                    HEAPF64[$3_1 + 32 >> 3] = $6_1 * 14.0;
                                                    HEAPF64[$3_1 + 24 >> 3] = $21_1 * 14.0;
                                                    $24($0_1);
                                                    break block49;
                                                   }
                                                   HEAPF64[$3_1 + 40 >> 3] = $19_1 * 6.0;
                                                   HEAPF64[$3_1 + 32 >> 3] = $6_1 * 6.0;
                                                   HEAPF64[$3_1 + 24 >> 3] = $21_1 * 6.0;
                                                   $2_1 = $2_1 - $5_1;
                                                   $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                                   $2_1 = $2_1 > 0.0 ? $2_1 : 0.0;
                                                   HEAPF64[$3_1 + 16 >> 3] = $18_1 + $2_1 * $19_1;
                                                   HEAPF64[$3_1 + 8 >> 3] = $12_1 + $2_1 * $6_1;
                                                   HEAPF64[$3_1 >> 3] = $9_1 + $2_1 * $21_1;
                                                   if ($4_1) {
                                                    break block124
                                                   }
                                                   HEAP8[$3_1 + 495 | 0] = 0;
                                                   HEAP32[$3_1 + 72 >> 2] = 0;
                                                   HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                                   HEAP32[$3_1 + 64 >> 2] = 0;
                                                   HEAP32[$3_1 + 68 >> 2] = 0;
                                                   HEAP8[$3_1 + 488 | 0] = 6;
                                                   HEAP32[$3_1 + 248 >> 2] = 0;
                                                   HEAP32[$3_1 + 252 >> 2] = 0;
                                                   break block49;
                                                  }
                                                  $14_1 = HEAPU8[$3_1 + 490 | 0];
                                                  block126 : {
                                                   if ($14_1 >>> 0 > 3) {
                                                    $26_1 = 1.6;
                                                    $17 = 56.0;
                                                    $20_1 = 25.0;
                                                    $2_1 = 8.5;
                                                    break block126;
                                                   }
                                                   $4_1 = $14_1 << 3;
                                                   $26_1 = HEAPF64[$4_1 + 1053616 >> 3];
                                                   $17 = HEAPF64[$4_1 + 1053584 >> 3];
                                                   $20_1 = HEAPF64[$4_1 + 1053520 >> 3];
                                                   $2_1 = HEAPF64[$4_1 + 1053552 >> 3];
                                                  }
                                                  if ($2_1 > HEAPF64[$3_1 + 64 >> 3]) {
                                                   $25($0_1, .5)
                                                  }
                                                  $5_1 = 0.0;
                                                  $21_1 = 1.0;
                                                  $16_1 = 0.0;
                                                  $8_1 = 0.0;
                                                  $4_1 = HEAPF64[$27_1 >> 3] > 0.0 ? $31_1 : $11_1;
                                                  $12_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                                                  $18_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                                                  $19_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                                                  $9_1 = Math_sqrt($12_1 * $12_1 + $18_1 * $18_1 + $19_1 * $19_1);
                                                  if ($9_1 > 1.0e-09) {
                                                   $6_1 = 1.0 / $9_1;
                                                   $21_1 = $19_1 * $6_1;
                                                   $16_1 = $18_1 * $6_1;
                                                   $8_1 = $12_1 * $6_1;
                                                  }
                                                  $6_1 = HEAPF64[$3_1 + 64 >> 3];
                                                  if ($6_1 < $2_1 + 1.0) {
                                                   $5_1 = ($9_1 + -1.75) * 15.0;
                                                   $5_1 = $5_1 != $5_1 ? -2.0 : $5_1;
                                                   $5_1 = Math_min($5_1 > -2.0 ? $5_1 : -2.0, 36.0);
                                                  }
                                                  $23_1 = HEAPF64[$3_1 + 40 >> 3];
                                                  HEAPF64[$3_1 + 40 >> 3] = $23_1 + ($21_1 * $5_1 - $23_1) * .5;
                                                  $21_1 = HEAPF64[$3_1 + 32 >> 3];
                                                  HEAPF64[$3_1 + 32 >> 3] = $21_1 + ($16_1 * $5_1 - $21_1) * .5;
                                                  $21_1 = HEAPF64[$3_1 + 24 >> 3];
                                                  HEAPF64[$3_1 + 24 >> 3] = $21_1 + ($8_1 * $5_1 - $21_1) * .5;
                                                  if (HEAPU8[$3_1 + 497 | 0] == 1) {
                                                   HEAP32[$3_1 + 32 >> 2] = 0;
                                                   HEAP32[$3_1 + 36 >> 2] = 0;
                                                  }
                                                  $5_1 = HEAPF64[$3_1 + 72 >> 3];
                                                  $21_1 = $2_1 + -3.0;
                                                  block131 : {
                                                   if (!($5_1 < $21_1)) {
                                                    break block131
                                                   }
                                                   if (!($6_1 >= $21_1)) {
                                                    break block131
                                                   }
                                                   block133 : {
                                                    if (!($9_1 > 1.0e-09)) {
                                                     $21_1 = 0.0;
                                                     $16_1 = 1.0;
                                                     $8_1 = 0.0;
                                                     break block133;
                                                    }
                                                    $8_1 = 1.0 / $9_1;
                                                    $16_1 = $19_1 * $8_1;
                                                    $21_1 = $18_1 * $8_1;
                                                    $8_1 = $12_1 * $8_1;
                                                   }
                                                   $25_1 = HEAP32[287424];
                                                   if ($25_1 >>> 0 > 63) {
                                                    break block131
                                                   }
                                                   $4_1 = Math_imul($25_1, 80);
                                                   HEAP32[$4_1 + 1149712 >> 2] = $24_1;
                                                   HEAP32[$4_1 + 1149708 >> 2] = $0_1;
                                                   HEAP32[$4_1 + 1149704 >> 2] = 1;
                                                   $13_1 = HEAP32[$3_1 + 4 >> 2];
                                                   HEAP32[$4_1 + 1149720 >> 2] = HEAP32[$3_1 >> 2];
                                                   HEAP32[$4_1 + 1149724 >> 2] = $13_1;
                                                   $15_1 = HEAP32[$3_1 + 12 >> 2];
                                                   HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                   HEAP32[$4_1 + 1149732 >> 2] = $15_1;
                                                   $13_1 = HEAP32[$3_1 + 20 >> 2];
                                                   HEAP32[$4_1 + 1149736 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                   HEAP32[$4_1 + 1149740 >> 2] = $13_1;
                                                   HEAPF64[$4_1 + 1149776 >> 3] = $14_1 >>> 0;
                                                   HEAPF64[$4_1 + 1149768 >> 3] = $26_1;
                                                   HEAPF64[$4_1 + 1149760 >> 3] = $16_1;
                                                   HEAPF64[$4_1 + 1149752 >> 3] = $21_1;
                                                   HEAPF64[$4_1 + 1149744 >> 3] = $8_1;
                                                   HEAP32[287424] = $25_1 + 1;
                                                   $25_1 = HEAP32[264301] + 1 | 0;
                                                   HEAP32[$4_1 + 1149716 >> 2] = $25_1;
                                                   HEAP32[264301] = $25_1;
                                                  }
                                                  if (!($2_1 <= $6_1 & $2_1 > $5_1)) {
                                                   if (!($2_1 < $6_1)) {
                                                    break block136
                                                   }
                                                   if (!($2_1 + 3.0 > $6_1)) {
                                                    break block136
                                                   }
                                                   if (HEAPU8[$3_1 + 495 | 0]) {
                                                    break block136
                                                   }
                                                  }
                                                  $4_1 = $42($0_1, 3.5) & 255;
                                                  if (!$4_1) {
                                                   break block136
                                                  }
                                                  HEAP8[$3_1 + 495 | 0] = 1;
                                                  $5_1 = 1.0;
                                                  $6_1 = 0.0;
                                                  $21_1 = 0.0;
                                                  if ($9_1 > 1.0e-09) {
                                                   $6_1 = 1.0 / $9_1;
                                                   $5_1 = $19_1 * $6_1;
                                                   $21_1 = $18_1 * $6_1;
                                                   $6_1 = $12_1 * $6_1;
                                                  }
                                                  HEAPF64[$10 + 24 >> 3] = $5_1;
                                                  HEAPF64[$10 + 16 >> 3] = $21_1;
                                                  HEAPF64[$10 + 8 >> 3] = $6_1;
                                                  $9_1 = HEAPF64[$3_1 + 16 >> 3];
                                                  HEAPF64[$10 + 48 >> 3] = $9_1 + (HEAPF64[$11_1 + 16 >> 3] - $9_1) * .62 + 0.0;
                                                  $9_1 = HEAPF64[$3_1 + 8 >> 3];
                                                  HEAPF64[$10 + 40 >> 3] = (($14_1 | 0) == 3 ? .95 : 1.45) + ($9_1 + (HEAPF64[$11_1 + 8 >> 3] - $9_1) * .62);
                                                  $9_1 = HEAPF64[$3_1 >> 3];
                                                  HEAPF64[$10 + 32 >> 3] = $9_1 + (HEAPF64[$11_1 >> 3] - $9_1) * .62 + 0.0;
                                                  block140 : {
                                                   switch ($4_1 - 2 | 0) {
                                                   case 1:
                                                    $38($24_1, $0_1, $10 + 32 | 0, $10 + 8 | 0);
                                                    break block136;
                                                   case 0:
                                                    HEAPF64[$11_1 + 40 >> 3] = $5_1 * 7.0;
                                                    HEAPF64[$11_1 + 32 >> 3] = $21_1 * 7.0;
                                                    HEAPF64[$11_1 + 24 >> 3] = $6_1 * 7.0;
                                                    $7_1 = ($14_1 | 0) == 4;
                                                    $9_1 = HEAPF64[$11_1 + 104 >> 3] - ($7_1 ? 150.0 : 72.0);
                                                    HEAPF64[$11_1 + 104 >> 3] = $9_1;
                                                    $25_1 = HEAP32[287424];
                                                    if ($25_1 >>> 0 < 64) {
                                                     break block141
                                                    }
                                                    break block142;
                                                   default:
                                                    break block140;
                                                   };
                                                  }
                                                  block143 : {
                                                   if (HEAPU8[$11_1 + 489 | 0] != 1) {
                                                    break block143
                                                   }
                                                   if ((HEAPU8[$11_1 + 488 | 0] - 4 & 255) >>> 0 > 2) {
                                                    break block143
                                                   }
                                                   if (!($17 < HEAPF64[$11_1 + 80 >> 3])) {
                                                    break block143
                                                   }
                                                   $27($0_1, $24_1, $17 * .8);
                                                   $7_1 = HEAP32[287424];
                                                   if ($7_1 >>> 0 >= 64) {
                                                    break block144
                                                   }
                                                   $4_1 = Math_imul($7_1, 80);
                                                   HEAP32[$4_1 + 1149712 >> 2] = $24_1;
                                                   HEAP32[$4_1 + 1149708 >> 2] = $0_1;
                                                   HEAP32[$4_1 + 1149704 >> 2] = 34;
                                                   $15_1 = HEAP32[$10 + 36 >> 2];
                                                   HEAP32[$4_1 + 1149720 >> 2] = HEAP32[$10 + 32 >> 2];
                                                   HEAP32[$4_1 + 1149724 >> 2] = $15_1;
                                                   $13_1 = HEAP32[$10 + 44 >> 2];
                                                   HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$10 + 40 >> 2];
                                                   HEAP32[$4_1 + 1149732 >> 2] = $13_1;
                                                   $15_1 = HEAP32[$10 + 52 >> 2];
                                                   HEAP32[$4_1 + 1149736 >> 2] = HEAP32[$10 + 48 >> 2];
                                                   HEAP32[$4_1 + 1149740 >> 2] = $15_1;
                                                   $13_1 = HEAP32[$10 + 12 >> 2];
                                                   HEAP32[$4_1 + 1149744 >> 2] = HEAP32[$10 + 8 >> 2];
                                                   HEAP32[$4_1 + 1149748 >> 2] = $13_1;
                                                   $15_1 = HEAP32[$10 + 20 >> 2];
                                                   HEAP32[$4_1 + 1149752 >> 2] = HEAP32[$10 + 16 >> 2];
                                                   HEAP32[$4_1 + 1149756 >> 2] = $15_1;
                                                   $13_1 = HEAP32[$10 + 28 >> 2];
                                                   HEAP32[$4_1 + 1149760 >> 2] = HEAP32[$10 + 24 >> 2];
                                                   HEAP32[$4_1 + 1149764 >> 2] = $13_1;
                                                   $24_1 = HEAP32[264301] + 1 | 0;
                                                   HEAP32[$4_1 + 1149716 >> 2] = $24_1;
                                                   HEAP32[264301] = $24_1;
                                                   HEAPF64[$4_1 + 1149776 >> 3] = $14_1 >>> 0;
                                                   HEAPF64[$4_1 + 1149768 >> 3] = $26_1;
                                                   HEAP32[287424] = $7_1 + 1;
                                                   break block144;
                                                  }
                                                  HEAP32[$11_1 + 264 >> 2] = 0;
                                                  HEAP32[$11_1 + 268 >> 2] = 0;
                                                  if (($14_1 | 0) == 4) {
                                                   HEAP32[$10 + 208 >> 2] = 0;
                                                   HEAP32[$10 + 212 >> 2] = 1072693248;
                                                   HEAP32[$10 + 200 >> 2] = -1374389535;
                                                   HEAP32[$10 + 204 >> 2] = 1072357703;
                                                   HEAP32[$10 + 192 >> 2] = 1546188227;
                                                   HEAP32[$10 + 196 >> 2] = 1072022159;
                                                   HEAP32[$10 + 184 >> 2] = -1717986918;
                                                   HEAP32[$10 + 188 >> 2] = 1071749529;
                                                   HEAP32[$10 + 176 >> 2] = -1717986918;
                                                   HEAP32[$10 + 180 >> 2] = 1071749529;
                                                   $13_1 = $10 + 176 | 0;
                                                   $9_1 = HEAPF64[$3_1 + 248 >> 3];
                                                   $4_1 = $9_1 >= 0.0;
                                                   $15_1 = ~~$9_1 >>> 0;
                                                   block147 : {
                                                    if ($9_1 < 4294967296.0 & $4_1) {
                                                     break block147
                                                    }
                                                    $15_1 = 0;
                                                   }
                                                   $4_1 = $9_1 > 4294967295.0 ? -1 : $4_1 ? $15_1 : 0;
                                                   $17 = $17 * HEAPF64[$13_1 + (($4_1 >>> 0 >= 4 ? 4 : $4_1) << 3) >> 3];
                                                  }
                                                  $27($0_1, $24_1, $17);
                                                  $28_1 = HEAPU8[$11_1 + 512 | 0] + 1 | 0;
                                                  HEAP8[$11_1 + 512 | 0] = $28_1;
                                                  $12_1 = +($14_1 >>> 0);
                                                  $9_1 = HEAPF64[$11_1 + 80 >> 3];
                                                  $25_1 = HEAP32[287424];
                                                  if ($25_1 >>> 0 < 64) {
                                                   break block148
                                                  }
                                                  break block149;
                                                 }
                                                 $5_1 = $2_1 + HEAPF64[$3_1 + 336 >> 3];
                                                 HEAPF64[$3_1 + 336 >> 3] = $5_1;
                                                 if (!($5_1 > 13.0)) {
                                                  break block69
                                                 }
                                                 HEAP8[$3_1 + 491 | 0] = 0;
                                                }
                                                $5_1 = $16_1 + $19_1 + $12_1 * $12_1;
                                                $25_1 = $6_1 > 88.0 & HEAPF64[132166] >= 780.0;
                                                $14_1 = 4;
                                                block151 : {
                                                 if ($25_1) {
                                                  break block151
                                                 }
                                                 $14_1 = 3;
                                                 if ($6_1 > 54.0) {
                                                  break block151
                                                 }
                                                 $14_1 = $6_1 > 24.0 ? 2 : 1;
                                                }
                                                block153 : {
                                                 if (($14_1 | 0) == HEAPU8[$3_1 + 493 | 0]) {
                                                  break block153
                                                 }
                                                 HEAP8[$3_1 + 493 | 0] = $14_1;
                                                 $28_1 = HEAP32[287424];
                                                 if ($28_1 >>> 0 > 63) {
                                                  break block153
                                                 }
                                                 $4_1 = Math_imul($28_1, 80);
                                                 HEAP32[$4_1 + 1149712 >> 2] = $24_1;
                                                 HEAP32[$4_1 + 1149708 >> 2] = $0_1;
                                                 HEAP32[$4_1 + 1149704 >> 2] = 21;
                                                 $15_1 = HEAP32[$3_1 + 4 >> 2];
                                                 HEAP32[$4_1 + 1149720 >> 2] = HEAP32[$3_1 >> 2];
                                                 HEAP32[$4_1 + 1149724 >> 2] = $15_1;
                                                 $13_1 = HEAP32[$3_1 + 12 >> 2];
                                                 HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                                 HEAP32[$4_1 + 1149732 >> 2] = $13_1;
                                                 $15_1 = HEAP32[$3_1 + 20 >> 2];
                                                 HEAP32[$4_1 + 1149736 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                                 HEAP32[$4_1 + 1149740 >> 2] = $15_1;
                                                 HEAP32[$4_1 + 1149744 >> 2] = 0;
                                                 HEAP32[$4_1 + 1149748 >> 2] = 0;
                                                 HEAP32[$4_1 + 1149752 >> 2] = 0;
                                                 HEAP32[$4_1 + 1149756 >> 2] = 0;
                                                 HEAP32[$4_1 + 1149760 >> 2] = 0;
                                                 HEAP32[$4_1 + 1149764 >> 2] = 0;
                                                 HEAP32[$4_1 + 1149776 >> 2] = 0;
                                                 HEAP32[$4_1 + 1149780 >> 2] = 0;
                                                 HEAP32[287424] = $28_1 + 1;
                                                 $28_1 = HEAP32[264301] + 1 | 0;
                                                 HEAP32[$4_1 + 1149716 >> 2] = $28_1;
                                                 HEAP32[264301] = $28_1;
                                                 HEAPF64[$4_1 + 1149768 >> 3] = $25_1 ? 5.0 : +($14_1 >>> 0);
                                                }
                                                $5_1 = Math_sqrt($5_1);
                                                $14_1 = HEAPU8[$3_1 + 499 | 0];
                                                $4_1 = HEAPU8[$11_1 + 488 | 0];
                                                block159 : {
                                                 block162 : {
                                                  block157 : {
                                                   block160 : {
                                                    block158 : {
                                                     block156 : {
                                                      block154 : {
                                                       $7_1 = $7_1 & 1;
                                                       if ($7_1) {
                                                        break block154
                                                       }
                                                       if (!($5_1 < 6.5)) {
                                                        break block154
                                                       }
                                                       if (!($6_1 >= 24.0)) {
                                                        break block154
                                                       }
                                                       if ($14_1 & 255) {
                                                        break block154
                                                       }
                                                       if (!(HEAPF64[$3_1 + 64 >> 3] < 200.0)) {
                                                        break block154
                                                       }
                                                       $14_1 = 1;
                                                       block155 : {
                                                        switch ($4_1 - 1 | 0) {
                                                        case 0:
                                                         break block155;
                                                        case 13:
                                                         break block157;
                                                        case 14:
                                                        case 15:
                                                         break block158;
                                                        default:
                                                         break block156;
                                                        };
                                                       }
                                                       $14_1 = HEAPF64[$11_1 + 112 >> 3] > 7.0;
                                                       break block158;
                                                      }
                                                      if (($4_1 | 0) != 14) {
                                                       break block156
                                                      }
                                                      if (!($14_1 & 255)) {
                                                       break block157
                                                      }
                                                      if ($18($0_1, 30)) {
                                                       break block159
                                                      }
                                                      if (!$32) {
                                                       break block160
                                                      }
                                                      break block161;
                                                     }
                                                     $14_1 = 0;
                                                    }
                                                    if ($18($0_1, 30)) {
                                                     break block159
                                                    }
                                                    if ($32) {
                                                     break block161
                                                    }
                                                    if ($14_1) {
                                                     break block45
                                                    }
                                                   }
                                                   if (!$7_1) {
                                                    break block162
                                                   }
                                                   if (!($6_1 > 110.0)) {
                                                    break block45
                                                   }
                                                   break block163;
                                                  }
                                                  $5_1 = $6_1 != $6_1 ? 100.0 : $6_1;
                                                  HEAPF64[$3_1 + 120 >> 3] = $5_1 < 100.0 ? $5_1 : 100.0;
                                                  $5_1 = $2_1 * 4.0 + HEAPF64[$3_1 + 88 >> 3];
                                                  $5_1 = $5_1 != $5_1 ? 1.0e3 : $5_1;
                                                  HEAPF64[$3_1 + 88 >> 3] = $5_1 < 1.0e3 ? $5_1 : 1.0e3;
                                                  $2_1 = $2_1 * .7 + HEAPF64[$3_1 + 96 >> 3];
                                                  $2_1 = $2_1 != $2_1 ? 1.0e3 : $2_1;
                                                  HEAPF64[$3_1 + 96 >> 3] = $2_1 < 1.0e3 ? $2_1 : 1.0e3;
                                                  if (HEAPU8[$3_1 + 494 | 0] == 1) {
                                                   HEAP8[$3_1 + 494 | 0] = 0;
                                                   $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                                   $2_1 = $2_1 != $2_1 ? 3.0 : $2_1;
                                                   HEAPF64[$3_1 + 64 >> 3] = $2_1 < 3.0 ? $2_1 : 3.0;
                                                  }
                                                  if ($18($0_1, 30)) {
                                                   break block159
                                                  }
                                                  if ($7_1) {
                                                   break block45
                                                  }
                                                  if (!(HEAPF64[$3_1 + 64 >> 3] > 13.0)) {
                                                   break block45
                                                  }
                                                  HEAP32[$3_1 + 128 >> 2] = 0;
                                                  HEAP32[$3_1 + 132 >> 2] = 0;
                                                  $24($0_1);
                                                  break block45;
                                                 }
                                                 if (!($6_1 < 24.0)) {
                                                  break block163
                                                 }
                                                 if (HEAPU8[$3_1 + 514 | 0] != 1) {
                                                  break block163
                                                 }
                                                 HEAP32[$3_1 + 128 >> 2] = 0;
                                                 HEAP32[$3_1 + 132 >> 2] = 0;
                                                 if (!(HEAPF64[$3_1 + 64 >> 3] > 13.0)) {
                                                  break block45
                                                 }
                                                 $24($0_1);
                                                 break block45;
                                                }
                                                HEAP32[$3_1 + 128 >> 2] = 0;
                                                HEAP32[$3_1 + 132 >> 2] = 0;
                                                break block45;
                                               }
                                               HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .75;
                                               HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .75;
                                               HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .75;
                                               if (!(HEAPF64[$3_1 + 64 >> 3] < 7.0)) {
                                                break block165
                                               }
                                               $25($0_1, .6);
                                               if ($7_1 >>> 0 <= 65535) {
                                                break block165
                                               }
                                               $4_1 = $22($7_1) & 255;
                                               if (!$4_1) {
                                                break block165
                                               }
                                               HEAP8[$3_1 + 491 | 0] = $4_1;
                                               break block165;
                                              }
                                              HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .9;
                                              HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .9;
                                              HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .9;
                                             }
                                             if (!(HEAPF64[$3_1 + 72 >> 3] < 5.0)) {
                                              break block166
                                             }
                                             $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                             if (!($2_1 >= 5.0)) {
                                              break block167
                                             }
                                             $46($10 + 176 | 0, $0_1);
                                             $2_1 = 0.0;
                                             $5_1 = 0.0;
                                             $6_1 = 1.0;
                                             $9_1 = HEAPF64[$10 + 176 >> 3];
                                             $12_1 = HEAPF64[$10 + 184 >> 3];
                                             $18_1 = HEAPF64[$10 + 192 >> 3];
                                             $19_1 = Math_sqrt($9_1 * $9_1 + $12_1 * $12_1 + $18_1 * $18_1);
                                             if ($19_1 > 1.0e-09) {
                                              $2_1 = 1.0 / $19_1;
                                              $6_1 = $18_1 * $2_1;
                                              $5_1 = $12_1 * $2_1;
                                              $2_1 = $9_1 * $2_1;
                                             }
                                             $12_1 = HEAPF64[$10 + 200 >> 3];
                                             $4_1 = HEAPU8[$3_1 + 502 | 0];
                                             $33($10 + 176 | 0, $0_1);
                                             $7_1 = HEAP32[264199];
                                             $7_1 = $7_1 << 13 ^ $7_1;
                                             $7_1 = $7_1 >>> 17 ^ $7_1;
                                             $7_1 = $7_1 << 5 ^ $7_1;
                                             $14_1 = $7_1 << 13 ^ $7_1;
                                             $14_1 = $14_1 >>> 17 ^ $14_1;
                                             $14_1 = $14_1 << 5 ^ $14_1;
                                             HEAP32[264199] = $14_1;
                                             $18_1 = $4_1 ? -1.0 : 1.0;
                                             $9_1 = $18_1 * .25;
                                             $8_1 = HEAPF64[$10 + 216 >> 3];
                                             $19_1 = $6_1 * 1.1 + $9_1 * $8_1 + (HEAPF64[$3_1 + 16 >> 3] + 0.0);
                                             $23_1 = HEAPF64[$10 + 208 >> 3];
                                             $21_1 = $5_1 * 1.1 + $9_1 * $23_1 + (HEAPF64[$3_1 + 8 >> 3] + 1.45);
                                             $26_1 = HEAPF64[$10 + 200 >> 3];
                                             $16_1 = $2_1 * 1.1 + $26_1 * $9_1 + (HEAPF64[$3_1 >> 3] + 0.0);
                                             $25_1 = HEAPU8[$3_1 + 489 | 0];
                                             if (!HEAPU8[1055312]) {
                                              $4_1 = 1055256;
                                              break block170;
                                             }
                                             if (!HEAPU8[1055376]) {
                                              $4_1 = 1055320;
                                              break block170;
                                             }
                                             if (!HEAPU8[1055440]) {
                                              $4_1 = 1055384;
                                              break block170;
                                             }
                                             if (!HEAPU8[1055504]) {
                                              $4_1 = 1055448;
                                              break block170;
                                             }
                                             if (!HEAPU8[1055568]) {
                                              $4_1 = 1055512;
                                              break block170;
                                             }
                                             if (!HEAPU8[1055632]) {
                                              $4_1 = 1055576;
                                              break block170;
                                             }
                                             if (!HEAPU8[1055696]) {
                                              $4_1 = 1055640;
                                              break block170;
                                             }
                                             if (!HEAPU8[1055760]) {
                                              $4_1 = 1055704;
                                              break block170;
                                             }
                                             if (!HEAPU8[1055824]) {
                                              $4_1 = 1055768;
                                              break block170;
                                             }
                                             if (!HEAPU8[1055888]) {
                                              $4_1 = 1055832;
                                              break block170;
                                             }
                                             if (!HEAPU8[1055952]) {
                                              $4_1 = 1055896;
                                              break block170;
                                             }
                                             if (!HEAPU8[1056016]) {
                                              $4_1 = 1055960;
                                              break block170;
                                             }
                                             if (!HEAPU8[1056080]) {
                                              $4_1 = 1056024;
                                              break block170;
                                             }
                                             if (!HEAPU8[1056144]) {
                                              $4_1 = 1056088;
                                              break block170;
                                             }
                                             if (!HEAPU8[1056208]) {
                                              $4_1 = 1056152;
                                              break block170;
                                             }
                                             if (!HEAPU8[1056272]) {
                                              $4_1 = 1056216;
                                              break block170;
                                             }
                                             if (!HEAPU8[1056336]) {
                                              $4_1 = 1056280;
                                              break block170;
                                             }
                                             if (!HEAPU8[1056400]) {
                                              $4_1 = 1056344;
                                              break block170;
                                             }
                                             if (!HEAPU8[1056464]) {
                                              $4_1 = 1056408;
                                              break block170;
                                             }
                                             if (!HEAPU8[1056528]) {
                                              $4_1 = 1056472;
                                              break block170;
                                             }
                                             if (!HEAPU8[1056592]) {
                                              $4_1 = 1056536;
                                              break block170;
                                             }
                                             if (!HEAPU8[1056656]) {
                                              $4_1 = 1056600;
                                              break block170;
                                             }
                                             if (!HEAPU8[1056720]) {
                                              $4_1 = 1056664;
                                              break block170;
                                             }
                                             if (HEAPU8[1056784]) {
                                              break block193
                                             }
                                             $4_1 = 1056728;
                                             break block170;
                                            }
                                            HEAP8[$3_1 + 488 | 0] = 9;
                                            HEAP32[$3_1 + 136 >> 2] = 0;
                                            HEAP32[$3_1 + 140 >> 2] = 0;
                                            HEAP8[$3_1 + 495 | 0] = 0;
                                            HEAP32[$3_1 + 72 >> 2] = 0;
                                            HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                            HEAP32[$3_1 + 64 >> 2] = 0;
                                            HEAP32[$3_1 + 68 >> 2] = 0;
                                            HEAP32[$3_1 + 248 >> 2] = 0;
                                            HEAP32[$3_1 + 252 >> 2] = 0;
                                            HEAPF64[$3_1 + 88 >> 3] = HEAPF64[$3_1 + 88 >> 3] + -260.0;
                                            $46($10 + 176 | 0, $0_1);
                                            $2_1 = HEAPF64[$10 + 176 >> 3];
                                            $5_1 = HEAPF64[$10 + 184 >> 3];
                                            $6_1 = HEAPF64[$10 + 192 >> 3];
                                            $9_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1 + $6_1 * $6_1);
                                            block195 : {
                                             if ($9_1 > 1.0e-09) {
                                              HEAP32[$3_1 + 176 >> 2] = 0;
                                              HEAP32[$3_1 + 180 >> 2] = 0;
                                              $9_1 = 1.0 / $9_1;
                                              $6_1 = $6_1 * $9_1;
                                              HEAPF64[$3_1 + 168 >> 3] = $6_1;
                                              $5_1 = $5_1 * $9_1;
                                              HEAPF64[$3_1 + 160 >> 3] = $5_1;
                                              $2_1 = $2_1 * $9_1;
                                              HEAPF64[$3_1 + 152 >> 3] = $2_1;
                                              if (HEAPU8[$3_1 + 489 | 0] != 2) {
                                               break block195
                                              }
                                              break block45;
                                             }
                                             HEAP32[$3_1 + 160 >> 2] = 0;
                                             HEAP32[$3_1 + 164 >> 2] = 0;
                                             HEAP32[$3_1 + 152 >> 2] = 0;
                                             HEAP32[$3_1 + 156 >> 2] = 0;
                                             HEAP32[$3_1 + 176 >> 2] = 0;
                                             HEAP32[$3_1 + 180 >> 2] = 0;
                                             HEAP32[$3_1 + 168 >> 2] = 0;
                                             HEAP32[$3_1 + 172 >> 2] = 1072693248;
                                             if (HEAPU8[$3_1 + 489 | 0] == 2) {
                                              break block45
                                             }
                                             $6_1 = 1.0;
                                             $2_1 = 0.0;
                                             $5_1 = 0.0;
                                            }
                                            $7_1 = HEAP32[287424];
                                            if ($7_1 >>> 0 > 63) {
                                             break block45
                                            }
                                            $4_1 = Math_imul($7_1, 80);
                                            HEAP32[$4_1 + 1149712 >> 2] = $24_1;
                                            HEAP32[$4_1 + 1149708 >> 2] = $0_1;
                                            HEAP32[$4_1 + 1149704 >> 2] = 14;
                                            $13_1 = HEAP32[$3_1 + 4 >> 2];
                                            HEAP32[$4_1 + 1149720 >> 2] = HEAP32[$3_1 >> 2];
                                            HEAP32[$4_1 + 1149724 >> 2] = $13_1;
                                            $15_1 = HEAP32[$3_1 + 12 >> 2];
                                            HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                            HEAP32[$4_1 + 1149732 >> 2] = $15_1;
                                            $13_1 = HEAP32[$3_1 + 20 >> 2];
                                            HEAP32[$4_1 + 1149736 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                            HEAP32[$4_1 + 1149740 >> 2] = $13_1;
                                            HEAP32[$4_1 + 1149776 >> 2] = 0;
                                            HEAP32[$4_1 + 1149780 >> 2] = 0;
                                            HEAP32[$4_1 + 1149768 >> 2] = 0;
                                            HEAP32[$4_1 + 1149772 >> 2] = 1072693248;
                                            HEAPF64[$4_1 + 1149760 >> 3] = $6_1;
                                            HEAPF64[$4_1 + 1149752 >> 3] = $5_1;
                                            HEAPF64[$4_1 + 1149744 >> 3] = $2_1;
                                            HEAP32[287424] = $7_1 + 1;
                                            $7_1 = HEAP32[264301] + 1 | 0;
                                            HEAP32[$4_1 + 1149716 >> 2] = $7_1;
                                            HEAP32[264301] = $7_1;
                                            break block45;
                                           }
                                           block196 : {
                                            if (!(HEAPF64[$3_1 + 64 >> 3] > 22.0)) {
                                             break block196
                                            }
                                            if (HEAPU8[1057200]) {
                                             break block196
                                            }
                                            if (!(HEAPU8[$3_1 + 494 | 0] & 12)) {
                                             break block196
                                            }
                                            if ($18($0_1, 12)) {
                                             break block49
                                            }
                                            $15_1 = HEAPU8[$3_1 + 489 | 0];
                                           }
                                           HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .8;
                                           HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .8;
                                           HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .8;
                                           if (($15_1 & 255) == 2) {
                                            $15_1 = $0_1;
                                            $13_1 = Math_imul($0_1, 528);
                                            $14_1 = $13_1 + 1054200 | 0;
                                            $25_1 = $0_1 ^ 1;
                                            $24_1 = Math_imul($25_1, 528);
                                            $28_1 = HEAPU8[$24_1 + 1054688 | 0];
                                            $22_1 = HEAPF64[$24_1 + 1054312 >> 3];
                                            $4_1 = $24_1 + 1054200 | 0;
                                            $24_1 = HEAPF64[($25_1 << 3) + 1057208 >> 3] > 0.0 ? Math_imul($25_1, 24) + 1057224 | 0 : $4_1;
                                            $5_1 = HEAPF64[$24_1 >> 3] - HEAPF64[$13_1 + 1054200 >> 3];
                                            $12_1 = HEAPF64[$24_1 + 8 >> 3] - HEAPF64[$13_1 + 1054208 >> 3];
                                            $8_1 = HEAPF64[$24_1 + 16 >> 3] - HEAPF64[$13_1 + 1054216 >> 3];
                                            $20_1 = Math_sqrt($5_1 * $5_1 + $12_1 * $12_1 + $8_1 * $8_1);
                                            if (!($20_1 < .4)) {
                                             $2_1 = $127($5_1, $8_1);
                                             $6_1 = HEAPF64[$14_1 + 48 >> 3];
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
                                             HEAPF64[$14_1 + 48 >> 3] = $6_1 + $2_1 * .4;
                                             $2_1 = $125($12_1 / $20_1);
                                             $6_1 = HEAPF64[$14_1 + 56 >> 3];
                                             HEAPF64[$14_1 + 56 >> 3] = $6_1 + ($2_1 - $6_1) * .4;
                                            }
                                            $2_1 = HEAPF64[$14_1 + 64 >> 3];
                                            block327 : {
                                             if (!($2_1 < 2.0)) {
                                              break block327
                                             }
                                             block528 : {
                                              if (!($20_1 > 1.0e-09)) {
                                               $6_1 = 0.0;
                                               $17 = 1.0;
                                               $9_1 = 0.0;
                                               break block528;
                                              }
                                              $9_1 = 1.0 / $20_1;
                                              $17 = $8_1 * $9_1;
                                              $6_1 = $12_1 * $9_1;
                                              $9_1 = $5_1 * $9_1;
                                             }
                                             $24_1 = HEAP32[287424];
                                             if ($24_1 >>> 0 > 63) {
                                              break block327
                                             }
                                             $13_1 = Math_imul($24_1, 80);
                                             HEAP32[$13_1 + 1149712 >> 2] = $25_1;
                                             HEAP32[$13_1 + 1149708 >> 2] = $15_1;
                                             HEAP32[$13_1 + 1149704 >> 2] = 32;
                                             $25_1 = HEAP32[$14_1 + 4 >> 2];
                                             HEAP32[$13_1 + 1149720 >> 2] = HEAP32[$14_1 >> 2];
                                             HEAP32[$13_1 + 1149724 >> 2] = $25_1;
                                             $15_1 = HEAP32[$14_1 + 12 >> 2];
                                             HEAP32[$13_1 + 1149728 >> 2] = HEAP32[$14_1 + 8 >> 2];
                                             HEAP32[$13_1 + 1149732 >> 2] = $15_1;
                                             $25_1 = HEAP32[$14_1 + 20 >> 2];
                                             HEAP32[$13_1 + 1149736 >> 2] = HEAP32[$14_1 + 16 >> 2];
                                             HEAP32[$13_1 + 1149740 >> 2] = $25_1;
                                             HEAP32[$13_1 + 1149776 >> 2] = 0;
                                             HEAP32[$13_1 + 1149780 >> 2] = 0;
                                             HEAP32[$13_1 + 1149768 >> 2] = 0;
                                             HEAP32[$13_1 + 1149772 >> 2] = 1072693248;
                                             HEAPF64[$13_1 + 1149760 >> 3] = $17;
                                             HEAPF64[$13_1 + 1149752 >> 3] = $6_1;
                                             HEAPF64[$13_1 + 1149744 >> 3] = $9_1;
                                             HEAP32[287424] = $24_1 + 1;
                                             $15_1 = HEAP32[264301] + 1 | 0;
                                             HEAP32[$13_1 + 1149716 >> 2] = $15_1;
                                             HEAP32[264301] = $15_1;
                                            }
                                            block1229 : {
                                             block1130 : {
                                              block731 : {
                                               if (1 << $28_1 & 1852416 ? $28_1 >>> 0 <= 20 : 0) {
                                                break block731
                                               }
                                               if (!($22_1 <= 0.0)) {
                                                break block731
                                               }
                                               if (!($20_1 < 75.0)) {
                                                break block731
                                               }
                                               $22_1 = 1.0;
                                               $2_1 = $2_1 / 14.0;
                                               $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                               $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                                               $9_1 = (($28_1 | 0) == 11 ? .25 : 1.0) * (($20_1 * .85 + 12.0) * ($2_1 * $2_1 * (3.0 - ($2_1 + $2_1))));
                                               $6_1 = 0.0;
                                               $17 = 0.0;
                                               if ($20_1 > 1.0e-09) {
                                                $2_1 = 1.0 / $20_1;
                                                $22_1 = $8_1 * $2_1;
                                                $17 = $12_1 * $2_1;
                                                $6_1 = $5_1 * $2_1;
                                               }
                                               $2_1 = $20_1 + -2.2;
                                               $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                               $2_1 = $2_1 > 0.0 ? $2_1 : 0.0;
                                               $5_1 = $1_1 * $9_1;
                                               $5_1 = $5_1 != $5_1 ? $2_1 : $5_1;
                                               $2_1 = $2_1 > $5_1 ? $5_1 : $2_1;
                                               $5_1 = HEAPF64[$4_1 + 16 >> 3] - $2_1 * $22_1;
                                               HEAPF64[$4_1 + 16 >> 3] = $5_1;
                                               HEAPF64[$4_1 + 8 >> 3] = HEAPF64[$4_1 + 8 >> 3] - $2_1 * $17;
                                               $12_1 = HEAPF64[$4_1 >> 3] - $2_1 * $6_1;
                                               HEAPF64[$4_1 >> 3] = $12_1;
                                               $5_1 = $7($12_1, $5_1);
                                               if ($5_1 > HEAPF64[$4_1 + 8 >> 3]) {
                                                HEAPF64[$4_1 + 8 >> 3] = $5_1
                                               }
                                               if ($2_1 > .02) {
                                                HEAPF64[$4_1 + 40 >> 3] = $22_1 * -8.0;
                                                HEAPF64[$4_1 + 32 >> 3] = $17 * -8.0;
                                                HEAPF64[$4_1 + 24 >> 3] = $6_1 * -8.0;
                                               }
                                               $2_1 = HEAPF64[$14_1 + 64 >> 3];
                                               if (!($20_1 < 3.4)) {
                                                break block731
                                               }
                                               if (($28_1 | 0) == 11) {
                                                break block731
                                               }
                                               if ($2_1 > 8.0) {
                                                break block1130
                                               }
                                              }
                                              if (!($2_1 > 66.0)) {
                                               break block1229
                                              }
                                              if (HEAPF64[$14_1 + 8 >> 3] - $7(HEAPF64[$14_1 >> 3], HEAPF64[$14_1 + 16 >> 3]) > 4.0) {
                                               HEAP8[$14_1 + 508 | 0] = 1
                                              }
                                              HEAP8[$14_1 + 495 | 0] = 0;
                                              HEAP32[$14_1 + 72 >> 2] = 0;
                                              HEAP32[$14_1 + 76 >> 2] = -1074790400;
                                              HEAP32[$14_1 + 64 >> 2] = 0;
                                              HEAP32[$14_1 + 68 >> 2] = 0;
                                              HEAP8[$14_1 + 488 | 0] = 1;
                                              HEAP32[$14_1 + 248 >> 2] = 0;
                                              HEAP32[$14_1 + 252 >> 2] = 0;
                                              break block45;
                                             }
                                             HEAP8[$14_1 + 493 | 0] = 2;
                                             HEAP8[$14_1 + 488 | 0] = 6;
                                             HEAP32[$14_1 + 136 >> 2] = 0;
                                             HEAP32[$14_1 + 140 >> 2] = 0;
                                             $2_1 = +($7_1 << 8 >> 24) / 127.0;
                                             $5_1 = +($7_1 >> 24) / 127.0;
                                             $15_1 = 0;
                                             block1432 : {
                                              if ($2_1 * $2_1 + $5_1 * $5_1 < .16) {
                                               break block1432
                                              }
                                              if (!(Math_abs($5_1) >= Math_abs($2_1))) {
                                               $15_1 = $2_1 < 0.0 ? 3 : 4;
                                               break block1432;
                                              }
                                              $15_1 = $5_1 > 0.0 ? 1 : 2;
                                             }
                                             HEAP8[$14_1 + 491 | 0] = $15_1;
                                             HEAP8[$14_1 + 495 | 0] = 0;
                                             HEAP32[$14_1 + 72 >> 2] = 0;
                                             HEAP32[$14_1 + 76 >> 2] = -1074790400;
                                             HEAP32[$14_1 + 248 >> 2] = 0;
                                             HEAP32[$14_1 + 252 >> 2] = 0;
                                             HEAP32[$14_1 + 64 >> 2] = 0;
                                             HEAP32[$14_1 + 68 >> 2] = 1073741824;
                                             $14_1 = HEAPU8[$4_1 + 488 | 0];
                                             if ($14_1 >>> 0 > 8) {
                                              break block1229
                                             }
                                             if (!(1 << $14_1 & 274)) {
                                              break block1229
                                             }
                                             HEAP8[$4_1 + 495 | 0] = 0;
                                             HEAP32[$4_1 + 72 >> 2] = 0;
                                             HEAP32[$4_1 + 76 >> 2] = -1074790400;
                                             HEAP32[$4_1 + 64 >> 2] = 0;
                                             HEAP32[$4_1 + 68 >> 2] = 0;
                                             HEAP8[$4_1 + 488 | 0] = 13;
                                             HEAP32[$4_1 + 248 >> 2] = 0;
                                             HEAP32[$4_1 + 252 >> 2] = 0;
                                             HEAP8[$4_1 + 490 | 0] = 3;
                                             HEAP32[$4_1 + 144 >> 2] = 0;
                                             HEAP32[$4_1 + 148 >> 2] = 1077542912;
                                            }
                                            break block45;
                                           }
                                           $26_1 = HEAPF64[$3_1 + 16 >> 3] + 0.0;
                                           HEAPF64[$10 + 192 >> 3] = $26_1;
                                           $17 = HEAPF64[$3_1 + 8 >> 3] + 1.35;
                                           HEAPF64[$10 + 184 >> 3] = $17;
                                           $20_1 = HEAPF64[$3_1 >> 3] + 0.0;
                                           HEAPF64[$10 + 176 >> 3] = $20_1;
                                           $5_1 = HEAPF64[$11_1 + 8 >> 3] + 1.1;
                                           HEAPF64[$10 + 112 >> 3] = $5_1;
                                           $6_1 = HEAPF64[$11_1 >> 3] + 0.0;
                                           HEAPF64[$10 + 104 >> 3] = $6_1;
                                           $12_1 = HEAPF64[$11_1 + 16 >> 3] + 0.0;
                                           HEAPF64[$10 + 120 >> 3] = $12_1;
                                           $19_1 = 1.0;
                                           $21_1 = 0.0;
                                           $16_1 = 0.0;
                                           $8_1 = 1.0;
                                           $6_1 = $6_1 - $20_1;
                                           $9_1 = $5_1 - $17;
                                           $12_1 = $12_1 - $26_1;
                                           $5_1 = Math_sqrt($6_1 * $6_1 + $9_1 * $9_1 + $12_1 * $12_1);
                                           if ($5_1 > 1.0e-09) {
                                            $5_1 = 1.0 / $5_1;
                                            $8_1 = $12_1 * $5_1;
                                            $21_1 = $6_1 * $5_1;
                                            $16_1 = $9_1 * $5_1;
                                           }
                                           $7_1 = $3_1 + 152 | 0;
                                           $23_1 = 0.0;
                                           $22_1 = HEAPF64[$3_1 + 152 >> 3];
                                           $5_1 = $2_1 != $2_1 ? 1.0 : $2_1;
                                           $5_1 = ($5_1 < 1.0 ? $5_1 : 1.0) * .05;
                                           $21_1 = $22_1 + $5_1 * ($21_1 - $22_1);
                                           $22_1 = HEAPF64[$3_1 + 160 >> 3];
                                           $16_1 = $22_1 + $5_1 * ($16_1 - $22_1);
                                           $22_1 = HEAPF64[$3_1 + 168 >> 3];
                                           $5_1 = $22_1 + $5_1 * ($8_1 - $22_1);
                                           $8_1 = Math_sqrt($21_1 * $21_1 + $16_1 * $16_1 + $5_1 * $5_1);
                                           if ($8_1 > 1.0e-09) {
                                            $18_1 = 1.0 / $8_1;
                                            $19_1 = $5_1 * $18_1;
                                            $23_1 = $16_1 * $18_1;
                                            $5_1 = $21_1 * $18_1;
                                           } else {
                                            $5_1 = 0.0
                                           }
                                           HEAPF64[$3_1 + 152 >> 3] = $5_1;
                                           HEAPF64[$3_1 + 168 >> 3] = $19_1;
                                           HEAPF64[$3_1 + 160 >> 3] = $23_1;
                                           $8_1 = HEAPF64[$3_1 + 64 >> 3];
                                           $5_1 = HEAPF64[$3_1 + 176 >> 3] + $1_1 * 900.0 * ($8_1 * .12 + 1.0);
                                           $5_1 = $5_1 != $5_1 ? 6.0e3 : $5_1;
                                           $16_1 = $5_1 < 6.0e3 ? $5_1 : 6.0e3;
                                           HEAPF64[$3_1 + 176 >> 3] = $16_1;
                                           $15_1 = HEAP32[$7_1 + 4 >> 2];
                                           HEAP32[$10 + 128 >> 2] = HEAP32[$7_1 >> 2];
                                           HEAP32[$10 + 132 >> 2] = $15_1;
                                           $13_1 = HEAP32[$7_1 + 20 >> 2];
                                           HEAP32[$10 + 144 >> 2] = HEAP32[$7_1 + 16 >> 2];
                                           HEAP32[$10 + 148 >> 2] = $13_1;
                                           $15_1 = HEAP32[$7_1 + 12 >> 2];
                                           HEAP32[$10 + 136 >> 2] = HEAP32[$7_1 + 8 >> 2];
                                           HEAP32[$10 + 140 >> 2] = $15_1;
                                           $18_1 = HEAPF64[$10 + 128 >> 3];
                                           $19_1 = HEAPF64[$10 + 144 >> 3];
                                           (wasm2js_i32$0 = $3_1, wasm2js_f64$0 = $127($18_1, $19_1)), HEAPF64[wasm2js_i32$0 + 48 >> 3] = wasm2js_f64$0;
                                           $21_1 = HEAPF64[$10 + 136 >> 3];
                                           (wasm2js_i32$0 = $3_1, wasm2js_f64$0 = $125($21_1)), HEAPF64[wasm2js_i32$0 + 56 >> 3] = wasm2js_f64$0;
                                           $5_1 = $12_1 * $19_1 + ($6_1 * $18_1 + $9_1 * $21_1);
                                           $23_1 = $12_1 - $19_1 * $5_1;
                                           $22_1 = $23_1 * $23_1;
                                           $23_1 = $6_1 - $18_1 * $5_1;
                                           $29_1 = $23_1 * $23_1;
                                           $23_1 = $9_1 - $21_1 * $5_1;
                                           $23_1 = Math_sqrt($22_1 + ($29_1 + $23_1 * $23_1));
                                           $14_1 = HEAPU8[1057200];
                                           $25_1 = HEAPU8[$11_1 + 489 | 0];
                                           $29_1 = HEAPF64[$11_1 + 400 >> 3];
                                           $22_1 = HEAPF64[$11_1 + 112 >> 3];
                                           block202 : {
                                            block203 : {
                                             block201 : {
                                              $28_1 = HEAPU8[$11_1 + 488 | 0];
                                              block200 : {
                                               if (($28_1 | 0) != 9) {
                                                break block200
                                               }
                                               if (($25_1 & 255) == 2) {
                                                break block200
                                               }
                                               if (!($14_1 & 255)) {
                                                break block201
                                               }
                                              }
                                              if (($14_1 & 255) != 1) {
                                               break block202
                                              }
                                              $2_1 = HEAPF64[132149];
                                              break block203;
                                             }
                                             if (!($5_1 < $16_1)) {
                                              break block202
                                             }
                                             if (!($23_1 < 3.0)) {
                                              break block202
                                             }
                                             HEAP32[264334] = 0;
                                             HEAP32[264335] = 0;
                                             HEAP8[1057200] = 1;
                                             $2_1 = 0.0;
                                             $25_1 = HEAP32[287424];
                                             if ($25_1 >>> 0 > 63) {
                                              break block203
                                             }
                                             $14_1 = Math_imul($25_1, 80);
                                             HEAP32[$14_1 + 1149712 >> 2] = $24_1;
                                             HEAP32[$14_1 + 1149708 >> 2] = $0_1;
                                             HEAP32[$14_1 + 1149704 >> 2] = 29;
                                             $13_1 = HEAP32[$7_1 + 4 >> 2];
                                             HEAP32[$14_1 + 1149744 >> 2] = HEAP32[$7_1 >> 2];
                                             HEAP32[$14_1 + 1149748 >> 2] = $13_1;
                                             $15_1 = HEAP32[$7_1 + 12 >> 2];
                                             HEAP32[$14_1 + 1149752 >> 2] = HEAP32[$7_1 + 8 >> 2];
                                             HEAP32[$14_1 + 1149756 >> 2] = $15_1;
                                             $13_1 = HEAP32[$7_1 + 20 >> 2];
                                             HEAP32[$14_1 + 1149760 >> 2] = HEAP32[$7_1 + 16 >> 2];
                                             HEAP32[$14_1 + 1149764 >> 2] = $13_1;
                                             HEAP32[$14_1 + 1149776 >> 2] = 0;
                                             HEAP32[$14_1 + 1149780 >> 2] = 0;
                                             HEAP32[$14_1 + 1149768 >> 2] = 0;
                                             HEAP32[$14_1 + 1149772 >> 2] = 1072693248;
                                             HEAP32[287424] = $25_1 + 1;
                                             HEAPF64[$14_1 + 1149736 >> 3] = $26_1 + $12_1 * .5;
                                             HEAPF64[$14_1 + 1149728 >> 3] = $17 + $9_1 * .5;
                                             HEAPF64[$14_1 + 1149720 >> 3] = $20_1 + $6_1 * .5;
                                             $7_1 = HEAP32[264301] + 1 | 0;
                                             HEAP32[$14_1 + 1149716 >> 2] = $7_1;
                                             HEAP32[264301] = $7_1;
                                            }
                                            $6_1 = $8_1 != $8_1 ? 20.0 : $8_1;
                                            HEAPF64[$3_1 + 64 >> 3] = $6_1 < 20.0 ? $6_1 : 20.0;
                                            $6_1 = $4_1 & 3 ? .075 : 0.0;
                                            HEAPF64[132149] = ($0_1 ? -$6_1 : $6_1) + $2_1;
                                            break block204;
                                           }
                                           if (!($22_1 <= 0.0)) {
                                            break block204
                                           }
                                           if (!($5_1 > 0.0) | (!($5_1 < $16_1) | !($23_1 < 2.6))) {
                                            break block204
                                           }
                                           if (1 << $28_1 & 1327104 ? $28_1 >>> 0 <= 20 : 0) {
                                            break block204
                                           }
                                           if (!(($28_1 | 0) == 11 & $29_1 <= 0.0)) {
                                            $27($0_1, $24_1, $2_1 * 2.9);
                                            block208 : {
                                             if (($28_1 | 0) == 13) {
                                              break block208
                                             }
                                             HEAP8[$11_1 + 495 | 0] = 0;
                                             HEAP32[$11_1 + 72 >> 2] = 0;
                                             HEAP32[$11_1 + 76 >> 2] = -1074790400;
                                             HEAP8[$11_1 + 488 | 0] = 13;
                                             HEAP8[$11_1 + 490 | 0] = 3;
                                             HEAP32[$11_1 + 248 >> 2] = 0;
                                             HEAP32[$11_1 + 252 >> 2] = 0;
                                             $7_1 = HEAP32[287424];
                                             if ($7_1 >>> 0 > 63) {
                                              break block208
                                             }
                                             $4_1 = Math_imul($7_1, 80);
                                             HEAP32[$4_1 + 1149712 >> 2] = $24_1;
                                             HEAP32[$4_1 + 1149708 >> 2] = $0_1;
                                             HEAP32[$4_1 + 1149704 >> 2] = 30;
                                             $15_1 = HEAP32[$10 + 108 >> 2];
                                             HEAP32[$4_1 + 1149720 >> 2] = HEAP32[$10 + 104 >> 2];
                                             HEAP32[$4_1 + 1149724 >> 2] = $15_1;
                                             $13_1 = HEAP32[$10 + 116 >> 2];
                                             HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$10 + 112 >> 2];
                                             HEAP32[$4_1 + 1149732 >> 2] = $13_1;
                                             $15_1 = HEAP32[$10 + 124 >> 2];
                                             HEAP32[$4_1 + 1149736 >> 2] = HEAP32[$10 + 120 >> 2];
                                             HEAP32[$4_1 + 1149740 >> 2] = $15_1;
                                             $13_1 = HEAP32[$10 + 132 >> 2];
                                             HEAP32[$4_1 + 1149744 >> 2] = HEAP32[$10 + 128 >> 2];
                                             HEAP32[$4_1 + 1149748 >> 2] = $13_1;
                                             $15_1 = HEAP32[$10 + 140 >> 2];
                                             HEAP32[$4_1 + 1149752 >> 2] = HEAP32[$10 + 136 >> 2];
                                             HEAP32[$4_1 + 1149756 >> 2] = $15_1;
                                             $13_1 = HEAP32[$10 + 148 >> 2];
                                             HEAP32[$4_1 + 1149760 >> 2] = HEAP32[$10 + 144 >> 2];
                                             HEAP32[$4_1 + 1149764 >> 2] = $13_1;
                                             $14_1 = HEAP32[264301] + 1 | 0;
                                             HEAP32[$4_1 + 1149716 >> 2] = $14_1;
                                             HEAP32[264301] = $14_1;
                                             HEAP32[$4_1 + 1149776 >> 2] = 0;
                                             HEAP32[$4_1 + 1149780 >> 2] = 0;
                                             HEAP32[$4_1 + 1149768 >> 2] = 0;
                                             HEAP32[$4_1 + 1149772 >> 2] = 1072693248;
                                             HEAP32[287424] = $7_1 + 1;
                                            }
                                            HEAP32[$11_1 + 272 >> 2] = 0;
                                            HEAP32[$11_1 + 276 >> 2] = 0;
                                            HEAP32[$11_1 + 64 >> 2] = 0;
                                            HEAP32[$11_1 + 68 >> 2] = 1073741824;
                                            HEAP32[$11_1 + 144 >> 2] = 0;
                                            HEAP32[$11_1 + 148 >> 2] = 1077149696;
                                            HEAP8[$3_1 + 495 | 0] = 1;
                                            HEAPF64[$11_1 + 40 >> 3] = $19_1 * 22.0;
                                            HEAPF64[$11_1 + 32 >> 3] = $21_1 * 22.0;
                                            HEAPF64[$11_1 + 24 >> 3] = $18_1 * 22.0;
                                            if (!(HEAPF64[$11_1 + 80 >> 3] <= 0.0)) {
                                             break block204
                                            }
                                            $31($0_1, $24_1, 0, 3, $10 + 128 | 0);
                                            break block204;
                                           }
                                           block210 : {
                                            if (($25_1 & 255) != 4) {
                                             $7_1 = HEAP32[264198];
                                             $6_1 = 9.0;
                                             break block210;
                                            }
                                            $27($24_1, $0_1, $2_1 * 2.2);
                                            $6_1 = 3.0;
                                            $7_1 = HEAP32[264198];
                                            if (($7_1 >>> 0) % 6 | 0) {
                                             break block210
                                            }
                                            $14_1 = HEAP32[287424];
                                            if ($14_1 >>> 0 > 63) {
                                             break block210
                                            }
                                            $4_1 = Math_imul($14_1, 80);
                                            HEAP32[$4_1 + 1149712 >> 2] = $0_1;
                                            HEAP32[$4_1 + 1149708 >> 2] = $24_1;
                                            HEAP32[$4_1 + 1149704 >> 2] = 35;
                                            $15_1 = HEAP32[$10 + 108 >> 2];
                                            HEAP32[$4_1 + 1149720 >> 2] = HEAP32[$10 + 104 >> 2];
                                            HEAP32[$4_1 + 1149724 >> 2] = $15_1;
                                            $13_1 = HEAP32[$10 + 116 >> 2];
                                            HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$10 + 112 >> 2];
                                            HEAP32[$4_1 + 1149732 >> 2] = $13_1;
                                            $15_1 = HEAP32[$10 + 124 >> 2];
                                            HEAP32[$4_1 + 1149736 >> 2] = HEAP32[$10 + 120 >> 2];
                                            HEAP32[$4_1 + 1149740 >> 2] = $15_1;
                                            $13_1 = HEAP32[$10 + 132 >> 2];
                                            HEAP32[$4_1 + 1149744 >> 2] = HEAP32[$10 + 128 >> 2];
                                            HEAP32[$4_1 + 1149748 >> 2] = $13_1;
                                            $15_1 = HEAP32[$10 + 140 >> 2];
                                            HEAP32[$4_1 + 1149752 >> 2] = HEAP32[$10 + 136 >> 2];
                                            HEAP32[$4_1 + 1149756 >> 2] = $15_1;
                                            $13_1 = HEAP32[$10 + 148 >> 2];
                                            HEAP32[$4_1 + 1149760 >> 2] = HEAP32[$10 + 144 >> 2];
                                            HEAP32[$4_1 + 1149764 >> 2] = $13_1;
                                            $25_1 = HEAP32[264301] + 1 | 0;
                                            HEAP32[$4_1 + 1149716 >> 2] = $25_1;
                                            HEAP32[264301] = $25_1;
                                            HEAP32[$4_1 + 1149776 >> 2] = 0;
                                            HEAP32[$4_1 + 1149780 >> 2] = 1072693248;
                                            HEAP32[$4_1 + 1149768 >> 2] = 858993459;
                                            HEAP32[$4_1 + 1149772 >> 2] = 1071854387;
                                            HEAP32[287424] = $14_1 + 1;
                                           }
                                           HEAPF64[$11_1 + 40 >> 3] = $19_1 * 15.0;
                                           HEAPF64[$11_1 + 32 >> 3] = $21_1 * 15.0;
                                           HEAPF64[$11_1 + 24 >> 3] = $18_1 * 15.0;
                                           $2_1 = HEAPF64[$11_1 + 104 >> 3] - $2_1 * $6_1;
                                           HEAPF64[$11_1 + 104 >> 3] = $2_1;
                                           if (!($7_1 & 3)) {
                                            $27($0_1, $24_1, 1.6);
                                            $2_1 = HEAPF64[$11_1 + 104 >> 3];
                                           }
                                           if (!($2_1 <= 0.0)) {
                                            break block204
                                           }
                                           $36($24_1, $10 + 104 | 0, $10 + 128 | 0);
                                           break block204;
                                          }
                                          block21433 : {
                                           switch (HEAPU8[$3_1 + 509 | 0] - 1 | 0) {
                                           case 1:
                                            $6_1 = HEAPF64[$3_1 + 168 >> 3];
                                            $19_1 = HEAPF64[$3_1 + 64 >> 3];
                                            $2_1 = $19_1 / 9.0;
                                            $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                            $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                                            $9_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
                                            $2_1 = $9_1 * 3.14159265;
                                            $5_1 = HEAPU8[$3_1 + 502 | 0] == 1 ? $2_1 : -$2_1;
                                            $2_1 = $120($5_1);
                                            $1_1 = HEAPF64[$3_1 + 152 >> 3];
                                            $12_1 = $124($5_1);
                                            $21_1 = HEAPF64[$3_1 + 8 >> 3];
                                            $16_1 = HEAPF64[$11_1 + 8 >> 3];
                                            $18_1 = HEAPF64[$3_1 + 192 >> 3];
                                            $8_1 = HEAPF64[$3_1 >> 3];
                                            $23_1 = HEAPF64[$3_1 + 16 >> 3];
                                            $5_1 = HEAPF64[$3_1 + 176 >> 3];
                                            $26_1 = $5_1 + (2.2 - $5_1) * $9_1;
                                            $5_1 = HEAPF64[$11_1 >> 3] + $26_1 * ($1_1 * $2_1 - $6_1 * $12_1);
                                            $6_1 = HEAPF64[$11_1 + 16 >> 3] + $26_1 * ($1_1 * $12_1 + $6_1 * $2_1);
                                            $2_1 = $7($5_1, $6_1);
                                            HEAP32[$3_1 + 112 >> 2] = 0;
                                            HEAP32[$3_1 + 116 >> 2] = 1073741824;
                                            HEAPF64[$3_1 + 16 >> 3] = $6_1;
                                            HEAPF64[$3_1 >> 3] = $5_1;
                                            HEAPF64[$3_1 + 40 >> 3] = ($6_1 - $23_1) * 60.0;
                                            HEAPF64[$3_1 + 24 >> 3] = ($5_1 - $8_1) * 60.0;
                                            $9_1 = $18_1 + $9_1 * ($16_1 - $18_1);
                                            $9_1 = $9_1 != $9_1 ? $2_1 : $9_1;
                                            $2_1 = $2_1 != $2_1 ? $9_1 : $2_1;
                                            $2_1 = $2_1 < $9_1 ? $9_1 : $2_1;
                                            HEAPF64[$3_1 + 8 >> 3] = $2_1;
                                            HEAPF64[$3_1 + 32 >> 3] = ($2_1 - $21_1) * 60.0;
                                            $4_1 = $7($5_1, $6_1) + .05 > $2_1;
                                            HEAP8[$3_1 + 497 | 0] = $4_1;
                                            HEAP8[$3_1 + 498 | 0] = $4_1 ^ 1;
                                            $25($0_1, .9);
                                            if (!($19_1 >= 9.0)) {
                                             break block49
                                            }
                                            $4_1 = $3_1 + 24 | 0;
                                            HEAP32[$4_1 + 16 >> 2] = 0;
                                            HEAP32[$4_1 + 20 >> 2] = 0;
                                            HEAP32[$4_1 + 8 >> 2] = 0;
                                            HEAP32[$4_1 + 12 >> 2] = 0;
                                            HEAP32[$4_1 >> 2] = 0;
                                            HEAP32[$4_1 + 4 >> 2] = 0;
                                            HEAP8[$3_1 + 509 | 0] = 0;
                                            $24($0_1);
                                            HEAP32[$11_1 + 400 >> 2] = 0;
                                            HEAP32[$11_1 + 404 >> 2] = 1077805056;
                                            $25($0_1, 1.0);
                                            $18($0_1, 31);
                                            break block49;
                                           case 0:
                                            $25($0_1, .7);
                                            $46($10 + 176 | 0, $0_1);
                                            $5_1 = HEAPF64[$10 + 200 >> 3];
                                            $6_1 = 0.0;
                                            $9_1 = 0.0;
                                            $12_1 = 1.0;
                                            $2_1 = HEAPF64[$10 + 176 >> 3];
                                            $18_1 = HEAPF64[$10 + 184 >> 3];
                                            $19_1 = HEAPF64[$10 + 192 >> 3];
                                            $21_1 = Math_sqrt($2_1 * $2_1 + $18_1 * $18_1 + $19_1 * $19_1);
                                            if ($21_1 > 1.0e-09) {
                                             $6_1 = 1.0 / $21_1;
                                             $12_1 = $19_1 * $6_1;
                                             $9_1 = $18_1 * $6_1;
                                             $6_1 = $2_1 * $6_1;
                                            }
                                            $2_1 = $5_1 * 8.5;
                                            $2_1 = $2_1 != $2_1 ? 78.0 : $2_1;
                                            $22_1 = $2_1 > 78.0 ? $2_1 : 78.0;
                                            $18_1 = HEAPF64[$3_1 + 64 >> 3];
                                            $2_1 = ($18_1 + 1.5) / 4.5;
                                            $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                                            $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
                                            $2_1 = $22_1 * ($2_1 * $2_1 * (3.0 - ($2_1 + $2_1)));
                                            if ($5_1 - $1_1 * $2_1 <= 2.15) {
                                             break block216
                                            }
                                            block217 : {
                                             if ($18_1 > 40.0) {
                                              break block217
                                             }
                                             $4_1 = HEAPU8[$11_1 + 488 | 0];
                                             if (1 << $4_1 & 1327104 ? $4_1 >>> 0 <= 20 : 0) {
                                              break block217
                                             }
                                             if (!($18_1 > 4.0)) {
                                              break block219
                                             }
                                             if (!(HEAPU8[$3_1 + 494 | 0] & 26)) {
                                              break block219
                                             }
                                             HEAP8[$3_1 + 509 | 0] = 0;
                                             if ($18($0_1, 26)) {
                                              break block49
                                             }
                                             HEAP8[$3_1 + 509 | 0] = 1;
                                             break block219;
                                            }
                                            HEAPF64[$3_1 + 40 >> 3] = $12_1 * 18.0;
                                            HEAPF64[$3_1 + 32 >> 3] = $9_1 * 18.0;
                                            HEAPF64[$3_1 + 24 >> 3] = $6_1 * 18.0;
                                            $2_1 = HEAPF64[$3_1 + 16 >> 3];
                                            $5_1 = HEAPF64[$3_1 >> 3];
                                            break block220;
                                           default:
                                            break block21433;
                                           };
                                          }
                                          $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                          $6_1 = ($2_1 + -8.0) / 7.0;
                                          $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
                                          $6_1 = Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0);
                                          $6_1 = $6_1 * $6_1 * (3.0 - ($6_1 + $6_1));
                                          $19_1 = $7_1 & 32 ? 1.0 : $7_1 & 64 ? -1.0 : 0.0;
                                          $4_1 = 0;
                                          block22234 : {
                                           if (HEAPU8[$3_1 + 499 | 0]) {
                                            break block22234
                                           }
                                           $4_1 = 1;
                                           if ($9_1 * $9_1 + $5_1 * $5_1 > .05) {
                                            break block22234
                                           }
                                           $4_1 = $19_1 != 0.0;
                                          }
                                          $6_1 = 1.0 - $6_1;
                                          $33($10 + 176 | 0, $0_1);
                                          if (!($4_1 ? $2_1 < 10.0 : 0)) {
                                           $12_1 = HEAPF64[$3_1 + 168 >> 3];
                                           $9_1 = HEAPF64[$3_1 + 160 >> 3];
                                           $18_1 = HEAPF64[$3_1 + 152 >> 3];
                                           break block226;
                                          }
                                          $21_1 = HEAPF64[$3_1 + 168 >> 3];
                                          $16_1 = HEAPF64[$3_1 + 160 >> 3];
                                          $8_1 = HEAPF64[$3_1 + 152 >> 3];
                                          $12_1 = 1.0;
                                          $18_1 = 0.0;
                                          $20_1 = 1.0;
                                          $23_1 = $5_1 * HEAPF64[$10 + 176 >> 3] + $9_1 * HEAPF64[$10 + 200 >> 3];
                                          $5_1 = $5_1 * HEAPF64[$10 + 192 >> 3] + $9_1 * HEAPF64[$10 + 216 >> 3];
                                          $9_1 = Math_sqrt($19_1 * $19_1 + $23_1 * $23_1 + $5_1 * $5_1);
                                          if ($9_1 > 1.0e-09) {
                                           $9_1 = 1.0 / $9_1;
                                           $20_1 = $5_1 * $9_1;
                                           $26_1 = $23_1 * $9_1;
                                           $17 = $19_1 * $9_1;
                                          }
                                          $9_1 = 0.0;
                                          $5_1 = $8_1 + ($26_1 - $8_1) * .1;
                                          $19_1 = $16_1 + ($17 - $16_1) * .1;
                                          $21_1 = $21_1 + ($20_1 - $21_1) * .1;
                                          $16_1 = Math_sqrt($5_1 * $5_1 + $19_1 * $19_1 + $21_1 * $21_1);
                                          if ($16_1 > 1.0e-09) {
                                           $18_1 = 1.0 / $16_1;
                                           $12_1 = $21_1 * $18_1;
                                           $9_1 = $19_1 * $18_1;
                                           $18_1 = $5_1 * $18_1;
                                          }
                                          HEAPF64[$3_1 + 168 >> 3] = $12_1;
                                          HEAPF64[$3_1 + 160 >> 3] = $9_1;
                                          HEAPF64[$3_1 + 152 >> 3] = $18_1;
                                          break block226;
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
                                          if ($18($0_1, 31)) {
                                           break block49
                                          }
                                          $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                         }
                                         if (!($2_1 > 26.0)) {
                                          break block45
                                         }
                                         $24($0_1);
                                         break block45;
                                        }
                                        $2_1 = HEAPU8[$3_1 + 497 | 0] == 1 ? .86 : .92;
                                        HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * $2_1;
                                        HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * $2_1;
                                        HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * $2_1;
                                        $2_1 = HEAPF64[$3_1 + 144 >> 3];
                                        if (($14_1 | 0) == 22) {
                                         $2_1 = 46.0 - $2_1;
                                         break block231;
                                        }
                                        if (($14_1 | 0) != 13) {
                                         break block231
                                        }
                                        block233 : {
                                         switch (HEAPU8[$3_1 + 494 | 0] - 4 | 0) {
                                         case 0:
                                          $5_1 = HEAPF64[$3_1 + 88 >> 3];
                                          if (!($5_1 > 360.0)) {
                                           break block235
                                          }
                                          if (!(HEAPF64[$3_1 + 64 >> 3] > 2.0)) {
                                           break block235
                                          }
                                          HEAP8[$3_1 + 494 | 0] = 0;
                                          HEAPF64[$3_1 + 88 >> 3] = $5_1 + -360.0;
                                          $21($0_1);
                                          break block45;
                                         case 4:
                                          break block234;
                                         default:
                                          break block233;
                                         };
                                        }
                                        if ($32) {
                                         break block234
                                        }
                                        break block236;
                                       }
                                       HEAP8[$3_1 + 494 | 0] = 0;
                                       HEAPF64[$3_1 + 88 >> 3] = $2_1 - $5_1;
                                       $14_1 = HEAP32[287424];
                                       if ($14_1 >>> 0 <= 63) {
                                        $7_1 = Math_imul($14_1, 80);
                                        HEAP32[$7_1 + 1149712 >> 2] = $24_1;
                                        HEAP32[$7_1 + 1149708 >> 2] = $0_1;
                                        HEAP32[$7_1 + 1149704 >> 2] = 39;
                                        $15_1 = HEAP32[$3_1 + 4 >> 2];
                                        HEAP32[$7_1 + 1149720 >> 2] = HEAP32[$3_1 >> 2];
                                        HEAP32[$7_1 + 1149724 >> 2] = $15_1;
                                        $13_1 = HEAP32[$3_1 + 12 >> 2];
                                        HEAP32[$7_1 + 1149728 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                        HEAP32[$7_1 + 1149732 >> 2] = $13_1;
                                        $15_1 = HEAP32[$3_1 + 20 >> 2];
                                        $13_1 = $7_1;
                                        HEAP32[$7_1 + 1149736 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                        HEAP32[$7_1 + 1149740 >> 2] = $15_1;
                                        $24_1 = $3_1 + 152 | 0;
                                        $11_1 = $24_1;
                                        $7_1 = HEAP32[$11_1 >> 2];
                                        $15_1 = $13_1;
                                        $13_1 = HEAP32[$11_1 + 4 >> 2];
                                        HEAP32[$15_1 + 1149744 >> 2] = $7_1;
                                        HEAP32[$15_1 + 1149748 >> 2] = $13_1;
                                        $13_1 = $15_1;
                                        $15_1 = HEAP32[$11_1 + 12 >> 2];
                                        HEAP32[$13_1 + 1149752 >> 2] = HEAP32[$11_1 + 8 >> 2];
                                        HEAP32[$13_1 + 1149756 >> 2] = $15_1;
                                        $15_1 = $13_1;
                                        $13_1 = HEAP32[$11_1 + 20 >> 2];
                                        HEAP32[$15_1 + 1149760 >> 2] = HEAP32[$11_1 + 16 >> 2];
                                        HEAP32[$15_1 + 1149764 >> 2] = $13_1;
                                        $24_1 = HEAP32[264301] + 1 | 0;
                                        HEAP32[$15_1 + 1149716 >> 2] = $24_1;
                                        HEAP32[264301] = $24_1;
                                        HEAP32[$15_1 + 1149776 >> 2] = 0;
                                        HEAP32[$15_1 + 1149780 >> 2] = 0;
                                        HEAPF64[$15_1 + 1149768 >> 3] = ($4_1 | 0) == 1 ? 1.0 : 0.0;
                                        HEAP32[287424] = $14_1 + 1;
                                       }
                                       HEAP32[$3_1 + 256 >> 2] = 0;
                                       HEAP32[$3_1 + 260 >> 2] = 1078198272;
                                       $2_1 = HEAPF64[132166];
                                       $14($0_1, 0);
                                       if (($4_1 | 0) != 1) {
                                        break block49
                                       }
                                       $2_1 = $2_1 != $2_1 ? 780.0 : $2_1;
                                       HEAPF64[132166] = ($2_1 < 780.0 ? $2_1 : 780.0) * .55;
                                       break block49;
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
                                        break block45
                                       }
                                       if (!HEAPU8[$3_1 + 494 | 0]) {
                                        break block45
                                       }
                                      }
                                      HEAP8[$3_1 + 494 | 0] = 0;
                                      $33($10 + 176 | 0, $0_1);
                                      $6_1 = HEAPF64[$10 + 176 >> 3];
                                      $12_1 = HEAPF64[$10 + 200 >> 3];
                                      $18_1 = HEAPF64[$10 + 184 >> 3];
                                      $19_1 = HEAPF64[$10 + 208 >> 3];
                                      $21_1 = HEAPF64[$10 + 192 >> 3];
                                      $16_1 = HEAPF64[$10 + 216 >> 3];
                                      HEAP8[$3_1 + 495 | 0] = 0;
                                      HEAP32[$3_1 + 72 >> 2] = 0;
                                      HEAP32[$3_1 + 76 >> 2] = -1074790400;
                                      HEAP32[$3_1 + 64 >> 2] = 0;
                                      HEAP32[$3_1 + 68 >> 2] = 0;
                                      HEAP8[$3_1 + 488 | 0] = 16;
                                      HEAP32[$3_1 + 248 >> 2] = 0;
                                      HEAP32[$3_1 + 252 >> 2] = 0;
                                      $2_1 = $5_1 * 19.0;
                                      $5_1 = $9_1 * 19.0;
                                      HEAPF64[$3_1 + 40 >> 3] = $21_1 * $2_1 + $16_1 * $5_1;
                                      HEAPF64[$3_1 + 32 >> 3] = $2_1 * $18_1 + $5_1 * $19_1;
                                      HEAPF64[$3_1 + 24 >> 3] = $2_1 * $6_1 + $5_1 * $12_1;
                                      $7_1 = HEAP32[287424];
                                      if ($7_1 >>> 0 > 63) {
                                       break block45
                                      }
                                      $4_1 = Math_imul($7_1, 80);
                                      HEAP32[$4_1 + 1149712 >> 2] = $24_1;
                                      HEAP32[$4_1 + 1149708 >> 2] = $0_1;
                                      HEAP32[$4_1 + 1149704 >> 2] = 26;
                                      $15_1 = HEAP32[$3_1 + 4 >> 2];
                                      HEAP32[$4_1 + 1149720 >> 2] = HEAP32[$3_1 >> 2];
                                      HEAP32[$4_1 + 1149724 >> 2] = $15_1;
                                      $13_1 = HEAP32[$3_1 + 12 >> 2];
                                      HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$3_1 + 8 >> 2];
                                      HEAP32[$4_1 + 1149732 >> 2] = $13_1;
                                      $15_1 = HEAP32[$3_1 + 20 >> 2];
                                      HEAP32[$4_1 + 1149736 >> 2] = HEAP32[$3_1 + 16 >> 2];
                                      HEAP32[$4_1 + 1149740 >> 2] = $15_1;
                                      HEAP32[$4_1 + 1149744 >> 2] = 0;
                                      HEAP32[$4_1 + 1149748 >> 2] = 0;
                                      HEAP32[$4_1 + 1149752 >> 2] = 0;
                                      HEAP32[$4_1 + 1149756 >> 2] = 0;
                                      HEAP32[$4_1 + 1149760 >> 2] = 0;
                                      HEAP32[$4_1 + 1149764 >> 2] = 0;
                                      HEAP32[$4_1 + 1149776 >> 2] = 0;
                                      HEAP32[$4_1 + 1149780 >> 2] = 0;
                                      HEAP32[$4_1 + 1149768 >> 2] = 0;
                                      HEAP32[$4_1 + 1149772 >> 2] = 1072693248;
                                      HEAP32[287424] = $7_1 + 1;
                                      $7_1 = HEAP32[264301] + 1 | 0;
                                      HEAP32[$4_1 + 1149716 >> 2] = $7_1;
                                      HEAP32[264301] = $7_1;
                                      break block45;
                                     }
                                     HEAP32[$3_1 + 112 >> 2] = 0;
                                     HEAP32[$3_1 + 116 >> 2] = 1074266112;
                                     HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .9;
                                     HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .9;
                                     HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .9;
                                     $2_1 = HEAPF64[$3_1 + 64 >> 3];
                                     if (!($2_1 > 14.0)) {
                                      if (!($2_1 > 7.0)) {
                                       break block45
                                      }
                                      if (!HEAPU8[$3_1 + 494 | 0]) {
                                       break block45
                                      }
                                     }
                                     $24($0_1);
                                     HEAP32[$3_1 + 112 >> 2] = 0;
                                     HEAP32[$3_1 + 116 >> 2] = 1077280768;
                                     $2_1 = HEAPF64[$11_1 + 312 >> 3];
                                     $2_1 = $2_1 != $2_1 ? 20.0 : $2_1;
                                     HEAPF64[$11_1 + 312 >> 3] = $2_1 > 20.0 ? $2_1 : 20.0;
                                     $18($0_1, 31);
                                     break block45;
                                    }
                                    if (HEAPU8[$11_1 + 488 | 0] == 18) {
                                     break block49
                                    }
                                    $24($0_1);
                                    break block49;
                                   }
                                   HEAPF64[$3_1 + 40 >> 3] = HEAPF64[$3_1 + 40 >> 3] * .9;
                                   HEAPF64[$3_1 + 32 >> 3] = HEAPF64[$3_1 + 32 >> 3] * .9;
                                   HEAPF64[$3_1 + 24 >> 3] = HEAPF64[$3_1 + 24 >> 3] * .9;
                                   break block45;
                                  }
                                  HEAP32[$3_1 + 40 >> 2] = 0;
                                  HEAP32[$3_1 + 44 >> 2] = 0;
                                  HEAP32[$3_1 + 32 >> 2] = 0;
                                  HEAP32[$3_1 + 36 >> 2] = 0;
                                  HEAP32[$3_1 + 24 >> 2] = 0;
                                  HEAP32[$3_1 + 28 >> 2] = 0;
                                  break block45;
                                 }
                                 $4_1 = Math_imul($25_1, 80);
                                 HEAP32[$4_1 + 1149712 >> 2] = $24_1;
                                 HEAP32[$4_1 + 1149708 >> 2] = $0_1;
                                 HEAP32[$4_1 + 1149704 >> 2] = 16;
                                 $13_1 = HEAP32[$10 + 36 >> 2];
                                 HEAP32[$4_1 + 1149720 >> 2] = HEAP32[$10 + 32 >> 2];
                                 HEAP32[$4_1 + 1149724 >> 2] = $13_1;
                                 $15_1 = HEAP32[$10 + 44 >> 2];
                                 HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$10 + 40 >> 2];
                                 HEAP32[$4_1 + 1149732 >> 2] = $15_1;
                                 $13_1 = HEAP32[$10 + 52 >> 2];
                                 HEAP32[$4_1 + 1149736 >> 2] = HEAP32[$10 + 48 >> 2];
                                 HEAP32[$4_1 + 1149740 >> 2] = $13_1;
                                 $15_1 = HEAP32[$10 + 12 >> 2];
                                 HEAP32[$4_1 + 1149744 >> 2] = HEAP32[$10 + 8 >> 2];
                                 HEAP32[$4_1 + 1149748 >> 2] = $15_1;
                                 $13_1 = HEAP32[$10 + 20 >> 2];
                                 HEAP32[$4_1 + 1149752 >> 2] = HEAP32[$10 + 16 >> 2];
                                 HEAP32[$4_1 + 1149756 >> 2] = $13_1;
                                 $15_1 = HEAP32[$10 + 28 >> 2];
                                 HEAP32[$4_1 + 1149760 >> 2] = HEAP32[$10 + 24 >> 2];
                                 HEAP32[$4_1 + 1149764 >> 2] = $15_1;
                                 $28_1 = HEAP32[264301] + 1 | 0;
                                 HEAP32[$4_1 + 1149716 >> 2] = $28_1;
                                 HEAP32[264301] = $28_1;
                                 HEAP32[$4_1 + 1149776 >> 2] = 0;
                                 HEAP32[$4_1 + 1149780 >> 2] = 0;
                                 HEAPF64[$4_1 + 1149768 >> 3] = $26_1 * .6;
                                 HEAP32[287424] = $25_1 + 1;
                                 break block142;
                                }
                                $4_1 = Math_imul($25_1, 80);
                                HEAP32[$4_1 + 1149712 >> 2] = $24_1;
                                HEAP32[$4_1 + 1149708 >> 2] = $0_1;
                                HEAP32[$4_1 + 1149704 >> 2] = 2;
                                $13_1 = HEAP32[$10 + 36 >> 2];
                                HEAP32[$4_1 + 1149720 >> 2] = HEAP32[$10 + 32 >> 2];
                                HEAP32[$4_1 + 1149724 >> 2] = $13_1;
                                $15_1 = HEAP32[$10 + 44 >> 2];
                                HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$10 + 40 >> 2];
                                HEAP32[$4_1 + 1149732 >> 2] = $15_1;
                                $13_1 = HEAP32[$10 + 52 >> 2];
                                HEAP32[$4_1 + 1149736 >> 2] = HEAP32[$10 + 48 >> 2];
                                HEAP32[$4_1 + 1149740 >> 2] = $13_1;
                                $15_1 = HEAP32[$10 + 12 >> 2];
                                HEAP32[$4_1 + 1149744 >> 2] = HEAP32[$10 + 8 >> 2];
                                HEAP32[$4_1 + 1149748 >> 2] = $15_1;
                                $13_1 = HEAP32[$10 + 20 >> 2];
                                HEAP32[$4_1 + 1149752 >> 2] = HEAP32[$10 + 16 >> 2];
                                HEAP32[$4_1 + 1149756 >> 2] = $13_1;
                                $15_1 = HEAP32[$10 + 28 >> 2];
                                HEAP32[$4_1 + 1149760 >> 2] = HEAP32[$10 + 24 >> 2];
                                HEAP32[$4_1 + 1149764 >> 2] = $15_1;
                                $13_1 = HEAP32[264301] + 1 | 0;
                                HEAP32[$4_1 + 1149716 >> 2] = $13_1;
                                HEAP32[264301] = $13_1;
                                HEAPF64[$4_1 + 1149776 >> 3] = $12_1;
                                HEAPF64[$4_1 + 1149768 >> 3] = $26_1;
                                HEAP32[287424] = $25_1 + 1;
                                break block149;
                               }
                               HEAPF64[$3_1 + 40 >> 3] = $12_1 * 3.0;
                               HEAPF64[$3_1 + 32 >> 3] = $9_1 * 3.0;
                               HEAPF64[$3_1 + 24 >> 3] = $6_1 * 3.0;
                               $2_1 = $5_1 + -2.15;
                               $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                               $5_1 = $2_1 > 0.0 ? $2_1 : 0.0;
                               $2_1 = $5_1 * $12_1 + HEAPF64[$3_1 + 16 >> 3];
                               HEAPF64[$3_1 + 16 >> 3] = $2_1;
                               HEAPF64[$3_1 + 8 >> 3] = $5_1 * $9_1 + HEAPF64[$3_1 + 8 >> 3];
                               $5_1 = $5_1 * $6_1 + HEAPF64[$3_1 >> 3];
                               HEAPF64[$3_1 >> 3] = $5_1;
                               break block220;
                              }
                              if (!$32) {
                               break block236
                              }
                             }
                             if (!(HEAPF64[$3_1 + 64 >> 3] > 5.0)) {
                              break block236
                             }
                             $5_1 = HEAPF64[$3_1 + 88 >> 3];
                             if (!($5_1 > 50.0)) {
                              break block236
                             }
                             if (!(HEAPF64[$3_1 + 104 >> 3] > 120.0)) {
                              break block236
                             }
                             HEAP32[$3_1 + 256 >> 2] = 0;
                             HEAP32[$3_1 + 260 >> 2] = 1078198272;
                             HEAP8[$3_1 + 488 | 0] = 11;
                             HEAP16[$3_1 + 494 >> 1] = 0;
                             HEAP32[$3_1 + 72 >> 2] = 0;
                             HEAP32[$3_1 + 76 >> 2] = -1074790400;
                             HEAP32[$3_1 + 64 >> 2] = 0;
                             HEAP32[$3_1 + 68 >> 2] = 0;
                             HEAP32[$3_1 + 248 >> 2] = 0;
                             HEAP32[$3_1 + 252 >> 2] = 0;
                             HEAP32[$3_1 + 144 >> 2] = 0;
                             HEAP32[$3_1 + 148 >> 2] = 1076625408;
                             HEAPF64[$3_1 + 88 >> 3] = $5_1 + -50.0;
                             break block45;
                            }
                            if (!($4_1 & 3)) {
                             break block231
                            }
                            if (HEAPU8[$3_1 + 499 | 0]) {
                             break block231
                            }
                            HEAPF64[$3_1 + 144 >> 3] = $2_1 + -2.0;
                           }
                           if (!($2_1 < HEAPF64[$3_1 + 64 >> 3])) {
                            break block45
                           }
                           $24($0_1);
                           HEAP32[$3_1 + 112 >> 2] = 0;
                           HEAP32[$3_1 + 116 >> 2] = 1075314688;
                           $18($0_1, 31);
                           break block45;
                          }
                          $19_1 = HEAPF64[$3_1 + 176 >> 3];
                          $5_1 = (1.0 - $6_1) * ($4_1 ? 15.0 : 3.0) + $6_1 * $19_1;
                          HEAPF64[$3_1 + 40 >> 3] = $12_1 * $5_1;
                          HEAPF64[$3_1 + 32 >> 3] = $9_1 * $5_1;
                          HEAPF64[$3_1 + 24 >> 3] = $18_1 * $5_1;
                          block240 : {
                           if (!($2_1 < 9.0)) {
                            break block240
                           }
                           if (!($19_1 > 50.0)) {
                            break block240
                           }
                           $5_1 = HEAPF64[$3_1 + 112 >> 3];
                           $5_1 = $5_1 != $5_1 ? 1.0 : $5_1;
                           HEAPF64[$3_1 + 112 >> 3] = $5_1 > 1.0 ? $5_1 : 1.0;
                          }
                          if ($2_1 > 7.0) {
                           if ($18($0_1, 27)) {
                            break block49
                           }
                          }
                          if ($2_1 > 9.0) {
                           if ($18($0_1, 4)) {
                            break block49
                           }
                          }
                          if (!($2_1 > 15.0)) {
                           break block45
                          }
                          $24($0_1);
                          break block45;
                         }
                         $2_1 = $7($5_1, $2_1);
                         if ($2_1 > HEAPF64[$3_1 + 8 >> 3]) {
                          HEAPF64[$3_1 + 8 >> 3] = $2_1
                         }
                         HEAP8[$3_1 + 509 | 0] = 0;
                         $24($0_1);
                         $18($0_1, 31);
                         break block49;
                        }
                        block244 : {
                         if (!($18_1 > 7.0)) {
                          break block244
                         }
                         if (HEAPU8[$3_1 + 494 | 0] != 4) {
                          break block244
                         }
                         HEAP8[$3_1 + 509 | 0] = 0;
                         $18($0_1, 4);
                         break block49;
                        }
                        $5_1 = $12_1 * $2_1;
                        HEAPF64[$3_1 + 40 >> 3] = $5_1;
                        $9_1 = $9_1 * $2_1;
                        HEAPF64[$3_1 + 32 >> 3] = $9_1;
                        $2_1 = $6_1 * $2_1;
                        HEAPF64[$3_1 + 24 >> 3] = $2_1;
                        $2_1 = $1_1 * $2_1 + HEAPF64[$3_1 >> 3];
                        HEAPF64[$3_1 >> 3] = $2_1;
                        HEAPF64[$3_1 + 8 >> 3] = $1_1 * $9_1 + HEAPF64[$3_1 + 8 >> 3];
                        $5_1 = $1_1 * $5_1 + HEAPF64[$3_1 + 16 >> 3];
                        HEAPF64[$3_1 + 16 >> 3] = $5_1;
                        $2_1 = $7($2_1, $5_1) + .25;
                        if ($2_1 > HEAPF64[$3_1 + 8 >> 3]) {
                         HEAPF64[$3_1 + 8 >> 3] = $2_1
                        }
                        HEAP8[$3_1 + 497 | 0] = 0;
                        HEAP8[$3_1 + 498 | 0] = 1;
                        $28($0_1);
                        if (!$32) {
                         break block49
                        }
                        if (!($18_1 > 5.0)) {
                         break block49
                        }
                        HEAP8[$3_1 + 488 | 0] = 11;
                        HEAP8[$3_1 + 509 | 0] = 0;
                        HEAP8[$3_1 + 495 | 0] = 0;
                        HEAP32[$3_1 + 72 >> 2] = 0;
                        HEAP32[$3_1 + 76 >> 2] = -1074790400;
                        HEAP32[$3_1 + 64 >> 2] = 0;
                        HEAP32[$3_1 + 68 >> 2] = 0;
                        HEAP32[$3_1 + 248 >> 2] = 0;
                        HEAP32[$3_1 + 252 >> 2] = 0;
                        HEAP32[$3_1 + 144 >> 2] = 0;
                        HEAP32[$3_1 + 148 >> 2] = 1075052544;
                        if (HEAPU8[$3_1 + 494 | 0] != 8) {
                         break block49
                        }
                        HEAP8[$3_1 + 494 | 0] = 0;
                        break block49;
                       }
                       block246 : {
                        if (HEAPU32[264198] % 3 | 0) {
                         break block246
                        }
                        if (HEAPU8[$3_1 + 488 | 0] != 9) {
                         break block246
                        }
                        $2_1 = $16_1 != $16_1 ? $5_1 : $16_1;
                        $6_1 = $5_1 != $5_1 ? $2_1 : $5_1;
                        $14_1 = $10 + 128 | 0;
                        $2_1 = $5_1 > 0.0 ? ($23_1 < 3.0 ? ($2_1 < $6_1 ? $2_1 : $6_1) : $16_1) : $16_1;
                        $2_1 = $2_1 != $2_1 ? 700.0 : $2_1;
                        $34_1 = $2_1 < 700.0 ? $2_1 : 700.0;
                        $7_1 = 0;
                        $25_1 = global$0 - 32 | 0;
                        global$0 = $25_1;
                        $15_1 = $10 + 176 | 0;
                        $22_1 = HEAPF64[$15_1 + 8 >> 3];
                        block50 : {
                         if ($22_1 > 4.0e4 ^ $22_1 > 1500.0) {
                          break block50
                         }
                         $5_1 = HEAPF64[$14_1 >> 3];
                         $6_1 = HEAPF64[$14_1 + 16 >> 3];
                         $8_1 = $5_1 * $5_1 + $6_1 * $6_1;
                         if ($8_1 < .0001) {
                          break block50
                         }
                         $28_1 = HEAP32[1275842];
                         if (!$28_1) {
                          break block50
                         }
                         $32 = $0_1 ^ 1;
                         $16_1 = HEAPF64[$14_1 + 8 >> 3];
                         $17 = HEAPF64[$15_1 + 16 >> 3];
                         $20_1 = HEAPF64[$15_1 >> 3];
                         while (1) {
                          block252 : {
                           block853 : {
                            block654 : {
                             block555 : {
                              if (($7_1 | 0) != 192) {
                               if (!HEAPU8[$7_1 + 1056852 | 0]) {
                                break block252
                               }
                               $15_1 = Math_imul($7_1, 88);
                               $2_1 = HEAPF64[$15_1 + 1057472 >> 3];
                               if ($22_1 > 4.0e4 ^ $2_1 > 1.5) {
                                break block252
                               }
                               $13_1 = $15_1;
                               $18_1 = HEAPF64[$13_1 + 1057424 >> 3];
                               $19_1 = HEAPF64[$13_1 + 1057416 >> 3];
                               $21_1 = HEAPF64[$13_1 + 1057408 >> 3];
                               $23_1 = HEAPF64[$13_1 + 1057400 >> 3];
                               $15_1 = $2_1 > 4294967295.0 ? -1 : $2_1 >= 0.0 ? ($2_1 < 4294967296.0 & $2_1 >= 0.0 ? ~~$2_1 >>> 0 : 0) : 0;
                               if ($15_1 >>> 0 > 2) {
                                break block555
                               }
                               $35_1 = HEAPF64[$13_1 + 1057432 >> 3];
                               $13_1 = $35_1 > .1;
                               $4_1 = $13_1 ? 5 : 1;
                               $15_1 = Math_imul($15_1, 24);
                               $26_1 = HEAPF64[$15_1 + 1057064 >> 3];
                               $29_1 = HEAPF64[$15_1 + 1057048 >> 3];
                               if (!$13_1) {
                                break block654
                               }
                               $15_1 = 0;
                               while (1) {
                                $2_1 = $35_1 * (+($15_1 >>> 0) * .5 + -1.0);
                                $2_1 = ($5_1 * ($29_1 + ($23_1 + $19_1 * $2_1) - $20_1) + $6_1 * ($26_1 + ($21_1 + $18_1 * $2_1) - $17)) / $8_1;
                                block757 : {
                                 if ($2_1 < 2.0) {
                                  break block757
                                 }
                                 if ($2_1 > $34_1) {
                                  break block757
                                 }
                                 $9_1 = $17 + $6_1 * $2_1;
                                 HEAPF64[$25_1 + 24 >> 3] = $9_1;
                                 $12_1 = $22_1 + $2_1 * $16_1;
                                 HEAPF64[$25_1 + 16 >> 3] = $12_1;
                                 $2_1 = $20_1 + $5_1 * $2_1;
                                 HEAPF64[$25_1 + 8 >> 3] = $2_1;
                                 if ($15($7_1, $25_1 + 8 | 0, .9)) {
                                  break block853
                                 }
                                }
                                $15_1 = $15_1 + 1 | 0;
                                if (($15_1 | 0) != ($4_1 | 0)) {
                                 continue
                                }
                                break;
                               };
                               break block252;
                              }
                              $1(192, 192, 1049184);
                              wasm2js_trap();
                             }
                             $1($15_1, 3, 1049200);
                             wasm2js_trap();
                            }
                            $2_1 = ($5_1 * ($29_1 + ($23_1 + $19_1 * 0.0) - $20_1) + $6_1 * ($26_1 + ($21_1 + $18_1 * 0.0) - $17)) / $8_1;
                            if ($2_1 < 2.0) {
                             break block252
                            }
                            if ($2_1 > $34_1) {
                             break block252
                            }
                            $9_1 = $17 + $6_1 * $2_1;
                            $12_1 = $22_1 + $2_1 * $16_1;
                            $2_1 = $20_1 + $5_1 * $2_1;
                            while (1) {
                             HEAPF64[$25_1 + 24 >> 3] = $9_1;
                             HEAPF64[$25_1 + 16 >> 3] = $12_1;
                             HEAPF64[$25_1 + 8 >> 3] = $2_1;
                             if ($15($7_1, $25_1 + 8 | 0, .9)) {
                              break block853
                             }
                             $4_1 = $4_1 - 1 | 0;
                             if ($4_1) {
                              continue
                             }
                             break;
                            };
                            break block252;
                           }
                           $26($7_1, $5_1, $6_1);
                           $4_1 = HEAP32[287424];
                           if ($4_1 >>> 0 > 63) {
                            break block252
                           }
                           $15_1 = Math_imul($4_1, 80);
                           HEAPF64[$15_1 + 1149736 >> 3] = $9_1;
                           HEAPF64[$15_1 + 1149728 >> 3] = $12_1;
                           HEAPF64[$15_1 + 1149720 >> 3] = $2_1;
                           HEAP32[$15_1 + 1149712 >> 2] = $32;
                           HEAP32[$15_1 + 1149708 >> 2] = $0_1;
                           HEAP32[$15_1 + 1149704 >> 2] = 9;
                           $13_1 = HEAP32[$14_1 + 4 >> 2];
                           HEAP32[$15_1 + 1149744 >> 2] = HEAP32[$14_1 >> 2];
                           HEAP32[$15_1 + 1149748 >> 2] = $13_1;
                           $13_1 = HEAP32[$14_1 + 12 >> 2];
                           HEAP32[$15_1 + 1149752 >> 2] = HEAP32[$14_1 + 8 >> 2];
                           HEAP32[$15_1 + 1149756 >> 2] = $13_1;
                           $13_1 = HEAP32[$14_1 + 20 >> 2];
                           HEAP32[$15_1 + 1149760 >> 2] = HEAP32[$14_1 + 16 >> 2];
                           HEAP32[$15_1 + 1149764 >> 2] = $13_1;
                           HEAP32[$15_1 + 1149776 >> 2] = 0;
                           HEAP32[$15_1 + 1149780 >> 2] = 1074790400;
                           HEAPF64[$15_1 + 1149768 >> 3] = $7_1 >>> 0;
                           HEAP32[287424] = $4_1 + 1;
                           $4_1 = HEAP32[264301] + 1 | 0;
                           HEAP32[$15_1 + 1149716 >> 2] = $4_1;
                           HEAP32[264301] = $4_1;
                          }
                          $7_1 = $7_1 + 1 | 0;
                          if (($28_1 | 0) != ($7_1 | 0)) {
                           continue
                          }
                          break;
                         };
                        }
                        global$0 = $25_1 + 32 | 0;
                       }
                       if (!(HEAPF64[$3_1 + 64 >> 3] > 62.0)) {
                        break block45
                       }
                       block247 : {
                        if (HEAPU8[$3_1 + 495 | 0] != 1) {
                         break block247
                        }
                        if (HEAPU8[$11_1 + 488 | 0] != 13) {
                         break block247
                        }
                        HEAP32[264204] = -343597384;
                        HEAP32[264205] = 1068415057;
                        HEAP32[264202] = 0;
                        HEAP32[264203] = 1075838976;
                        HEAP32[264206] = 1889785610;
                        HEAP32[264207] = 1070008893;
                        HEAP32[264200] = -343597384;
                        HEAP32[264201] = 1068415057;
                        $7_1 = HEAP32[287424];
                        if ($7_1 >>> 0 <= 63) {
                         $4_1 = Math_imul($7_1, 80);
                         HEAP32[$4_1 + 1149712 >> 2] = $24_1;
                         HEAP32[$4_1 + 1149708 >> 2] = $0_1;
                         HEAP32[$4_1 + 1149704 >> 2] = 3;
                         $13_1 = HEAP32[$10 + 132 >> 2];
                         HEAP32[$4_1 + 1149744 >> 2] = HEAP32[$10 + 128 >> 2];
                         HEAP32[$4_1 + 1149748 >> 2] = $13_1;
                         $15_1 = HEAP32[$10 + 140 >> 2];
                         HEAP32[$4_1 + 1149752 >> 2] = HEAP32[$10 + 136 >> 2];
                         HEAP32[$4_1 + 1149756 >> 2] = $15_1;
                         $13_1 = HEAP32[$10 + 148 >> 2];
                         HEAP32[$4_1 + 1149760 >> 2] = HEAP32[$10 + 144 >> 2];
                         HEAP32[$4_1 + 1149764 >> 2] = $13_1;
                         $14_1 = HEAP32[264301] + 1 | 0;
                         HEAP32[264301] = $14_1;
                         HEAPF64[$4_1 + 1149736 >> 3] = HEAPF64[$11_1 + 16 >> 3] + 0.0;
                         HEAPF64[$4_1 + 1149728 >> 3] = HEAPF64[$11_1 + 8 >> 3] + 1.2;
                         HEAPF64[$4_1 + 1149720 >> 3] = HEAPF64[$11_1 >> 3] + 0.0;
                         HEAP32[$4_1 + 1149716 >> 2] = $14_1;
                         HEAP32[$4_1 + 1149776 >> 2] = 0;
                         HEAP32[$4_1 + 1149780 >> 2] = 0;
                         HEAP32[$4_1 + 1149768 >> 2] = 0;
                         HEAP32[$4_1 + 1149772 >> 2] = 1073741824;
                         HEAP32[287424] = $7_1 + 1;
                        }
                        HEAPF64[$11_1 + 264 >> 3] = HEAPF64[$11_1 + 264 >> 3] + 1.0;
                        $31($0_1, $24_1, 0, 2, $10 + 128 | 0);
                       }
                       $24($0_1);
                       break block45;
                      }
                      HEAP8[$4_1 + 59 | 0] = $25_1;
                      HEAP8[$4_1 + 58 | 0] = 0;
                      HEAP8[$4_1 + 57 | 0] = $0_1;
                      HEAP8[$4_1 + 56 | 0] = 1;
                      HEAP32[$4_1 + 48 >> 2] = 0;
                      HEAP32[$4_1 + 52 >> 2] = 1080213504;
                      HEAPF64[$4_1 + 16 >> 3] = $19_1;
                      HEAPF64[$4_1 + 8 >> 3] = $21_1;
                      HEAPF64[$4_1 >> 3] = $16_1;
                      $9_1 = $12_1 * .5 + 120.0;
                      $12_1 = $18_1 * 10.0 + (+($7_1 >>> 8 >>> 0) * 5.9604644775390625e-08 + -.5) * 26.0;
                      HEAPF64[$4_1 + 40 >> 3] = $9_1 * $6_1 + ($8_1 * $12_1 + 0.0);
                      HEAPF64[$4_1 + 32 >> 3] = $9_1 * $5_1 + ($23_1 * $12_1 + ((+($14_1 >>> 8 >>> 0) * 5.9604644775390625e-08 + -.5) * 16.0 + 4.0));
                      HEAPF64[$4_1 + 24 >> 3] = $9_1 * $2_1 + ($26_1 * $12_1 + 0.0);
                     }
                     $7_1 = HEAP32[287424];
                     if ($7_1 >>> 0 > 63) {
                      break block166
                     }
                     $4_1 = Math_imul($7_1, 80);
                     HEAPF64[$4_1 + 1149776 >> 3] = $18_1;
                     HEAP32[$4_1 + 1149768 >> 2] = 0;
                     HEAP32[$4_1 + 1149772 >> 2] = 1072693248;
                     HEAPF64[$4_1 + 1149760 >> 3] = $6_1;
                     HEAPF64[$4_1 + 1149752 >> 3] = $5_1;
                     HEAPF64[$4_1 + 1149744 >> 3] = $2_1;
                     HEAPF64[$4_1 + 1149736 >> 3] = $19_1;
                     HEAPF64[$4_1 + 1149728 >> 3] = $21_1;
                     HEAPF64[$4_1 + 1149720 >> 3] = $16_1;
                     HEAP32[$4_1 + 1149712 >> 2] = $24_1;
                     HEAP32[$4_1 + 1149708 >> 2] = $0_1;
                     HEAP32[$4_1 + 1149704 >> 2] = 12;
                     HEAP32[287424] = $7_1 + 1;
                     $7_1 = HEAP32[264301] + 1 | 0;
                     HEAP32[$4_1 + 1149716 >> 2] = $7_1;
                     HEAP32[264301] = $7_1;
                    }
                    $2_1 = HEAPF64[$3_1 + 64 >> 3];
                   }
                   block249 : {
                    if (!($2_1 > 8.0)) {
                     break block249
                    }
                    if (!(HEAPF64[$3_1 + 136 >> 3] > 18.0 & HEAPF64[$3_1 + 88 >> 3] > 260.0)) {
                     if (!$18($0_1, 2)) {
                      break block249
                     }
                     break block49;
                    }
                    HEAP8[$3_1 + 488 | 0] = 8;
                    HEAP32[$3_1 + 136 >> 2] = 0;
                    HEAP32[$3_1 + 140 >> 2] = 0;
                    HEAP8[$3_1 + 495 | 0] = 0;
                    HEAP32[$3_1 + 72 >> 2] = 0;
                    HEAP32[$3_1 + 76 >> 2] = -1074790400;
                    HEAP32[$3_1 + 64 >> 2] = 0;
                    HEAP32[$3_1 + 68 >> 2] = 0;
                    HEAP32[$3_1 + 248 >> 2] = 0;
                    HEAP32[$3_1 + 252 >> 2] = 0;
                    break block45;
                   }
                   if ($2_1 > 6.5) {
                    if ($18($0_1, 29)) {
                     break block49
                    }
                   }
                   if (!($2_1 > 14.0)) {
                    break block45
                   }
                   $24($0_1);
                   break block45;
                  }
                  $5_1 = 0.0;
                  $6_1 = 1.0;
                  $9_1 = 0.0;
                  $4_1 = HEAPF64[$27_1 >> 3] > 0.0 ? $31_1 : $11_1;
                  $2_1 = HEAPF64[$4_1 >> 3] - HEAPF64[$3_1 >> 3];
                  $12_1 = HEAPF64[$4_1 + 8 >> 3] - HEAPF64[$3_1 + 8 >> 3];
                  $18_1 = HEAPF64[$4_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
                  $19_1 = Math_sqrt($2_1 * $2_1 + $12_1 * $12_1 + $18_1 * $18_1);
                  if ($19_1 > 1.0e-09) {
                   $5_1 = 1.0 / $19_1;
                   $6_1 = $18_1 * $5_1;
                   $9_1 = $12_1 * $5_1;
                   $5_1 = $2_1 * $5_1;
                  }
                  HEAPF64[$10 + 72 >> 3] = $6_1;
                  HEAPF64[$10 + 64 >> 3] = $9_1;
                  HEAPF64[$10 + 56 >> 3] = $5_1;
                  $2_1 = HEAPF64[$3_1 + 64 >> 3];
                  $12_1 = HEAPF64[$3_1 + 72 >> 3];
                  block254 : {
                   if (!($12_1 < 3.0)) {
                    break block254
                   }
                   if (!($2_1 >= 3.0)) {
                    break block254
                   }
                   $7_1 = HEAP32[287424];
                   if ($7_1 >>> 0 > 63) {
                    break block254
                   }
                   $4_1 = Math_imul($7_1, 80);
                   HEAP32[$4_1 + 1149712 >> 2] = $24_1;
                   HEAP32[$4_1 + 1149708 >> 2] = $0_1;
                   HEAP32[$4_1 + 1149704 >> 2] = 1;
                   $15_1 = HEAP32[$3_1 + 4 >> 2];
                   HEAP32[$4_1 + 1149720 >> 2] = HEAP32[$3_1 >> 2];
                   HEAP32[$4_1 + 1149724 >> 2] = $15_1;
                   $13_1 = HEAP32[$3_1 + 12 >> 2];
                   HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$3_1 + 8 >> 2];
                   HEAP32[$4_1 + 1149732 >> 2] = $13_1;
                   $15_1 = HEAP32[$3_1 + 20 >> 2];
                   HEAP32[$4_1 + 1149736 >> 2] = HEAP32[$3_1 + 16 >> 2];
                   HEAP32[$4_1 + 1149740 >> 2] = $15_1;
                   $13_1 = HEAP32[$10 + 60 >> 2];
                   HEAP32[$4_1 + 1149744 >> 2] = HEAP32[$10 + 56 >> 2];
                   HEAP32[$4_1 + 1149748 >> 2] = $13_1;
                   $15_1 = HEAP32[$10 + 68 >> 2];
                   HEAP32[$4_1 + 1149752 >> 2] = HEAP32[$10 + 64 >> 2];
                   HEAP32[$4_1 + 1149756 >> 2] = $15_1;
                   $13_1 = HEAP32[$10 + 76 >> 2];
                   HEAP32[$4_1 + 1149760 >> 2] = HEAP32[$10 + 72 >> 2];
                   HEAP32[$4_1 + 1149764 >> 2] = $13_1;
                   $14_1 = HEAP32[264301] + 1 | 0;
                   HEAP32[$4_1 + 1149716 >> 2] = $14_1;
                   HEAP32[264301] = $14_1;
                   HEAP32[$4_1 + 1149776 >> 2] = 0;
                   HEAP32[$4_1 + 1149780 >> 2] = 1075970048;
                   HEAP32[$4_1 + 1149768 >> 2] = 0;
                   HEAP32[$4_1 + 1149772 >> 2] = 1073741824;
                   HEAP32[287424] = $7_1 + 1;
                  }
                  block257 : {
                   block258 : {
                    if (!($12_1 < 8.0 & $2_1 >= 8.0)) {
                     if (!($2_1 > 8.0)) {
                      break block257
                     }
                     if (!($2_1 < 12.0)) {
                      break block257
                     }
                     if (HEAPU8[$3_1 + 495 | 0]) {
                      break block258
                     }
                    }
                    $4_1 = HEAPU8[$3_1 + 493 | 0];
                    $14_1 = $42($0_1, 5.0) & 255;
                    if (!$14_1) {
                     break block258
                    }
                    $7_1 = $4_1 >>> 0 <= 1 ? 1 : $4_1;
                    HEAP8[$3_1 + 495 | 0] = 1;
                    $2_1 = HEAPF64[$3_1 + 16 >> 3];
                    HEAPF64[$10 + 96 >> 3] = $2_1 + (HEAPF64[$11_1 + 16 >> 3] - $2_1) * .66 + 0.0;
                    $2_1 = HEAPF64[$3_1 + 8 >> 3];
                    HEAPF64[$10 + 88 >> 3] = $2_1 + (HEAPF64[$11_1 + 8 >> 3] - $2_1) * .66 + 1.35;
                    $2_1 = HEAPF64[$3_1 >> 3];
                    HEAPF64[$10 + 80 >> 3] = $2_1 + (HEAPF64[$11_1 >> 3] - $2_1) * .66 + 0.0;
                    block266 : {
                     block268 : {
                      block270 : {
                       block269 : {
                        block265 : {
                         block260 : {
                          switch ($14_1 - 2 | 0) {
                          case 0:
                           block267 : {
                            if ($4_1 >>> 0 <= 2) {
                             if (!(!HEAPU8[$3_1 + 499 | 0] & ($4_1 | 0) == 2)) {
                              HEAPF64[$11_1 + 104 >> 3] = HEAPF64[$11_1 + 104 >> 3] + +($7_1 >>> 0) * -230.0;
                              $2_1 = +((($7_1 << 4) + 38 & 246) >>> 0);
                              HEAPF64[$11_1 + 40 >> 3] = $6_1 * $2_1;
                              HEAPF64[$11_1 + 32 >> 3] = $9_1 * $2_1;
                              HEAPF64[$11_1 + 24 >> 3] = $5_1 * $2_1;
                              $27($0_1, $24_1, +((Math_imul($7_1, 18) & 254) >>> 0));
                              $14_1 = HEAP32[287424];
                              if ($14_1 >>> 0 < 64) {
                               break block265
                              }
                              break block266;
                             }
                             HEAP32[$11_1 + 128 >> 2] = 0;
                             HEAP32[$11_1 + 132 >> 2] = 0;
                             HEAP32[$11_1 + 104 >> 2] = 0;
                             HEAP32[$11_1 + 108 >> 2] = 0;
                             $27($0_1, $24_1, 34.0);
                             $36($24_1, $10 + 80 | 0, $10 + 56 | 0);
                             if (HEAPF64[$11_1 + 80 >> 3] <= 0.0) {
                              break block267
                             }
                             HEAP32[264204] = -1717986918;
                             HEAP32[264205] = 1068079513;
                             HEAP32[264202] = 0;
                             HEAP32[264203] = 1075838976;
                             HEAP32[264206] = 1889785610;
                             HEAP32[264207] = 1070008893;
                             HEAP32[264200] = -1717986918;
                             HEAP32[264201] = 1068079513;
                             HEAPF64[$11_1 + 40 >> 3] = $6_1 * 9.0;
                             HEAPF64[$11_1 + 32 >> 3] = $9_1 * 9.0;
                             HEAPF64[$11_1 + 24 >> 3] = $5_1 * 9.0;
                             break block258;
                            }
                            HEAP32[$11_1 + 128 >> 2] = 0;
                            HEAP32[$11_1 + 132 >> 2] = 0;
                            HEAP32[$11_1 + 104 >> 2] = 0;
                            HEAP32[$11_1 + 108 >> 2] = 0;
                            $27($0_1, $24_1, 70.0);
                            $36($24_1, $10 + 80 | 0, $10 + 56 | 0);
                           }
                           HEAPF64[$11_1 + 264 >> 3] = HEAPF64[$11_1 + 264 >> 3] + 1.0;
                           $7_1 = HEAPU8[$3_1 + 491 | 0];
                           $14_1 = HEAP32[287424];
                           if ($14_1 >>> 0 >= 64) {
                            break block268
                           }
                           $4_1 = Math_imul($14_1, 80);
                           HEAP32[$4_1 + 1149712 >> 2] = $24_1;
                           HEAP32[$4_1 + 1149708 >> 2] = $0_1;
                           HEAP32[$4_1 + 1149704 >> 2] = 3;
                           $15_1 = HEAP32[$10 + 84 >> 2];
                           HEAP32[$4_1 + 1149720 >> 2] = HEAP32[$10 + 80 >> 2];
                           HEAP32[$4_1 + 1149724 >> 2] = $15_1;
                           $13_1 = HEAP32[$10 + 92 >> 2];
                           HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$10 + 88 >> 2];
                           HEAP32[$4_1 + 1149732 >> 2] = $13_1;
                           $15_1 = HEAP32[$10 + 100 >> 2];
                           HEAP32[$4_1 + 1149736 >> 2] = HEAP32[$10 + 96 >> 2];
                           HEAP32[$4_1 + 1149740 >> 2] = $15_1;
                           $13_1 = HEAP32[$10 + 60 >> 2];
                           HEAP32[$4_1 + 1149744 >> 2] = HEAP32[$10 + 56 >> 2];
                           HEAP32[$4_1 + 1149748 >> 2] = $13_1;
                           $15_1 = HEAP32[$10 + 68 >> 2];
                           HEAP32[$4_1 + 1149752 >> 2] = HEAP32[$10 + 64 >> 2];
                           HEAP32[$4_1 + 1149756 >> 2] = $15_1;
                           $13_1 = HEAP32[$10 + 76 >> 2];
                           HEAP32[$4_1 + 1149760 >> 2] = HEAP32[$10 + 72 >> 2];
                           HEAP32[$4_1 + 1149764 >> 2] = $13_1;
                           $25_1 = HEAP32[264301] + 1 | 0;
                           HEAP32[$4_1 + 1149716 >> 2] = $25_1;
                           HEAP32[264301] = $25_1;
                           HEAPF64[$4_1 + 1149776 >> 3] = ($7_1 & 255) >>> 0;
                           HEAP32[$4_1 + 1149768 >> 2] = 0;
                           HEAP32[$4_1 + 1149772 >> 2] = 1073741824;
                           HEAP32[287424] = $14_1 + 1;
                           break block268;
                          default:
                           HEAP32[$10 + 208 >> 2] = 0;
                           HEAP32[$10 + 212 >> 2] = 1080336384;
                           HEAP32[$10 + 200 >> 2] = 0;
                           HEAP32[$10 + 204 >> 2] = 1080213504;
                           HEAP32[$10 + 192 >> 2] = 0;
                           HEAP32[$10 + 196 >> 2] = 1079771136;
                           HEAP32[$10 + 184 >> 2] = 0;
                           HEAP32[$10 + 188 >> 2] = 1079214080;
                           $27($0_1, $24_1, HEAPF64[($10 + 176 | 0) + (($7_1 >>> 0 >= 4 ? 4 : $7_1) << 3) >> 3]);
                           HEAPF64[$11_1 + 264 >> 3] = HEAPF64[$11_1 + 264 >> 3] + 1.0;
                           $2_1 = +(($7_1 >>> 0 >= 3 ? 3 : $7_1) >>> 0);
                           $25_1 = HEAPU8[$3_1 + 491 | 0];
                           $28_1 = HEAP32[287424];
                           if ($28_1 >>> 0 < 64) {
                            break block269
                           }
                           break block270;
                          case 1:
                           break block260;
                          };
                         }
                         $38($24_1, $0_1, $10 + 80 | 0, $10 + 56 | 0);
                         break block258;
                        }
                        $4_1 = Math_imul($14_1, 80);
                        HEAP32[$4_1 + 1149712 >> 2] = $24_1;
                        HEAP32[$4_1 + 1149708 >> 2] = $0_1;
                        HEAP32[$4_1 + 1149704 >> 2] = 16;
                        $15_1 = HEAP32[$10 + 84 >> 2];
                        HEAP32[$4_1 + 1149720 >> 2] = HEAP32[$10 + 80 >> 2];
                        HEAP32[$4_1 + 1149724 >> 2] = $15_1;
                        $13_1 = HEAP32[$10 + 92 >> 2];
                        HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$10 + 88 >> 2];
                        HEAP32[$4_1 + 1149732 >> 2] = $13_1;
                        $15_1 = HEAP32[$10 + 100 >> 2];
                        HEAP32[$4_1 + 1149736 >> 2] = HEAP32[$10 + 96 >> 2];
                        HEAP32[$4_1 + 1149740 >> 2] = $15_1;
                        $13_1 = HEAP32[$10 + 60 >> 2];
                        HEAP32[$4_1 + 1149744 >> 2] = HEAP32[$10 + 56 >> 2];
                        HEAP32[$4_1 + 1149748 >> 2] = $13_1;
                        $15_1 = HEAP32[$10 + 68 >> 2];
                        HEAP32[$4_1 + 1149752 >> 2] = HEAP32[$10 + 64 >> 2];
                        HEAP32[$4_1 + 1149756 >> 2] = $15_1;
                        $13_1 = HEAP32[$10 + 76 >> 2];
                        HEAP32[$4_1 + 1149760 >> 2] = HEAP32[$10 + 72 >> 2];
                        HEAP32[$4_1 + 1149764 >> 2] = $13_1;
                        $25_1 = HEAP32[264301] + 1 | 0;
                        HEAP32[$4_1 + 1149716 >> 2] = $25_1;
                        HEAP32[264301] = $25_1;
                        HEAP32[$4_1 + 1149776 >> 2] = 0;
                        HEAP32[$4_1 + 1149780 >> 2] = 1072693248;
                        HEAPF64[$4_1 + 1149768 >> 3] = ($7_1 + 1 & 255) >>> 0;
                        HEAP32[287424] = $14_1 + 1;
                        break block266;
                       }
                       $14_1 = Math_imul($28_1, 80);
                       HEAP32[$14_1 + 1149712 >> 2] = $24_1;
                       HEAP32[$14_1 + 1149708 >> 2] = $0_1;
                       HEAP32[$14_1 + 1149704 >> 2] = 3;
                       $15_1 = HEAP32[$10 + 84 >> 2];
                       HEAP32[$14_1 + 1149720 >> 2] = HEAP32[$10 + 80 >> 2];
                       HEAP32[$14_1 + 1149724 >> 2] = $15_1;
                       $13_1 = HEAP32[$10 + 92 >> 2];
                       HEAP32[$14_1 + 1149728 >> 2] = HEAP32[$10 + 88 >> 2];
                       HEAP32[$14_1 + 1149732 >> 2] = $13_1;
                       $15_1 = HEAP32[$10 + 100 >> 2];
                       HEAP32[$14_1 + 1149736 >> 2] = HEAP32[$10 + 96 >> 2];
                       HEAP32[$14_1 + 1149740 >> 2] = $15_1;
                       $13_1 = HEAP32[$10 + 60 >> 2];
                       HEAP32[$14_1 + 1149744 >> 2] = HEAP32[$10 + 56 >> 2];
                       HEAP32[$14_1 + 1149748 >> 2] = $13_1;
                       $15_1 = HEAP32[$10 + 68 >> 2];
                       HEAP32[$14_1 + 1149752 >> 2] = HEAP32[$10 + 64 >> 2];
                       HEAP32[$14_1 + 1149756 >> 2] = $15_1;
                       $13_1 = HEAP32[$10 + 76 >> 2];
                       HEAP32[$14_1 + 1149760 >> 2] = HEAP32[$10 + 72 >> 2];
                       HEAP32[$14_1 + 1149764 >> 2] = $13_1;
                       $13_1 = HEAP32[264301] + 1 | 0;
                       HEAP32[$14_1 + 1149716 >> 2] = $13_1;
                       HEAP32[264301] = $13_1;
                       HEAPF64[$14_1 + 1149776 >> 3] = ($25_1 & 255) >>> 0;
                       HEAPF64[$14_1 + 1149768 >> 3] = $2_1;
                       HEAP32[287424] = $28_1 + 1;
                      }
                      block271 : {
                       if ($4_1 >>> 0 < 2) {
                        break block271
                       }
                       $5_1 = HEAPF64[$11_1 + 8 >> 3];
                       if ($5_1 > 1500.0) {
                        break block271
                       }
                       $6_1 = HEAPF64[$11_1 >> 3];
                       $9_1 = HEAPF64[$11_1 + 16 >> 3];
                       if (!($5_1 - $7($6_1, $9_1) < 1.2)) {
                        break block271
                       }
                       if ($9($6_1, $9_1) & 255) {
                        break block271
                       }
                       $4_1 = HEAP32[264199];
                       $4_1 = $4_1 << 13 ^ $4_1;
                       $4_1 = $4_1 >>> 17 ^ $4_1;
                       $4_1 = $4_1 << 5 ^ $4_1;
                       HEAP32[264199] = $4_1;
                       $4_1 = $23(0, $6_1, $9_1, 0.0, 0.0, $2_1 * .7 + 2.6, $2_1 * .22 + .45, 0.0, +($4_1 >>> 8 >>> 0) * 5.9604644775390625e-08 * 40.0, 40);
                       if (!$4_1) {
                        break block271
                       }
                       $29($4_1 - 1 | 0);
                      }
                      HEAP32[264204] = 515396076;
                      HEAP32[264205] = 1067576197;
                      HEAP32[264206] = 1889785610;
                      HEAP32[264207] = 1070008893;
                      HEAP32[264200] = 515396076;
                      HEAP32[264201] = 1067576197;
                      HEAPF64[132101] = +($7_1 >>> 0) * 3.0 + 7.0;
                      $30($0_1, $24_1, $25_1, $7_1, HEAPF64[$11_1 + 80 >> 3] <= 0.0 ? 68.0 : $25_1 & 255 ? 26.0 : 54.0);
                      break block258;
                     }
                     HEAP32[264204] = 515396076;
                     HEAP32[264205] = 1067576197;
                     HEAP32[264202] = 0;
                     HEAP32[264203] = 1076756480;
                     HEAP32[264206] = 1889785610;
                     HEAP32[264207] = 1070008893;
                     HEAP32[264200] = 515396076;
                     HEAP32[264201] = 1067576197;
                     $30($0_1, $24_1, $7_1, 1, 54.0);
                     break block258;
                    }
                    HEAP32[264204] = 1202590843;
                    HEAP32[264205] = 1067743969;
                    HEAP32[264202] = 0;
                    HEAP32[264203] = 1075970048;
                    HEAP32[264206] = 1889785610;
                    HEAP32[264207] = 1070008893;
                    HEAP32[264200] = 1202590843;
                    HEAP32[264201] = 1067743969;
                    if (!(HEAPF64[$11_1 + 104 >> 3] <= 0.0)) {
                     break block258
                    }
                    $36($24_1, $10 + 80 | 0, $10 + 56 | 0);
                   }
                   $2_1 = HEAPF64[$3_1 + 64 >> 3];
                  }
                  $6_1 = HEAPF64[$3_1 + 104 >> 3];
                  block273 : {
                   if (HEAPU8[$3_1 + 495 | 0] == 1) {
                    $5_1 = 13.0;
                    if (!($2_1 > 9.5)) {
                     break block273
                    }
                    if (!$18($0_1, 30)) {
                     break block273
                    }
                    break block49;
                   }
                   $5_1 = 17.0;
                   if (!($2_1 > 17.0)) {
                    break block273
                   }
                   if ($18($0_1, 30)) {
                    break block49
                   }
                  }
                  if ($2_1 > $5_1) {
                   if ($18($0_1, 1)) {
                    break block49
                   }
                  }
                  block276 : {
                   block275 : {
                    if (!$32) {
                     break block275
                    }
                    if (!($2_1 > 17.0)) {
                     break block275
                    }
                    if ($6_1 > 60.0) {
                     break block276
                    }
                   }
                   if (!($2_1 > 27.0)) {
                    break block45
                   }
                   $24($0_1);
                   break block45;
                  }
                  HEAP8[$3_1 + 495 | 0] = 0;
                  HEAP32[$3_1 + 72 >> 2] = 0;
                  HEAP32[$3_1 + 76 >> 2] = -1074790400;
                  HEAP32[$3_1 + 64 >> 2] = 0;
                  HEAP32[$3_1 + 68 >> 2] = 0;
                  HEAP8[$3_1 + 488 | 0] = 11;
                  HEAP32[$3_1 + 248 >> 2] = 0;
                  HEAP32[$3_1 + 252 >> 2] = 0;
                  HEAP32[$3_1 + 144 >> 2] = 0;
                  HEAP32[$3_1 + 148 >> 2] = 1075052544;
                  if (HEAPU8[$3_1 + 494 | 0] != 8) {
                   break block49
                  }
                  HEAP8[$3_1 + 494 | 0] = 0;
                  break block49;
                 }
                 HEAP32[$3_1 + 128 >> 2] = 0;
                 HEAP32[$3_1 + 132 >> 2] = 0;
                 if (!($5_1 < 4.0)) {
                  HEAP8[$3_1 + 495 | 0] = 0;
                  HEAP32[$3_1 + 72 >> 2] = 0;
                  HEAP32[$3_1 + 76 >> 2] = -1074790400;
                  HEAP32[$3_1 + 64 >> 2] = 0;
                  HEAP32[$3_1 + 68 >> 2] = 0;
                  HEAP8[$3_1 + 488 | 0] = 5;
                  HEAP32[$3_1 + 248 >> 2] = 0;
                  HEAP32[$3_1 + 252 >> 2] = 0;
                  if (!($5_1 < 900.0)) {
                   break block45
                  }
                  $7_1 = HEAP32[287424];
                  if ($7_1 >>> 0 > 63) {
                   break block45
                  }
                  $4_1 = Math_imul($7_1, 80);
                  HEAP32[$4_1 + 1149712 >> 2] = $24_1;
                  HEAP32[$4_1 + 1149708 >> 2] = $0_1;
                  HEAP32[$4_1 + 1149704 >> 2] = 28;
                  $15_1 = HEAP32[$3_1 + 4 >> 2];
                  HEAP32[$4_1 + 1149720 >> 2] = HEAP32[$3_1 >> 2];
                  HEAP32[$4_1 + 1149724 >> 2] = $15_1;
                  $13_1 = HEAP32[$3_1 + 12 >> 2];
                  HEAP32[$4_1 + 1149728 >> 2] = HEAP32[$3_1 + 8 >> 2];
                  HEAP32[$4_1 + 1149732 >> 2] = $13_1;
                  $15_1 = HEAP32[$3_1 + 20 >> 2];
                  HEAP32[$4_1 + 1149736 >> 2] = HEAP32[$3_1 + 16 >> 2];
                  HEAP32[$4_1 + 1149740 >> 2] = $15_1;
                  HEAP32[$4_1 + 1149744 >> 2] = 0;
                  HEAP32[$4_1 + 1149748 >> 2] = 0;
                  HEAP32[$4_1 + 1149752 >> 2] = 0;
                  HEAP32[$4_1 + 1149756 >> 2] = 0;
                  HEAP32[$4_1 + 1149760 >> 2] = 0;
                  HEAP32[$4_1 + 1149764 >> 2] = 0;
                  HEAP32[$4_1 + 1149776 >> 2] = 0;
                  HEAP32[$4_1 + 1149780 >> 2] = 1072693248;
                  HEAPF64[$4_1 + 1149768 >> 3] = $5_1;
                  HEAP32[287424] = $7_1 + 1;
                  $7_1 = HEAP32[264301] + 1 | 0;
                  HEAP32[$4_1 + 1149716 >> 2] = $7_1;
                  HEAP32[264301] = $7_1;
                  break block45;
                 }
                 HEAP8[$3_1 + 495 | 0] = 0;
                 HEAP32[$3_1 + 72 >> 2] = 0;
                 HEAP32[$3_1 + 76 >> 2] = -1074790400;
                 HEAP32[$3_1 + 64 >> 2] = 0;
                 HEAP32[$3_1 + 68 >> 2] = 0;
                 HEAP8[$3_1 + 488 | 0] = 6;
                 HEAP32[$3_1 + 248 >> 2] = 0;
                 HEAP32[$3_1 + 252 >> 2] = 0;
                 break block45;
                }
                HEAP8[$3_1 + 488 | 0] = 11;
                HEAP32[$3_1 + 128 >> 2] = 0;
                HEAP32[$3_1 + 132 >> 2] = 0;
                HEAP8[$3_1 + 495 | 0] = 0;
                HEAP32[$3_1 + 72 >> 2] = 0;
                HEAP32[$3_1 + 76 >> 2] = -1074790400;
                HEAP32[$3_1 + 64 >> 2] = 0;
                HEAP32[$3_1 + 68 >> 2] = 0;
                HEAP32[$3_1 + 248 >> 2] = 0;
                HEAP32[$3_1 + 252 >> 2] = 0;
                HEAP32[$3_1 + 144 >> 2] = 0;
                HEAP32[$3_1 + 148 >> 2] = 1075052544;
                if (HEAPU8[$3_1 + 494 | 0] != 8) {
                 break block45
                }
                HEAP8[$3_1 + 494 | 0] = 0;
                break block45;
               }
               block281 : {
                block280 : {
                 block279 : {
                  block278 : {
                   if ($9_1 <= 0.0) {
                    break block278
                   }
                   if (($28_1 & 255) >>> 0 > 7) {
                    break block278
                   }
                   if (($14_1 | 0) != 4) {
                    break block279
                   }
                  }
                  HEAP32[264204] = -1717986918;
                  HEAP32[264205] = 1068079513;
                  HEAP32[264202] = 0;
                  HEAP32[264203] = 1075576832;
                  HEAP32[264206] = 1889785610;
                  HEAP32[264207] = 1070008893;
                  HEAP32[264200] = -1717986918;
                  HEAP32[264201] = 1068079513;
                  if (!HEAPU8[$3_1 + 499 | 0]) {
                   break block280
                  }
                  $4_1 = $22($7_1) & 255;
                  break block281;
                 }
                 HEAP32[264204] = -343597384;
                 HEAP32[264205] = 1067366481;
                 HEAP32[264206] = -1717986918;
                 HEAP32[264207] = 1071749529;
                 HEAP32[264200] = -343597384;
                 HEAP32[264201] = 1067366481;
                 HEAP8[$11_1 + 488 | 0] = 13;
                 HEAP8[$11_1 + 495 | 0] = 0;
                 HEAP32[$11_1 + 72 >> 2] = 0;
                 HEAP32[$11_1 + 76 >> 2] = -1074790400;
                 HEAP32[$11_1 + 64 >> 2] = 0;
                 HEAP32[$11_1 + 68 >> 2] = 0;
                 HEAP32[$11_1 + 248 >> 2] = 0;
                 HEAP32[$11_1 + 252 >> 2] = 0;
                 HEAP8[$11_1 + 490 | 0] = $14_1;
                 HEAP32[$11_1 + 144 >> 2] = 0;
                 HEAP32[$11_1 + 148 >> 2] = 1077411840;
                 HEAP32[$11_1 + 272 >> 2] = 0;
                 HEAP32[$11_1 + 276 >> 2] = 0;
                 HEAPF64[132101] = ($14_1 | 0) == 3 ? 4.0 : 3.0;
                 HEAP8[$11_1 + 502 | 0] = ($14_1 ^ -1) & 1;
                 $9_1 = $12_1 * 1.5 + 5.0;
                 HEAPF64[$11_1 + 40 >> 3] = $9_1 * $5_1;
                 HEAPF64[$11_1 + 32 >> 3] = $9_1 * $21_1;
                 HEAPF64[$11_1 + 24 >> 3] = $9_1 * $6_1;
                 if (HEAPU8[$3_1 + 498 | 0] != 1) {
                  break block136
                 }
                 $5_1 = HEAPF64[$11_1 + 8 >> 3];
                 HEAPF64[$11_1 + 8 >> 3] = $5_1 + (HEAPF64[$3_1 + 8 >> 3] - $5_1) * .5;
                 break block136;
                }
                $4_1 = HEAPU8[$3_1 + 491 | 0];
               }
               $30($0_1, $24_1, $4_1, ($4_1 - 1 & 255) >>> 0 < 2 ? 2 : 1, $9_1 <= 0.0 ? 68.0 : $4_1 & 255 ? 20.0 : 54.0);
               break block136;
              }
              HEAP32[264204] = -1717986918;
              HEAP32[264205] = 1069128089;
              HEAP32[264202] = 0;
              HEAP32[264203] = 1074003968;
              HEAP32[264206] = 1889785610;
              HEAP32[264207] = 1070008893;
              HEAP32[264200] = -1717986918;
              HEAP32[264201] = 1069128089;
              break block136;
             }
             HEAP32[264204] = -343597384;
             HEAP32[264205] = 1067366481;
             HEAP32[264202] = 0;
             HEAP32[264203] = 1074266112;
             HEAP32[264206] = -1717986918;
             HEAP32[264207] = 1071749529;
             HEAP32[264200] = -343597384;
             HEAP32[264201] = 1067366481;
             if ($7_1) {
              HEAPF64[$11_1 + 40 >> 3] = $5_1 * 15.0;
              HEAPF64[$11_1 + 32 >> 3] = $21_1 * 15.0;
              HEAPF64[$11_1 + 24 >> 3] = $6_1 * 15.0;
             }
             if (!($9_1 <= 0.0)) {
              break block136
             }
             $36($24_1, $10 + 32 | 0, $10 + 8 | 0);
            }
            $24_1 = HEAPU8[$3_1 + 513 | 0];
            $7_1 = HEAPU8[$3_1 + 495 | 0];
            $25_1 = HEAPU8[$3_1 + 494 | 0];
            $19_1 = HEAPF64[$3_1 + 248 >> 3];
            $9_1 = HEAPF64[$3_1 + 128 >> 3];
            $12_1 = HEAPF64[$3_1 + 104 >> 3];
            $4_1 = HEAPU8[$3_1 + 499 | 0];
            $5_1 = HEAPF64[$3_1 + 64 >> 3];
            HEAP32[$10 + 200 >> 2] = 0;
            HEAP32[$10 + 204 >> 2] = 1075314688;
            HEAP32[$10 + 192 >> 2] = 0;
            HEAP32[$10 + 196 >> 2] = 1076494336;
            HEAP32[$10 + 184 >> 2] = 0;
            HEAP32[$10 + 188 >> 2] = 1076953088;
            HEAP32[$10 + 176 >> 2] = 0;
            HEAP32[$10 + 180 >> 2] = 0;
            $6_1 = $2_1 + 1.5;
            $18_1 = HEAPF64[($10 + 176 | 0) + (($4_1 >>> 0 >= 3 ? 3 : $4_1) << 3) >> 3];
            block285 : {
             block286 : {
              block284 : {
               if (!($2_1 + -2.0 > $5_1)) {
                if ($5_1 > $6_1) {
                 break block284
                }
                break block285;
               }
               if (!($5_1 > $6_1)) {
                break block286
               }
              }
              if ($18($0_1, 30)) {
               break block49
              }
              if (!$32) {
               break block285
              }
              if (!($12_1 > 60.0)) {
               break block285
              }
              HEAP8[$3_1 + 495 | 0] = 0;
              HEAP32[$3_1 + 72 >> 2] = 0;
              HEAP32[$3_1 + 76 >> 2] = -1074790400;
              HEAP32[$3_1 + 64 >> 2] = 0;
              HEAP32[$3_1 + 68 >> 2] = 0;
              HEAP8[$3_1 + 488 | 0] = 11;
              HEAP32[$3_1 + 248 >> 2] = 0;
              HEAP32[$3_1 + 252 >> 2] = 0;
              HEAP32[$3_1 + 144 >> 2] = 0;
              HEAP32[$3_1 + 148 >> 2] = 1075052544;
              if (HEAPU8[$3_1 + 494 | 0] != 8) {
               break block49
              }
              HEAP8[$3_1 + 494 | 0] = 0;
              break block49;
             }
             if ($18($0_1, 28)) {
              break block49
             }
            }
            $6_1 = $2_1 + 1.6;
            block287 : {
             $28_1 = $14_1 >>> 0 > 3;
             if ($28_1) {
              break block287
             }
             if (($7_1 & 255) != 1) {
              break block287
             }
             if (!($5_1 > $6_1)) {
              break block287
             }
             if ($4_1) {
              break block287
             }
             if (!($24_1 & 255)) {
              break block287
             }
             if (HEAPU8[$11_1 + 488 | 0] != 13) {
              break block287
             }
             HEAP8[$3_1 + 513 | 0] = 0;
             HEAP8[$3_1 + 488 | 0] = 3;
             HEAP16[$3_1 + 494 >> 1] = 0;
             HEAP32[$3_1 + 72 >> 2] = 0;
             HEAP32[$3_1 + 76 >> 2] = -1074790400;
             HEAP32[$3_1 + 64 >> 2] = 0;
             HEAP32[$3_1 + 68 >> 2] = 0;
             HEAP8[$3_1 + 490 | 0] = 4;
             HEAP8[$3_1 + 491 | 0] = $24_1;
             HEAPF64[$3_1 + 248 >> 3] = $19_1 + 1.0;
             break block49;
            }
            block290 : {
             block29159 : {
              block292 : {
               block289 : {
                block288 : {
                 if ($28_1) {
                  break block288
                 }
                 if (!($2_1 + 2.5 < $5_1)) {
                  break block288
                 }
                 if ($9_1 > 10.0) {
                  break block289
                 }
                }
                if (($25_1 & 255) != 1) {
                 break block290
                }
                if (($7_1 & 255) != 1) {
                 break block29159
                }
                if ($14_1 >>> 0 < 4) {
                 break block292
                }
                if (!($2_1 + 9.0 < $5_1)) {
                 break block290
                }
                if (!$18($0_1, 1)) {
                 break block290
                }
                break block49;
               }
               $2_1 = HEAPU8[$3_1 + 499 | 0] ? 0.0 : HEAPF64[$3_1 + 128 >> 3];
               HEAP8[$3_1 + 495 | 0] = 0;
               HEAP32[$3_1 + 72 >> 2] = 0;
               HEAP32[$3_1 + 76 >> 2] = -1074790400;
               HEAP32[$3_1 + 64 >> 2] = 0;
               HEAP32[$3_1 + 68 >> 2] = 0;
               HEAP8[$3_1 + 488 | 0] = 4;
               HEAP32[$3_1 + 248 >> 2] = 0;
               HEAP32[$3_1 + 252 >> 2] = 0;
               HEAPF64[$3_1 + 120 >> 3] = $2_1;
               HEAP8[$3_1 + 514 | 0] = 0;
               HEAP8[$3_1 + 493 | 0] = 0;
               HEAP8[$3_1 + 494 | 0] = 0;
               HEAP8[$3_1 + 491 | 0] = 0;
               break block49;
              }
              if (!($6_1 + $18_1 < $5_1)) {
               break block290
              }
              HEAP8[$3_1 + 488 | 0] = 3;
              HEAP16[$3_1 + 494 >> 1] = 0;
              HEAP32[$3_1 + 72 >> 2] = 0;
              HEAP32[$3_1 + 76 >> 2] = -1074790400;
              HEAP32[$3_1 + 64 >> 2] = 0;
              HEAP32[$3_1 + 68 >> 2] = 0;
              HEAP8[$3_1 + 491 | 0] = 0;
              HEAP8[$3_1 + 490 | 0] = $14_1 + 1;
              HEAPF64[$3_1 + 248 >> 3] = $19_1 + 1.0;
              break block49;
             }
             if (!($2_1 + 6.0 < $5_1)) {
              break block290
             }
             if ($18($0_1, 1)) {
              break block49
             }
            }
            if (!($20_1 + $18_1 <= $5_1)) {
             break block45
            }
            $24($0_1);
           }
           block294 : {
            switch (HEAPU8[$3_1 + 488 | 0] - 14 | 0) {
            case 0:
            case 3:
             break block49;
            default:
             break block294;
            };
           }
           $2_1 = HEAPF64[$3_1 + 16 >> 3] + $1_1 * HEAPF64[$3_1 + 40 >> 3];
           HEAPF64[$3_1 + 16 >> 3] = $2_1;
           HEAPF64[$3_1 + 8 >> 3] = HEAPF64[$3_1 + 8 >> 3] + $1_1 * HEAPF64[$3_1 + 32 >> 3];
           $5_1 = HEAPF64[$3_1 >> 3] + $1_1 * HEAPF64[$3_1 + 24 >> 3];
           HEAPF64[$3_1 >> 3] = $5_1;
           $4_1 = HEAPU8[$3_1 + 497 | 0];
           $2_1 = $7($5_1, $2_1);
           $5_1 = HEAPF64[$3_1 + 8 >> 3];
           block297 : {
            if (!($5_1 <= $2_1 + .02)) {
             $7_1 = 1;
             $14_1 = 0;
             block296 : {
              if (($4_1 & 255) != 1) {
               break block296
              }
              if (!($2_1 + .9 > $5_1)) {
               break block296
              }
              if (!(HEAPF64[$3_1 + 32 >> 3] <= .5)) {
               break block296
              }
              HEAPF64[$3_1 + 8 >> 3] = $2_1;
              $14_1 = 1;
              $7_1 = 0;
             }
             HEAP8[$3_1 + 498 | 0] = $7_1;
             HEAP8[$3_1 + 497 | 0] = $14_1;
             break block297;
            }
            HEAPF64[$3_1 + 8 >> 3] = $2_1;
            $5_1 = HEAPF64[$3_1 + 32 >> 3];
            $4_1 = !($4_1 & 255) & $5_1 < -9.0;
            if ($5_1 < 0.0) {
             HEAP32[$3_1 + 32 >> 2] = 0;
             HEAP32[$3_1 + 36 >> 2] = 0;
            }
            HEAP8[$3_1 + 508 | 0] = 0;
            HEAP8[$3_1 + 497 | 0] = 1;
            HEAP8[$3_1 + 498 | 0] = 0;
            if (!$4_1) {
             break block297
            }
            $5_1 = HEAPF64[$3_1 >> 3];
            $6_1 = HEAPF64[$3_1 + 16 >> 3];
            $14_1 = $9($5_1, $6_1);
            $7_1 = HEAP32[287424];
            if ($7_1 >>> 0 > 63) {
             break block297
            }
            $4_1 = Math_imul($7_1, 80);
            HEAPF64[$4_1 + 1149776 >> 3] = ($14_1 & 255) >>> 0;
            HEAP32[$4_1 + 1149768 >> 2] = 858993459;
            HEAP32[$4_1 + 1149772 >> 2] = 1070805811;
            HEAP32[$4_1 + 1149760 >> 2] = 0;
            HEAP32[$4_1 + 1149764 >> 2] = 0;
            HEAP32[$4_1 + 1149752 >> 2] = 0;
            HEAP32[$4_1 + 1149756 >> 2] = -1074790400;
            HEAP32[$4_1 + 1149744 >> 2] = 0;
            HEAP32[$4_1 + 1149748 >> 2] = 0;
            HEAPF64[$4_1 + 1149736 >> 3] = $6_1;
            HEAPF64[$4_1 + 1149728 >> 3] = $2_1;
            HEAPF64[$4_1 + 1149720 >> 3] = $5_1;
            HEAP32[$4_1 + 1149712 >> 2] = $0_1;
            HEAP32[$4_1 + 1149708 >> 2] = $0_1;
            HEAP32[$4_1 + 1149704 >> 2] = 27;
            HEAP32[287424] = $7_1 + 1;
            $7_1 = HEAP32[264301] + 1 | 0;
            HEAP32[$4_1 + 1149716 >> 2] = $7_1;
            HEAP32[264301] = $7_1;
           }
           $13_1 = HEAP32[$3_1 + 12 >> 2];
           HEAP32[$10 + 184 >> 2] = HEAP32[$3_1 + 8 >> 2];
           HEAP32[$10 + 188 >> 2] = $13_1;
           $15_1 = HEAP32[$3_1 + 20 >> 2];
           HEAP32[$10 + 192 >> 2] = HEAP32[$3_1 + 16 >> 2];
           HEAP32[$10 + 196 >> 2] = $15_1;
           $13_1 = HEAP32[$3_1 + 4 >> 2];
           HEAP32[$10 + 176 >> 2] = HEAP32[$3_1 >> 2];
           HEAP32[$10 + 180 >> 2] = $13_1;
           $2_1 = HEAPF64[$10 + 184 >> 3];
           block299 : {
            if ($2_1 > 4.0e4 ^ $2_1 > 1500.0) {
             break block299
            }
            $4_1 = 0;
            $14_1 = HEAP32[1275842];
            if (!$14_1) {
             break block299
            }
            $7_1 = 1057400;
            block311 : {
             block31460 : {
              block315 : {
               block313 : {
                block31035 : {
                 block307 : {
                  block30561 : {
                   block300 : {
                    while (1) {
                     if (($4_1 | 0) == 192) {
                      break block300
                     }
                     block302 : {
                      block301 : {
                       if (HEAPU8[$4_1 + 1056852 | 0] != 1) {
                        break block301
                       }
                       if ((!(HEAPF64[$7_1 + 72 >> 3] > 1.5) | 0) == ($2_1 > 4.0e4 | 0)) {
                        break block301
                       }
                       if ($15($4_1, $10 + 176 | 0, .6)) {
                        break block302
                       }
                      }
                      $7_1 = $7_1 + 88 | 0;
                      $4_1 = $4_1 + 1 | 0;
                      if (($4_1 | 0) != ($14_1 | 0)) {
                       continue
                      }
                      break block299;
                     }
                     break;
                    };
                    $2_1 = HEAPF64[$7_1 + 72 >> 3];
                    $4_1 = $2_1 >= 0.0;
                    $15_1 = ~~$2_1 >>> 0;
                    block304 : {
                     if ($2_1 < 4294967296.0 & $4_1) {
                      break block304
                     }
                     $15_1 = 0;
                    }
                    $4_1 = $2_1 > 4294967295.0 ? -1 : $4_1 ? $15_1 : 0;
                    if ($4_1 >>> 0 > 2) {
                     break block30561
                    }
                    $16_1 = HEAPF64[$7_1 + 80 >> 3];
                    $22_1 = HEAPF64[$7_1 + 56 >> 3];
                    $8_1 = HEAPF64[$7_1 + 48 >> 3];
                    $5_1 = HEAPF64[$7_1 + 32 >> 3];
                    $6_1 = HEAPF64[$7_1 + 24 >> 3];
                    $9_1 = HEAPF64[$7_1 + 16 >> 3];
                    $4_1 = Math_imul($4_1, 24);
                    $21_1 = HEAPF64[$4_1 + 1057048 >> 3];
                    $18_1 = HEAPF64[$3_1 >> 3];
                    $23_1 = HEAPF64[$7_1 >> 3];
                    $26_1 = HEAPF64[$4_1 + 1057064 >> 3];
                    $12_1 = HEAPF64[$3_1 + 16 >> 3];
                    $17 = HEAPF64[$7_1 + 8 >> 3];
                    $29_1 = HEAPF64[$4_1 + 1057056 >> 3];
                    $34_1 = HEAPF64[$7_1 + 40 >> 3];
                    $19_1 = HEAPF64[$7_1 + 64 >> 3];
                    $4_1 = $34_1 < 9.0 | $19_1 > 2.5;
                    if ($4_1) {
                     $20_1 = HEAPF64[$3_1 + 24 >> 3];
                     $35_1 = $20_1 * $20_1;
                     $20_1 = HEAPF64[$3_1 + 40 >> 3];
                     if (Math_sqrt($35_1 + $20_1 * $20_1) > 30.0) {
                      break block307
                     }
                    }
                    $23_1 = $18_1 - $21_1 - $23_1;
                    $26_1 = $12_1 - $26_1 - $17;
                    $21_1 = $9_1 * $23_1 + $6_1 * $26_1;
                    if (!($19_1 > 1.5)) {
                     $17 = 1.0;
                     $19_1 = -$5_1;
                     $21_1 = $21_1 != $21_1 ? $19_1 : $21_1;
                     $19_1 = $19_1 != $19_1 ? $21_1 : $19_1;
                     $19_1 = $19_1 < $21_1 ? $21_1 : $19_1;
                     $19_1 = $19_1 != $19_1 ? $5_1 : $19_1;
                     $5_1 = $5_1 != $5_1 ? $19_1 : $5_1;
                     $19_1 = $5_1 > $19_1 ? $19_1 : $5_1;
                     $5_1 = $23_1 - $9_1 * $19_1;
                     $6_1 = $26_1 - $6_1 * $19_1;
                     $9_1 = Math_sqrt($5_1 * $5_1 + $6_1 * $6_1);
                     $16_1 = 0.0;
                     block309 : {
                      if (!($9_1 > 1.0e-09)) {
                       break block309
                      }
                      $19_1 = 1.0 / $9_1;
                      $17 = $6_1 * $19_1;
                      $16_1 = $5_1 * $19_1;
                     }
                     $2_1 = (HEAPF64[$3_1 + 8 >> 3] - ($2_1 > 1.5 ? $29_1 : 0.0) - $8_1) / ($22_1 - $8_1);
                     $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
                     $2_1 = $34_1 * (Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0) * -.45 + 1.25) + .62 - $9_1;
                     if (!($2_1 > 0.0)) {
                      break block299
                     }
                     $5_1 = $4_1 ? .6 : 1.2;
                     $2_1 = $2_1 != $2_1 ? $5_1 : $2_1;
                     $2_1 = $2_1 < $5_1 ? $2_1 : $5_1;
                     HEAPF64[$3_1 + 16 >> 3] = $12_1 + $17 * $2_1;
                     HEAPF64[$3_1 >> 3] = $18_1 + $16_1 * $2_1;
                     if ($4_1) {
                      break block31035
                     }
                     break block311;
                    }
                    $4_1 = $19_1 > 2.5;
                    $8_1 = $9_1 * $26_1 - $6_1 * $23_1;
                    $5_1 = ($4_1 ? $16_1 * 3.1 + .7 : 17.7) - Math_abs($8_1);
                    $19_1 = $4_1 ? 0.0 : -10.0;
                    $2_1 = Math_abs($21_1 - $19_1) - ($4_1 ? $16_1 * 6.3 : 24.0) + 1.2;
                    if ($2_1 > 0.0 & $2_1 < $5_1) {
                     break block313
                    }
                    if (!($5_1 > 0.0)) {
                     break block31460
                    }
                    $2_1 = $5_1 != $5_1 ? .6 : $5_1;
                    $2_1 = $2_1 < .6 ? $2_1 : .6;
                    $2_1 = $8_1 < 0.0 ? -$2_1 : $2_1;
                    HEAPF64[$3_1 >> 3] = $18_1 - $6_1 * $2_1;
                    $2_1 = $9_1 * $2_1;
                    break block315;
                   }
                   $1(192, 192, 1048968);
                   wasm2js_trap();
                  }
                  $1($4_1, 3, 1049392);
                  wasm2js_trap();
                 }
                 $28($0_1);
                 break block299;
                }
                if (HEAPU8[$3_1 + 499 | 0]) {
                 break block311
                }
                break block299;
               }
               $2_1 = $2_1 != $2_1 ? .6 : $2_1;
               $2_1 = $2_1 < .6 ? $2_1 : .6;
               $2_1 = $19_1 < $21_1 ? -$2_1 : $2_1;
               HEAPF64[$3_1 >> 3] = $18_1 + $9_1 * $2_1;
               $2_1 = $6_1 * $2_1;
              }
              HEAPF64[$3_1 + 16 >> 3] = $12_1 + $2_1;
             }
             if (!HEAPU8[$3_1 + 499 | 0]) {
              break block299
             }
             $2_1 = HEAPF64[$3_1 + 32 >> 3];
             $2_1 = $2_1 != $2_1 ? 16.0 : $2_1;
             HEAPF64[$3_1 + 32 >> 3] = $2_1 > 16.0 ? $2_1 : 16.0;
             break block299;
            }
            $2_1 = HEAPF64[$3_1 + 32 >> 3];
            $2_1 = $2_1 != $2_1 ? 16.0 : $2_1;
            HEAPF64[$3_1 + 32 >> 3] = $2_1 > 16.0 ? $2_1 : 16.0;
           }
           $2_1 = HEAPF64[$3_1 + 16 >> 3];
           $5_1 = HEAPF64[$3_1 >> 3];
           $18_1 = HEAPF64[$3_1 + 8 >> 3];
           if (!($18_1 > 1500.0)) {
            $4_1 = HEAPF64[$27_1 >> 3] > 0.0 ? $31_1 : $11_1;
            $26_1 = HEAPF64[$4_1 + 16 >> 3];
            $17 = HEAPF64[$4_1 + 8 >> 3];
            $20_1 = HEAPF64[$4_1 >> 3];
            $9_1 = 0.0;
            $12_1 = $5($5_1, $2_1);
            $12_1 = $12_1 != $12_1 ? $18_1 : $12_1;
            $21_1 = $18_1 != $18_1 ? $12_1 : $18_1;
            $19_1 = $2_1 + 0.0;
            $12_1 = $12_1 > $21_1 ? $12_1 : $21_1;
            $21_1 = $5($5_1 + 2.7, $19_1) - $12_1;
            $6_1 = 0.0;
            block317 : {
             if (!($21_1 > 1.5)) {
              break block317
             }
             $6_1 = $21_1 + -1.5;
             $6_1 = $6_1 != $6_1 ? 3.0 : $6_1;
             $6_1 = $6_1 < 3.0 ? $6_1 : 3.0;
             $9_1 = 0.0 - $6_1;
             $6_1 = 0.0 - $6_1 * 0.0;
            }
            $21_1 = $5_1 + 1.9091883092036785;
            $16_1 = $2_1 + 1.9091883092036785;
            $8_1 = $5($21_1, $16_1) - $12_1;
            if ($8_1 > 1.5) {
             $8_1 = $8_1 + -1.5;
             $8_1 = $8_1 != $8_1 ? 3.0 : $8_1;
             $8_1 = ($8_1 < 3.0 ? $8_1 : 3.0) * .7071067811865476;
             $6_1 = $6_1 - $8_1;
             $9_1 = $9_1 - $8_1;
            }
            $8_1 = $5_1 + 0.0;
            $23_1 = $5($8_1, $2_1 + 2.7) - $12_1;
            if ($23_1 > 1.5) {
             $23_1 = $23_1 + -1.5;
             $23_1 = $23_1 != $23_1 ? 3.0 : $23_1;
             $23_1 = $23_1 < 3.0 ? $23_1 : 3.0;
             $6_1 = $6_1 - $23_1;
             $9_1 = $9_1 + $23_1 * -0.0;
            }
            $23_1 = $5_1 + -1.9091883092036785;
            $16_1 = $5($23_1, $16_1) - $12_1;
            if ($16_1 > 1.5) {
             $16_1 = $16_1 + -1.5;
             $16_1 = $16_1 != $16_1 ? 3.0 : $16_1;
             $16_1 = ($16_1 < 3.0 ? $16_1 : 3.0) * .7071067811865476;
             $6_1 = $6_1 - $16_1;
             $9_1 = $9_1 + $16_1;
            }
            $19_1 = $5($5_1 + -2.7, $19_1) - $12_1;
            if ($19_1 > 1.5) {
             $19_1 = $19_1 + -1.5;
             $19_1 = $19_1 != $19_1 ? 3.0 : $19_1;
             $19_1 = $19_1 < 3.0 ? $19_1 : 3.0;
             $9_1 = $9_1 + $19_1;
             $6_1 = $6_1 + $19_1 * -0.0;
            }
            $19_1 = $2_1 + -1.9091883092036785;
            $16_1 = $5($23_1, $19_1) - $12_1;
            if ($16_1 > 1.5) {
             $16_1 = $16_1 + -1.5;
             $16_1 = $16_1 != $16_1 ? 3.0 : $16_1;
             $16_1 = ($16_1 < 3.0 ? $16_1 : 3.0) * -.7071067811865476;
             $6_1 = $6_1 - $16_1;
             $9_1 = $9_1 - $16_1;
            }
            $16_1 = $5($8_1, $2_1 + -2.7) - $12_1;
            if ($16_1 > 1.5) {
             $16_1 = $16_1 + -1.5;
             $16_1 = $16_1 != $16_1 ? 3.0 : $16_1;
             $16_1 = $16_1 < 3.0 ? $16_1 : 3.0;
             $6_1 = $6_1 + $16_1;
             $9_1 = $9_1 + $16_1 * -0.0;
            }
            $12_1 = $5($21_1, $19_1) - $12_1;
            if ($12_1 > 1.5) {
             $12_1 = $12_1 + -1.5;
             $12_1 = $12_1 != $12_1 ? 3.0 : $12_1;
             $12_1 = ($12_1 < 3.0 ? $12_1 : 3.0) * .7071067811865476;
             $6_1 = $6_1 + $12_1;
             $9_1 = $9_1 - $12_1;
            }
            $12_1 = Math_sqrt($6_1 * $6_1 + $9_1 * $9_1);
            block325 : {
             if (!($12_1 > 1.0e-06)) {
              break block325
             }
             $9_1 = $9_1 / $12_1;
             $21_1 = HEAPF64[$3_1 + 24 >> 3];
             $19_1 = $6_1 / $12_1;
             $16_1 = HEAPF64[$3_1 + 40 >> 3];
             $6_1 = $9_1 * $21_1 + $19_1 * $16_1;
             $5_1 = $20_1 - $5_1;
             $22_1 = $5_1 * $5_1;
             $5_1 = $17 - $18_1;
             $2_1 = $26_1 - $2_1;
             if (!($6_1 < -6.0 & Math_sqrt($22_1 + $5_1 * $5_1 + $2_1 * $2_1) > 40.0)) {
              $2_1 = $12_1 * .1;
              $2_1 = $2_1 != $2_1 ? .2 : $2_1;
              $2_1 = $1_1 * ($2_1 < .2 ? $2_1 : .2) * 60.0;
              if ($6_1 < 0.0) {
               HEAPF64[$3_1 + 40 >> 3] = $16_1 - $19_1 * $6_1;
               HEAPF64[$3_1 + 24 >> 3] = $21_1 - $9_1 * $6_1;
               $2_1 = $2_1 - $1_1 * $6_1;
              } else {
               $2_1 = $2_1 + 0.0
              }
              $5_1 = HEAPF64[$3_1 >> 3] + $9_1 * $2_1;
              HEAPF64[$3_1 >> 3] = $5_1;
              $2_1 = $19_1 * $2_1 + HEAPF64[$3_1 + 16 >> 3];
              HEAPF64[$3_1 + 16 >> 3] = $2_1;
              $2_1 = $7($5_1, $2_1);
              if (!($2_1 > HEAPF64[$3_1 + 8 >> 3]) & HEAPU8[$3_1 + 497 | 0] != 1) {
               break block325
              }
              HEAPF64[$3_1 + 8 >> 3] = $2_1;
              break block325;
             }
             HEAP8[$3_1 + 497 | 0] = 0;
             HEAP8[$3_1 + 498 | 0] = 1;
             HEAPF64[$3_1 + 8 >> 3] = HEAPF64[$3_1 + 8 >> 3] + .95;
            }
            $5_1 = HEAPF64[$3_1 >> 3];
            $2_1 = HEAPF64[$3_1 + 16 >> 3];
           }
           $6_1 = Math_sqrt($2_1 * $2_1 + $5_1 * $5_1);
           if (!($6_1 > 2300.0)) {
            break block49
           }
           $6_1 = 2300.0 / $6_1;
           HEAPF64[$3_1 + 16 >> 3] = $2_1 * $6_1;
           HEAPF64[$3_1 >> 3] = $5_1 * $6_1;
           break block49;
          }
          HEAP8[$3_1 + 495 | 0] = 0;
          HEAP32[$3_1 + 72 >> 2] = 0;
          HEAP32[$3_1 + 76 >> 2] = -1074790400;
          HEAP32[$3_1 + 64 >> 2] = 0;
          HEAP32[$3_1 + 68 >> 2] = 0;
          HEAP8[$3_1 + 488 | 0] = 3;
          HEAP16[$3_1 + 490 >> 1] = 0;
          break block49;
         }
         $28($0_1);
         if (!$32) {
          break block49
         }
         if (($14_1 | 0) == 5) {
          break block49
         }
        }
        HEAP8[$3_1 + 495 | 0] = 0;
        HEAP32[$3_1 + 72 >> 2] = 0;
        HEAP32[$3_1 + 76 >> 2] = -1074790400;
        HEAP32[$3_1 + 64 >> 2] = 0;
        HEAP32[$3_1 + 68 >> 2] = 0;
        HEAP8[$3_1 + 488 | 0] = 11;
        HEAP32[$3_1 + 248 >> 2] = 0;
        HEAP32[$3_1 + 252 >> 2] = 0;
        HEAP32[$3_1 + 144 >> 2] = 0;
        HEAP32[$3_1 + 148 >> 2] = 1075052544;
        if (HEAPU8[$3_1 + 494 | 0] != 8) {
         break block49
        }
        HEAP8[$3_1 + 494 | 0] = 0;
        break block49;
       }
       $4_1 = 0;
       HEAP32[264322] = 1888796506;
       HEAP32[264323] = 1072575510;
       HEAP32[264320] = 0;
       HEAP32[264321] = 0;
       HEAP32[264318] = 463164095;
       HEAP32[264319] = -1076550538;
       $6_1 = (+HEAPF32[850063] * .08166666666664923 + +HEAPF32[850064] * .9183333333333508) * .33875000000000455 + (+HEAPF32[851023] * .08166666666664923 + +HEAPF32[851024] * .9183333333333508) * .6612499999999955;
       $7_1 = HEAP32[287422];
       block332 : {
        if (!$7_1) {
         $5_1 = $6_1;
         break block332;
        }
        $5_1 = $6_1;
        while (1) {
         block334 : {
          block335 : {
           if (($4_1 | 0) != 9856) {
            $30_1 = Math_fround(Math_fround(-44.0) - HEAPF32[$4_1 + 1139872 >> 2]);
            $33_1 = Math_fround($30_1 * $30_1);
            $30_1 = Math_fround(Math_fround(93.0) - HEAPF32[$4_1 + 1139876 >> 2]);
            if (!(HEAPF32[$4_1 + 1139880 >> 2] > Math_fround($33_1 + Math_fround($30_1 * $30_1)))) {
             break block334
            }
            if (HEAPF32[$4_1 + 1139860 >> 2] != Math_fround(3.0)) {
             break block335
            }
            break block334;
           }
           $1(176, 176, 1048876);
           wasm2js_trap();
          }
          $5_1 = $6($4_1 + 1139832 | 0, -44.0, 93.0, $5_1, $6_1, 1.0e6);
         }
         $4_1 = $4_1 + 56 | 0;
         $7_1 = $7_1 - 1 | 0;
         if ($7_1) {
          continue
         }
         break;
        };
       }
       $1_1 = -44.0;
       $9_1 = 93.0;
       if ($5_1 < -120.0) {
        break block107
       }
       if (HEAPU8[1116646] == 1 & $5_1 < 0.0) {
        break block107
       }
       $3($10 + 176 | 0, -44.0, 93.0, (+HEAPF32[850063] * .08166666666664923 + +HEAPF32[850064] * .9183333333333508) * .33875000000000455 + (+HEAPF32[851023] * .08166666666664923 + +HEAPF32[851024] * .9183333333333508) * .6612499999999955, $5_1);
       $5_1 = $7(-44.0, 93.0);
       break block105;
      }
      $5_1 = $7($1_1, $9_1);
     }
     block338 : {
      block337 : {
       switch ($14_1 | 0) {
       case 3:
        HEAP32[264268] = 0;
        HEAP32[264269] = 0;
        HEAP32[264318] = 0;
        HEAP32[264319] = 1072693248;
        HEAP32[264270] = 0;
        HEAP32[264271] = 0;
        HEAP32[264320] = 0;
        HEAP32[264321] = 0;
        HEAP32[264322] = 0;
        HEAP32[264323] = 0;
        HEAP32[264272] = 0;
        HEAP32[264273] = -1057621760;
        $1_1 = -820.0;
        $5_1 = -120.0;
        $9_1 = 1340.0;
        break block338;
       case 0:
       case 2:
        break block337;
       default:
        break block338;
       };
      }
      HEAP32[264278] = 0;
      HEAP32[264279] = 0;
      HEAP32[264276] = 0;
      HEAP32[264277] = 1089605888;
      HEAP32[264274] = 0;
      HEAP32[264275] = 1093367616;
      if (!($27_1 & ($14_1 | 0) == 2)) {
       break block338
      }
      if (!(Math_sqrt($9_1 * $9_1 + $1_1 * $1_1) > 700.0)) {
       break block338
      }
      $4_1 = 0;
      $5_1 = (+HEAPF32[806873] * .49166666666667425 + +HEAPF32[806874] * .5083333333333258) * .49166666666667425 + (+HEAPF32[807833] * .49166666666667425 + +HEAPF32[807834] * .5083333333333258) * .5083333333333258;
      $7_1 = HEAP32[287422];
      block341 : {
       if (!$7_1) {
        $6_1 = $5_1;
        break block341;
       }
       $6_1 = $5_1;
       while (1) {
        block343 : {
         block344 : {
          if (($4_1 | 0) != 9856) {
           $30_1 = Math_fround(Math_fround(-20.0) - HEAPF32[$4_1 + 1139872 >> 2]);
           $33_1 = Math_fround($30_1 * $30_1);
           $30_1 = Math_fround(Math_fround(-20.0) - HEAPF32[$4_1 + 1139876 >> 2]);
           if (!(HEAPF32[$4_1 + 1139880 >> 2] > Math_fround($33_1 + Math_fround($30_1 * $30_1)))) {
            break block343
           }
           if (HEAPF32[$4_1 + 1139860 >> 2] != Math_fround(3.0)) {
            break block344
           }
           break block343;
          }
          $1(176, 176, 1048876);
          wasm2js_trap();
         }
         $6_1 = $6($4_1 + 1139832 | 0, -20.0, -20.0, $6_1, $5_1, 1.0e6);
        }
        $4_1 = $4_1 + 56 | 0;
        $7_1 = $7_1 - 1 | 0;
        if ($7_1) {
         continue
        }
        break;
       };
      }
      $5_1 = -120.0;
      $9_1 = -20.0;
      if ($6_1 < -120.0) {
       $1_1 = -20.0;
       break block338;
      }
      $5_1 = 0.0;
      if ($6_1 < 0.0) {
       $1_1 = -20.0;
       if (HEAPU8[1105136] == 1) {
        break block338
       }
      }
      $3($10 + 176 | 0, -20.0, -20.0, (+HEAPF32[806873] * .49166666666667425 + +HEAPF32[806874] * .5083333333333258) * .49166666666667425 + (+HEAPF32[807833] * .49166666666667425 + +HEAPF32[807834] * .5083333333333258) * .5083333333333258, $6_1);
      $5_1 = HEAP32[$10 + 176 >> 2] ? HEAPF64[$10 + 184 >> 3] : $6_1;
      $1_1 = -20.0;
     }
     $23_1 = HEAPF64[132159];
     $26_1 = HEAPF64[132160];
     $17 = HEAPF64[132161];
     HEAP32[$10 + 208 >> 2] = 0;
     HEAP32[$10 + 212 >> 2] = 1077542912;
     HEAP32[$10 + 200 >> 2] = 0;
     HEAP32[$10 + 204 >> 2] = 1078984704;
     HEAP32[$10 + 192 >> 2] = 0;
     HEAP32[$10 + 196 >> 2] = 1076887552;
     HEAP32[$10 + 184 >> 2] = 0;
     HEAP32[$10 + 188 >> 2] = 1077805056;
     HEAP32[$10 + 176 >> 2] = 0;
     HEAP32[$10 + 180 >> 2] = 1076363264;
     $21_1 = HEAPF64[($10 + 176 | 0) + ($14_1 << 3) >> 3];
     $12_1 = $9_1 - $17 * $21_1;
     $6_1 = $5_1 - $26_1 * $21_1;
     $18_1 = $1_1 - $23_1 * $21_1;
     block352 : {
      block348 : {
       block347 : {
        $4_1 = $5_1 > 1500.0;
        if ($4_1) {
         break block347
        }
        if (!($21_1 > 9.0)) {
         break block347
        }
        while (1) {
         HEAPF64[$10 + 192 >> 3] = $12_1;
         HEAPF64[$10 + 176 >> 3] = $18_1;
         HEAPF64[$10 + 184 >> 3] = $6_1;
         $25_1 = $6_1 > 4.0e4;
         if ($25_1 ^ $6_1 > 1500.0) {
          break block348
         }
         $27_1 = HEAP32[1275842];
         if (!$27_1) {
          break block348
         }
         $4_1 = 0;
         $7_1 = 1057472;
         block349 : {
          while (1) {
           if (($4_1 | 0) == 192) {
            break block349
           }
           block351 : {
            block350 : {
             if (HEAPU8[$4_1 + 1056852 | 0] != 1) {
              break block350
             }
             if ((!(HEAPF64[$7_1 >> 3] > 1.5) | 0) == ($25_1 | 0)) {
              break block350
             }
             if ($15($4_1, $10 + 176 | 0, 1.5)) {
              break block351
             }
            }
            $7_1 = $7_1 + 88 | 0;
            $4_1 = $4_1 + 1 | 0;
            if (($4_1 | 0) != ($27_1 | 0)) {
             continue
            }
            break block348;
           }
           break;
          };
          $21_1 = $21_1 + -3.0;
          $12_1 = $9_1 - $17 * $21_1;
          $6_1 = $5_1 - $26_1 * $21_1;
          $18_1 = $1_1 - $23_1 * $21_1;
          if ($21_1 > 9.0) {
           continue
          }
          break block348;
         }
         break;
        };
        $1(192, 192, 1048968);
        wasm2js_trap();
       }
       if ($4_1) {
        break block352
       }
      }
      $16_1 = $7($18_1, $12_1);
      $20_1 = $16_1;
      $6_1 = $6_1 != $6_1 ? $16_1 : $6_1;
      $16_1 = $16_1 != $16_1 ? $6_1 : $16_1;
      $6_1 = $5_1 - $7($1_1, $9_1) < 2.5 ? $20_1 : $6_1 > $16_1 ? $6_1 : $16_1;
     }
     HEAPF64[132148] = $9_1;
     HEAPF64[132147] = $5_1;
     HEAPF64[132146] = $1_1;
     HEAPF64[$11_1 + 16 >> 3] = $9_1;
     HEAPF64[$11_1 + 8 >> 3] = $5_1;
     HEAPF64[$11_1 >> 3] = $1_1;
     HEAPF64[$3_1 + 16 >> 3] = $12_1;
     HEAPF64[$3_1 >> 3] = $18_1;
     HEAPF64[132164] = $12_1;
     HEAPF64[132162] = $18_1;
     $6_1 = ($14_1 | 0) == 3 ? -84.0 : $6_1;
     HEAPF64[$3_1 + 8 >> 3] = $6_1;
     HEAPF64[132163] = $6_1;
     $7_1 = HEAP32[287424];
     if ($7_1 >>> 0 > 63) {
      break block102
     }
     $4_1 = Math_imul($7_1, 80);
     HEAPF64[$4_1 + 1149776 >> 3] = $14_1 >>> 0;
     HEAPF64[$4_1 + 1149768 >> 3] = $21_1;
     HEAPF64[$4_1 + 1149760 >> 3] = $17;
     HEAPF64[$4_1 + 1149752 >> 3] = $26_1;
     HEAPF64[$4_1 + 1149744 >> 3] = $23_1;
     HEAPF64[$4_1 + 1149736 >> 3] = $9_1;
     HEAPF64[$4_1 + 1149728 >> 3] = $5_1;
     HEAPF64[$4_1 + 1149720 >> 3] = $1_1;
     HEAP32[$4_1 + 1149712 >> 2] = $24_1;
     HEAP32[$4_1 + 1149708 >> 2] = $0_1;
     HEAP32[$4_1 + 1149704 >> 2] = 36;
     HEAP32[287424] = $7_1 + 1;
     $7_1 = HEAP32[264301] + 1 | 0;
     HEAP32[$4_1 + 1149716 >> 2] = $7_1;
     HEAP32[264301] = $7_1;
    }
    $21_1 = HEAPF64[132161];
    $23_1 = HEAPF64[132160];
    $16_1 = HEAPF64[132159];
    block359 : {
     block358 : {
      block365 : {
       block362 : {
        block361 : {
         block36062 : {
          block353 : {
           switch ($14_1 | 0) {
           default:
            $17 = $9_1 + 0.0;
            HEAPF64[132142] = $17;
            HEAPF64[132141] = $5_1 + 2.6;
            $20_1 = $1_1 + 0.0;
            HEAPF64[132140] = $20_1;
            $26_1 = ($2_1 + -92.0) / 18.0;
            $26_1 = $26_1 != $26_1 ? 0.0 : $26_1;
            $26_1 = Math_min($26_1 > 0.0 ? $26_1 : 0.0, 1.0);
            $22_1 = $26_1 * $26_1 * (3.0 - ($26_1 + $26_1));
            HEAPF64[132143] = $22_1 * 4.6;
            $26_1 = ($2_1 + -148.0) * .0625;
            $26_1 = $26_1 != $26_1 ? 0.0 : $26_1;
            $26_1 = Math_min($26_1 > 0.0 ? $26_1 : 0.0, 1.0);
            $26_1 = $26_1 * $26_1 * (3.0 - ($26_1 + $26_1));
            $29_1 = $5_1 - $23_1 * 4.7;
            $6_1 = ($26_1 * -.5 + 1.0) * ($124($26_1 * 3.14159265) * 5.0) + ($6_1 + $26_1 * ($29_1 - $6_1));
            $5_1 = $22_1 * 1.25 + $5_1;
            $9_1 = $9_1 - $21_1 * 4.7;
            $12_1 = $12_1 + $26_1 * ($9_1 - $12_1);
            $1_1 = $1_1 - $16_1 * 4.7;
            $18_1 = $18_1 + $26_1 * ($1_1 - $18_1);
            if (!($2_1 > 170.0)) {
             break block358
            }
            if (!($2_1 < 232.0)) {
             break block358
            }
            if (Math_floor($8_1 / 7.0) == Math_floor($2_1 / 7.0)) {
             break block358
            }
            $4_1 = HEAP32[264199];
            $4_1 = $4_1 << 13 ^ $4_1;
            $4_1 = $4_1 >>> 17 ^ $4_1;
            $7_1 = $4_1 << 5 ^ $4_1;
            $4_1 = $7_1 << 13 ^ $7_1;
            $4_1 = $4_1 >>> 17 ^ $4_1;
            $25_1 = $4_1 << 5 ^ $4_1;
            HEAP32[264199] = $25_1;
            $27_1 = HEAP32[287424];
            if ($27_1 >>> 0 > 63) {
             break block358
            }
            $4_1 = Math_imul($27_1, 80);
            HEAP32[$4_1 + 1149776 >> 2] = 0;
            HEAP32[$4_1 + 1149780 >> 2] = 1074790400;
            HEAPF64[$4_1 + 1149760 >> 3] = $21_1;
            HEAPF64[$4_1 + 1149752 >> 3] = $23_1;
            HEAPF64[$4_1 + 1149744 >> 3] = $16_1;
            HEAP32[$4_1 + 1149712 >> 2] = $24_1;
            HEAP32[$4_1 + 1149708 >> 2] = $0_1;
            HEAP32[$4_1 + 1149704 >> 2] = 37;
            HEAP32[287424] = $27_1 + 1;
            HEAPF64[$4_1 + 1149768 >> 3] = ($2_1 + -170.0) / 62.0;
            $27_1 = HEAP32[264301] + 1 | 0;
            HEAP32[$4_1 + 1149716 >> 2] = $27_1;
            HEAP32[264301] = $27_1;
            $8_1 = +($25_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
            HEAPF64[$4_1 + 1149728 >> 3] = $23_1 * 1.6 + $29_1 + ($8_1 + $8_1 + 1.2);
            $22_1 = $21_1 * 1.6 + $9_1;
            $9_1 = +($7_1 >>> 8 >>> 0) * 5.9604644775390625e-08 + -.5;
            HEAPF64[$4_1 + 1149736 >> 3] = $22_1 - $9_1 * $16_1 * 2.4;
            HEAPF64[$4_1 + 1149720 >> 3] = $16_1 * 1.6 + $1_1 + $21_1 * $9_1 * 2.4;
            break block358;
           case 1:
            $8_1 = ($2_1 + -118.0) / 76.0;
            $8_1 = $8_1 != $8_1 ? 0.0 : $8_1;
            $8_1 = Math_min($8_1 > 0.0 ? $8_1 : 0.0, 1.0);
            $26_1 = $8_1 * $8_1 * (3.0 - ($8_1 + $8_1)) * 21.0;
            HEAPF64[132143] = $26_1;
            $20_1 = $12_1 + 0.0;
            $8_1 = ($2_1 + -208.0) / ($19_1 + -208.0);
            $8_1 = $8_1 != $8_1 ? 0.0 : $8_1;
            $8_1 = Math_min($8_1 > 0.0 ? $8_1 : 0.0, 1.0);
            $17 = $8_1 * $8_1 * ($8_1 * -.5 + 1.5);
            HEAPF64[132142] = $20_1 + $17 * ($9_1 + 0.0 - $20_1);
            $20_1 = $18_1 + 0.0;
            HEAPF64[132140] = $20_1 + $17 * ($1_1 + 0.0 - $20_1);
            $22_1 = (1.0 - $8_1) * ($124($8_1 * 3.14159265) * 18.0);
            $8_1 = $26_1 * 1.12 + 3.6 + $6_1;
            HEAPF64[132141] = $22_1 + ($8_1 + $17 * ($26_1 * .62 + $5_1 - $8_1));
            break block359;
           case 2:
            $17 = $12_1 + 0.0;
            $8_1 = ($2_1 + -80.0) * .03125;
            $8_1 = $8_1 != $8_1 ? 0.0 : $8_1;
            $8_1 = Math_min($8_1 > 0.0 ? $8_1 : 0.0, 1.0);
            $26_1 = $8_1 * $8_1 * (3.0 - ($8_1 + $8_1));
            $20_1 = $9_1 + $21_1 * 46.0;
            HEAPF64[132142] = $17 + $26_1 * ($20_1 - $17);
            $8_1 = $18_1 + 0.0;
            $17 = $1_1 + $16_1 * 46.0;
            HEAPF64[132140] = $8_1 + $26_1 * ($17 - $8_1);
            $8_1 = ($2_1 + -86.0) / 56.0;
            $8_1 = $8_1 != $8_1 ? 0.0 : $8_1;
            $8_1 = Math_min($8_1 > 0.0 ? $8_1 : 0.0, 1.0);
            $29_1 = $8_1 * $8_1 * (3.0 - ($8_1 + $8_1)) * 26.0;
            $22_1 = $2_1 + -56.0;
            $8_1 = $22_1 / 22.0;
            $8_1 = $8_1 != $8_1 ? 0.0 : $8_1;
            $8_1 = Math_min($8_1 > 0.0 ? $8_1 : 0.0, 1.0);
            HEAPF64[132143] = $29_1 + ($8_1 * $8_1 * (3.0 - ($8_1 + $8_1)) * 1.5 + .35);
            $8_1 = ($2_1 + -54.0) / 24.0;
            $8_1 = $8_1 != $8_1 ? 0.0 : $8_1;
            $8_1 = Math_min($8_1 > 0.0 ? $8_1 : 0.0, 1.0);
            $8_1 = $8_1 * $8_1 * (3.0 - ($8_1 + $8_1)) * 5.2 + 1.6 + $6_1;
            $29_1 = $5_1 + 118.0;
            HEAPF64[132141] = $8_1 + $26_1 * ($29_1 - $8_1);
            $8_1 = ($2_1 + -126.0) / 78.0;
            $8_1 = $8_1 != $8_1 ? 0.0 : $8_1;
            $8_1 = Math_min($8_1 > 0.0 ? $8_1 : 0.0, 1.0);
            $34_1 = $124($8_1 * 3.14159265);
            $26_1 = $8_1 * 9.0;
            $35_1 = $124($26_1);
            $26_1 = $120($26_1);
            if ($2_1 >= 206.0) {
             break block36062
            }
            $34_1 = $34_1 * 9.0;
            $35_1 = $35_1 * $34_1;
            $8_1 = $8_1 * $8_1 * ($8_1 * .75 + .25);
            $9_1 = $35_1 + ($9_1 + $8_1 * ($20_1 - $9_1));
            $5_1 = $35_1 * .5 + ($5_1 + $8_1 * ($29_1 - $5_1));
            $1_1 = $26_1 * $34_1 + ($1_1 + $8_1 * ($17 - $1_1));
            $8_1 = $22_1 * .015625;
            $8_1 = $8_1 != $8_1 ? 0.0 : $8_1;
            $8_1 = Math_min($8_1 > 0.0 ? $8_1 : 0.0, 1.0);
            $8_1 = $8_1 * $8_1 * (3.0 - ($8_1 + $8_1)) * 9.0;
            $6_1 = $8_1 + $6_1;
            $8_1 = $8_1 * 0.0;
            $12_1 = $8_1 + $12_1;
            $18_1 = $8_1 + $18_1;
            break block359;
           case 3:
            HEAPF64[132142] = $9_1;
            HEAP32[264282] = 0;
            HEAP32[264283] = -1067581440;
            $8_1 = ($2_1 + -100.0) / 100.0;
            $8_1 = $8_1 != $8_1 ? 0.0 : $8_1;
            $8_1 = Math_min($8_1 > 0.0 ? $8_1 : 0.0, 1.0);
            HEAPF64[132143] = $8_1 * $8_1 * (3.0 - ($8_1 + $8_1)) * 132.0;
            $8_1 = ($2_1 + -128.0) / ($19_1 + -128.0);
            $8_1 = $8_1 != $8_1 ? 0.0 : $8_1;
            $8_1 = Math_min($8_1 > 0.0 ? $8_1 : 0.0, 1.0);
            HEAPF64[132140] = $8_1 * ($8_1 * 640.0) * ($8_1 * -.35 + 1.35) + ($1_1 + -640.0);
            $8_1 = ($2_1 + -52.0) / 158.0;
            $8_1 = $8_1 != $8_1 ? 0.0 : $8_1;
            $8_1 = Math_min($8_1 > 0.0 ? $8_1 : 0.0, 1.0);
            $17 = $8_1 * $8_1 * (3.0 - ($8_1 + $8_1)) * 26.0;
            $22_1 = $17 + $6_1;
            $6_1 = ($2_1 + -214.0) / ($19_1 + -214.0);
            $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
            $26_1 = Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0) * 40.0;
            $6_1 = $22_1 + $26_1 * $23_1;
            $8_1 = ($2_1 + -150.0) / ($19_1 + -150.0);
            $8_1 = $8_1 != $8_1 ? 0.0 : $8_1;
            $8_1 = Math_min($8_1 > 0.0 ? $8_1 : 0.0, 1.0);
            $8_1 = $8_1 * $8_1 * (3.0 - ($8_1 + $8_1)) * 16.0;
            $9_1 = $9_1 - $8_1 * $21_1;
            $5_1 = $5_1 - $8_1 * $23_1;
            $1_1 = $1_1 - $8_1 * $16_1;
            $8_1 = $17 * 0.0;
            $12_1 = $8_1 + $12_1 + $26_1 * $21_1;
            $18_1 = $8_1 + $18_1 + $26_1 * $16_1;
            break block359;
           case 0:
            break block353;
           };
          }
          if ($2_1 < 76.0) {
           break block361
          }
          $6_1 = $5_1 + 9.0e3;
          $6_1 = $6_1 != $6_1 ? 74.0e3 : $6_1;
          $6_1 = $6_1 > 74.0e3 ? $6_1 : 74.0e3;
          if ($2_1 < 186.0) {
           break block362
          }
          $12_1 = $6_1 - $5_1;
          $6_1 = ($2_1 + -186.0) / ($19_1 + -186.0);
          $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
          $6_1 = Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0);
          block364 : {
           if (!($6_1 < .8)) {
            $6_1 = (($6_1 + -.8) / -.19999999999999996 + 1.0) * 420.0;
            break block364;
           }
           $18_1 = $128($12_1);
           $6_1 = $121($18_1 + $123($6_1 / .8, 1.15) * (6.040254711277414 - $18_1));
          }
          $22_1 = $6_1 / $12_1 * 60.0;
          $12_1 = $6_1 != $6_1 ? 3.0e3 : $6_1;
          $18_1 = $22_1 + ($12_1 < 3.0e3 ? $12_1 : 3.0e3) * .8;
          $12_1 = $9_1 - $21_1 * $18_1;
          $18_1 = $1_1 - $16_1 * $18_1;
          $6_1 = $5_1 + ($6_1 + 1.0);
          break block365;
         }
         HEAPF64[132142] = $9_1 - $21_1 * 1.5;
         HEAPF64[132140] = $1_1 - $16_1 * 1.5;
         $5_1 = $5_1 + 9.0e3;
         $5_1 = $5_1 != $5_1 ? 74.0e3 : $5_1;
         $5_1 = $5_1 > 74.0e3 ? $5_1 : 74.0e3;
         HEAPF64[132141] = $5_1 - $23_1 * 1.5;
         $6_1 = ($2_1 + -206.0) / ($19_1 + -206.0);
         $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
         $6_1 = Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0);
         HEAPF64[132143] = (1.0 - $6_1 * $6_1 * (3.0 - ($6_1 + $6_1))) * 5.0 + .4;
         $6_1 = ($2_1 + -219.0) / ($19_1 + -1.0 + -219.0);
         $6_1 = $6_1 != $6_1 ? 0.0 : $6_1;
         $6_1 = Math_min($6_1 > 0.0 ? $6_1 : 0.0, 1.0);
         $12_1 = $6_1 * $6_1 * (3.0 - ($6_1 + $6_1));
         $6_1 = (1.0 - $12_1) * 3.4 + $5_1;
         $18_1 = $12_1 * -6.8 + 9.0;
         $12_1 = $9_1 - $18_1 * $21_1;
         $18_1 = $1_1 - $18_1 * $16_1;
         break block359;
        }
        $8_1 = ($2_1 + -52.0) / 24.0;
        $8_1 = $8_1 != $8_1 ? 0.0 : $8_1;
        $8_1 = Math_min($8_1 > 0.0 ? $8_1 : 0.0, 1.0);
        $6_1 = $8_1 * ($8_1 * ($8_1 * 2600.0)) + $6_1;
        break block365;
       }
       $12_1 = $9_1 - $21_1 * 60.0;
       $18_1 = $1_1 - $16_1 * 60.0;
      }
      HEAPF64[132142] = $12_1;
      HEAPF64[132141] = $6_1;
      HEAPF64[132140] = $18_1;
      $8_1 = ($2_1 + -96.0) / 54.0;
      $8_1 = $8_1 != $8_1 ? 0.0 : $8_1;
      $8_1 = Math_min($8_1 > 0.0 ? $8_1 : 0.0, 1.0);
      HEAPF64[132143] = $8_1 * $8_1 * (3.0 - ($8_1 + $8_1));
      break block359;
     }
     $1_1 = $20_1;
     $9_1 = $17;
    }
    if (!($6_1 > 1500.0)) {
     $8_1 = $7($18_1, $12_1);
     $6_1 = $6_1 != $6_1 ? $8_1 : $6_1;
     $8_1 = $8_1 != $8_1 ? $6_1 : $8_1;
     $6_1 = $6_1 > $8_1 ? $6_1 : $8_1;
    }
    $8_1 = $127($16_1, $21_1);
    HEAP32[$3_1 + 56 >> 2] = 0;
    HEAP32[$3_1 + 60 >> 2] = 0;
    HEAPF64[$3_1 + 48 >> 3] = $8_1;
    HEAPF64[$3_1 + 16 >> 3] = $12_1;
    HEAPF64[$3_1 + 8 >> 3] = $6_1;
    HEAPF64[$3_1 >> 3] = $18_1;
    $4_1 = 0;
    $7_1 = 0;
    if (!($6_1 > 1500.0)) {
     $7_1 = $7($18_1, $12_1) + .05 > $6_1
    }
    HEAP8[$3_1 + 497 | 0] = $7_1;
    HEAP32[$11_1 + 56 >> 2] = 0;
    HEAP32[$11_1 + 60 >> 2] = 0;
    HEAPF64[$11_1 + 16 >> 3] = $9_1;
    HEAPF64[$11_1 + 8 >> 3] = $5_1;
    HEAPF64[$11_1 >> 3] = $1_1;
    HEAP8[$3_1 + 498 | 0] = $7_1 ^ 1;
    HEAPF64[$11_1 + 48 >> 3] = $8_1 + 3.14159265;
    if (!($5_1 > 1500.0)) {
     $4_1 = $7($1_1, $9_1) + .05 > $5_1
    }
    HEAP8[$11_1 + 497 | 0] = $4_1;
    HEAP8[$11_1 + 498 | 0] = $4_1 ^ 1;
    block369 : {
     if (!($19_1 + -34.0 < $2_1)) {
      break block369
     }
     if (!(HEAPU8[$11_1 + 524 | 0] & 8)) {
      break block369
     }
     if (!(HEAPF64[$11_1 + 256 >> 3] < 30.0)) {
      break block369
     }
     HEAP8[1057320] = 1;
    }
    if (!($2_1 >= $19_1)) {
     break block49
    }
    $9_1 = HEAPF64[$11_1 >> 3];
    $1_1 = HEAPF64[$11_1 + 16 >> 3];
    HEAP8[1057152] = 0;
    $5_1 = HEAPF64[$11_1 + 8 >> 3];
    HEAP32[$10 + 208 >> 2] = -1717986918;
    HEAP32[$10 + 212 >> 2] = 1072273817;
    HEAP32[$10 + 200 >> 2] = 0;
    HEAP32[$10 + 204 >> 2] = 1072693248;
    HEAP32[$10 + 192 >> 2] = 0;
    HEAP32[$10 + 196 >> 2] = 1072693248;
    HEAP32[$10 + 184 >> 2] = 1717986918;
    HEAP32[$10 + 188 >> 2] = 1072850534;
    HEAP32[$10 + 176 >> 2] = 0;
    HEAP32[$10 + 180 >> 2] = 1072693248;
    $2_1 = HEAPF64[($10 + 176 | 0) + ($14_1 << 3) >> 3];
    $28_1 = HEAPU8[1057320];
    if (HEAPF64[$3_1 + 8 >> 3] - $7(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
     HEAP8[$3_1 + 508 | 0] = 1
    }
    HEAP8[$3_1 + 495 | 0] = 0;
    HEAP32[$3_1 + 72 >> 2] = 0;
    HEAP32[$3_1 + 76 >> 2] = -1074790400;
    HEAP32[$3_1 + 64 >> 2] = 0;
    HEAP32[$3_1 + 68 >> 2] = 0;
    HEAP8[$3_1 + 488 | 0] = 1;
    HEAP32[$3_1 + 248 >> 2] = 0;
    HEAP32[$3_1 + 252 >> 2] = 0;
    HEAP32[$3_1 + 112 >> 2] = 0;
    HEAP32[$3_1 + 116 >> 2] = 1077805056;
    HEAP32[$11_1 + 264 >> 2] = 0;
    HEAP32[$11_1 + 268 >> 2] = 0;
    HEAP32[$11_1 + 112 >> 2] = 0;
    HEAP32[$11_1 + 116 >> 2] = 0;
    $4_1 = HEAP32[287424];
    if ($4_1 >>> 0 < 64) {
     $3_1 = Math_imul($4_1, 80);
     HEAPF64[$3_1 + 1149768 >> 3] = $2_1;
     HEAPF64[$3_1 + 1149760 >> 3] = $21_1;
     HEAPF64[$3_1 + 1149752 >> 3] = $23_1;
     HEAPF64[$3_1 + 1149744 >> 3] = $16_1;
     HEAPF64[$3_1 + 1149736 >> 3] = $1_1;
     HEAPF64[$3_1 + 1149728 >> 3] = $5_1;
     HEAPF64[$3_1 + 1149720 >> 3] = $9_1;
     HEAP32[$3_1 + 1149712 >> 2] = $24_1;
     HEAP32[$3_1 + 1149708 >> 2] = $0_1;
     HEAP32[$3_1 + 1149704 >> 2] = 24;
     HEAP32[287424] = $4_1 + 1;
     $4_1 = HEAP32[264301] + 1 | 0;
     HEAP32[$3_1 + 1149716 >> 2] = $4_1;
     HEAP32[264301] = $4_1;
     HEAPF64[$3_1 + 1149776 >> 3] = +(($28_1 & 255) >>> 0) * 10.0 + +($14_1 >>> 0);
    }
    HEAP32[264204] = 1202590843;
    HEAP32[264205] = 1068792545;
    HEAP32[264202] = 0;
    HEAP32[264203] = 1077411840;
    HEAP32[264206] = 1889785610;
    HEAP32[264207] = 1070008893;
    HEAP32[264200] = 1202590843;
    HEAP32[264201] = 1068792545;
    block372 : {
     if (($14_1 & 6) == 2) {
      break block372
     }
     if ($5_1 > 1500.0) {
      break block372
     }
     $3_1 = HEAP32[264199];
     $3_1 = $3_1 << 13 ^ $3_1;
     $3_1 = $3_1 >>> 17 ^ $3_1;
     $7_1 = $3_1 << 5 ^ $3_1;
     HEAP32[264199] = $7_1;
     HEAP32[$10 + 248 >> 2] = -858993459;
     HEAP32[$10 + 252 >> 2] = 1074056396;
     HEAP32[$10 + 200 >> 2] = 0;
     HEAP32[$10 + 204 >> 2] = 1076035584;
     HEAP32[$10 + 184 >> 2] = 0;
     HEAP32[$10 + 188 >> 2] = 1075904512;
     HEAP32[$10 + 216 >> 2] = 0;
     HEAP32[$10 + 220 >> 2] = 0;
     HEAP32[$10 + 224 >> 2] = 0;
     HEAP32[$10 + 228 >> 2] = 0;
     HEAP32[$10 + 232 >> 2] = 0;
     HEAP32[$10 + 236 >> 2] = 0;
     HEAP32[$10 + 208 >> 2] = 0;
     HEAP32[$10 + 212 >> 2] = 0;
     HEAP32[$10 + 192 >> 2] = 0;
     HEAP32[$10 + 196 >> 2] = 1077805056;
     HEAP32[$10 + 176 >> 2] = 0;
     HEAP32[$10 + 180 >> 2] = 1077968896;
     HEAP32[$10 + 240 >> 2] = 0;
     HEAP32[$10 + 244 >> 2] = 1076035584;
     $4_1 = HEAP32[287422];
     if ($4_1 - 175 >>> 0 < 4294967120) {
      break block372
     }
     $2_1 = Math_abs($1_1);
     $6_1 = Math_abs($9_1);
     $6_1 = $6_1 != $6_1 ? $2_1 : $6_1;
     $2_1 = $2_1 != $2_1 ? $6_1 : $2_1;
     if (($2_1 < $6_1 ? $6_1 : $2_1) > 505.0) {
      break block372
     }
     if ($4_1 >>> 0 < 176) {
      $3_1 = ($10 + 176 | 0) + ($14_1 << 4) | 0;
      $2_1 = HEAPF64[$3_1 + 8 >> 3];
      $6_1 = HEAPF64[$3_1 >> 3];
      $3_1 = Math_imul($4_1, 56);
      $30_1 = Math_fround($9_1);
      HEAPF32[$3_1 + 1139832 >> 2] = $30_1;
      HEAPF32[$3_1 + 1139884 >> 2] = +($7_1 >>> 8 >>> 0) * 5.9604644775390625e-08 * 40.0;
      $33_1 = Math_fround($1_1);
      HEAPF32[$3_1 + 1139876 >> 2] = $33_1;
      HEAPF32[$3_1 + 1139872 >> 2] = $30_1;
      HEAP32[$3_1 + 1139868 >> 2] = 0;
      HEAP32[$3_1 + 1139856 >> 2] = 0;
      HEAP32[$3_1 + 1139860 >> 2] = 0;
      HEAPF32[$3_1 + 1139852 >> 2] = $2_1;
      HEAPF32[$3_1 + 1139848 >> 2] = $6_1;
      HEAP32[$3_1 + 1139840 >> 2] = 0;
      HEAP32[$3_1 + 1139844 >> 2] = 0;
      HEAPF32[$3_1 + 1139836 >> 2] = $33_1;
      HEAPF32[$3_1 + 1139864 >> 2] = HEAPU32[264198];
      HEAP32[287422] = HEAP32[287422] + 1;
      $12_1 = $6_1 * 1.5 + .5;
      HEAPF32[$3_1 + 1139880 >> 2] = $12_1 * $12_1;
      $2_1 = $2_1 != $2_1 ? 4.0 : $2_1;
      $35($9_1, $1_1, $6_1, $2_1 < 4.0 ? $2_1 : 4.0, 3.0);
      $29($4_1);
      break block372;
     }
     $1($4_1, 176, 1048984);
     wasm2js_trap();
    }
    block374 : {
     if ($5_1 > 4.0e4 ^ $5_1 > 1500.0 | ($14_1 | 0) == 3) {
      break block374
     }
     $23_1 = 120.0;
     if (!($5_1 > 4.0e4)) {
      HEAP32[$10 + 192 >> 2] = 0;
      HEAP32[$10 + 196 >> 2] = 0;
      HEAP32[$10 + 184 >> 2] = 0;
      HEAP32[$10 + 188 >> 2] = 1081180160;
      HEAP32[$10 + 176 >> 2] = 0;
      HEAP32[$10 + 180 >> 2] = 1080541184;
      HEAP32[$10 + 200 >> 2] = 0;
      HEAP32[$10 + 204 >> 2] = 0;
      HEAP32[$10 + 208 >> 2] = 0;
      HEAP32[$10 + 212 >> 2] = 1078394880;
      $23_1 = HEAPF64[($10 + 176 | 0) + ($14_1 << 3) >> 3];
     }
     $7_1 = HEAP32[1275842];
     if (!$7_1) {
      break block374
     }
     $26_1 = $5_1 + 20.0;
     $3_1 = -16896;
     $4_1 = 0;
     while (1) {
      block380 : {
       block377 : {
        block379 : {
         block378 : {
          if ($3_1) {
           if (!HEAPU8[$4_1 + 1056852 | 0]) {
            break block377
           }
           $2_1 = HEAPF64[$3_1 + 1074368 >> 3];
           if ($5_1 > 4.0e4 ^ $2_1 > 1.5) {
            break block377
           }
           $27_1 = $2_1 >= 0.0;
           if (!($2_1 < 4294967296.0 & $2_1 >= 0.0)) {
            break block378
           }
           $15_1 = ~~$2_1 >>> 0;
           break block379;
          }
          $1(192, 192, 1049136);
          wasm2js_trap();
         }
         $15_1 = 0;
        }
        $27_1 = $2_1 > 4294967295.0 ? -1 : $27_1 ? $15_1 : 0;
        if ($27_1 >>> 0 >= 3) {
         break block380
        }
        $27_1 = Math_imul($27_1, 24);
        $19_1 = HEAPF64[$27_1 + 1057048 >> 3] + HEAPF64[$3_1 + 1074296 >> 3];
        $2_1 = $19_1 - $9_1;
        $12_1 = $2_1 * $2_1;
        $8_1 = HEAPF64[$27_1 + 1057064 >> 3] + HEAPF64[$3_1 + 1074304 >> 3];
        $6_1 = $8_1 - $1_1;
        $18_1 = $6_1 * $6_1;
        if (!($23_1 > Math_sqrt($12_1 + $18_1) - HEAPF64[$3_1 + 1074328 >> 3])) {
         break block377
        }
        $26($4_1, $2_1, $6_1);
        $12_1 = Math_sqrt($12_1 + .010000000000000002 + $18_1);
        block382 : {
         if (!($12_1 > 1.0e-09)) {
          $6_1 = 1.0;
          $12_1 = 0.0;
          $2_1 = 0.0;
          break block382;
         }
         $18_1 = 1.0 / $12_1;
         $6_1 = $6_1 * $18_1;
         $12_1 = $18_1 * .1;
         $2_1 = $2_1 * $18_1;
        }
        $25_1 = HEAP32[287424];
        if ($25_1 >>> 0 > 63) {
         break block377
        }
        $27_1 = Math_imul($25_1, 80);
        $15_1 = $27_1;
        HEAP32[$15_1 + 1149776 >> 2] = 0;
        HEAP32[$15_1 + 1149780 >> 2] = 1072693248;
        HEAPF64[$15_1 + 1149768 >> 3] = $4_1 >>> 0;
        HEAPF64[$15_1 + 1149760 >> 3] = $6_1;
        HEAPF64[$15_1 + 1149752 >> 3] = $12_1;
        HEAPF64[$15_1 + 1149744 >> 3] = $2_1;
        HEAPF64[$15_1 + 1149736 >> 3] = $8_1;
        HEAPF64[$15_1 + 1149728 >> 3] = $26_1;
        HEAPF64[$15_1 + 1149720 >> 3] = $19_1;
        HEAP32[$15_1 + 1149712 >> 2] = $24_1;
        HEAP32[$15_1 + 1149708 >> 2] = $0_1;
        HEAP32[$15_1 + 1149704 >> 2] = 9;
        HEAP32[287424] = $25_1 + 1;
        $25_1 = HEAP32[264301] + 1 | 0;
        HEAP32[$15_1 + 1149716 >> 2] = $25_1;
        HEAP32[264301] = $25_1;
       }
       $3_1 = $3_1 + 88 | 0;
       $4_1 = $4_1 + 1 | 0;
       if (($7_1 | 0) != ($4_1 | 0)) {
        continue
       }
       break block374;
      }
      break;
     };
     $1($27_1, 3, 1049152);
     wasm2js_trap();
    }
    $1_1 = ($28_1 & 255) == 1 ? 145.0 : 290.0;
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
    $15_1 = Math_imul($0_1, 528);
    $7_1 = HEAPU8[$15_1 + 1054699 | 0];
    $5_1 = HEAPF64[(($7_1 >>> 0 >= 3 ? 3 : $7_1) << 3) + $13_1 >> 3];
    HEAP32[$13_1 + 48 >> 2] = 343597384;
    HEAP32[$13_1 + 52 >> 2] = 1072777134;
    HEAP32[$13_1 + 40 >> 2] = 1717986918;
    HEAP32[$13_1 + 44 >> 2] = 1072850534;
    HEAP32[$13_1 + 32 >> 2] = 0;
    HEAP32[$13_1 + 36 >> 2] = 1072693248;
    block164 : {
     $15_1 = HEAPU8[$15_1 + 1054704 | 0];
     if ($15_1 >>> 0 <= 2) {
      $2_1 = HEAPF64[($13_1 + 32 | 0) + ($15_1 << 3) >> 3];
      HEAP32[$13_1 + 72 >> 2] = -515396076;
      HEAP32[$13_1 + 76 >> 2] = 1072567418;
      HEAP32[$13_1 + 64 >> 2] = -1030792151;
      HEAP32[$13_1 + 68 >> 2] = 1072441589;
      HEAP32[$13_1 + 56 >> 2] = 0;
      HEAP32[$13_1 + 60 >> 2] = 1072693248;
      $15_1 = Math_imul($24_1, 528);
      $7_1 = HEAPU8[$15_1 + 1054704 | 0];
      if ($7_1 >>> 0 < 3) {
       break block164
      }
      $1($7_1, 3, 1049360);
      wasm2js_trap();
     }
     $1($15_1, 3, 1049344);
     wasm2js_trap();
    }
    $15_1 = $15_1 + 1054200 | 0;
    $1_1 = $1_1 * $5_1 * $2_1 * HEAPF64[($13_1 + 56 | 0) + ($7_1 << 3) >> 3];
    HEAPF64[$15_1 + 80 >> 3] = HEAPF64[$15_1 + 80 >> 3] - $1_1;
    $1_1 = $1_1 * .6 + HEAPF64[$15_1 + 96 >> 3];
    $1_1 = $1_1 != $1_1 ? 1.0e3 : $1_1;
    HEAPF64[$15_1 + 96 >> 3] = $1_1 < 1.0e3 ? $1_1 : 1.0e3;
    global$0 = $13_1 + 80 | 0;
    HEAP32[$11_1 + 264 >> 2] = 0;
    HEAP32[$11_1 + 268 >> 2] = 0;
    block387 : {
     block386 : {
      block385 : {
       switch ($14_1 - 1 | 0) {
       default:
        $2_1 = Math_sqrt($16_1 * $16_1 + .12249999999999998 + $21_1 * $21_1);
        if ($2_1 > 1.0e-09) {
         break block386
        }
        $2_1 = 1.0;
        $6_1 = 0.0;
        $5_1 = 0.0;
        break block387;
       case 0:
        $31($0_1, $24_1, 1, 2, 1048944);
        break block49;
       case 2:
        break block385;
       };
      }
      HEAP32[$10 + 192 >> 2] = -1308231576;
      HEAP32[$10 + 196 >> 2] = 1067723957;
      HEAP32[$10 + 184 >> 2] = 220616687;
      HEAP32[$10 + 188 >> 2] = 1069903745;
      HEAP32[$10 + 176 >> 2] = -433499102;
      HEAP32[$10 + 180 >> 2] = 1072661979;
      $31($0_1, $24_1, 0, 3, $10 + 176 | 0);
      break block49;
     }
     $5_1 = 1.0 / $2_1;
     $2_1 = $21_1 * $5_1;
     $6_1 = $5_1 * .35;
     $5_1 = $16_1 * $5_1;
    }
    HEAPF64[$10 + 192 >> 3] = $2_1;
    HEAPF64[$10 + 184 >> 3] = $6_1;
    HEAPF64[$10 + 176 >> 3] = $5_1;
    $31($0_1, $24_1, 0, 3, $10 + 176 | 0);
    break block49;
   }
   $25_1 = HEAPF64[$27_1 >> 3] > 0.0 ? $31_1 : $11_1;
   $23_1 = HEAPF64[$25_1 >> 3] - HEAPF64[$3_1 >> 3];
   $26_1 = HEAPF64[$25_1 + 16 >> 3] - HEAPF64[$3_1 + 16 >> 3];
   $29_1 = Math_sqrt($23_1 * $23_1 + $26_1 * $26_1);
   block389 : {
    if ($29_1 > .5) {
     $26_1 = $26_1 / $29_1;
     $23_1 = $23_1 / $29_1;
     break block389;
    }
    $23_1 = HEAPF64[$3_1 + 48 >> 3];
    $26_1 = $120($23_1);
    $23_1 = $124($23_1);
   }
   block391 : {
    if (!($2_1 > 40.0)) {
     $9_1 = $18_1 + ($20_1 * 2.7 + $23_1 * .4);
     $6_1 = $19_1 + ($17 * 2.7 + 0.0);
     $1_1 = $21_1 + ($22_1 * 2.7 - $26_1 * .4);
     break block391;
    }
    $9_1 = $6_1 * 6.0 + $9_1;
    $6_1 = $1_1 * 6.0 + $16_1;
    $1_1 = $12_1 * 6.0 + $8_1;
   }
   if (!($6_1 > 1500.0)) {
    $2_1 = $7($1_1, $9_1);
    $6_1 = $6_1 != $6_1 ? $2_1 : $6_1;
    $2_1 = $2_1 != $2_1 ? $6_1 : $2_1;
    $6_1 = $2_1 < $6_1 ? $6_1 : $2_1;
   }
   block399 : {
    block400 : {
     if (!($5_1 < 12.0)) {
      block394 : {
       if (!(HEAPF64[$3_1 + 72 >> 3] < 12.0)) {
        break block394
       }
       $13_1 = HEAP32[287424];
       if ($13_1 >>> 0 > 63) {
        break block394
       }
       $25_1 = Math_imul($13_1, 80);
       $15_1 = $25_1;
       HEAP32[$15_1 + 1149776 >> 2] = 0;
       HEAP32[$15_1 + 1149780 >> 2] = 0;
       HEAP32[$15_1 + 1149768 >> 2] = 0;
       HEAP32[$15_1 + 1149772 >> 2] = 1073741824;
       HEAPF64[$15_1 + 1149760 >> 3] = $20_1;
       HEAPF64[$15_1 + 1149752 >> 3] = $17;
       HEAPF64[$15_1 + 1149744 >> 3] = $22_1;
       HEAPF64[$15_1 + 1149736 >> 3] = $9_1;
       HEAPF64[$15_1 + 1149728 >> 3] = $6_1;
       HEAPF64[$15_1 + 1149720 >> 3] = $1_1;
       HEAP32[$15_1 + 1149712 >> 2] = $24_1;
       HEAP32[$15_1 + 1149708 >> 2] = $0_1;
       HEAP32[$15_1 + 1149704 >> 2] = 20;
       HEAP32[287424] = $13_1 + 1;
       $13_1 = HEAP32[264301] + 1 | 0;
       HEAP32[$15_1 + 1149716 >> 2] = $13_1;
       HEAP32[264301] = $13_1;
      }
      $15_1 = HEAP32[$10 + 172 >> 2];
      HEAP32[$3_1 + 40 >> 2] = HEAP32[$10 + 168 >> 2];
      HEAP32[$3_1 + 44 >> 2] = $15_1;
      $13_1 = HEAP32[$10 + 164 >> 2];
      HEAP32[$3_1 + 32 >> 2] = HEAP32[$10 + 160 >> 2];
      HEAP32[$3_1 + 36 >> 2] = $13_1;
      $15_1 = HEAP32[$10 + 156 >> 2];
      HEAP32[$3_1 + 24 >> 2] = HEAP32[$10 + 152 >> 2];
      HEAP32[$3_1 + 28 >> 2] = $15_1;
      HEAPF64[$3_1 + 16 >> 3] = $9_1;
      HEAPF64[$3_1 + 8 >> 3] = $6_1;
      HEAPF64[$3_1 >> 3] = $1_1;
      HEAP8[$3_1 + 497 | 0] = 0;
      HEAP8[$3_1 + 498 | 0] = 1;
      $27_1 = HEAPF64[$27_1 >> 3] > 0.0 ? $31_1 : $11_1;
      $2_1 = HEAPF64[$27_1 >> 3] - $1_1;
      $12_1 = HEAPF64[$27_1 + 8 >> 3] - $6_1;
      $16_1 = HEAPF64[$27_1 + 16 >> 3] - $9_1;
      $8_1 = Math_sqrt($2_1 * $2_1 + $12_1 * $12_1 + $16_1 * $16_1);
      if (!($8_1 < .4)) {
       $2_1 = $127($2_1, $16_1);
       $16_1 = HEAPF64[$3_1 + 48 >> 3];
       $2_1 = $2_1 - $16_1;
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
       HEAPF64[$3_1 + 48 >> 3] = $16_1 + $2_1;
       $2_1 = $125($12_1 / $8_1);
       $12_1 = HEAPF64[$3_1 + 56 >> 3];
       HEAPF64[$3_1 + 56 >> 3] = $12_1 + ($2_1 - $12_1);
      }
      if (($4_1 & 255) == 14) {
       if (!($5_1 > 6.0)) {
        break block399
       }
       if (!($5_1 < 30.0)) {
        break block399
       }
       if (!(HEAP32[$11_1 + 524 >> 2] & (HEAP32[$11_1 + 520 >> 2] ^ -1) & 12)) {
        break block399
       }
       if ($28_1 & 255) {
        break block399
       }
       $2_1 = HEAPF64[$11_1 + 88 >> 3];
       if (!($2_1 > 150.0)) {
        break block399
       }
       HEAP8[$11_1 + 494 | 0] = 0;
       HEAPF64[$11_1 + 88 >> 3] = $2_1 + -150.0;
       $21($24_1);
       HEAP8[$3_1 + 495 | 0] = 0;
       HEAP32[$3_1 + 72 >> 2] = 0;
       HEAP32[$3_1 + 76 >> 2] = -1074790400;
       HEAP8[$3_1 + 488 | 0] = 22;
       HEAP32[$3_1 + 248 >> 2] = 0;
       HEAP32[$3_1 + 252 >> 2] = 0;
       HEAP32[$3_1 + 144 >> 2] = 0;
       HEAP32[$3_1 + 148 >> 2] = 0;
       HEAP32[$3_1 + 64 >> 2] = 0;
       HEAP32[$3_1 + 68 >> 2] = 1077149696;
       break block49;
      }
      $2_1 = $7($1_1, $9_1);
      $5_1 = HEAPF64[$3_1 + 8 >> 3];
      if (!($2_1 > $5_1)) {
       break block400
      }
      HEAPF64[$3_1 + 8 >> 3] = $2_1;
      $5_1 = $2_1;
      break block400;
     }
     $12_1 = HEAPF64[$3_1 + 200 >> 3];
     $2_1 = $5_1 / 12.0;
     $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
     $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
     $2_1 = $2_1 * $2_1 * (3.0 - ($2_1 + $2_1));
     $5_1 = $2_1 * $2_1;
     $9_1 = $12_1 + $5_1 * ($9_1 - $12_1);
     HEAPF64[$3_1 + 16 >> 3] = $9_1;
     $2_1 = HEAPF64[$3_1 + 192 >> 3];
     $2_1 = $2_1 + $5_1 * ($6_1 - $2_1);
     HEAPF64[$3_1 + 8 >> 3] = $2_1;
     $6_1 = HEAPF64[$3_1 + 184 >> 3];
     $5_1 = $6_1 + $5_1 * ($1_1 - $6_1);
     HEAPF64[$3_1 >> 3] = $5_1;
     if (!($2_1 > 1500.0)) {
      $5_1 = $7($5_1, $9_1);
      $2_1 = $2_1 != $2_1 ? $5_1 : $2_1;
      $5_1 = $5_1 != $5_1 ? $2_1 : $5_1;
      $2_1 = $2_1 > $5_1 ? $2_1 : $5_1;
      HEAPF64[$3_1 + 8 >> 3] = $2_1;
      $9_1 = HEAPF64[$3_1 + 16 >> 3];
      $5_1 = HEAPF64[$3_1 >> 3];
     }
     HEAP8[$3_1 + 497 | 0] = 0;
     HEAP8[$3_1 + 498 | 0] = 1;
     HEAP32[$3_1 + 112 >> 2] = 0;
     HEAP32[$3_1 + 116 >> 2] = 1073741824;
     $4_1 = HEAPF64[$27_1 >> 3] > 0.0 ? $31_1 : $11_1;
     $5_1 = HEAPF64[$4_1 >> 3] - $5_1;
     $6_1 = HEAPF64[$4_1 + 8 >> 3] - $2_1;
     $2_1 = HEAPF64[$4_1 + 16 >> 3] - $9_1;
     $9_1 = Math_sqrt($5_1 * $5_1 + $6_1 * $6_1 + $2_1 * $2_1);
     if ($9_1 < .4) {
      break block49
     }
     $1_1 = $127($5_1, $2_1);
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
     $2_1 = $125($6_1 / $9_1);
     $5_1 = HEAPF64[$3_1 + 56 >> 3];
     HEAPF64[$3_1 + 56 >> 3] = $5_1 + ($2_1 - $5_1) * .5;
     break block49;
    }
    if ($5_1 - $7(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]) > 4.0) {
     HEAP8[$3_1 + 508 | 0] = 1
    }
    HEAP8[$3_1 + 495 | 0] = 0;
    HEAP32[$3_1 + 72 >> 2] = 0;
    HEAP32[$3_1 + 76 >> 2] = -1074790400;
    HEAP32[$3_1 + 64 >> 2] = 0;
    HEAP32[$3_1 + 68 >> 2] = 0;
    HEAP8[$3_1 + 488 | 0] = 1;
    HEAP32[$3_1 + 248 >> 2] = 0;
    HEAP32[$3_1 + 252 >> 2] = 0;
    break block49;
   }
   block405 : {
    if (!($5_1 > 18.0)) {
     break block405
    }
    if (HEAPU8[$3_1 + 494 | 0] != 1) {
     if (!($7_1 & 1)) {
      break block405
     }
     if (!(HEAPF64[$3_1 + 128 >> 3] > 4.0)) {
      break block405
     }
    }
    HEAP8[$3_1 + 494 | 0] = 0;
    $4_1 = $3_1 + 24 | 0;
    $7_1 = $22($7_1) & 255;
    if (!$7_1) {
     HEAP8[$10 + 180 | 0] = 0;
     HEAP8[$10 + 176 | 0] = 0;
     HEAP8[$10 + 177 | 0] = 2;
     HEAP8[$10 + 178 | 0] = 1;
     HEAP8[$10 + 179 | 0] = 0;
     $7_1 = $14_1 ? HEAPU8[($10 + 176 | 0) + ($14_1 >>> 0 >= 4 ? 4 : $14_1) | 0] : 1;
    }
    HEAP8[$3_1 + 491 | 0] = $7_1;
    $2_1 = HEAPF64[$11_1 + 264 >> 3];
    $46($10 + 176 | 0, $0_1);
    $7_1 = $2_1 < 2.0 ? 2 : 3;
    $8_1 = 0.0;
    $23_1 = 0.0;
    $26_1 = 1.0;
    $5_1 = HEAPF64[$10 + 176 >> 3];
    $12_1 = HEAPF64[$10 + 184 >> 3];
    $16_1 = HEAPF64[$10 + 192 >> 3];
    $17 = Math_sqrt($5_1 * $5_1 + $12_1 * $12_1 + $16_1 * $16_1);
    if ($17 > 1.0e-09) {
     $8_1 = 1.0 / $17;
     $26_1 = $16_1 * $8_1;
     $23_1 = $12_1 * $8_1;
     $8_1 = $5_1 * $8_1;
    }
    $27($0_1, $24_1, 70.0);
    HEAPF64[$11_1 + 264 >> 3] = $2_1 + 1.0;
    HEAP8[$3_1 + 488 | 0] = 6;
    HEAP32[$3_1 + 248 >> 2] = 0;
    HEAP32[$3_1 + 252 >> 2] = 0;
    HEAP8[$3_1 + 495 | 0] = 1;
    HEAP32[$3_1 + 72 >> 2] = 0;
    HEAP32[$3_1 + 76 >> 2] = 1075970048;
    HEAP32[$3_1 + 64 >> 2] = 0;
    HEAP32[$3_1 + 68 >> 2] = 1075970048;
    HEAP8[$3_1 + 493 | 0] = $7_1;
    HEAP32[$3_1 + 128 >> 2] = 0;
    HEAP32[$3_1 + 132 >> 2] = 0;
    HEAP32[$4_1 >> 2] = 0;
    HEAP32[$4_1 + 4 >> 2] = 0;
    HEAP32[$4_1 + 8 >> 2] = 0;
    HEAP32[$4_1 + 12 >> 2] = 0;
    HEAP32[$4_1 + 16 >> 2] = 0;
    HEAP32[$4_1 + 20 >> 2] = 0;
    $14_1 = HEAPU8[$3_1 + 491 | 0];
    $27_1 = HEAP32[287424];
    if ($27_1 >>> 0 < 64) {
     $4_1 = Math_imul($27_1, 80);
     HEAPF64[$4_1 + 1149768 >> 3] = $7_1 >>> 0;
     HEAPF64[$4_1 + 1149760 >> 3] = $26_1;
     HEAPF64[$4_1 + 1149752 >> 3] = $23_1;
     HEAPF64[$4_1 + 1149744 >> 3] = $8_1;
     HEAP32[$4_1 + 1149712 >> 2] = $24_1;
     HEAP32[$4_1 + 1149708 >> 2] = $0_1;
     HEAP32[$4_1 + 1149704 >> 2] = 3;
     HEAP32[287424] = $27_1 + 1;
     HEAPF64[$4_1 + 1149776 >> 3] = ($14_1 & 255) >>> 0;
     $27_1 = HEAP32[264301] + 1 | 0;
     HEAP32[$4_1 + 1149716 >> 2] = $27_1;
     HEAP32[264301] = $27_1;
     HEAPF64[$4_1 + 1149736 >> 3] = $9_1 + ($18_1 - $9_1) * .66 + 0.0;
     HEAPF64[$4_1 + 1149728 >> 3] = $6_1 + ($19_1 - $6_1) * .66 + 1.2;
     HEAPF64[$4_1 + 1149720 >> 3] = $1_1 + ($21_1 - $1_1) * .66 + 0.0;
    }
    HEAP32[264204] = 515396076;
    HEAP32[264205] = 1067576197;
    HEAP32[264202] = 0;
    HEAP32[264203] = 1076625408;
    HEAP32[264206] = 1889785610;
    HEAP32[264207] = 1070008893;
    HEAP32[264200] = 515396076;
    HEAP32[264201] = 1067576197;
    $30($0_1, $24_1, $14_1, $7_1, HEAPF64[$11_1 + 80 >> 3] <= 0.0 ? 68.0 : 44.0);
    if (!($2_1 >= 2.0)) {
     break block49
    }
    $2_1 = HEAPF64[$3_1 + 88 >> 3];
    $2_1 = $2_1 != $2_1 ? 80.0 : $2_1;
    HEAPF64[$3_1 + 88 >> 3] = $2_1 < 80.0 ? $2_1 : 80.0;
    break block49;
   }
   if (!($5_1 > 46.0)) {
    break block49
   }
   $24($0_1);
   $1_1 = HEAPF64[$3_1 + 8 >> 3];
   $2_1 = $7(HEAPF64[$3_1 >> 3], HEAPF64[$3_1 + 16 >> 3]);
   if (!($1_1 < $2_1)) {
    break block49
   }
   HEAPF64[$3_1 + 8 >> 3] = $2_1;
  }
  global$0 = $10 + 256 | 0;
 }
 
 function $44($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0.0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10 = 0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0, $15_1 = 0.0, $16_1 = 0.0, $17 = 0.0, $18_1 = 0.0, $19_1 = 0.0, $20_1 = 0.0, $21_1 = 0, $22_1 = 0.0, $23_1 = 0, $24_1 = 0, $25_1 = 0.0, $26_1 = 0.0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0.0, wasm2js_i32$0 = 0, wasm2js_f64$0 = 0.0;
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
  $6_1 = Math_imul($0_1, 528);
  $4_1 = $6_1 + 1054200 | 0;
  $21_1 = $0_1 ^ 1;
  $14_1 = Math_imul($21_1, 528) + 1054200 | 0;
  $10 = HEAPF64[($21_1 << 3) + 1057208 >> 3] > 0.0 ? Math_imul($21_1, 24) + 1057224 | 0 : $14_1;
  $22_1 = HEAPF64[$6_1 + 1054200 >> 3];
  $2_1 = HEAPF64[$10 >> 3] - $22_1;
  $9_1 = $2_1 * $2_1;
  $26_1 = HEAPF64[$6_1 + 1054216 >> 3];
  $1_1 = HEAPF64[$10 + 16 >> 3] - $26_1;
  $7_1 = $1_1 * $1_1;
  $19_1 = Math_sqrt($9_1 + $7_1);
  block2 : {
   if ($19_1 > .5) {
    $18_1 = $1_1 / $19_1;
    $16_1 = $2_1 / $19_1;
    break block2;
   }
   $2_1 = HEAPF64[$4_1 + 48 >> 3];
   $18_1 = $120($2_1);
   $16_1 = $124($2_1);
  }
  $2_1 = HEAPF64[$10 + 8 >> 3];
  $11_1 = HEAPF64[$4_1 + 8 >> 3];
  $12_1 = HEAPF64[$14_1 + 8 >> 3];
  $10 = $24_1;
  HEAP32[$10 + 40 >> 2] = 0;
  HEAP32[$10 + 44 >> 2] = 1076363264;
  HEAP32[$10 + 32 >> 2] = -1717986918;
  HEAP32[$10 + 36 >> 2] = 1076861337;
  HEAP32[$10 + 24 >> 2] = -1717986918;
  HEAP32[$10 + 28 >> 2] = 1076599193;
  HEAP32[$10 + 16 >> 2] = -858993459;
  HEAP32[$10 + 20 >> 2] = 1076415692;
  HEAP32[$10 + 8 >> 2] = 858993459;
  HEAP32[$10 + 12 >> 2] = 1076704051;
  $17 = $2_1 - $11_1;
  $1_1 = Math_sqrt($7_1 + ($9_1 + $17 * $17));
  $2_1 = HEAPF64[($10 + 8 | 0) + (HEAPU8[$4_1 + 489 | 0] % 5 << 3) >> 3] * (HEAPU8[$4_1 + 504 | 0] ? 1.15 : 1.0);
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
   $7_1 = ($1_1 + -400.0) / 3600.0;
   $7_1 = $7_1 != $7_1 ? 0.0 : $7_1;
   $7_1 = Math_min($7_1 > 0.0 ? $7_1 : 0.0, 1.0);
   $7_1 = $1_1 * ($7_1 * $7_1 * (3.0 - ($7_1 + $7_1)) * 3.4 + .75);
   $7_1 = $7_1 != $7_1 ? $9_1 : $7_1;
   $9_1 = $9_1 != $9_1 ? $7_1 : $9_1;
   $8_1 = $7_1 > $9_1 ? $7_1 : $9_1;
  }
  $9_1 = $8_1;
  $25_1 = -$18_1;
  $6_1 = HEAP32[$4_1 + 524 >> 2];
  $7_1 = $6_1 & 32 ? 1.0 : $6_1 & 64 ? -1.0 : 0.0;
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
      if ($7_1 != 0.0) {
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
  $23_1 = $12_1 > 4.0e4;
  $28_1 = $12_1 > 1500.0;
  $29_1 = $11_1 > 4.0e4;
  $30_1 = $11_1 > 1500.0;
  $6_1 = $1_1 < 2.4 & $5_1 > 0.0;
  $13_1 = $5_1 * $9_1;
  $8_1 = $15_1 * $8_1;
  $31_1 = $16_1 * $13_1 - $18_1 * $8_1;
  $15_1 = $15_1 * $2_1;
  $25_1 = $15_1 * $25_1;
  $8_1 = $16_1 * $8_1 + $18_1 * $13_1;
  $16_1 = $16_1 * $15_1;
  $15_1 = $7($22_1, $26_1);
  $22_1 = HEAPF64[$4_1 + 8 >> 3];
  $10 = 0;
  block8 : {
   if ($11_1 > 1500.0) {
    break block8
   }
   if ($12_1 > 1500.0) {
    break block8
   }
   $10 = $12_1 - $7(HEAPF64[$14_1 >> 3], HEAPF64[$14_1 + 16 >> 3]) < 2.5;
  }
  $23_1 = $23_1 ? 2 : $28_1;
  $14_1 = $29_1 ? 2 : $30_1;
  $18_1 = $6_1 ? $25_1 : $31_1;
  $16_1 = $6_1 ? $16_1 : $8_1;
  $12_1 = $22_1 - $15_1;
  block24 : {
   block15 : {
    block11 : {
     if (!HEAPU8[$4_1 + 499 | 0]) {
      if ($7_1 == 0.0) {
       HEAP32[$4_1 + 368 >> 2] = 0;
       HEAP32[$4_1 + 372 >> 2] = 0;
       if (!($5_1 > .2)) {
        break block11
       }
       if (!($1_1 > 2.4)) {
        break block11
       }
       if (!($17 > 1.2)) {
        if (!($17 < -1.2)) {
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
         $1_1 = $17 / ($1_1 > 3.0 ? $1_1 : 3.0) * $9_1 * 1.1;
         $1_1 = $1_1 != $1_1 ? $2_1 : $1_1;
         $2_1 = $5_1 * Math_min($1_1 > $2_1 ? $1_1 : $2_1, $11_1);
         break block14;
        }
        $2_1 = ($1_1 + -400.0) / 3600.0;
        $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
        $2_1 = Math_min($2_1 > 0.0 ? $2_1 : 0.0, 1.0);
        $2_1 = $17 * ($2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 3.0 + 1.15);
       }
       if (!($17 > 1.2)) {
        break block15
       }
       HEAP8[$4_1 + 508 | 0] = 1;
       break block15;
      }
      $5_1 = $3_1 * 60.0 + HEAPF64[$4_1 + 368 >> 3];
      HEAPF64[$4_1 + 368 >> 3] = $5_1;
      $1_1 = 3.0;
      block16 : {
       if ($27_1) {
        break block16
       }
       if (!($7_1 < 0.0)) {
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
      $2_1 = $7_1 * ($2_1 * $1_1);
      if (!($7_1 > 0.0)) {
       break block15
      }
      HEAP8[$4_1 + 508 | 0] = 1;
      break block15;
     }
     block22 : {
      block21 : {
       $0_1 = $10 & $12_1 < 14.0;
       if (!$0_1) {
        block19 : {
         if (($14_1 | 0) != ($23_1 | 0)) {
          break block19
         }
         if ($1_1 > 200.0) {
          break block19
         }
         if (!($1_1 < 60.0)) {
          $2_1 = $17 * 2.6;
          $2_1 = $2_1 != $2_1 ? -34.0 : $2_1;
          $2_1 = Math_min($2_1 > -34.0 ? $2_1 : -34.0, 34.0);
          break block21;
         }
         $2_1 = $17 * 1.5;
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
        $2_1 = $17 * ($2_1 * $2_1 * (3.0 - ($2_1 + $2_1)) * 3.0 + 1.15);
        break block21;
       }
       $1_1 = 0.0;
       if (!($12_1 > .05)) {
        break block22
       }
       $2_1 = HEAPF64[$4_1 + 32 >> 3] + $3_1 * -60.0;
       $2_1 = $2_1 != $2_1 ? -42.0 : $2_1;
       $1_1 = (HEAPU8[$4_1 + 497 | 0] == 1 ? 0.0 : -0.0) + ($2_1 > -42.0 ? $2_1 : -42.0);
       break block22;
      }
      $1_1 = $11_1 > 1500.0 ? $2_1 : $12_1 < .6 ? ($2_1 < 0.0 ? 0.0 : $2_1) : $2_1;
     }
     $5_1 = HEAPF64[$4_1 + 24 >> 3];
     $2_1 = 1.0 - $121($3_1 * -13.0);
     HEAPF64[$4_1 + 24 >> 3] = $5_1 + $2_1 * ($18_1 - $5_1);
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
    if (HEAPU8[$4_1 + 508 | 0] == 1) {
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
    if (!($7_1 > 0.0)) {
     break block31
    }
    if (HEAPU8[$4_1 + 497 | 0] != 1) {
     break block31
    }
    if (!($2_1 > 0.0)) {
     break block31
    }
    HEAP32[$4_1 + 32 >> 2] = 0;
    HEAP32[$4_1 + 36 >> 2] = 1075576832;
    $14_1 = HEAP32[287424];
    if ($14_1 >>> 0 > 63) {
     break block31
    }
    $6_1 = Math_imul($14_1, 80);
    HEAP32[$6_1 + 1149712 >> 2] = $21_1;
    HEAP32[$6_1 + 1149708 >> 2] = $0_1;
    HEAP32[$6_1 + 1149704 >> 2] = 41;
    $10 = HEAP32[$4_1 + 4 >> 2];
    HEAP32[$6_1 + 1149720 >> 2] = HEAP32[$4_1 >> 2];
    HEAP32[$6_1 + 1149724 >> 2] = $10;
    $0_1 = HEAP32[$4_1 + 12 >> 2];
    HEAP32[$6_1 + 1149728 >> 2] = HEAP32[$4_1 + 8 >> 2];
    HEAP32[$6_1 + 1149732 >> 2] = $0_1;
    $10 = HEAP32[$4_1 + 20 >> 2];
    HEAP32[$6_1 + 1149736 >> 2] = HEAP32[$4_1 + 16 >> 2];
    HEAP32[$6_1 + 1149740 >> 2] = $10;
    HEAP32[$6_1 + 1149776 >> 2] = 0;
    HEAP32[$6_1 + 1149780 >> 2] = 0;
    HEAP32[$6_1 + 1149768 >> 2] = 0;
    HEAP32[$6_1 + 1149772 >> 2] = 1072693248;
    HEAP32[$6_1 + 1149760 >> 2] = 0;
    HEAP32[$6_1 + 1149764 >> 2] = 0;
    HEAP32[$6_1 + 1149752 >> 2] = 0;
    HEAP32[$6_1 + 1149756 >> 2] = 1072693248;
    HEAP32[$6_1 + 1149744 >> 2] = 0;
    HEAP32[$6_1 + 1149748 >> 2] = 0;
    HEAP32[287424] = $14_1 + 1;
    $0_1 = HEAP32[264301] + 1 | 0;
    HEAP32[$6_1 + 1149716 >> 2] = $0_1;
    HEAP32[264301] = $0_1;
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
    $12_1 = $18_1 * $1_1 + $16_1 * $5_1 < 0.0 ? 28.0 : 20.0;
   }
   $11_1 = 1.0 - $121($12_1 * $11_1);
   HEAPF64[$4_1 + 40 >> 3] = $5_1 + $11_1 * ($16_1 - $5_1);
   HEAPF64[$4_1 + 24 >> 3] = $1_1 + ($18_1 - $1_1) * $11_1;
   if (!HEAPU8[$4_1 + 508 | 0]) {
    HEAPF64[$4_1 + 32 >> 3] = $2_1;
    break block24;
   }
   $1_1 = HEAPF64[$4_1 + 32 >> 3];
   (wasm2js_i32$0 = $4_1, wasm2js_f64$0 = $1_1 + (1.0 - $121($3_1 * -9.0)) * ($2_1 - $1_1)), HEAPF64[wasm2js_i32$0 + 32 >> 3] = wasm2js_f64$0;
  }
  global$0 = $24_1 + 48 | 0;
 }
 
 function $46($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0.0, $4_1 = 0.0, $5_1 = 0.0;
  $2_1 = $1_1 ^ 1;
  $2_1 = HEAPF64[($2_1 << 3) + 1057208 >> 3] > 0.0 ? Math_imul($2_1, 24) + 1057224 | 0 : Math_imul($2_1, 528) + 1054200 | 0;
  $1_1 = Math_imul($1_1, 528);
  $3_1 = HEAPF64[$2_1 + 16 >> 3] - HEAPF64[$1_1 + 1054216 >> 3];
  HEAPF64[$0_1 + 16 >> 3] = $3_1;
  $4_1 = HEAPF64[$2_1 + 8 >> 3] - HEAPF64[$1_1 + 1054208 >> 3];
  HEAPF64[$0_1 + 8 >> 3] = $4_1;
  $5_1 = HEAPF64[$2_1 >> 3] - HEAPF64[$1_1 + 1054200 >> 3];
  HEAPF64[$0_1 >> 3] = $5_1;
  HEAPF64[$0_1 + 24 >> 3] = Math_sqrt($5_1 * $5_1 + $4_1 * $4_1 + $3_1 * $3_1);
 }
 
 function $48($0_1, $1_1, $2_1, $3_1) {
  $0_1 = +$0_1;
  $1_1 = +$1_1;
  $2_1 = +$2_1;
  $3_1 = $3_1 | 0;
  var $4_1 = 0.0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = 0.0, $10 = 0, $11_1 = 0.0, $12_1 = 0, $13_1 = 0.0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17 = 0.0, $18_1 = 0, $19_1 = 0.0, $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = Math_fround(0), $23_1 = 0, $24_1 = 0.0, $25_1 = 0.0, $26_1 = 0.0, $27_1 = 0, $28_1 = Math_fround(0), $29_1 = 0.0, $30_1 = 0, $31_1 = 0, $32 = 0, $33_1 = 0.0, $34_1 = 0.0, $35_1 = 0;
  $16_1 = global$0 - 176 | 0;
  global$0 = $16_1;
  wasm2js_memory_fill($16_1, 0, 176);
  block1 : {
   block3 : {
    $7_1 = HEAP32[287422];
    if ($7_1) {
     $4_1 = $2_1 * +($3_1 >>> 0) * .5;
     $20_1 = Math_fround($4_1 * 1.4143);
     $21_1 = Math_fround($1_1 + $4_1);
     $22_1 = Math_fround($0_1 + $4_1);
     $5_1 = 1139880;
     while (1) {
      if (($6_1 | 0) == 176) {
       break block1
      }
      $8_1 = Math_fround($22_1 - HEAPF32[$5_1 - 8 >> 2]);
      $28_1 = Math_fround($8_1 * $8_1);
      $8_1 = Math_fround($21_1 - HEAPF32[$5_1 - 4 >> 2]);
      if (Math_fround(Math_sqrt(Math_fround($28_1 + Math_fround($8_1 * $8_1)))) < Math_fround(Math_fround(Math_sqrt(HEAPF32[$5_1 >> 2])) + $20_1)) {
       if ($14_1 >>> 0 >= 176) {
        break block3
       }
       HEAP8[$14_1 + $16_1 | 0] = $6_1;
       $14_1 = $14_1 + 1 | 0;
      }
      $5_1 = $5_1 + 56 | 0;
      $6_1 = $6_1 + 1 | 0;
      if (($6_1 | 0) != ($7_1 | 0)) {
       continue
      }
      break;
     };
    }
    if ($3_1) {
     $29_1 = +HEAPU32[287423];
     $30_1 = $3_1 << 1;
     $23_1 = 5939480;
     while (1) {
      $17 = $1_1 + $2_1 * (+($18_1 >>> 0) + .5);
      $4_1 = ($17 / 1200.0 * .5 + .5) * 959.0;
      $4_1 = $4_1 != $4_1 ? 0.0 : $4_1;
      $9_1 = Math_min($4_1 > 0.0 ? $4_1 : 0.0, 958.999);
      $5_1 = $9_1 >= 0.0;
      block6 : {
       if ($9_1 < 4294967296.0 & $5_1) {
        $6_1 = ~~$9_1 >>> 0;
        break block6;
       }
       $6_1 = 0;
      }
      $4_1 = ($17 / 14.0e3 * .5 + .5) * 255.0;
      $4_1 = $4_1 != $4_1 ? 0.0 : $4_1;
      $4_1 = Math_min($4_1 > 0.0 ? $4_1 : 0.0, 254.999);
      block8 : {
       if ($4_1 < 4294967296.0 & $4_1 >= 0.0) {
        $7_1 = ~~$4_1 >>> 0;
        break block8;
       }
       $7_1 = 0;
      }
      block31 : {
       block30 : {
        if ($14_1) {
         $5_1 = $9_1 > 4294967295.0 ? -1 : $5_1 ? $6_1 : 0;
         $31_1 = Math_imul($5_1, 960);
         $6_1 = $4_1 > 4294967295.0 ? -1 : $4_1 >= 0.0 ? $7_1 : 0;
         $32 = $6_1 << 8;
         $24_1 = $9_1 - +($5_1 >>> 0);
         $33_1 = 1.0 - $24_1;
         $25_1 = $4_1 - +($6_1 >>> 0);
         $34_1 = 1.0 - $25_1;
         $35_1 = Math_imul($3_1, $18_1);
         $21_1 = Math_fround($17);
         $19_1 = Math_abs($17);
         $7_1 = 0;
         while (1) {
          block28 : {
           block29 : {
            block23 : {
             block22 : {
              block21 : {
               block20 : {
                block16 : {
                 block15 : {
                  block14 : {
                   block13 : {
                    $9_1 = $0_1 + $2_1 * (+($7_1 >>> 0) + .5);
                    $4_1 = Math_abs($9_1);
                    $4_1 = $4_1 != $4_1 ? $19_1 : $4_1;
                    $11_1 = $19_1 != $19_1 ? $4_1 : $19_1;
                    block17 : {
                     if (!(($4_1 > $11_1 ? $4_1 : $11_1) < 1150.0)) {
                      $4_1 = ($9_1 / 14.0e3 * .5 + .5) * 255.0;
                      $4_1 = $4_1 != $4_1 ? 0.0 : $4_1;
                      $4_1 = Math_min($4_1 > 0.0 ? $4_1 : 0.0, 254.999);
                      $5_1 = $4_1 >= 0.0;
                      if ($4_1 < 4294967296.0 & $4_1 >= 0.0) {
                       $6_1 = ~~$4_1 >>> 0
                      } else {
                       $6_1 = 0
                      }
                      $6_1 = $4_1 > 4294967295.0 ? -1 : $5_1 ? $6_1 : 0;
                      $5_1 = $32 + $6_1 | 0;
                      if ($5_1 >>> 0 > 65535) {
                       break block13
                      }
                      $15_1 = $5_1 + 1 | 0;
                      if (($5_1 | 0) == 65535) {
                       break block14
                      }
                      $10 = $5_1 + 256 | 0;
                      if ($5_1 >>> 0 >= 65280) {
                       break block15
                      }
                      $12_1 = $5_1 + 257 | 0;
                      if (($5_1 | 0) == 65279) {
                       break block16
                      }
                      $4_1 = $4_1 - +($6_1 >>> 0);
                      $13_1 = 1.0 - $4_1;
                      $11_1 = $13_1 * +HEAPF32[($10 << 2) + 1154824 >> 2];
                      $13_1 = $34_1 * ($13_1 * +HEAPF32[($5_1 << 2) + 1154824 >> 2] + $4_1 * +HEAPF32[($15_1 << 2) + 1154824 >> 2]);
                      $6_1 = ($12_1 << 2) + 1154824 | 0;
                      $26_1 = $25_1;
                      break block17;
                     }
                     $4_1 = ($9_1 / 1200.0 * .5 + .5) * 959.0;
                     $4_1 = $4_1 != $4_1 ? 0.0 : $4_1;
                     $4_1 = Math_min($4_1 > 0.0 ? $4_1 : 0.0, 958.999);
                     $5_1 = $4_1 >= 0.0;
                     if ($4_1 < 4294967296.0 & $4_1 >= 0.0) {
                      $6_1 = ~~$4_1 >>> 0
                     } else {
                      $6_1 = 0
                     }
                     $6_1 = $4_1 > 4294967295.0 ? -1 : $5_1 ? $6_1 : 0;
                     $5_1 = $31_1 + $6_1 | 0;
                     if ($5_1 >>> 0 > 921599) {
                      break block20
                     }
                     $15_1 = $5_1 + 1 | 0;
                     if (($5_1 | 0) == 921599) {
                      break block21
                     }
                     $10 = $5_1 + 960 | 0;
                     if ($5_1 >>> 0 >= 920640) {
                      break block22
                     }
                     $12_1 = $5_1 + 961 | 0;
                     if (($5_1 | 0) == 920639) {
                      break block23
                     }
                     $4_1 = $4_1 - +($6_1 >>> 0);
                     $13_1 = 1.0 - $4_1;
                     $11_1 = $13_1 * +HEAPF32[($10 << 2) + 1416968 >> 2];
                     $13_1 = $33_1 * ($13_1 * +HEAPF32[($5_1 << 2) + 1416968 >> 2] + $4_1 * +HEAPF32[($15_1 << 2) + 1416968 >> 2]);
                     $6_1 = ($12_1 << 2) + 1416968 | 0;
                     $26_1 = $24_1;
                    }
                    $15_1 = $7_1 + 1 | 0;
                    $20_1 = Math_fround($9_1);
                    $5_1 = 0;
                    $11_1 = $13_1 + $26_1 * ($11_1 + $4_1 * +HEAPF32[$6_1 >> 2]);
                    $4_1 = $11_1;
                    block25 : {
                     block24 : {
                      while (1) {
                       if (($5_1 | 0) == 176) {
                        break block24
                       }
                       $6_1 = HEAPU8[$5_1 + $16_1 | 0];
                       if ($6_1 >>> 0 >= 176) {
                        break block25
                       }
                       $6_1 = Math_imul($6_1, 56);
                       $8_1 = Math_fround($20_1 - HEAPF32[$6_1 + 1139872 >> 2]);
                       $22_1 = Math_fround($8_1 * $8_1);
                       $8_1 = Math_fround($21_1 - HEAPF32[$6_1 + 1139876 >> 2]);
                       if (Math_fround($22_1 + Math_fround($8_1 * $8_1)) < HEAPF32[$6_1 + 1139880 >> 2]) {
                        $6_1 = $6_1 + 1139832 | 0;
                        $4_1 = $6($6_1, $9_1, $17, $4_1, $11_1, $29_1 - +HEAPF32[$6_1 + 32 >> 2]);
                       }
                       $5_1 = $5_1 + 1 | 0;
                       if (($5_1 | 0) != ($14_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      $5_1 = (wasm2js_scratch_store_f32(Math_fround($4_1 - $11_1)), wasm2js_scratch_load_i32(2));
                      $6_1 = $5_1 >>> 16 & 32768;
                      $12_1 = $5_1 >>> 23 | 0;
                      $10 = $12_1 & 255;
                      if ($10 >>> 0 < 113) {
                       if ($10 >>> 0 < 103) {
                        break block28
                       }
                       $6_1 = ($5_1 & 8388607 | 8388608) >>> 126 - $10 | $6_1;
                       break block28;
                      }
                      if ($10 >>> 0 > 142) {
                       break block29
                      }
                      $6_1 = ($5_1 >>> 13 & 1023 | $12_1 << 10) + 16384 | $6_1;
                      break block28;
                     }
                     $1(176, 176, 1049456);
                     wasm2js_trap();
                    }
                    $1($6_1, 176, 1049472);
                    wasm2js_trap();
                   }
                   $1($5_1, 65536, 1048812);
                   wasm2js_trap();
                  }
                  $1($15_1, 65536, 1048812);
                  wasm2js_trap();
                 }
                 $1($10, 65536, 1048812);
                 wasm2js_trap();
                }
                $1($12_1, 65536, 1048812);
                wasm2js_trap();
               }
               $1($5_1, 921600, 1048812);
               wasm2js_trap();
              }
              $1($15_1, 921600, 1048812);
              wasm2js_trap();
             }
             $1($10, 921600, 1048812);
             wasm2js_trap();
            }
            $1($12_1, 921600, 1048812);
            wasm2js_trap();
           }
           $6_1 = $6_1 | 31743;
          }
          $5_1 = $7_1 + $35_1 | 0;
          if ($5_1 >>> 0 >= 1024) {
           break block30
          }
          HEAP16[($5_1 << 1) + 5939480 >> 1] = $6_1;
          $7_1 = $15_1;
          if (($7_1 | 0) != ($3_1 | 0)) {
           continue
          }
          break;
         };
         break block31;
        }
        $7_1 = $3_1;
        $6_1 = $23_1;
        $5_1 = $27_1;
        while (1) {
         if ($5_1 >>> 0 > 1023) {
          break block30
         }
         HEAP16[$6_1 >> 1] = 0;
         $6_1 = $6_1 + 2 | 0;
         $5_1 = $5_1 + 1 | 0;
         $7_1 = $7_1 - 1 | 0;
         if ($7_1) {
          continue
         }
         break;
        };
        break block31;
       }
       $1($5_1, 1024, 1049440);
       wasm2js_trap();
      }
      $23_1 = $23_1 + $30_1 | 0;
      $27_1 = $3_1 + $27_1 | 0;
      $18_1 = $18_1 + 1 | 0;
      if (($3_1 | 0) != ($18_1 | 0)) {
       continue
      }
      break;
     };
    }
    global$0 = $16_1 + 176 | 0;
    return $14_1 | 0;
   }
   $1($14_1, 176, 1049504);
   wasm2js_trap();
  }
  $1(176, 176, 1049488);
  wasm2js_trap();
 }
 
 function $50($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = +$2_1;
  var $3_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $0_1 = Math_imul($0_1 & 1, 528) + 1054200 | 0;
  block10 : {
   switch ($1_1 | 0) {
   case 0:
    HEAPF64[$0_1 + 80 >> 3] = $2_1;
    $11();
    return;
   case 1:
    HEAPF64[$0_1 + 96 >> 3] = $2_1;
    $11();
    return;
   case 2:
    HEAPF64[$0_1 + 88 >> 3] = $2_1;
    $11();
    return;
   case 3:
    $1_1 = $2_1 >= 0.0;
    if ($1_1 & $2_1 < 4294967296.0) {
     $3_1 = ~~$2_1 >>> 0
    } else {
     $3_1 = 0
    }
    HEAP8[$0_1 + 499 | 0] = $2_1 > 255.0 ? 255 : $1_1 ? $3_1 : 0;
    $11();
    return;
   case 4:
    $0_1 = 0;
    HEAP32[$0_1 + 1056840 >> 2] = 0;
    HEAP32[$0_1 + 1056844 >> 2] = 1083129856;
    $11();
    return;
   case 8:
    $1_1 = $2_1 >= 0.0;
    if ($1_1 & $2_1 < 4294967296.0) {
     $3_1 = ~~$2_1 >>> 0
    } else {
     $3_1 = 0
    }
    HEAP8[$0_1 + 504 | 0] = $2_1 > 255.0 ? 255 : $1_1 ? $3_1 : 0;
    $11();
    return;
   case 9:
    HEAPF64[132166] = $2_1;
    $11();
    return;
   case 5:
    $1_1 = 256;
    HEAP8[$0_1 + 497 | 0] = $1_1;
    HEAP8[$0_1 + 498 | 0] = $1_1 >>> 8;
    HEAPF64[$0_1 + 8 >> 3] = $2_1;
    (wasm2js_i32$0 = $0_1, wasm2js_i32$1 = $2_1 - $7(HEAPF64[$0_1 >> 3], HEAPF64[$0_1 + 16 >> 3]) > 4.0), HEAP8[wasm2js_i32$0 + 508 | 0] = wasm2js_i32$1;
    $11();
    return;
   case 6:
    HEAPF64[$0_1 >> 3] = $2_1;
    $11();
    return;
   case 7:
    HEAPF64[$0_1 + 16 >> 3] = $2_1;
    break;
   default:
    break block10;
   };
  }
  $11();
 }
 
 function $51() {
  return $2(1054200, 1139832) | 0;
 }
 
 function $52($0_1) {
  $0_1 = $0_1 | 0;
  $0_1 = Math_imul($0_1 & 63, 13064);
  return $2($0_1 + 5103384 | 0, $0_1 + 5106584 | 0) | 0;
 }
 
 function $53() {
  HEAP32[287424] = 0;
 }
 
 function $54() {
  return 176;
 }
 
 function $55() {
  return 56;
 }
 
 function $56() {
  return 1139832;
 }
 
 function $57() {
  return HEAP32[287424];
 }
 
 function $58() {
  return 1149704;
 }
 
 function $59() {
  return 1154824;
 }
 
 function $60($0_1, $1_1) {
  $0_1 = +$0_1;
  $1_1 = +$1_1;
  return +$7($0_1, $1_1);
 }
 
 function $61($0_1, $1_1) {
  $0_1 = +$0_1;
  $1_1 = +$1_1;
  return +$8($0_1, $1_1);
 }
 
 function $62() {
  return 5103372;
 }
 
 function $63() {
  return 1074296;
 }
 
 function $64($0_1) {
  $0_1 = $0_1 | 0;
  $0_1 = Math_imul($0_1 & 63, 13064);
  wasm2js_memory_copy(1054200, $0_1 + 5103384 | 0, 3200);
  wasm2js_memory_copy(1139832, $0_1 + 5106584 | 0, 9864);
  $11();
 }
 
 function $65() {
  return 1416968;
 }
 
 function $66() {
  return 1057400;
 }
 
 function $67($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0;
  $1_1 = global$0 - 13072 | 0;
  global$0 = $1_1;
  wasm2js_memory_copy($1_1 + 8 | 0, 1054200, 3200);
  wasm2js_memory_copy($1_1 + 3208 | 0, 1139832, 9864);
  wasm2js_memory_copy(Math_imul($0_1 & 63, 13064) + 5103384 | 0, $1_1 + 8 | 0, 13064);
  global$0 = $1_1 + 13072 | 0;
 }
 
 function $68($0_1) {
  $0_1 = $0_1 | 0;
  HEAP32[1275842] = $0_1;
 }
 
 function $69() {
  var $0_1 = 0.0, $1_1 = 0.0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0.0, $9_1 = 0, $10 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0.0, $14_1 = 0, $15_1 = 0;
  $12_1 = global$0 - 32 | 0;
  global$0 = $12_1;
  wasm2js_memory_fill(1074296, 0, 65536);
  HEAP8[1107192] = 1;
  HEAP32[1486406] = 32896;
  $15_1 = $12_1 + 16 | 0;
  $9_1 = 1;
  block3 : {
   block2 : {
    while (1) {
     $11_1 = $7_1 >>> 0 > $9_1 >>> 0 ? $7_1 : $9_1;
     $5_1 = $7_1 >>> 0 <= 65536 ? 65536 : $7_1;
     $3_1 = ($7_1 << 2) + 5945624 | 0;
     block6 : {
      while (1) {
       if (($7_1 | 0) == ($11_1 | 0)) {
        if ($9_1) {
         $7_1 = -262144;
         while (1) {
          if (!$7_1) {
           break block2
          }
          $4_1 = HEAP32[$7_1 + 6207768 >> 2];
          $3_1 = $4_1 - 1 | 0;
          if ($3_1 >>> 0 >= 65536) {
           break block3
          }
          HEAP8[$3_1 + 1074296 | 0] = 1;
          $3_1 = $4_1 + 1 | 0;
          if ($3_1 >>> 0 > 65535) {
           break block3
          }
          HEAP8[$3_1 + 1074296 | 0] = 1;
          $3_1 = $4_1 - 256 | 0;
          if ($3_1 >>> 0 > 65535) {
           break block3
          }
          HEAP8[$3_1 + 1074296 | 0] = 1;
          $3_1 = $4_1 + 256 | 0;
          if ($3_1 >>> 0 > 65535) {
           break block3
          }
          HEAP8[$3_1 + 1074296 | 0] = 1;
          $7_1 = $7_1 + 4 | 0;
          $9_1 = $9_1 - 1 | 0;
          if ($9_1) {
           continue
          }
          break;
         };
        }
        global$0 = $12_1 + 32 | 0;
        return;
       }
       if (($7_1 | 0) == ($5_1 | 0)) {
        break block6
       }
       $7_1 = $7_1 + 1 | 0;
       $4_1 = HEAP32[$3_1 >> 2];
       $2_1 = $3_1 + 4 | 0;
       $3_1 = $2_1;
       $6_1 = $4_1 >>> 8 | 0;
       if (($6_1 | 0) == 255) {
        continue
       }
       $10 = $4_1 & 255;
       if (($10 | 0) == 255) {
        continue
       }
       if (!$10) {
        continue
       }
       if (!$6_1) {
        continue
       }
       break;
      };
      HEAP32[$15_1 >> 2] = $4_1 - 1;
      HEAP32[$12_1 + 28 >> 2] = $4_1 + 256;
      HEAP32[$12_1 + 24 >> 2] = $4_1 - 256;
      HEAP32[$12_1 + 20 >> 2] = $4_1 + 1;
      $4_1 = 0;
      while (1) {
       block8 : {
        block26 : {
         block25 : {
          block24 : {
           block23 : {
            block17 : {
             block16 : {
              block15 : {
               block14 : {
                $3_1 = HEAP32[$4_1 + $15_1 >> 2];
                if ($3_1 >>> 0 < 65536) {
                 if (HEAPU8[$3_1 + 1074296 | 0]) {
                  break block8
                 }
                 $13_1 = (+($3_1 >>> 8 >>> 0) + .5) * 2.5 + -320.0;
                 $0_1 = Math_abs($13_1);
                 $8_1 = (+(($3_1 & 255) >>> 0) + .5) * 2.5 + -320.0;
                 $1_1 = Math_abs($8_1);
                 $1_1 = $1_1 != $1_1 ? $0_1 : $1_1;
                 $0_1 = $0_1 != $0_1 ? $1_1 : $0_1;
                 block18 : {
                  if (!(($0_1 < $1_1 ? $1_1 : $0_1) < 1150.0)) {
                   $0_1 = ($8_1 / 14.0e3 * .5 + .5) * 255.0;
                   $0_1 = $0_1 != $0_1 ? 0.0 : $0_1;
                   $0_1 = Math_min($0_1 > 0.0 ? $0_1 : 0.0, 254.999);
                   $2_1 = $0_1 >= 0.0;
                   if ($0_1 < 4294967296.0 & $0_1 >= 0.0) {
                    $6_1 = ~~$0_1 >>> 0
                   } else {
                    $6_1 = 0
                   }
                   $6_1 = $0_1 > 4294967295.0 ? -1 : $2_1 ? $6_1 : 0;
                   $1_1 = ($13_1 / 14.0e3 * .5 + .5) * 255.0;
                   $1_1 = $1_1 != $1_1 ? 0.0 : $1_1;
                   $1_1 = Math_min($1_1 > 0.0 ? $1_1 : 0.0, 254.999);
                   $2_1 = $1_1 >= 0.0;
                   if ($1_1 < 4294967296.0 & $1_1 >= 0.0) {
                    $5_1 = ~~$1_1 >>> 0
                   } else {
                    $5_1 = 0
                   }
                   $11_1 = $1_1 > 4294967295.0 ? -1 : $2_1 ? $5_1 : 0;
                   $2_1 = $6_1 + ($11_1 << 8) | 0;
                   if ($2_1 >>> 0 > 65535) {
                    break block14
                   }
                   $5_1 = $2_1 + 1 | 0;
                   if (($2_1 | 0) == 65535) {
                    break block15
                   }
                   $10 = $2_1 + 256 | 0;
                   if ($2_1 >>> 0 >= 65280) {
                    break block16
                   }
                   $14_1 = $2_1 + 257 | 0;
                   if (($2_1 | 0) == 65279) {
                    break block17
                   }
                   $0_1 = $0_1 - +($6_1 >>> 0);
                   $8_1 = 1.0 - $0_1;
                   $13_1 = $8_1 * +HEAPF32[($10 << 2) + 1154824 >> 2];
                   $1_1 = $1_1 - +($11_1 >>> 0);
                   $8_1 = (1.0 - $1_1) * ($8_1 * +HEAPF32[($2_1 << 2) + 1154824 >> 2] + $0_1 * +HEAPF32[($5_1 << 2) + 1154824 >> 2]);
                   $2_1 = ($14_1 << 2) + 1154824 | 0;
                   break block18;
                  }
                  $0_1 = ($8_1 / 1200.0 * .5 + .5) * 959.0;
                  $0_1 = $0_1 != $0_1 ? 0.0 : $0_1;
                  $0_1 = Math_min($0_1 > 0.0 ? $0_1 : 0.0, 958.999);
                  $2_1 = $0_1 >= 0.0;
                  if ($0_1 < 4294967296.0 & $0_1 >= 0.0) {
                   $6_1 = ~~$0_1 >>> 0
                  } else {
                   $6_1 = 0
                  }
                  $6_1 = $0_1 > 4294967295.0 ? -1 : $2_1 ? $6_1 : 0;
                  $1_1 = ($13_1 / 1200.0 * .5 + .5) * 959.0;
                  $1_1 = $1_1 != $1_1 ? 0.0 : $1_1;
                  $1_1 = Math_min($1_1 > 0.0 ? $1_1 : 0.0, 958.999);
                  $2_1 = $1_1 >= 0.0;
                  if ($1_1 < 4294967296.0 & $1_1 >= 0.0) {
                   $5_1 = ~~$1_1 >>> 0
                  } else {
                   $5_1 = 0
                  }
                  $11_1 = $1_1 > 4294967295.0 ? -1 : $2_1 ? $5_1 : 0;
                  $2_1 = $6_1 + Math_imul($11_1, 960) | 0;
                  if ($2_1 >>> 0 > 921599) {
                   break block23
                  }
                  $5_1 = $2_1 + 1 | 0;
                  if (($2_1 | 0) == 921599) {
                   break block24
                  }
                  $10 = $2_1 + 960 | 0;
                  if ($2_1 >>> 0 >= 920640) {
                   break block25
                  }
                  $14_1 = $2_1 + 961 | 0;
                  if (($2_1 | 0) == 920639) {
                   break block26
                  }
                  $0_1 = $0_1 - +($6_1 >>> 0);
                  $8_1 = 1.0 - $0_1;
                  $13_1 = $8_1 * +HEAPF32[($10 << 2) + 1416968 >> 2];
                  $1_1 = $1_1 - +($11_1 >>> 0);
                  $8_1 = (1.0 - $1_1) * ($8_1 * +HEAPF32[($2_1 << 2) + 1416968 >> 2] + $0_1 * +HEAPF32[($5_1 << 2) + 1416968 >> 2]);
                  $2_1 = ($14_1 << 2) + 1416968 | 0;
                 }
                 if (!($8_1 + $1_1 * ($13_1 + $0_1 * +HEAPF32[$2_1 >> 2]) < -.02)) {
                  break block8
                 }
                 HEAP8[$3_1 + 1074296 | 0] = 1;
                 if ($9_1 >>> 0 <= 65535) {
                  HEAP32[($9_1 << 2) + 5945624 >> 2] = $3_1;
                  $9_1 = $9_1 + 1 | 0;
                  break block8;
                 }
                 $1($9_1, 65536, 1049584);
                 wasm2js_trap();
                }
                $1($3_1, 65536, 1049568);
                wasm2js_trap();
               }
               $1($2_1, 65536, 1048812);
               wasm2js_trap();
              }
              $1($5_1, 65536, 1048812);
              wasm2js_trap();
             }
             $1($10, 65536, 1048812);
             wasm2js_trap();
            }
            $1($14_1, 65536, 1048812);
            wasm2js_trap();
           }
           $1($2_1, 921600, 1048812);
           wasm2js_trap();
          }
          $1($5_1, 921600, 1048812);
          wasm2js_trap();
         }
         $1($10, 921600, 1048812);
         wasm2js_trap();
        }
        $1($14_1, 921600, 1048812);
        wasm2js_trap();
       }
       $4_1 = $4_1 + 4 | 0;
       if (($4_1 | 0) != 16) {
        continue
       }
       break;
      };
      continue;
     }
     break;
    };
    $1($5_1, 65536, 1049552);
    wasm2js_trap();
   }
   $1(65536, 65536, 1049520);
   wasm2js_trap();
  }
  $1($3_1, 65536, 1049536);
  wasm2js_trap();
 }
 
 function $70() {
  return 13064;
 }
 
 function $71($0_1) {
  $0_1 = $0_1 | 0;
  return Math_imul($0_1 & 63, 13064) + 5103384 | 0;
 }
 
 function $72($0_1, $1_1, $2_1, $3_1, $4_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  var $5_1 = 0.0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0, $9_1 = 0.0, $10 = 0.0, $11_1 = 0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = Math_fround(0), $17 = 0.0, $18_1 = 0.0, $19_1 = 0.0, $20_1 = Math_fround(0);
  $11_1 = global$0 - 16 | 0;
  global$0 = $11_1;
  HEAP32[287422] = 0;
  $15_1 = -120.0;
  $5_1 = (+HEAPF32[815518] * .09729166666664923 + +HEAPF32[815519] * .9027083333333508) * .30125000000003865 + (+HEAPF32[816478] * .09729166666664923 + +HEAPF32[816479] * .9027083333333508) * .6987499999999613;
  $8_1 = 0;
  block : {
   if ($5_1 < -120.0) {
    break block
   }
   $15_1 = 0.0;
   if ($5_1 < 0.0) {
    $8_1 = 0;
    if (HEAPU8[1107445] == 1) {
     break block
    }
   }
   $3($11_1, -6.5, 3.0, $5_1, $5_1);
   $15_1 = HEAP32[$11_1 >> 2] ? HEAPF64[$11_1 + 8 >> 3] : $5_1;
   $8_1 = HEAP32[287422];
  }
  $7_1 = (+HEAPF32[813604] * .9027083333333508 + +HEAPF32[813605] * .09729166666664923) * .6987499999999613 + (+HEAPF32[814564] * .9027083333333508 + +HEAPF32[814565] * .09729166666664923) * .30125000000003865;
  block3 : {
   if (!$8_1) {
    $5_1 = $7_1;
    break block3;
   }
   $5_1 = $7_1;
   while (1) {
    block5 : {
     block6 : {
      if (($6_1 | 0) != 9856) {
       $16_1 = Math_fround(Math_fround(6.5) - HEAPF32[$6_1 + 1139872 >> 2]);
       $20_1 = Math_fround($16_1 * $16_1);
       $16_1 = Math_fround(Math_fround(-3.0) - HEAPF32[$6_1 + 1139876 >> 2]);
       if (!(HEAPF32[$6_1 + 1139880 >> 2] > Math_fround($20_1 + Math_fround($16_1 * $16_1)))) {
        break block5
       }
       if (HEAPF32[$6_1 + 1139860 >> 2] != Math_fround(3.0)) {
        break block6
       }
       break block5;
      }
      $1(176, 176, 1048876);
      wasm2js_trap();
     }
     $5_1 = $6($6_1 + 1139832 | 0, 6.5, -3.0, $5_1, $7_1, 1.0e6);
    }
    $6_1 = $6_1 + 56 | 0;
    $8_1 = $8_1 - 1 | 0;
    if ($8_1) {
     continue
    }
    break;
   };
  }
  $7_1 = $15_1;
  $12_1 = -120.0;
  block7 : {
   if ($5_1 < -120.0) {
    break block7
   }
   $12_1 = 0.0;
   if (HEAPU8[1106682] == 1 & $5_1 < 0.0) {
    break block7
   }
   $3($11_1, 6.5, -3.0, (+HEAPF32[813604] * .9027083333333508 + +HEAPF32[813605] * .09729166666664923) * .6987499999999613 + (+HEAPF32[814564] * .9027083333333508 + +HEAPF32[814565] * .09729166666664923) * .30125000000003865, $5_1);
   $12_1 = HEAP32[$11_1 >> 2] ? HEAPF64[$11_1 + 8 >> 3] : $5_1;
  }
  $5_1 = $7_1 - $12_1;
  $7_1 = Math_sqrt($5_1 * $5_1 + 169.0 + 36.0);
  $18_1 = $5_1 / $7_1;
  $5_1 = $12_1 - $15_1;
  $9_1 = Math_sqrt($5_1 * $5_1 + 169.0 + 36.0);
  block11 : {
   if ($9_1 < .4) {
    $9_1 = 2.0;
    if ($7_1 < .4) {
     $10 = -1.1;
     break block11;
    }
    $6_1 = 0;
    $10 = -1.1;
    $7_1 = $125($18_1);
    while (1) {
     $5_1 = -1.1383885512243588 - $10;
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
     $10 = $10 + $5_1 * .3;
     $13_1 = $13_1 + ($7_1 - $13_1) * .3;
     $6_1 = $6_1 + 1 | 0;
     if (($6_1 | 0) != 40) {
      continue
     }
     break;
    };
    break block11;
   }
   $19_1 = $5_1 / $9_1;
   if (!($7_1 < .4)) {
    $6_1 = 0;
    $9_1 = 2.0;
    $10 = -1.1;
    while (1) {
     $5_1 = 2.0032041023654346 - $9_1;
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
     $17 = $125($19_1) - $14_1;
     $7_1 = -1.1383885512243588 - $10;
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
     $17 = $17 * .3;
     if ($7_1 < -3.14159265) {
      while (1) {
       $7_1 = $7_1 + 6.2831853;
       if ($7_1 < -3.14159265) {
        continue
       }
       break;
      }
     }
     $9_1 = $9_1 + $5_1;
     $14_1 = $14_1 + $17;
     $10 = $10 + $7_1 * .3;
     $13_1 = $13_1 + ($125($18_1) - $13_1) * .3;
     $6_1 = $6_1 + 1 | 0;
     if (($6_1 | 0) != 40) {
      continue
     }
     break;
    };
    break block11;
   }
   $6_1 = 0;
   $9_1 = 2.0;
   $7_1 = $125($19_1);
   while (1) {
    $5_1 = 2.0032041023654346 - $9_1;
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
    $14_1 = $14_1 + ($7_1 - $14_1) * .3;
    $6_1 = $6_1 + 1 | 0;
    if (($6_1 | 0) != 40) {
     continue
    }
    break;
   };
   $10 = -1.1;
  }
  HEAP32[263554] = 0;
  HEAP32[263555] = 1074266112;
  HEAPF64[131776] = $15_1;
  HEAP32[263550] = 0;
  HEAP32[263551] = -1072037888;
  HEAP32[287422] = 0;
  HEAP32[287423] = 0;
  HEAPF64[131782] = $14_1;
  HEAPF64[131781] = $9_1;
  $8_1 = HEAP32[262407];
  HEAP32[263556] = HEAP32[262406];
  HEAP32[263557] = $8_1;
  $6_1 = HEAP32[262409];
  HEAP32[263558] = HEAP32[262408];
  HEAP32[263559] = $6_1;
  $8_1 = HEAP32[262411];
  HEAP32[263560] = HEAP32[262410];
  HEAP32[263561] = $8_1;
  wasm2js_memory_copy(1054264, 1049664, 425);
  HEAP8[1054689] = $1_1;
  HEAP8[1054699] = $3_1;
  HEAP32[263686] = 0;
  HEAP32[263687] = -1073217536;
  HEAPF64[131842] = $12_1;
  HEAP32[263682] = 0;
  HEAP32[263683] = 1075445760;
  $6_1 = HEAPU16[525047] | HEAPU16[525048] << 16;
  $1_1 = HEAPU16[525045] | HEAPU16[525046] << 16;
  HEAP16[527345] = $1_1;
  HEAP16[527346] = $1_1 >>> 16;
  HEAP16[527347] = $6_1;
  HEAP16[527348] = $6_1 >>> 16;
  HEAP8[1054698] = HEAPU8[1050098];
  $8_1 = HEAP32[262526];
  HEAP32[263675] = HEAP32[262525];
  HEAP32[263676] = $8_1;
  $6_1 = HEAP32[262528];
  HEAP32[263677] = HEAP32[262527];
  HEAP32[263678] = $6_1;
  $8_1 = HEAP32[262530];
  HEAP32[263679] = HEAP32[262529];
  HEAP32[263680] = $8_1;
  HEAP32[263681] = HEAP32[262531];
  $6_1 = HEAP32[262539];
  HEAP32[263688] = HEAP32[262538];
  HEAP32[263689] = $6_1;
  $8_1 = HEAP32[262541];
  HEAP32[263690] = HEAP32[262540];
  HEAP32[263691] = $8_1;
  $6_1 = HEAP32[262543];
  HEAP32[263692] = HEAP32[262542];
  HEAP32[263693] = $6_1;
  HEAPF64[131848] = $13_1;
  HEAPF64[131847] = $10;
  wasm2js_memory_copy(1054792, 1050192, 425);
  HEAP8[1055217] = $2_1;
  HEAP8[1055227] = $4_1;
  $8_1 = HEAPU16[525311] | HEAPU16[525312] << 16;
  $1_1 = HEAPU16[525309] | HEAPU16[525310] << 16;
  HEAP16[527609] = $1_1;
  HEAP16[527610] = $1_1 >>> 16;
  HEAP16[527611] = $8_1;
  HEAP16[527612] = $8_1 >>> 16;
  HEAP8[1055226] = HEAPU8[1050626];
  wasm2js_memory_copy(1055228, 1050628, 1568);
  HEAP32[264199] = $0_1 | 1;
  wasm2js_memory_copy(1056800, 1052200, 408);
  HEAP32[264316] = 0;
  HEAP32[264317] = 0;
  HEAP32[264314] = 0;
  HEAP32[264315] = 0;
  HEAP32[264312] = 0;
  HEAP32[264313] = 0;
  HEAP32[264310] = 0;
  HEAP32[264311] = 0;
  HEAP32[264308] = 0;
  HEAP32[264309] = 0;
  HEAP32[264306] = 0;
  HEAP32[264307] = 0;
  HEAP32[264304] = 0;
  HEAP32[264305] = 0;
  HEAP32[264302] = 0;
  HEAP32[264303] = 0;
  wasm2js_memory_copy(1057272, 1052672, 128);
  HEAP32[287424] = 0;
  $11();
  global$0 = $11_1 + 16 | 0;
 }
 
 function $73() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0.0, $9_1 = 0.0, $10 = 0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0, $15_1 = 0.0, $16_1 = 0.0, $17 = 0, $18_1 = 0.0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0.0, $24_1 = 0, $25_1 = Math_fround(0), $26_1 = Math_fround(0), $27_1 = 0.0, $28_1 = 0.0, $29_1 = Math_fround(0), $30_1 = 0, $31_1 = 0.0, $32 = 0, $33_1 = 0.0, $34_1 = 0.0, $35_1 = 0.0, $36_1 = 0.0, $37 = 0.0, $38_1 = 0, $39 = 0, $40 = 0, $41_1 = Math_fround(0), $42_1 = Math_fround(0), $43_1 = Math_fround(0), $44_1 = 0, $45 = 0, $46_1 = 0, $47 = 0.0, $48_1 = Math_fround(0), $49 = 0, $50_1 = 0, $51_1 = 0, $52_1 = 0, $53_1 = 0, $54_1 = Math_fround(0), $55_1 = Math_fround(0);
  $10 = global$0 - 48 | 0;
  global$0 = $10;
  $1_1 = HEAP32[264198] + 1 | 0;
  HEAP32[264198] = $1_1;
  HEAP32[287423] = $1_1;
  HEAP32[$10 + 4 >> 2] = HEAP32[1275843];
  HEAP32[$10 >> 2] = HEAP32[1275844];
  $2_1 = HEAPF64[132101];
  block1 : {
   if (!($2_1 > 0.0)) {
    $2_1 = HEAPF64[132100];
    $23_1 = $2_1 + (1.0 - $2_1) * HEAPF64[132103];
    if (!($23_1 > .985)) {
     break block1
    }
    $23_1 = 1.0;
    break block1;
   }
   HEAPF64[132101] = $2_1 + -1.0;
   $23_1 = HEAPF64[132102];
  }
  HEAPF64[132100] = $23_1;
  if (HEAPU8[1057392] == 1) {
   $23_1 = HEAPF64[132168] < 4.0 ? .03 : .15;
   HEAPF64[132100] = $23_1;
  }
  $2_1 = HEAPF64[132105] + 1.0;
  HEAPF64[132105] = $2_1;
  $1_1 = HEAP32[264208];
  block3 : {
   if (!($2_1 > 150.0)) {
    break block3
   }
   if ($1_1) {
    break block3
   }
   HEAP32[264210] = 0;
   HEAP32[264211] = 0;
   HEAP32[264208] = 1;
   if (HEAPF64[131776] - $7(HEAPF64[131775], HEAPF64[131777]) > 4.0) {
    HEAP8[1054708] = 1
   }
   HEAP32[263568] = 0;
   HEAP32[263569] = -1074790400;
   HEAP32[263566] = 0;
   HEAP32[263567] = 0;
   HEAP8[1054688] = 1;
   HEAP32[263612] = 0;
   HEAP32[263613] = 0;
   HEAP8[1054695] = 0;
   if (HEAPF64[131842] - $7(HEAPF64[131841], HEAPF64[131843]) > 4.0) {
    HEAP8[1055236] = 1
   }
   HEAP32[263700] = 0;
   HEAP32[263701] = -1074790400;
   HEAP32[263698] = 0;
   HEAP32[263699] = 0;
   HEAP8[1055216] = 1;
   HEAP32[263744] = 0;
   HEAP32[263745] = 0;
   HEAP8[1055223] = 0;
   $1_1 = HEAP32[264208];
  }
  block133 : {
   if (($1_1 | 0) == 1) {
    $4_1 = $10 + 4 | 0;
    $20_1 = 1;
    while (1) {
     $0_1 = Math_imul($5_1, 528);
     $1_1 = $0_1 + 1054200 | 0;
     block8 : {
      block10 : {
       block9 : {
        $24_1 = HEAPU8[$0_1 + 1054699 | 0];
        if ($24_1) {
         $4_1 = 0;
         if (HEAPU8[1057392] == 1) {
          break block8
         }
         $19_1 = $5_1 ^ 1;
         $0_1 = Math_imul($19_1, 528);
         $14_1 = HEAPF64[($19_1 << 3) + 1057208 >> 3] > 0.0 ? Math_imul($19_1, 24) + 1057224 | 0 : $0_1 + 1054200 | 0;
         $8_1 = HEAPF64[$14_1 + 16 >> 3];
         $9_1 = HEAPF64[$14_1 >> 3];
         $11_1 = HEAPF64[$14_1 + 8 >> 3];
         $32 = HEAPU8[$0_1 + 1054709 | 0];
         $49 = HEAPU8[$0_1 + 1054706 | 0];
         $50_1 = HEAPU8[$0_1 + 1054703 | 0];
         $6_1 = HEAPU8[$0_1 + 1054693 | 0];
         $51_1 = HEAPU8[$0_1 + 1054689 | 0];
         $21_1 = HEAPU8[$0_1 + 1054688 | 0];
         $33_1 = HEAPF64[$0_1 + 1054464 >> 3];
         $18_1 = HEAPF64[$0_1 + 1054272 >> 3];
         $7_1 = HEAPF64[$0_1 + 1054264 >> 3];
         $52_1 = HEAPU8[$1_1 + 511 | 0];
         $38_1 = HEAPU8[$1_1 + 507 | 0];
         $44_1 = HEAPU8[$1_1 + 506 | 0];
         $39 = HEAPU8[$1_1 + 502 | 0];
         $45 = HEAPU8[$1_1 + 501 | 0];
         $22_1 = HEAPU8[$1_1 + 500 | 0];
         $53_1 = HEAPU8[$1_1 + 490 | 0];
         $30_1 = HEAPU8[$1_1 + 489 | 0];
         $0_1 = HEAPU8[$1_1 + 488 | 0];
         $2_1 = HEAPF64[$1_1 + 360 >> 3];
         $36_1 = HEAPF64[$1_1 + 320 >> 3];
         $37 = HEAPF64[$1_1 + 120 >> 3];
         $31_1 = HEAPF64[$1_1 + 96 >> 3];
         $27_1 = HEAPF64[$1_1 + 88 >> 3];
         $34_1 = HEAPF64[$1_1 + 72 >> 3];
         $12_1 = HEAPF64[$1_1 + 64 >> 3];
         $13_1 = HEAPF64[$1_1 + 16 >> 3];
         $15_1 = HEAPF64[$1_1 >> 3];
         $16_1 = HEAPF64[$1_1 + 8 >> 3];
         $35_1 = HEAPF64[$1_1 + 344 >> 3] - $23_1;
         HEAPF64[$1_1 + 344 >> 3] = $35_1;
         $9_1 = $9_1 - $15_1;
         $28_1 = $9_1 * $9_1;
         $9_1 = $11_1 - $16_1;
         $8_1 = $8_1 - $13_1;
         $8_1 = $28_1 + $9_1 * $9_1 + $8_1 * $8_1;
         $17 = $24_1 >>> 0 >= 3 ? 3 : $24_1;
         $9_1 = HEAPF64[$1_1 + 352 >> 3];
         if ($9_1 > 0.0) {
          break block9
         }
         break block10;
        }
        $4_1 = HEAP32[$4_1 >> 2];
        break block8;
       }
       HEAPF64[$1_1 + 352 >> 3] = $9_1 - $23_1;
      }
      $9_1 = Math_sqrt($8_1);
      $3_1 = $10;
      HEAP32[$3_1 + 40 >> 2] = 0;
      HEAP32[$3_1 + 44 >> 2] = 1076494336;
      HEAP32[$3_1 + 32 >> 2] = 0;
      HEAP32[$3_1 + 36 >> 2] = 1077346304;
      HEAP32[$3_1 + 24 >> 2] = 0;
      HEAP32[$3_1 + 28 >> 2] = 1078001664;
      $14_1 = ($3_1 + 16 | 0) + ($17 << 3) | 0;
      $28_1 = HEAPF64[$14_1 >> 3];
      HEAP32[$3_1 + 40 >> 2] = 0;
      HEAP32[$3_1 + 44 >> 2] = 1076887552;
      HEAP32[$3_1 + 32 >> 2] = 0;
      HEAP32[$3_1 + 36 >> 2] = 1078329344;
      HEAP32[$3_1 + 24 >> 2] = 0;
      HEAP32[$3_1 + 28 >> 2] = 1079345152;
      $11_1 = HEAPF64[$14_1 >> 3];
      block19 : {
       block17 : {
        block18 : {
         block16 : {
          block15 : {
           if (!(($21_1 & 255) == 6 & $7_1 < 8.0)) {
            $40 = $21_1 & 255;
            $46_1 = ($40 | 0) != 5;
            if (!(!$46_1 & $9_1 < 30.0)) {
             if (($40 | 0) != 2) {
              break block15
             }
             if (!($9_1 < 9.0)) {
              break block15
             }
            }
            if (($0_1 | 0) != 1) {
             break block16
            }
            $3_1 = 1;
            if ($46_1) {
             break block17
            }
            if (!($27_1 > 70.0)) {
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
           $3_1 = ($0_1 | 0) == 1;
           if ($2_1 != 0.0) {
            break block17
           }
           if (($0_1 | 0) != 1) {
            break block17
           }
           $3_1 = 1;
           if (!($27_1 > 70.0)) {
            break block17
           }
           if (($6_1 & 255) >>> 0 > 1) {
            break block18
           }
           break block17;
          }
          $3_1 = 1;
          if (($0_1 | 0) != 1) {
           break block16
          }
          if (!($7_1 < 5.0)) {
           break block16
          }
          if (($40 | 0) != 3) {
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
        $6_1 = HEAP32[264199];
        $6_1 = $6_1 << 13 ^ $6_1;
        $6_1 = $6_1 >>> 17 ^ $6_1;
        $6_1 = $6_1 << 5 ^ $6_1;
        HEAP32[264199] = $6_1;
        $3_1 = $10;
        HEAP32[$3_1 + 40 >> 2] = -1717986918;
        HEAP32[$3_1 + 44 >> 2] = 1071225241;
        HEAP32[$3_1 + 32 >> 2] = -1717986918;
        HEAP32[$3_1 + 36 >> 2] = 1070176665;
        HEAP32[$3_1 + 24 >> 2] = 1202590843;
        HEAP32[$3_1 + 28 >> 2] = 1068792545;
        $3_1 = 1;
        if (!(HEAPF64[$14_1 >> 3] > +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
         break block17
        }
        HEAP32[$1_1 + 360 >> 2] = 0;
        HEAP32[$1_1 + 364 >> 2] = -1069940736;
        $0_1 = $6_1 ^ $6_1 << 13;
        $0_1 = $0_1 >>> 17 ^ $0_1;
        $0_1 = $0_1 << 5 ^ $0_1;
        HEAP32[264199] = $0_1;
        $4_1 = +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08 < .5 ? -411107324 : -410976252;
        break block8;
       }
       $6_1 = $2_1 <= 0.0;
       if (!$6_1) {
        $8_1 = $2_1;
        break block19;
       }
       $8_1 = $2_1;
       if (!$3_1) {
        break block19
       }
       $6_1 = HEAP32[264199];
       $6_1 = $6_1 << 13 ^ $6_1;
       $6_1 = $6_1 >>> 17 ^ $6_1;
       $6_1 = $6_1 << 5 ^ $6_1;
       HEAP32[264199] = $6_1;
       $3_1 = $10;
       HEAP32[$3_1 + 40 >> 2] = 0;
       HEAP32[$3_1 + 44 >> 2] = 1071644672;
       HEAP32[$3_1 + 32 >> 2] = 858993459;
       HEAP32[$3_1 + 36 >> 2] = 1070805811;
       HEAP32[$3_1 + 24 >> 2] = 1202590843;
       HEAP32[$3_1 + 28 >> 2] = 1069841121;
       $47 = +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
       $8_1 = $47 < HEAPF64[$14_1 >> 3] ? 26.0 : -40.0;
       HEAPF64[$1_1 + 360 >> 3] = $8_1;
       HEAP32[$3_1 + 40 >> 2] = 1889785610;
       HEAP32[$3_1 + 44 >> 2] = 1067911741;
       HEAP32[$3_1 + 32 >> 2] = -1133871366;
       HEAP32[$3_1 + 36 >> 2] = 1065915252;
       HEAP32[$3_1 + 24 >> 2] = -755914244;
       HEAP32[$3_1 + 28 >> 2] = 1064329805;
       $6_1 = 1;
       if (!(HEAPF64[$14_1 >> 3] < $47)) {
        break block19
       }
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
               if (!($7_1 >= 1.0)) {
                break block21
               }
               if (!($18_1 < 1.0)) {
                break block21
               }
               if (($21_1 & 255) != 10) {
                break block21
               }
               if (($32 & 255) == 2) {
                break block22
               }
              }
              if (($21_1 & 255) != 2) {
               break block23
              }
              if ($9_1 < 6.5) {
               break block24
              }
              break block23;
             }
             block26 : {
              if (($0_1 | 0) == 1) {
               if ($27_1 > 120.0) {
                break block26
               }
               break block27;
              }
              if (!($27_1 > 120.0)) {
               break block23
              }
              if (($0_1 | 0) != 11) {
               break block23
              }
             }
             $6_1 = HEAP32[264199];
             $6_1 = $6_1 << 13 ^ $6_1;
             $6_1 = $6_1 >>> 17 ^ $6_1;
             $6_1 = $6_1 << 5 ^ $6_1;
             HEAP32[264199] = $6_1;
             $3_1 = $10;
             HEAP32[$3_1 + 24 >> 2] = 0;
             HEAP32[$3_1 + 28 >> 2] = 0;
             HEAP32[$3_1 + 40 >> 2] = 1546188227;
             HEAP32[$3_1 + 44 >> 2] = 1070973583;
             HEAP32[$3_1 + 32 >> 2] = -343597384;
             HEAP32[$3_1 + 36 >> 2] = 1068415057;
             if (!(HEAPF64[$14_1 >> 3] > +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
              break block27
             }
             HEAP32[$1_1 + 360 >> 2] = 0;
             HEAP32[$1_1 + 364 >> 2] = -1070333952;
             $0_1 = $6_1 ^ $6_1 << 13;
             $0_1 = $0_1 >>> 17 ^ $0_1;
             $0_1 = $0_1 << 5 ^ $0_1;
             HEAP32[264199] = $0_1;
             $4_1 = +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08 < .5 ? -830537724 : -830406652;
             break block8;
            }
            block30 : {
             switch ($0_1 - 1 | 0) {
             case 0:
              if (!($2_1 < -22.0)) {
               break block27
              }
              $6_1 = HEAP32[264199];
              $6_1 = $6_1 << 13 ^ $6_1;
              $6_1 = $6_1 >>> 17 ^ $6_1;
              $6_1 = $6_1 << 5 ^ $6_1;
              HEAP32[264199] = $6_1;
              $3_1 = $10;
              HEAP32[$3_1 + 40 >> 2] = 171798692;
              HEAP32[$3_1 + 44 >> 2] = 1070638039;
              HEAP32[$3_1 + 32 >> 2] = 515396076;
              HEAP32[$3_1 + 36 >> 2] = 1069673349;
              HEAP32[$3_1 + 24 >> 2] = -1717986918;
              HEAP32[$3_1 + 28 >> 2] = 1068079513;
              if (!(HEAPF64[$14_1 >> 3] > +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
               break block27
              }
              break block31;
             case 12:
              if (!($6_1 & ($34_1 < 6.0 & $12_1 >= 6.0))) {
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
           if ($6_1 & (($0_1 | 0) == 13 & $34_1 < 6.0 & $12_1 >= 6.0)) {
            break block32
           }
           if ($6_1 & (($0_1 | 0) == 16 & $9_1 < 9.0 & ($21_1 & 255) != 15)) {
            break block33
           }
           break block27;
          }
          $6_1 = HEAP32[264199];
          $6_1 = $6_1 << 13 ^ $6_1;
          $6_1 = $6_1 >>> 17 ^ $6_1;
          $6_1 = $6_1 << 5 ^ $6_1;
          HEAP32[264199] = $6_1;
          $3_1 = $10;
          HEAP32[$3_1 + 40 >> 2] = -1030792151;
          HEAP32[$3_1 + 44 >> 2] = 1070344437;
          HEAP32[$3_1 + 32 >> 2] = 1202590843;
          HEAP32[$3_1 + 36 >> 2] = 1068792545;
          HEAP32[$3_1 + 24 >> 2] = -343597384;
          HEAP32[$3_1 + 28 >> 2] = 1067366481;
          $2_1 = 20.0;
          if (!(HEAPF64[$14_1 >> 3] > +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
           break block27
          }
          break block34;
         }
         $6_1 = HEAP32[264199];
         $6_1 = $6_1 << 13 ^ $6_1;
         $6_1 = $6_1 >>> 17 ^ $6_1;
         $6_1 = $6_1 << 5 ^ $6_1;
         HEAP32[264199] = $6_1;
         $3_1 = $10;
         HEAP32[$3_1 + 40 >> 2] = -1717986918;
         HEAP32[$3_1 + 44 >> 2] = 1071225241;
         HEAP32[$3_1 + 32 >> 2] = -1030792151;
         HEAP32[$3_1 + 36 >> 2] = 1070344437;
         HEAP32[$3_1 + 24 >> 2] = 1202590843;
         HEAP32[$3_1 + 28 >> 2] = 1068792545;
         $8_1 = HEAPF64[$14_1 >> 3] > +($6_1 >>> 8 >>> 0) * 5.9604644775390625e-08 ? 34.0 : -4.0;
         HEAPF64[$1_1 + 360 >> 3] = $8_1;
        }
        if ($8_1 > 0.0) {
         $2_1 = $8_1;
         break block34;
        }
        if ($8_1 < 0.0) {
         $2_1 = $23_1 + $8_1;
         $2_1 = $2_1 != $2_1 ? 0.0 : $2_1;
         $8_1 = $2_1 < 0.0 ? $2_1 : 0.0;
         HEAPF64[$1_1 + 360 >> 3] = $8_1;
        }
        $2_1 = +($24_1 >>> 0);
        HEAP8[$1_1 + 511 | 0] = 0;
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
                      $7_1 = HEAPF64[(($51_1 >>> 0) % 5 << 3) + 1049096 >> 3] - $7_1;
                      if (!($7_1 < 26.0)) {
                       break block8
                      }
                      if (!($7_1 > 22.0)) {
                       break block8
                      }
                      $0_1 = HEAP32[264199];
                      $0_1 = $0_1 << 13 ^ $0_1;
                      $0_1 = $0_1 >>> 17 ^ $0_1;
                      $0_1 = $0_1 << 5 ^ $0_1;
                      HEAP32[264199] = $0_1;
                      HEAPF64[$1_1 + 360 >> 3] = $2_1 * .14 + .1 > +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08 ? 12.0 : -40.0;
                      break block8;
                     case 0:
                      if (HEAPU32[264198] % 7 | 0) {
                       break block8
                      }
                      if (!($7_1 > 8.0)) {
                       break block43
                      }
                      if (($21_1 & 255) == 17) {
                       break block44
                      }
                      break block43;
                     case 1:
                      $4_1 = $12_1 > 34.0 ? (HEAPU32[264198] % 9 | 0 ? 0 : 4) : 0;
                      break block8;
                     default:
                      $24_1 = $21_1 & 255;
                      if (!$50_1 & ($24_1 | 0) == 14) {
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
                    if (!($12_1 > 22.0)) {
                     break block8
                    }
                    if (HEAPU32[264198] % 3 | 0) {
                     break block8
                    }
                    $0_1 = HEAP32[264199];
                    $0_1 = $0_1 << 13 ^ $0_1;
                    $0_1 = $0_1 >>> 17 ^ $0_1;
                    $0_1 = $0_1 << 5 ^ $0_1;
                    HEAP32[264199] = $0_1;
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
                   HEAP32[$1_1 + 304 >> 2] = 0;
                   HEAP32[$1_1 + 308 >> 2] = 0;
                   if ($49) {
                    break block55
                   }
                   block58 : {
                    block57 : {
                     switch ($0_1 - 1 | 0) {
                     case 0:
                      if (!($7_1 > 14.0)) {
                       break block55
                      }
                      if ($7_1 < 34.0) {
                       break block58
                      }
                      break block55;
                     case 5:
                      break block57;
                     default:
                      break block55;
                     };
                    }
                    if (!($7_1 < 34.0)) {
                     break block55
                    }
                    if (!($12_1 > 18.0)) {
                     break block55
                    }
                    if (!($7_1 > 14.0)) {
                     break block55
                    }
                   }
                   $0_1 = HEAPU32[264198] % 5 | 0;
                   if (!($33_1 < 2.5)) {
                    break block55
                   }
                   if ($0_1) {
                    break block55
                   }
                   $0_1 = HEAP32[264199];
                   $0_1 = $0_1 << 13 ^ $0_1;
                   $0_1 = $0_1 >>> 17 ^ $0_1;
                   $0_1 = $0_1 << 5 ^ $0_1;
                   HEAP32[264199] = $0_1;
                   $3_1 = $10;
                   HEAP32[$3_1 + 40 >> 2] = -1717986918;
                   HEAP32[$3_1 + 44 >> 2] = 1070176665;
                   HEAP32[$3_1 + 32 >> 2] = 1889785610;
                   HEAP32[$3_1 + 36 >> 2] = 1068960317;
                   HEAP32[$3_1 + 24 >> 2] = -343597384;
                   HEAP32[$3_1 + 28 >> 2] = 1067366481;
                   if (!(HEAPF64[$14_1 >> 3] > +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
                    break block55
                   }
                   $4_1 = 4;
                   break block8;
                  }
                  $5_1 = $45 - 1 & 255;
                  if ($5_1 >>> 0 <= 3) {
                   $3_1 = HEAP32[($5_1 << 2) + 1053648 >> 2]
                  } else {
                   $3_1 = 0
                  }
                  block62 : {
                   if (!(($39 | 0) == 1 & HEAPF64[132166] >= 780.0)) {
                    $2_1 = +($38_1 >>> 0) * 5.0 + 26.0;
                    break block62;
                   }
                   block64 : {
                    if ($38_1 >>> 0 <= 2) {
                     if (($30_1 | 0) != 2) {
                      break block64
                     }
                     $2_1 = 92.0;
                     break block62;
                    }
                    if (!$30_1) {
                     break block64
                    }
                    $2_1 = 92.0;
                    break block62;
                   }
                   $2_1 = 58.0;
                  }
                  $4_1 = $3_1 | $2_1 > $37;
                  break block8;
                 }
                 $4_1 = $12_1 < 34.0 ? 2 : 0;
                 break block8;
                }
                if (HEAPU8[1057200] != 1) {
                 break block50
                }
                $0_1 = HEAP32[264198];
                $3_1 = $10;
                HEAP32[$3_1 + 24 >> 2] = 10;
                HEAP32[$3_1 + 28 >> 2] = 8;
                HEAP32[$3_1 + 16 >> 2] = 9;
                HEAP32[$3_1 + 20 >> 2] = 13;
                $5_1 = HEAP32[($3_1 + 16 | 0) + ($17 << 2) >> 2];
                if ($5_1) {
                 $4_1 = ($0_1 >>> 0) % ($5_1 >>> 0) | 0 ? 0 : 2;
                 break block8;
                }
                $82(1053036, 115, 1049216);
                wasm2js_trap();
               }
               if (($0_1 | 0) == 7 & ($22_1 & 255) != 2) {
                break block50
               }
               $11_1 = HEAPF64[$1_1 + 312 >> 3];
               break block67;
              }
              HEAP32[$1_1 + 304 >> 2] = 0;
              HEAP32[$1_1 + 308 >> 2] = 0;
              HEAPF64[$1_1 + 312 >> 3] = $11_1;
              break block67;
             }
             $0_1 = $53_1;
             if ($38_1 >>> 0 > $0_1 >>> 0) {
              break block68
             }
             HEAPF64[$1_1 + 312 >> 3] = $11_1;
             break block8;
            }
            $0_1 = HEAP32[264199];
            $0_1 = $0_1 << 13 ^ $0_1;
            $0_1 = $0_1 >>> 17 ^ $0_1;
            $0_1 = $0_1 << 5 ^ $0_1;
            HEAP32[264199] = $0_1;
            $3_1 = $10;
            HEAP32[$3_1 + 40 >> 2] = 858993459;
            HEAP32[$3_1 + 44 >> 2] = 1070805811;
            HEAP32[$3_1 + 32 >> 2] = 1202590843;
            HEAP32[$3_1 + 36 >> 2] = 1069841121;
            HEAP32[$3_1 + 24 >> 2] = -343597384;
            HEAP32[$3_1 + 28 >> 2] = 1068415057;
            $4_1 = 8;
            if (!(HEAPF64[$14_1 >> 3] > +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
             break block43
            }
            break block8;
           }
           $5_1 = $45;
           $4_1 = HEAPU32[264198] % 6 >>> 0 < 2 | (($0_1 | 0) == 4 ? (($5_1 | 0) == 1 ? 2130706432 : ($5_1 | 0) == 2 ? -2130706432 : 0) : 0);
           break block8;
          }
          block70 : {
           if (!($11_1 > 0.0)) {
            $21_1 = !$24_1 | ($21_1 - 15 & 255) >>> 0 < 2;
            break block70;
           }
           $21_1 = 1;
          }
          block98 : {
           block96 : {
            block71 : {
             if (!($35_1 <= 0.0)) {
              break block71
             }
             $4_1 = HEAP32[264199];
             $4_1 = $4_1 << 13 ^ $4_1;
             $4_1 = $4_1 >>> 17 ^ $4_1;
             $6_1 = $4_1 << 5 ^ $4_1;
             $4_1 = $6_1 << 13 ^ $6_1;
             $4_1 = $4_1 >>> 17 ^ $4_1;
             $3_1 = $4_1 << 5 ^ $4_1;
             $4_1 = $3_1 << 13 ^ $3_1;
             $4_1 = $4_1 >>> 17 ^ $4_1;
             $32 = $4_1 << 5 ^ $4_1;
             $4_1 = $32 << 13 ^ $32;
             $4_1 = $4_1 >>> 17 ^ $4_1;
             $4_1 = $4_1 << 5 ^ $4_1;
             HEAP32[264199] = $4_1;
             $11_1 = +($4_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
             $18_1 = +($3_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
             $3_1 = $6_1 >>> 8 | 0;
             block73 : {
              block75 : {
               block74 : {
                $12_1 = +($32 >>> 8 >>> 0) * 5.9604644775390625e-08;
                if (!($12_1 < .34)) {
                 $6_1 = 0;
                 if ($12_1 < .62) {
                  break block73
                 }
                 $12_1 = ($12_1 + -.62) / .38 * 5.0;
                 $6_1 = $12_1 >= 0.0;
                 if (!($12_1 < 4294967296.0 & $12_1 >= 0.0)) {
                  break block74
                 }
                 $22_1 = ~~$12_1 >>> 0;
                 break block75;
                }
                HEAP8[$10 + 20 | 0] = 1;
                HEAP8[$10 + 18 | 0] = 1;
                HEAP8[$10 + 16 | 0] = 1;
                HEAP8[$10 + 17 | 0] = 2;
                HEAP8[$10 + 19 | 0] = $18_1 > .5 ? 3 : 4;
                $6_1 = HEAPU8[$10 + 16 + ($30_1 >>> 0) % 5 | 0];
                break block73;
               }
               $22_1 = 0;
              }
              $6_1 = $12_1 > 255.0 ? 255 : $6_1 ? $22_1 : 0;
             }
             $12_1 = +($3_1 >>> 0);
             HEAP8[$1_1 + 501 | 0] = $6_1;
             HEAP8[$1_1 + 502 | 0] = $18_1 > .45;
             HEAP8[$10 + 8 | 0] = 0;
             HEAP8[$10 + 9 | 0] = 1;
             HEAP8[$10 + 10 | 0] = 1;
             HEAP8[$10 + 11 | 0] = 2;
             $17 = HEAPU8[$17 + ($10 + 8 | 0) | 0];
             $3_1 = $10;
             HEAP32[$3_1 + 40 >> 2] = 0;
             HEAP32[$3_1 + 44 >> 2] = 1074266112;
             HEAP32[$3_1 + 32 >> 2] = -1717986918;
             HEAP32[$3_1 + 36 >> 2] = 1073846681;
             HEAP32[$3_1 + 24 >> 2] = -1717986918;
             HEAP32[$3_1 + 28 >> 2] = 1073322393;
             $11_1 = $11_1 * HEAPF64[$14_1 >> 3];
             $6_1 = $11_1 >= 0.0;
             $12_1 = $12_1 * 5.9604644775390625e-08;
             HEAP8[$1_1 + 507 | 0] = $17 + ($11_1 > 255.0 ? 255 : $6_1 ? ($11_1 < 4294967296.0 & $11_1 >= 0.0 ? ~~$11_1 >>> 0 : 0) : 0);
             block79 : {
              block78 : {
               if (!(($21_1 ^ 1) & $31_1 >= 1.0e3)) {
                break block78
               }
               if (!($2_1 * .22 + .22 > $12_1)) {
                break block78
               }
               if (!$41($5_1)) {
                break block78
               }
               $22_1 = 7;
               break block79;
              }
              $22_1 = 8;
              if ($9_1 > 60.0) {
               break block79
              }
              block83 : {
               block82 : {
                if (!($9_1 > 17.0)) {
                 if (!($12_1 < .38)) {
                  break block82
                 }
                 $22_1 = 1;
                 break block79;
                }
                if (!($12_1 < .26)) {
                 break block83
                }
                $22_1 = 1;
                break block79;
               }
               $22_1 = 3;
               if ($12_1 < .56) {
                break block79
               }
               $22_1 = 5;
               if ($12_1 < .8) {
                break block79
               }
               $22_1 = $12_1 < .92 ? 6 : 2;
               break block79;
              }
              $22_1 = 2;
              if ($12_1 < .46) {
               break block79
              }
              $22_1 = 3;
              if ($12_1 < .6) {
               break block79
              }
              $22_1 = $27_1 > 400.0 ? ($12_1 < .68 ? 4 : 5) : 5;
             }
             HEAP32[$1_1 + 352 >> 2] = 0;
             HEAP32[$1_1 + 356 >> 2] = 0;
             HEAP8[$1_1 + 500 | 0] = $22_1;
             HEAP32[$1_1 + 304 >> 2] = 0;
             HEAP32[$1_1 + 308 >> 2] = 0;
             $11_1 = ($2_1 * -.2 + 1.35) * ($18_1 * 46.0) + 30.0;
             HEAPF64[$1_1 + 344 >> 3] = $11_1;
             $4_1 = $4_1 ^ $4_1 << 13;
             $4_1 = $4_1 >>> 17 ^ $4_1;
             $4_1 = $4_1 << 5 ^ $4_1;
             HEAP32[264199] = $4_1;
             block88 : {
              if (($22_1 | 0) == 7 | $21_1) {
               break block88
              }
              if (!($2_1 * .08 + .1 > +($4_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
               break block88
              }
              block94 : {
               block93 : {
                block92 : {
                 switch ($30_1 | 0) {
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
                  $22_1 = 3;
                  break block94;
                 case 2:
                  if (!($36_1 <= 0.0)) {
                   break block88
                  }
                  if (!($27_1 > 420.0)) {
                   break block88
                  }
                  if (!($9_1 > 7.0)) {
                   break block88
                  }
                  if (!($9_1 < 60.0)) {
                   break block88
                  }
                  $22_1 = 4;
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
               $22_1 = 6;
              }
              HEAP8[$1_1 + 500 | 0] = $22_1;
             }
             if ($21_1 | ($0_1 | 0) != 1) {
              break block71
             }
             block95 : {
              switch ($22_1 - 1 | 0) {
              case 2:
              case 6:
               $28_1 = $28_1 * .5;
               break;
              case 0:
              case 3:
               break block95;
              default:
               break block96;
              };
             }
             HEAPF64[$1_1 + 304 >> 3] = $28_1;
             HEAPF64[$1_1 + 344 >> 3] = $11_1 + $28_1;
             $17 = HEAP32[287424];
             if ($17 >>> 0 > 63) {
              break block96
             }
             $4_1 = Math_imul($17, 80);
             $3_1 = $4_1;
             HEAP32[$3_1 + 1149744 >> 2] = 0;
             HEAP32[$3_1 + 1149748 >> 2] = 0;
             HEAPF64[$3_1 + 1149736 >> 3] = $13_1;
             HEAPF64[$3_1 + 1149728 >> 3] = $16_1;
             HEAPF64[$3_1 + 1149720 >> 3] = $15_1;
             HEAP32[$3_1 + 1149712 >> 2] = $19_1;
             HEAP32[$3_1 + 1149708 >> 2] = $5_1;
             HEAP32[$3_1 + 1149704 >> 2] = 38;
             HEAP32[$3_1 + 1149752 >> 2] = 0;
             HEAP32[$3_1 + 1149756 >> 2] = 0;
             HEAP32[$3_1 + 1149760 >> 2] = 0;
             HEAP32[$3_1 + 1149764 >> 2] = 0;
             HEAPF64[$3_1 + 1149776 >> 3] = $22_1 >>> 0;
             HEAPF64[$3_1 + 1149768 >> 3] = $28_1;
             HEAP32[287424] = $17 + 1;
             $5_1 = HEAP32[264301] + 1 | 0;
             HEAP32[$3_1 + 1149716 >> 2] = $5_1;
             HEAP32[264301] = $5_1;
             break block96;
            }
            if (($0_1 | 0) == 1) {
             break block96
            }
            $5_1 = 0;
            break block98;
           }
           $4_1 = 1055256;
           $17 = 1;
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
                if (HEAPU8[$5_1 + 57 | 0] != ($19_1 | 0)) {
                 break block99
                }
                $11_1 = HEAPF64[$5_1 >> 3] - $15_1;
                $18_1 = $11_1 * $11_1;
                $11_1 = HEAPF64[$5_1 + 8 >> 3] - $16_1;
                $18_1 = $18_1 + $11_1 * $11_1;
                $11_1 = HEAPF64[$5_1 + 16 >> 3] - $13_1;
                if (Math_sqrt($18_1 + $11_1 * $11_1) < 34.0) {
                 break block100
                }
               }
               if (($4_1 | 0) == 1056792) {
                break block101
               }
               continue;
              }
              $17 = 0;
              if (($4_1 | 0) != 1056792) {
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
            if (($17 | $8_1 <= 0.0 ^ -1) & 1) {
             break block98
            }
           }
           $5_1 = HEAP32[264199];
           $5_1 = $5_1 << 13 ^ $5_1;
           $5_1 = $5_1 >>> 17 ^ $5_1;
           $5_1 = $5_1 << 5 ^ $5_1;
           HEAP32[264199] = $5_1;
           $8_1 = +($5_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
           $5_1 = 1;
           block104 : {
            if (($30_1 | 0) == 4) {
             $2_1 = $2_1 * .05 + .05;
             break block104;
            }
            $3_1 = $10;
            HEAP32[$3_1 + 40 >> 2] = 515396076;
            HEAP32[$3_1 + 44 >> 2] = 1068624773;
            HEAP32[$3_1 + 32 >> 2] = -343597384;
            HEAP32[$3_1 + 36 >> 2] = 1067366481;
            HEAP32[$3_1 + 24 >> 2] = -755914244;
            HEAP32[$3_1 + 28 >> 2] = 1065378381;
            $2_1 = HEAPF64[$14_1 >> 3];
           }
           if (!($2_1 > $8_1)) {
            break block98
           }
           HEAP32[$1_1 + 360 >> 2] = 0;
           HEAP32[$1_1 + 364 >> 2] = 1077411840;
          }
          block105 : {
           $4_1 = $5_1 ^ 1;
           if ($4_1 | (!($9_1 < 40.0) | (!($7_1 > 12.0) | ($24_1 | 0) != 4)) | $21_1) {
            break block105
           }
           $19_1 = HEAP32[264199];
           $19_1 = $19_1 << 13 ^ $19_1;
           $19_1 = $19_1 >>> 17 ^ $19_1;
           $19_1 = $19_1 << 5 ^ $19_1;
           HEAP32[264199] = $19_1;
           $3_1 = $10;
           HEAP32[$3_1 + 40 >> 2] = 515396076;
           HEAP32[$3_1 + 44 >> 2] = 1067576197;
           HEAP32[$3_1 + 32 >> 2] = -1133871366;
           HEAP32[$3_1 + 36 >> 2] = 1065915252;
           HEAP32[$3_1 + 24 >> 2] = -1133871366;
           HEAP32[$3_1 + 28 >> 2] = 1063818100;
           if (!(HEAPF64[$14_1 >> 3] > +($19_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
            break block105
           }
           HEAP32[$1_1 + 344 >> 2] = 0;
           HEAP32[$1_1 + 348 >> 2] = 1078198272;
           HEAP8[$1_1 + 500 | 0] = 1;
           HEAP32[$1_1 + 304 >> 2] = 0;
           HEAP32[$1_1 + 308 >> 2] = 0;
           $4_1 = $9_1 > 5.0 ? 2130706436 : 2130706433;
           break block8;
          }
          block106 : {
           $19_1 = $27_1 > 200.0;
           if (!$19_1) {
            break block106
           }
           if (!($9_1 < 60.0)) {
            break block106
           }
           if (!($9_1 > 7.0)) {
            break block106
           }
           if ($4_1 | ($24_1 | 0) != 7 | $21_1) {
            break block106
           }
           $17 = HEAP32[264199];
           $17 = $17 << 13 ^ $17;
           $17 = $17 >>> 17 ^ $17;
           $17 = $17 << 5 ^ $17;
           HEAP32[264199] = $17;
           $3_1 = $10;
           HEAP32[$3_1 + 40 >> 2] = 1202590843;
           HEAP32[$3_1 + 44 >> 2] = 1067743969;
           HEAP32[$3_1 + 32 >> 2] = -755914244;
           HEAP32[$3_1 + 36 >> 2] = 1066426957;
           HEAP32[$3_1 + 24 >> 2] = -755914244;
           HEAP32[$3_1 + 28 >> 2] = 1064329805;
           if (!(HEAPF64[$14_1 >> 3] > +($17 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
            break block106
           }
           HEAP32[$1_1 + 344 >> 2] = 0;
           HEAP32[$1_1 + 348 >> 2] = 1078198272;
           HEAP8[$1_1 + 500 | 0] = 1;
           HEAP32[$1_1 + 304 >> 2] = 0;
           HEAP32[$1_1 + 308 >> 2] = 0;
           $4_1 = 2130706436;
           break block8;
          }
          block107 : {
           if (!$19_1) {
            break block107
           }
           if ($4_1 | (!($9_1 < 3.8) | (!($7_1 > 50.0) | ($24_1 | 0) != 11)) | $21_1) {
            break block107
           }
           $4_1 = HEAP32[264199];
           $4_1 = $4_1 << 13 ^ $4_1;
           $4_1 = $4_1 >>> 17 ^ $4_1;
           $4_1 = $4_1 << 5 ^ $4_1;
           HEAP32[264199] = $4_1;
           $3_1 = $10;
           HEAP32[$3_1 + 40 >> 2] = -343597384;
           HEAP32[$3_1 + 44 >> 2] = 1067366481;
           HEAP32[$3_1 + 32 >> 2] = 1202590843;
           HEAP32[$3_1 + 36 >> 2] = 1065646817;
           HEAP32[$3_1 + 24 >> 2] = -1133871366;
           HEAP32[$3_1 + 28 >> 2] = 1063818100;
           if (!(HEAPF64[$14_1 >> 3] > +($4_1 >>> 8 >>> 0) * 5.9604644775390625e-08)) {
            break block107
           }
           $4_1 = ($39 | 0) == 1 ? 2134835204 : 2143354884;
           break block8;
          }
          $8_1 = ($39 | 0) == 1 ? 1.0 : -1.0;
          block122 : {
           if (!$21_1) {
            block109 : {
             $2_1 = HEAPF64[$1_1 + 304 >> 3];
             if (!($2_1 > 0.0)) {
              break block109
             }
             $2_1 = $2_1 - $23_1;
             HEAPF64[$1_1 + 304 >> 3] = $2_1;
             if (!($2_1 > 0.0)) {
              break block109
             }
             $4_1 = $9_1 > 26.0 ? 1694498816 : 0;
             break block8;
            }
            $4_1 = 0;
            $2_1 = 0.0;
            $7_1 = 0.0;
            block121 : {
             block120 : {
              block117 : {
               switch (($22_1 & 255) - 1 | 0) {
               case 0:
                if ($9_1 < 34.0) {
                 $3_1 = HEAPU32[264198] % 14 >>> 0 < 3
                } else {
                 $3_1 = 0
                }
                $4_1 = $3_1 & $5_1;
                $2_1 = 1.0;
                break block122;
               case 1:
                $7_1 = $8_1 * .7;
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
                $7_1 = $8_1;
                break block122;
               case 5:
                $7_1 = $30_1 ? $8_1 : 0.0;
                $2_1 = $30_1 ? -.4 : 1.0;
                if (!$5_1) {
                 break block122
                }
                $4_1 = HEAPU32[264198] % 40 | 0 ? 0 : 4;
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
              $4_1 = HEAPU32[264198] % 50 | 0 ? 0 : 4;
              break block122;
             }
             $4_1 = (HEAP32[264198] & 15) >>> 0 < 5 ? 2 : 0;
             break block122;
            }
            $4_1 = 2;
            if (($30_1 | 0) != 2) {
             break block122
            }
            HEAP32[$1_1 + 320 >> 2] = 0;
            HEAP32[$1_1 + 324 >> 2] = 1082351616;
            break block122;
           }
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
          $2_1 = $7_1 != $7_1 ? -1.0 : $7_1;
          $2_1 = Math_min($2_1 > -1.0 ? $2_1 : -1.0, 1.0) * 127.0;
          $5_1 = $2_1 >= -2147483648.0;
          $4_1 = $0_1 | (($2_1 == $2_1 ? ($2_1 > 2147483647.0 ? 2147483647 : $5_1 ? (Math_abs($2_1) < 2147483648.0 ? ~~$2_1 : -2147483648) : -2147483648) : 0) << 16 & 16711680 | $4_1);
          break block8;
         }
         $4_1 = $7_1 > 24.0 ? ($9_1 > 14.0 ? 1476395008 : 0) : 0;
         break block8;
        }
        block131 : {
         if (!(($44_1 | 0) == 1 & $12_1 > 14.0)) {
          if ($12_1 > 12.0) {
           break block131
          }
          $4_1 = 0;
          break block8;
         }
         $0_1 = HEAP32[264199];
         $0_1 = $0_1 << 13 ^ $0_1;
         $0_1 = $0_1 >>> 17 ^ $0_1;
         $0_1 = $0_1 << 5 ^ $0_1;
         HEAP32[264199] = $0_1;
         $3_1 = $10;
         HEAP32[$3_1 + 40 >> 2] = -343597384;
         HEAP32[$3_1 + 44 >> 2] = 1067366481;
         HEAP32[$3_1 + 32 >> 2] = 824633721;
         HEAP32[$3_1 + 36 >> 2] = 1066183688;
         HEAP32[$3_1 + 24 >> 2] = -1133871366;
         HEAP32[$3_1 + 28 >> 2] = 1064866676;
         $4_1 = HEAPF64[$14_1 >> 3] > +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08 ? 8 : 0;
         break block8;
        }
        $4_1 = 0;
        if ($44_1) {
         break block8
        }
        $0_1 = HEAP32[264199];
        $0_1 = $0_1 << 13 ^ $0_1;
        $0_1 = $0_1 >>> 17 ^ $0_1;
        $0_1 = $0_1 << 5 ^ $0_1;
        HEAP32[264199] = $0_1;
        $3_1 = $10;
        HEAP32[$3_1 + 40 >> 2] = -1717986918;
        HEAP32[$3_1 + 44 >> 2] = 1068079513;
        HEAP32[$3_1 + 32 >> 2] = 1202590843;
        HEAP32[$3_1 + 36 >> 2] = 1066695393;
        HEAP32[$3_1 + 24 >> 2] = 1202590843;
        HEAP32[$3_1 + 28 >> 2] = 1064598241;
        $4_1 = HEAPF64[$14_1 >> 3] > +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08 ? 8 : 0;
        break block8;
       }
       HEAPF64[$1_1 + 360 >> 3] = $2_1 - $23_1;
       $3_1 = $10;
       HEAP32[$3_1 + 24 >> 2] = 3;
       HEAP32[$3_1 + 28 >> 2] = 4;
       HEAP32[$3_1 + 16 >> 2] = 0;
       HEAP32[$3_1 + 20 >> 2] = 2;
       if (HEAPU32[($3_1 + 16 | 0) + ($17 << 2) >> 2] > $52_1 >>> 0) {
        $4_1 = 8;
        break block8;
       }
       HEAP32[$1_1 + 360 >> 2] = 0;
       HEAP32[$1_1 + 364 >> 2] = -1069088768;
       HEAP8[$1_1 + 511 | 0] = 0;
       $0_1 = HEAP32[264199];
       $0_1 = $0_1 << 13 ^ $0_1;
       $0_1 = $0_1 >>> 17 ^ $0_1;
       $0_1 = $0_1 << 5 ^ $0_1;
       $5_1 = $0_1 << 13 ^ $0_1;
       $5_1 = $5_1 >>> 17 ^ $5_1;
       $5_1 = $5_1 << 5 ^ $5_1;
       HEAP32[264199] = $5_1;
       HEAP32[$10 + 40 >> 2] = 171798692;
       HEAP32[$3_1 + 44 >> 2] = 1071686615;
       HEAP32[$3_1 + 32 >> 2] = 1546188227;
       HEAP32[$3_1 + 36 >> 2] = 1070973583;
       HEAP32[$3_1 + 24 >> 2] = -343597384;
       HEAP32[$3_1 + 28 >> 2] = 1069463633;
       HEAP32[$3_1 + 16 >> 2] = 0;
       HEAP32[$3_1 + 20 >> 2] = 0;
       $2_1 = +($0_1 >>> 8 >>> 0) * 5.9604644775390625e-08;
       if ($2_1 < HEAPF64[$14_1 >> 3]) {
        break block31
       }
       HEAP32[$3_1 + 40 >> 2] = -858993459;
       HEAP32[$3_1 + 44 >> 2] = 1072483532;
       HEAP32[$3_1 + 32 >> 2] = 2061584302;
       HEAP32[$3_1 + 36 >> 2] = 1072147988;
       HEAP32[$3_1 + 24 >> 2] = -1717986918;
       HEAP32[$3_1 + 28 >> 2] = 1071225241;
       $4_1 = HEAPF64[$14_1 >> 3] > $2_1 ? (+($5_1 >>> 8 >>> 0) * 5.9604644775390625e-08 < .5 ? -1048641532 : -1048510460) : 0;
       break block8;
      }
      $4_1 = 1;
     }
     HEAP32[$1_1 + 524 >> 2] = $4_1;
     $5_1 = 1;
     $1_1 = $20_1 & 1;
     $4_1 = $10;
     $20_1 = 0;
     if ($1_1) {
      continue
     }
     break;
    };
    break block133;
   }
   HEAP32[263813] = 0;
   HEAP32[263681] = 0;
  }
  $2_1 = HEAPF64[132151];
  if ($2_1 > 0.0) {
   HEAPF64[132151] = $2_1 - $23_1
  }
  $0_1 = HEAPU8[1054705];
  $4_1 = HEAPU8[1054689];
  $5_1 = HEAPU8[1054688];
  $9_1 = HEAPF64[131812];
  $7_1 = HEAPF64[131777];
  $8_1 = HEAPF64[131775];
  $1_1 = 3;
  $2_1 = HEAPF64[131776];
  block135 : {
   if ($2_1 > 4.0e4) {
    break block135
   }
   $1_1 = 2;
   if ($2_1 > 1500.0) {
    break block135
   }
   if ($2_1 - $7($8_1, $7_1) > 130.0) {
    break block135
   }
   $1_1 = $9($8_1, $7_1) & 255;
   $1_1 = ($1_1 | 0) == 2 ? 1 : ($1_1 | 0) == 1 ? 4 : 0;
  }
  block138 : {
   block137 : {
    block136 : {
     if (($0_1 & 255) == ($1_1 | 0)) {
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
    HEAP32[263624] = 0;
    HEAP32[263625] = 0;
    break block138;
   }
   HEAPF64[131812] = $23_1 + HEAPF64[131812];
   if (!($9_1 > 24.0) & ($0_1 & 255) != 9) {
    break block138
   }
   block145 : {
    block143 : {
     switch ($4_1 | 0) {
     default:
      $4_1 = ($1_1 | 0) != 4 ? 2 : 0;
      break block145;
     case 0:
      $4_1 = ($1_1 | 0) == 2;
      break block145;
     case 1:
      $4_1 = !$1_1;
      break block145;
     case 2:
      $4_1 = ($1_1 | 0) == 3;
      break block145;
     case 3:
      break block143;
     };
    }
    $4_1 = ($1_1 | 0) == 1;
   }
   HEAP32[263624] = 0;
   HEAP32[263625] = 0;
   HEAP8[1054705] = $1_1;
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
    if (HEAP32[264208] != 1) {
     break block146
    }
    $5_1 = HEAP32[287424];
    if ($5_1 >>> 0 > 63) {
     break block146
    }
    $0_1 = Math_imul($5_1, 80);
    HEAP32[$0_1 + 1149744 >> 2] = 0;
    HEAP32[$0_1 + 1149748 >> 2] = 0;
    HEAPF64[$0_1 + 1149736 >> 3] = $7_1;
    HEAPF64[$0_1 + 1149728 >> 3] = $2_1;
    HEAPF64[$0_1 + 1149720 >> 3] = $8_1;
    HEAP32[$0_1 + 1149712 >> 2] = 1;
    HEAP32[$0_1 + 1149704 >> 2] = 31;
    HEAP32[$0_1 + 1149708 >> 2] = 0;
    HEAP32[$0_1 + 1149752 >> 2] = 0;
    HEAP32[$0_1 + 1149756 >> 2] = 0;
    HEAP32[$0_1 + 1149760 >> 2] = 0;
    HEAP32[$0_1 + 1149764 >> 2] = 0;
    HEAPF64[$0_1 + 1149776 >> 3] = $4_1 >>> 0;
    HEAPF64[$0_1 + 1149768 >> 3] = $1_1 >>> 0;
    HEAP32[287424] = $5_1 + 1;
    $1_1 = HEAP32[264301] + 1 | 0;
    HEAP32[$0_1 + 1149716 >> 2] = $1_1;
    HEAP32[264301] = $1_1;
   }
   HEAP8[1054704] = $4_1;
  }
  $2_1 = HEAPF64[132152];
  if ($2_1 > 0.0) {
   HEAPF64[132152] = $2_1 - $23_1
  }
  $0_1 = HEAPU8[1055233];
  $4_1 = HEAPU8[1055217];
  $5_1 = HEAPU8[1055216];
  $9_1 = HEAPF64[131878];
  $7_1 = HEAPF64[131843];
  $8_1 = HEAPF64[131841];
  $1_1 = 3;
  $2_1 = HEAPF64[131842];
  block148 : {
   if ($2_1 > 4.0e4) {
    break block148
   }
   $1_1 = 2;
   if ($2_1 > 1500.0) {
    break block148
   }
   if ($2_1 - $7($8_1, $7_1) > 130.0) {
    break block148
   }
   $1_1 = $9($8_1, $7_1) & 255;
   $1_1 = ($1_1 | 0) == 2 ? 1 : ($1_1 | 0) == 1 ? 4 : 0;
  }
  block152 : {
   block149 : {
    if (($0_1 & 255) == ($1_1 | 0)) {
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
    HEAPF64[131878] = $23_1 + HEAPF64[131878];
    if (!($9_1 > 24.0) & ($0_1 & 255) != 9) {
     break block152
    }
    block158 : {
     block157 : {
      switch ($4_1 | 0) {
      case 3:
       $4_1 = ($1_1 | 0) == 1;
       break block158;
      case 2:
       $4_1 = ($1_1 | 0) == 3;
       break block158;
      case 1:
       $4_1 = !$1_1;
       break block158;
      case 0:
       $4_1 = ($1_1 | 0) == 2;
       break block158;
      default:
       break block157;
      };
     }
     $4_1 = ($1_1 | 0) != 4 ? 2 : 0;
    }
    HEAP32[263756] = 0;
    HEAP32[263757] = 0;
    HEAP8[1055233] = $1_1;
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
     if (HEAP32[264208] != 1) {
      break block159
     }
     $5_1 = HEAP32[287424];
     if ($5_1 >>> 0 > 63) {
      break block159
     }
     $0_1 = Math_imul($5_1, 80);
     HEAP32[$0_1 + 1149744 >> 2] = 0;
     HEAP32[$0_1 + 1149748 >> 2] = 0;
     HEAPF64[$0_1 + 1149736 >> 3] = $7_1;
     HEAPF64[$0_1 + 1149728 >> 3] = $2_1;
     HEAPF64[$0_1 + 1149720 >> 3] = $8_1;
     HEAP32[$0_1 + 1149712 >> 2] = 0;
     HEAP32[$0_1 + 1149704 >> 2] = 31;
     HEAP32[$0_1 + 1149708 >> 2] = 1;
     HEAP32[$0_1 + 1149752 >> 2] = 0;
     HEAP32[$0_1 + 1149756 >> 2] = 0;
     HEAP32[$0_1 + 1149760 >> 2] = 0;
     HEAP32[$0_1 + 1149764 >> 2] = 0;
     HEAPF64[$0_1 + 1149776 >> 3] = $4_1 >>> 0;
     HEAPF64[$0_1 + 1149768 >> 3] = $1_1 >>> 0;
     HEAP32[287424] = $5_1 + 1;
     $1_1 = HEAP32[264301] + 1 | 0;
     HEAP32[$0_1 + 1149716 >> 2] = $1_1;
     HEAP32[264301] = $1_1;
    }
    HEAP8[1055232] = $4_1;
    break block152;
   }
   HEAP32[263756] = 0;
   HEAP32[263757] = 0;
  }
  block160 : {
   if (HEAP32[264208] != 1) {
    break block160
   }
   if (HEAPU8[1057152]) {
    break block160
   }
   HEAPF64[132166] = $23_1 + HEAPF64[132166];
  }
  $2_1 = HEAPF64[131814];
  block161 : {
   if (!($2_1 > 0.0)) {
    break block161
   }
   block162 : {
    switch (HEAPU8[1054688] - 1 | 0) {
    case 0:
    case 10:
     break block162;
    default:
     break block161;
    };
   }
   HEAPF64[131814] = $2_1 - $23_1;
  }
  $2_1 = HEAPF64[131815];
  if ($2_1 > 0.0) {
   HEAPF64[131815] = $2_1 - $23_1
  }
  $2_1 = HEAPF64[131880];
  block164 : {
   if (!($2_1 > 0.0)) {
    break block164
   }
   block165 : {
    switch (HEAPU8[1055216] - 1 | 0) {
    case 0:
    case 10:
     break block165;
    default:
     break block164;
    };
   }
   HEAPF64[131880] = $2_1 - $23_1;
  }
  $2_1 = HEAPF64[131881];
  if ($2_1 > 0.0) {
   HEAPF64[131881] = $2_1 - $23_1
  }
  block167 : {
   if (HEAPU8[1057392] != 1) {
    break block167
   }
   block170 : {
    block169 : {
     $4_1 = HEAPU8[1057393];
     if ($4_1 >>> 0 <= 1) {
      $5_1 = 1 - $4_1 | 0;
      $20_1 = Math_imul($4_1, 528);
      $1_1 = $20_1 + 1054200 | 0;
      $0_1 = HEAP32[$20_1 + 1054724 >> 2];
      $7_1 = +($0_1 << 8 >> 24) / 127.0;
      $8_1 = $0_1 & 32 ? 1.0 : $0_1 & 64 ? -1.0 : 0.0;
      if ($8_1 != 0.0) {
       break block169
      }
      $8_1 = +($0_1 >> 24) / 127.0;
      break block170;
     }
     $1($4_1, 2, 1049312);
     wasm2js_trap();
    }
    if (!(Math_abs($7_1) < .5)) {
     break block170
    }
    $7_1 = 0.0;
   }
   $20_1 = HEAP32[$20_1 + 1054720 >> 2];
   $2_1 = HEAPF64[$1_1 + 112 >> 3];
   $2_1 = $2_1 != $2_1 ? 2.0 : $2_1;
   HEAPF64[$1_1 + 112 >> 3] = $2_1 > 2.0 ? $2_1 : 2.0;
   block172 : {
    block174 : {
     if ($5_1 >>> 0 < 2) {
      $24_1 = $20_1 ^ -1;
      $14_1 = Math_imul($5_1, 528);
      $3_1 = $14_1;
      HEAP32[$3_1 + 1054312 >> 2] = 0;
      HEAP32[$3_1 + 1054316 >> 2] = 1073741824;
      $2_1 = HEAPF64[132168] + 1.0;
      HEAPF64[132168] = $2_1;
      $9_1 = HEAPF64[132169];
      $20_1 = $9_1 <= $2_1;
      if (!($0_1 & 128)) {
       break block172
      }
      $13_1 = Math_sqrt($7_1 * $7_1 + $8_1 * $8_1);
      if (!($13_1 > .35)) {
       HEAP32[264346] = 0;
       HEAP32[264347] = 0;
       HEAP8[1057396] = 0;
       $20_1 = HEAPU8[1057395] == 1 & $2_1 > 9.0 | $2_1 >= $9_1;
       break block174;
      }
      $15_1 = $127($8_1, $7_1);
      block176 : {
       if (HEAPU8[1057397]) {
        $21_1 = HEAPU8[1057396];
        $18_1 = HEAPF64[132172];
        break block176;
       }
       HEAPF64[132172] = $15_1;
       $21_1 = 1;
       HEAP8[1057396] = 1;
       $18_1 = $15_1;
      }
      $16_1 = $15_1 - $18_1;
      $16_1 = $16_1 > 3.14159265 ? $16_1 + -6.2831853 : $16_1;
      $16_1 = Math_abs($16_1 < -3.14159265 ? $16_1 + 6.2831853 : $16_1);
      block177 : {
       if (($21_1 & 255) != 1) {
        break block177
       }
       if (!($16_1 > .35)) {
        break block177
       }
       $21_1 = 0;
       HEAP8[1057396] = 0;
      }
      HEAPF64[132171] = $8_1 / $13_1;
      HEAPF64[132170] = $7_1 / $13_1;
      if ($16_1 > .1) {
       HEAPF64[132172] = $15_1;
       $7_1 = 0.0;
      } else {
       $7_1 = HEAPF64[132173] + 1.0
      }
      HEAPF64[132173] = $7_1;
      if ($21_1 & 255) {
       break block174
      }
      HEAP8[1057395] = 1;
      $20_1 = $2_1 > 12.0 & $7_1 > 13.0 | $2_1 >= $9_1;
      break block174;
     }
     $1($5_1, 2, 1049328);
     wasm2js_trap();
    }
    HEAP8[1057397] = 1;
   }
   if (!(($0_1 & $24_1 & 30) != 0 & $2_1 > 5.0 | $20_1)) {
    break block167
   }
   HEAP8[1057392] = 0;
   $2_1 = HEAPF64[132171];
   $24_1 = $2_1 < -.45 ? 2 : 1;
   $0_1 = HEAPU8[1057394];
   $21_1 = $2_1 > .8;
   $13_1 = $21_1 ? .25 : 1.0;
   $15_1 = HEAPF64[132170];
   $20_1 = $14_1 + 1054200 | 0;
   $14_1 = HEAPF64[($5_1 << 3) + 1057208 >> 3] > 0.0 ? Math_imul($5_1, 24) + 1057224 | 0 : $20_1;
   $7_1 = HEAPF64[$14_1 >> 3] - HEAPF64[$1_1 >> 3];
   $8_1 = HEAPF64[$14_1 + 16 >> 3] - HEAPF64[$1_1 + 16 >> 3];
   $9_1 = Math_sqrt($7_1 * $7_1 + $8_1 * $8_1);
   block182 : {
    if ($9_1 > .5) {
     $8_1 = $8_1 / $9_1;
     $9_1 = $7_1 / $9_1;
     break block182;
    }
    $7_1 = HEAPF64[$1_1 + 48 >> 3];
    $8_1 = $120($7_1);
    $9_1 = $124($7_1);
   }
   $24_1 = $21_1 ? 2 : $24_1;
   $14_1 = ($0_1 | 0) == 1;
   $7_1 = $15_1 * $13_1;
   HEAP32[264206] = -1717986918;
   HEAP32[264207] = 1071225241;
   HEAP32[264202] = 0;
   HEAP32[264203] = 0;
   HEAP32[264200] = 0;
   HEAP32[264201] = 1070596096;
   block183 : {
    if ($2_1 < -.45) {
     break block183
    }
    if (!($2_1 < .8)) {
     break block183
    }
    if (!($7_1 < -.3)) {
     break block183
    }
    HEAPF64[$20_1 >> 3] = HEAPF64[$20_1 >> 3] - $8_1 * 1.3;
    HEAPF64[$20_1 + 16 >> 3] = $9_1 * 1.3 + HEAPF64[$20_1 + 16 >> 3];
   }
   $0_1 = $14_1 ? $24_1 : $0_1;
   $9_1 = $7_1 * $9_1;
   $7_1 = $7_1 * $8_1;
   $8_1 = Math_sqrt($2_1 * $2_1 + $9_1 * $9_1 + $7_1 * $7_1);
   block185 : {
    if (!($8_1 > 1.0e-09)) {
     $7_1 = 1.0;
     $8_1 = 0.0;
     $2_1 = 0.0;
     break block185;
    }
    $13_1 = 1.0 / $8_1;
    $7_1 = $7_1 * $13_1;
    $8_1 = $2_1 * $13_1;
    $2_1 = $9_1 * $13_1;
   }
   HEAPF64[$10 + 32 >> 3] = $7_1;
   HEAPF64[$10 + 24 >> 3] = $8_1;
   HEAPF64[$10 + 16 >> 3] = $2_1;
   $31($4_1, $5_1, 9, $0_1, $10 + 16 | 0);
   if (HEAPU8[$1_1 + 494 | 0] == 1) {
    HEAP8[$1_1 + 494 | 0] = 0
   }
   HEAP32[$1_1 + 376 >> 2] = 0;
   HEAP32[$1_1 + 380 >> 2] = 0;
   HEAP8[$1_1 + 513 | 0] = 0;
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
      switch (HEAPU8[$1_1 + 488 | 0] - 3 | 0) {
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
   HEAPF64[$1_1 + 72 >> 3] = $2_1;
  }
  $1_1 = HEAP32[264198] & 1;
  $9_1 = $23_1 * .016666666666666666;
  $43($1_1, $9_1, $23_1);
  $43($1_1 ^ 1, $9_1, $23_1);
  block222 : {
   block227 : {
    block192 : {
     $0_1 = HEAP32[287422];
     block191 : {
      if (!$0_1) {
       break block191
      }
      $1_1 = HEAPU32[264198] % ($0_1 >>> 0) | 0;
      if ($1_1 >>> 0 > 175) {
       break block192
      }
      $1_1 = Math_imul($1_1, 56);
      if (HEAPF32[$1_1 + 1139860 >> 2] > Math_fround(1.5)) {
       break block191
      }
      if (HEAPF32[$1_1 + 1139868 >> 2] > Math_fround(0.0)) {
       break block191
      }
      $54_1 = HEAPF32[$1_1 + 1139848 >> 2];
      $41_1 = HEAPF32[$1_1 + 1139836 >> 2];
      $8_1 = +$41_1;
      $2_1 = Math_abs($8_1);
      $42_1 = HEAPF32[$1_1 + 1139832 >> 2];
      $13_1 = +$42_1;
      $7_1 = Math_abs($13_1);
      $7_1 = $7_1 != $7_1 ? $2_1 : $7_1;
      $2_1 = $2_1 != $2_1 ? $7_1 : $2_1;
      block194 : {
       if (!(($2_1 < $7_1 ? $7_1 : $2_1) < 1150.0)) {
        $2_1 = $0(1154824, 65536, 256, 14.0e3, $13_1, $8_1);
        break block194;
       }
       $2_1 = $0(1416968, 921600, 960, 1200.0, $13_1, $8_1);
      }
      if ($2_1 > -.1) {
       break block191
      }
      $5_1 = $1_1 + 1139832 | 0;
      $43_1 = Math_fround(HEAPU32[264198]);
      $1_1 = -9856;
      while (1) {
       block196 : {
        block197 : {
         if ($1_1) {
          $48_1 = HEAPF32[$1_1 + 1149716 >> 2];
          if ($48_1 > Math_fround(1.5)) {
           break block196
          }
          $29_1 = HEAPF32[$1_1 + 1149724 >> 2];
          if ($29_1 <= Math_fround(0.0)) {
           break block196
          }
          if (!($29_1 > $43_1)) {
           break block197
          }
          break block196;
         }
         $1(176, 176, 1049264);
         wasm2js_trap();
        }
        $25_1 = Math_fround(HEAPF32[$1_1 + 1149692 >> 2] - $41_1);
        $26_1 = Math_fround($25_1 * $25_1);
        $25_1 = Math_fround(HEAPF32[$1_1 + 1149688 >> 2] - $42_1);
        $25_1 = Math_fround($26_1 + Math_fround($25_1 * $25_1));
        $26_1 = Math_fround(HEAPF32[$1_1 + 1149700 >> 2] - $41_1);
        $55_1 = Math_fround($26_1 * $26_1);
        $26_1 = Math_fround(HEAPF32[$1_1 + 1149696 >> 2] - $42_1);
        $26_1 = Math_fround($55_1 + Math_fround($26_1 * $26_1));
        $26_1 = $26_1 != $26_1 ? $25_1 : $26_1;
        $25_1 = $25_1 != $25_1 ? $26_1 : $25_1;
        $26_1 = Math_fround(Math_fround(Math_sqrt($25_1 > $26_1 ? $26_1 : $25_1)) - $54_1);
        $25_1 = $48_1 < Math_fround(.5) ? Math_fround(1.0) : Math_fround(14.0);
        $29_1 = Math_fround(Math_fround($43_1 - $29_1) * Math_fround(.07500000298023224));
        $29_1 = $29_1 != $29_1 ? $25_1 : $29_1;
        if (!($26_1 < ($25_1 > $29_1 ? $29_1 : $25_1))) {
         break block196
        }
        HEAPF32[$5_1 + 36 >> 2] = $43_1;
        break block191;
       }
       $1_1 = $1_1 + 56 | 0;
       $0_1 = $0_1 - 1 | 0;
       if ($0_1) {
        continue
       }
       break;
      };
     }
     $33_1 = $23_1 * .1;
     $4_1 = 0;
     while (1) {
      block198 : {
       $1_1 = $4_1 << 6;
       $24_1 = HEAPU8[$1_1 + 1055312 | 0];
       if (!$24_1) {
        break block198
       }
       block201 : {
        $1_1 = $1_1 + 1055256 | 0;
        $17 = HEAPU8[$1_1 + 57 | 0];
        $19_1 = 1 - $17 | 0;
        if ($19_1 >>> 0 <= 1) {
         HEAP32[$10 + 8 >> 2] = HEAPU16[$1_1 + 58 >> 1] | HEAPU16[$1_1 + 60 >> 1] << 16;
         HEAP16[$10 + 12 >> 1] = HEAPU16[$1_1 + 62 >> 1];
         $28_1 = 0.0;
         $7_1 = HEAPF64[$1_1 + 24 >> 3];
         $8_1 = HEAPF64[$1_1 + 32 >> 3];
         $2_1 = HEAPF64[$1_1 + 40 >> 3];
         $11_1 = $7_1 * $7_1 + $8_1 * $8_1 + $2_1 * $2_1;
         $27_1 = HEAPF64[$1_1 + 48 >> 3];
         $37 = 1.0;
         $31_1 = 0.0;
         $0_1 = Math_imul($19_1, 528);
         $12_1 = HEAPF64[$1_1 >> 3];
         $13_1 = HEAPF64[$0_1 + 1054200 >> 3] + 0.0 - $12_1;
         $34_1 = HEAPF64[$1_1 + 8 >> 3];
         $15_1 = HEAPF64[$0_1 + 1054208 >> 3] + 1.1 - $34_1;
         $35_1 = HEAPF64[$1_1 + 16 >> 3];
         $16_1 = HEAPF64[$0_1 + 1054216 >> 3] + 0.0 - $35_1;
         $18_1 = Math_sqrt($13_1 * $13_1 + $15_1 * $15_1 + $16_1 * $16_1);
         if ($18_1 > 1.0e-09) {
          $31_1 = 1.0 / $18_1;
          $37 = $16_1 * $31_1;
          $28_1 = $15_1 * $31_1;
          $31_1 = $13_1 * $31_1;
         }
         $0_1 = $0_1 + 1054200 | 0;
         $11_1 = Math_sqrt($11_1);
         if (!($27_1 > 90.0)) {
          break block201
         }
         if (HEAPU8[$0_1 + 488 | 0] == 10) {
          break block201
         }
         $13_1 = 1.0;
         $36_1 = 0.0;
         $15_1 = 0.0;
         $16_1 = 0.0;
         if ($11_1 > 1.0e-09) {
          $15_1 = 1.0 / $11_1;
          $13_1 = $2_1 * $15_1;
          $16_1 = $8_1 * $15_1;
          $15_1 = $7_1 * $15_1;
         }
         $7_1 = 0.0;
         $2_1 = $11_1;
         $8_1 = $15_1 + $33_1 * ($31_1 - $15_1);
         $15_1 = $16_1 + $33_1 * ($28_1 - $16_1);
         $13_1 = $13_1 + $33_1 * ($37 - $13_1);
         $16_1 = Math_sqrt($8_1 * $8_1 + $15_1 * $15_1 + $13_1 * $13_1);
         if ($16_1 > 1.0e-09) {
          $2_1 = 1.0 / $16_1;
          $7_1 = $15_1 * $2_1;
          $36_1 = $8_1 * $2_1;
          $2_1 = $11_1 * ($13_1 * $2_1);
         }
         $8_1 = $11_1 * $7_1;
         $7_1 = $11_1 * $36_1;
         break block201;
        }
        $1($19_1, 2, 1049168);
        wasm2js_trap();
       }
       $14_1 = $1_1 + 58 | 0;
       $15_1 = $12_1 + $9_1 * $7_1;
       $16_1 = $35_1 + $9_1 * $2_1;
       $13_1 = $7($15_1, $16_1);
       $12_1 = $34_1 + $9_1 * $8_1;
       $5_1 = $13_1 > $12_1;
       $13_1 = $5_1 ? $13_1 : $12_1;
       $27_1 = $27_1 - $23_1;
       block218 : {
        block217 : {
         block212 : {
          block204 : {
           if (!($9_1 * $11_1 + 1.7 > $18_1)) {
            break block204
           }
           if (!(HEAPF64[$0_1 + 112 >> 3] <= 0.0)) {
            break block204
           }
           block206 : {
            block205 : {
             $20_1 = HEAPU8[$0_1 + 488 | 0];
             switch ($20_1 - 14 | 0) {
             case 6:
              break block204;
             case 0:
              break block205;
             default:
              break block206;
             };
            }
            if (HEAPU8[$0_1 + 506 | 0]) {
             break block204
            }
            if (HEAPU8[$0_1 + 503 | 0]) {
             break block204
            }
            if (!(HEAPF64[$0_1 + 64 >> 3] > 4.0)) {
             break block204
            }
           }
           $11_1 = Math_sqrt($2_1 * $2_1 + ($8_1 * $8_1 + $7_1 * $7_1));
           block208 : {
            if (!($11_1 > 1.0e-09)) {
             $11_1 = 1.0;
             $12_1 = 0.0;
             $18_1 = 0.0;
             break block208;
            }
            $18_1 = 1.0 / $11_1;
            $11_1 = $2_1 * $18_1;
            $12_1 = $8_1 * $18_1;
            $18_1 = $7_1 * $18_1;
           }
           block210 : {
            block209 : {
             switch ($20_1 - 11 | 0) {
             case 3:
              $27($17, $19_1, 19.0);
              HEAP32[$0_1 + 272 >> 2] = 0;
              HEAP32[$0_1 + 276 >> 2] = 0;
              HEAPF64[$0_1 + 40 >> 3] = $11_1 * 9.0 + HEAPF64[$0_1 + 40 >> 3];
              HEAPF64[$0_1 + 32 >> 3] = $12_1 * 9.0 + HEAPF64[$0_1 + 32 >> 3];
              HEAPF64[$0_1 + 24 >> 3] = $18_1 * 9.0 + HEAPF64[$0_1 + 24 >> 3];
              if (!(HEAPF64[$0_1 + 80 >> 3] <= 0.0)) {
               break block212
              }
              $31($17, $19_1, 0, 3, 1048944);
              break block212;
             case 0:
              break block209;
             default:
              break block210;
             };
            }
            if (!(HEAPF64[$0_1 + 400 >> 3] <= 0.0)) {
             break block210
            }
            $20_1 = HEAPU8[$0_1 + 489 | 0];
            block213 : {
             $21_1 = HEAPF64[$0_1 + 256 >> 3] < 10.0;
             if ($21_1) {
              break block213
             }
             if (($20_1 & 255) == 4) {
              break block213
             }
             HEAPF64[$0_1 + 104 >> 3] = HEAPF64[$0_1 + 104 >> 3] + -30.0;
             $5_1 = HEAP32[287424];
             if ($5_1 >>> 0 > 63) {
              break block212
             }
             $0_1 = Math_imul($5_1, 80);
             HEAP32[$0_1 + 1149776 >> 2] = 0;
             HEAP32[$0_1 + 1149780 >> 2] = 1073741824;
             HEAP32[$0_1 + 1149768 >> 2] = 0;
             HEAP32[$0_1 + 1149772 >> 2] = 1071644672;
             HEAPF64[$0_1 + 1149760 >> 3] = $11_1;
             HEAPF64[$0_1 + 1149752 >> 3] = $12_1;
             HEAPF64[$0_1 + 1149744 >> 3] = $18_1;
             HEAPF64[$0_1 + 1149736 >> 3] = $16_1;
             HEAPF64[$0_1 + 1149728 >> 3] = $13_1;
             HEAPF64[$0_1 + 1149720 >> 3] = $15_1;
             HEAP32[$0_1 + 1149712 >> 2] = $19_1;
             HEAP32[$0_1 + 1149708 >> 2] = $17;
             HEAP32[$0_1 + 1149704 >> 2] = 16;
             HEAP32[287424] = $5_1 + 1;
             $5_1 = HEAP32[264301] + 1 | 0;
             HEAP32[$0_1 + 1149716 >> 2] = $5_1;
             HEAP32[264301] = $5_1;
             break block212;
            }
            $5_1 = HEAP32[287424];
            block214 : {
             if (($21_1 ^ 1 | ($20_1 & 255) == 4) != 1) {
              break block214
             }
             if ($5_1 >>> 0 > 63) {
              break block214
             }
             $0_1 = Math_imul($5_1, 80);
             HEAP32[$0_1 + 1149776 >> 2] = 0;
             HEAP32[$0_1 + 1149780 >> 2] = 0;
             HEAP32[$0_1 + 1149768 >> 2] = 0;
             HEAP32[$0_1 + 1149772 >> 2] = 1072693248;
             HEAPF64[$0_1 + 1149760 >> 3] = $11_1;
             HEAPF64[$0_1 + 1149752 >> 3] = $12_1;
             HEAPF64[$0_1 + 1149744 >> 3] = $18_1;
             HEAPF64[$0_1 + 1149736 >> 3] = $16_1;
             HEAPF64[$0_1 + 1149728 >> 3] = $13_1;
             HEAPF64[$0_1 + 1149720 >> 3] = $15_1;
             HEAP32[$0_1 + 1149712 >> 2] = $17;
             HEAP32[$0_1 + 1149708 >> 2] = $19_1;
             HEAP32[$0_1 + 1149704 >> 2] = 35;
             $5_1 = $5_1 + 1 | 0;
             HEAP32[287424] = $5_1;
             $20_1 = HEAP32[264301] + 1 | 0;
             HEAP32[$0_1 + 1149716 >> 2] = $20_1;
             HEAP32[264301] = $20_1;
            }
            HEAP8[$1_1 + 57 | 0] = $19_1;
            HEAP8[$1_1 + 56 | 0] = $24_1;
            HEAP32[$1_1 + 48 >> 2] = 0;
            HEAP32[$1_1 + 52 >> 2] = 1080213504;
            HEAPF64[$1_1 + 16 >> 3] = $16_1;
            HEAPF64[$1_1 + 8 >> 3] = $13_1;
            HEAPF64[$1_1 >> 3] = $15_1;
            $3_1 = HEAP32[$10 + 8 >> 2];
            HEAP16[$14_1 >> 1] = $3_1;
            HEAP16[$14_1 + 2 >> 1] = $3_1 >>> 16;
            HEAP16[$14_1 + 4 >> 1] = HEAPU16[$10 + 12 >> 1];
            HEAPF64[$1_1 + 40 >> 3] = $2_1 * -1.25;
            HEAPF64[$1_1 + 32 >> 3] = $8_1 * -1.25;
            HEAPF64[$1_1 + 24 >> 3] = $7_1 * -1.25;
            if ($5_1 >>> 0 > 63) {
             break block198
            }
            $1_1 = Math_imul($5_1, 80);
            HEAP32[$1_1 + 1149776 >> 2] = 0;
            HEAP32[$1_1 + 1149780 >> 2] = 1072693248;
            HEAP32[$1_1 + 1149768 >> 2] = 858993459;
            HEAP32[$1_1 + 1149772 >> 2] = 1070805811;
            HEAPF64[$1_1 + 1149760 >> 3] = $11_1;
            HEAPF64[$1_1 + 1149752 >> 3] = $12_1;
            HEAPF64[$1_1 + 1149744 >> 3] = $18_1;
            HEAPF64[$1_1 + 1149736 >> 3] = $16_1;
            HEAPF64[$1_1 + 1149728 >> 3] = $13_1;
            HEAPF64[$1_1 + 1149720 >> 3] = $15_1;
            HEAP32[$1_1 + 1149712 >> 2] = $17;
            HEAP32[$1_1 + 1149708 >> 2] = $19_1;
            HEAP32[$1_1 + 1149704 >> 2] = 17;
            HEAP32[287424] = $5_1 + 1;
            $0_1 = HEAP32[264301] + 1 | 0;
            HEAP32[$1_1 + 1149716 >> 2] = $0_1;
            HEAP32[264301] = $0_1;
            break block198;
           }
           HEAP32[$0_1 + 264 >> 2] = 0;
           HEAP32[$0_1 + 268 >> 2] = 0;
           $27($17, $19_1, 19.0);
           block215 : {
            block216 : {
             $5_1 = HEAPU8[$0_1 + 488 | 0];
             switch ($5_1 - 4 | 0) {
             case 0:
             case 9:
              break block215;
             default:
              break block216;
             };
            }
            if (($5_1 & 254) == 8) {
             break block215
            }
            if (HEAPU8[$0_1 + 489 | 0] == 1 & ($5_1 - 5 & 255) >>> 0 < 2) {
             break block215
            }
            HEAP8[$0_1 + 495 | 0] = 0;
            HEAP32[$0_1 + 72 >> 2] = 0;
            HEAP32[$0_1 + 76 >> 2] = -1074790400;
            HEAP32[$0_1 + 64 >> 2] = 0;
            HEAP32[$0_1 + 68 >> 2] = 0;
            HEAP8[$0_1 + 488 | 0] = 13;
            HEAP32[$0_1 + 248 >> 2] = 0;
            HEAP32[$0_1 + 252 >> 2] = 0;
            HEAP8[$0_1 + 490 | 0] = 0;
            HEAP32[$0_1 + 144 >> 2] = 0;
            HEAP32[$0_1 + 148 >> 2] = 1076494336;
            HEAP8[$0_1 + 502 | 0] = HEAPU8[$0_1 + 502 | 0] ^ 1;
           }
           HEAP32[$0_1 + 272 >> 2] = 0;
           HEAP32[$0_1 + 276 >> 2] = 0;
           HEAPF64[$0_1 + 40 >> 3] = $11_1 * 6.0;
           HEAPF64[$0_1 + 32 >> 3] = $12_1 * 6.0;
           HEAPF64[$0_1 + 24 >> 3] = $18_1 * 6.0;
           if (!(HEAPF64[$0_1 + 80 >> 3] <= 0.0)) {
            break block212
           }
           $31($17, $19_1, 0, 3, 1048944);
           break block212;
          }
          if ($27_1 <= 0.0 | $5_1) {
           break block212
          }
          HEAPF64[$10 + 32 >> 3] = $16_1;
          HEAPF64[$10 + 16 >> 3] = $15_1;
          HEAPF64[$10 + 24 >> 3] = $13_1;
          $21_1 = $13_1 > 4.0e4;
          if ($21_1 ^ $13_1 > 1500.0) {
           break block217
          }
          $20_1 = HEAP32[1275842];
          if (!$20_1) {
           break block217
          }
          $0_1 = 0;
          $5_1 = 1057472;
          while (1) {
           if (($0_1 | 0) == 192) {
            break block218
           }
           block219 : {
            if (HEAPU8[$0_1 + 1056852 | 0] != 1) {
             break block219
            }
            if ((!(HEAPF64[$5_1 >> 3] > 1.5) | 0) == ($21_1 | 0)) {
             break block219
            }
            if ($15($0_1, $10 + 16 | 0, .2)) {
             break block212
            }
           }
           $5_1 = $5_1 + 88 | 0;
           $0_1 = $0_1 + 1 | 0;
           if (($0_1 | 0) != ($20_1 | 0)) {
            continue
           }
           break;
          };
          break block217;
         }
         $11_1 = Math_sqrt($2_1 * $2_1 + ($8_1 * $8_1 + $7_1 * $7_1));
         block221 : {
          if (!($11_1 > 1.0e-09)) {
           $11_1 = 1.0;
           $12_1 = 0.0;
           $18_1 = 0.0;
           break block221;
          }
          $18_1 = 1.0 / $11_1;
          $11_1 = $2_1 * $18_1;
          $12_1 = $8_1 * $18_1;
          $18_1 = $7_1 * $18_1;
         }
         $20_1 = $9($15_1, $16_1);
         $24_1 = 0;
         $5_1 = HEAP32[287424];
         if ($5_1 >>> 0 > 63) {
          break block217
         }
         $0_1 = Math_imul($5_1, 80);
         HEAPF64[$0_1 + 1149776 >> 3] = ($20_1 & 255) >>> 0;
         HEAP32[$0_1 + 1149768 >> 2] = 0;
         HEAP32[$0_1 + 1149772 >> 2] = 1072693248;
         HEAPF64[$0_1 + 1149760 >> 3] = $11_1;
         HEAPF64[$0_1 + 1149752 >> 3] = $12_1;
         HEAPF64[$0_1 + 1149744 >> 3] = $18_1;
         HEAPF64[$0_1 + 1149736 >> 3] = $16_1;
         HEAPF64[$0_1 + 1149728 >> 3] = $13_1;
         HEAPF64[$0_1 + 1149720 >> 3] = $15_1;
         HEAP32[$0_1 + 1149712 >> 2] = $19_1;
         HEAP32[$0_1 + 1149708 >> 2] = $17;
         HEAP32[$0_1 + 1149704 >> 2] = 13;
         HEAP32[287424] = $5_1 + 1;
         $5_1 = HEAP32[264301] + 1 | 0;
         HEAP32[$0_1 + 1149716 >> 2] = $5_1;
         HEAP32[264301] = $5_1;
        }
        HEAP8[$1_1 + 57 | 0] = $17;
        HEAP8[$1_1 + 56 | 0] = $24_1;
        HEAPF64[$1_1 + 48 >> 3] = $27_1;
        HEAPF64[$1_1 + 40 >> 3] = $2_1;
        HEAPF64[$1_1 + 32 >> 3] = $8_1;
        HEAPF64[$1_1 + 24 >> 3] = $7_1;
        HEAPF64[$1_1 + 16 >> 3] = $16_1;
        HEAPF64[$1_1 + 8 >> 3] = $13_1;
        HEAPF64[$1_1 >> 3] = $15_1;
        $3_1 = HEAP32[$10 + 8 >> 2];
        HEAP16[$14_1 >> 1] = $3_1;
        HEAP16[$14_1 + 2 >> 1] = $3_1 >>> 16;
        HEAP16[$14_1 + 4 >> 1] = HEAPU16[$10 + 12 >> 1];
        break block198;
       }
       $1(192, 192, 1048968);
       wasm2js_trap();
      }
      $4_1 = $4_1 + 1 | 0;
      if (($4_1 | 0) != 24) {
       continue
      }
      break;
     };
     $0_1 = HEAPU8[1055216];
     $1_1 = HEAPU8[1054688];
     if (HEAPU8[1057200] != 1) {
      break block222
     }
     $7_1 = $23_1 + HEAPF64[132167];
     HEAPF64[132167] = $7_1;
     $5_1 = HEAP32[264199];
     $5_1 = $5_1 << 13 ^ $5_1;
     $5_1 = $5_1 >>> 17 ^ $5_1;
     $5_1 = $5_1 << 5 ^ $5_1;
     HEAP32[264199] = $5_1;
     $2_1 = HEAPF64[132149] + (+($5_1 >>> 8 >>> 0) * 5.9604644775390625e-08 + -.5) * .03;
     HEAPF64[132149] = $2_1;
     if (!(($1_1 & 255) == 9 & ($0_1 & 255) == 9)) {
      HEAP8[1057200] = 0;
      break block222;
     }
     if (!($7_1 > 150.0)) {
      $0_1 = 9;
      $1_1 = 9;
      if (!(Math_abs($2_1) >= 1.0)) {
       break block222
      }
     }
     HEAP8[1057200] = 0;
     $5_1 = $2_1 > 0.0;
     $4_1 = !$5_1;
     $1_1 = Math_imul($4_1, 528);
     $0_1 = HEAP32[$1_1 + 1054352 >> 2];
     $3_1 = HEAP32[$1_1 + 1054356 >> 2];
     HEAP32[$10 + 16 >> 2] = $0_1;
     HEAP32[$10 + 20 >> 2] = $3_1;
     $6_1 = HEAP32[$1_1 + 1054364 >> 2];
     $3_1 = $10;
     HEAP32[$3_1 + 24 >> 2] = HEAP32[$1_1 + 1054360 >> 2];
     HEAP32[$3_1 + 28 >> 2] = $6_1;
     $3_1 = HEAP32[$1_1 + 1054372 >> 2];
     HEAP32[$10 + 32 >> 2] = HEAP32[$1_1 + 1054368 >> 2];
     HEAP32[$10 + 36 >> 2] = $3_1;
     $0_1 = $1_1 + 1054200 | 0;
     if (HEAPF64[$1_1 + 1054208 >> 3] - $7(HEAPF64[$1_1 + 1054200 >> 3], HEAPF64[$1_1 + 1054216 >> 3]) > 4.0) {
      HEAP8[$0_1 + 508 | 0] = 1
     }
     HEAP8[$0_1 + 495 | 0] = 0;
     HEAP32[$0_1 + 72 >> 2] = 0;
     HEAP32[$0_1 + 76 >> 2] = -1074790400;
     HEAP32[$0_1 + 64 >> 2] = 0;
     HEAP32[$0_1 + 68 >> 2] = 0;
     HEAP8[$0_1 + 488 | 0] = 1;
     HEAP32[$0_1 + 248 >> 2] = 0;
     HEAP32[$0_1 + 252 >> 2] = 0;
     $1_1 = Math_imul($5_1, 528);
     $2_1 = HEAPF64[$1_1 + 1054200 >> 3];
     $7_1 = HEAPF64[$1_1 + 1054208 >> 3];
     $8_1 = HEAPF64[$1_1 + 1054216 >> 3];
     $27($4_1, $5_1, 170.0);
     $0_1 = HEAP32[287424];
     if ($0_1 >>> 0 >= 64) {
      break block227
     }
     $1_1 = Math_imul($0_1, 80);
     HEAPF64[$1_1 + 1149736 >> 3] = $8_1 + 0.0;
     HEAPF64[$1_1 + 1149728 >> 3] = $7_1 + 1.2;
     HEAPF64[$1_1 + 1149720 >> 3] = $2_1 + 0.0;
     HEAP32[$1_1 + 1149712 >> 2] = $5_1;
     HEAP32[$1_1 + 1149708 >> 2] = $4_1;
     HEAP32[$1_1 + 1149704 >> 2] = 3;
     $6_1 = HEAP32[$10 + 20 >> 2];
     HEAP32[$1_1 + 1149744 >> 2] = HEAP32[$10 + 16 >> 2];
     HEAP32[$1_1 + 1149748 >> 2] = $6_1;
     $3_1 = HEAP32[$10 + 28 >> 2];
     HEAP32[$1_1 + 1149752 >> 2] = HEAP32[$10 + 24 >> 2];
     HEAP32[$1_1 + 1149756 >> 2] = $3_1;
     $6_1 = HEAP32[$10 + 36 >> 2];
     HEAP32[$1_1 + 1149760 >> 2] = HEAP32[$10 + 32 >> 2];
     HEAP32[$1_1 + 1149764 >> 2] = $6_1;
     HEAP32[$1_1 + 1149776 >> 2] = 0;
     HEAP32[$1_1 + 1149780 >> 2] = 0;
     HEAP32[$1_1 + 1149768 >> 2] = 0;
     HEAP32[$1_1 + 1149772 >> 2] = 1074266112;
     HEAP32[287424] = $0_1 + 1;
     $0_1 = HEAP32[264301] + 1 | 0;
     HEAP32[$1_1 + 1149716 >> 2] = $0_1;
     HEAP32[264301] = $0_1;
     break block227;
    }
    $1($1_1, 176, 1049248);
    wasm2js_trap();
   }
   HEAP32[264204] = 1202590843;
   HEAP32[264205] = 1067743969;
   HEAP32[264202] = 0;
   HEAP32[264203] = 1077018624;
   HEAP32[264206] = 1889785610;
   HEAP32[264207] = 1070008893;
   HEAP32[264200] = 1202590843;
   HEAP32[264201] = 1067743969;
   $31($4_1, $5_1, 0, 3, $10 + 16 | 0);
   $0_1 = HEAPU8[1055216];
   $1_1 = HEAPU8[1054688];
  }
  $9_1 = HEAPF64[131841];
  $13_1 = HEAPF64[131775];
  $2_1 = $9_1 - $13_1;
  $7_1 = HEAPF64[131842] - HEAPF64[131776];
  $8_1 = $2_1 * $2_1 + $7_1 * $7_1;
  $15_1 = HEAPF64[131843];
  $16_1 = HEAPF64[131777];
  $7_1 = $15_1 - $16_1;
  $8_1 = Math_sqrt($8_1 + $7_1 * $7_1);
  block228 : {
   if (!($8_1 < 1.25)) {
    break block228
   }
   if (($1_1 & 255) == 17) {
    break block228
   }
   if (($0_1 & 255) == 17) {
    break block228
   }
   if (($1_1 & 255) == 14) {
    break block228
   }
   if (($0_1 & 255) == 14) {
    break block228
   }
   if (HEAPU8[1057152]) {
    break block228
   }
   block230 : {
    if (!($8_1 > .05)) {
     $7_1 = 0.0;
     $2_1 = 1.0;
     break block230;
    }
    $11_1 = 1.0 / $8_1;
    $7_1 = $7_1 * $11_1;
    $2_1 = $2_1 * $11_1;
   }
   $8_1 = (1.25 - $8_1) * .5;
   $7_1 = $8_1 * $7_1;
   HEAPF64[131843] = $15_1 + $7_1;
   $2_1 = $8_1 * $2_1;
   HEAPF64[131841] = $9_1 + $2_1;
   HEAPF64[131777] = $16_1 - $7_1;
   HEAPF64[131775] = $13_1 - $2_1;
  }
  HEAP32[263680] = HEAP32[263681];
  HEAP32[263812] = HEAP32[263813];
  block232 : {
   block231 : {
    if (HEAP32[264208] != 2) {
     break block231
    }
    $1_1 = HEAP32[264212];
    if (($1_1 | 0) < 0) {
     break block231
    }
    $0_1 = 1 - $1_1 | 0;
    if ($0_1 >>> 0 > 1) {
     break block232
    }
    $0_1 = Math_imul($0_1, 528);
    if (HEAPU8[$0_1 + 1054688 | 0] != 20) {
     break block231
    }
    if (!(HEAPF64[($0_1 + 1054200 | 0) + 64 >> 3] > 50.0)) {
     break block231
    }
    $1_1 = Math_imul($1_1, 528);
    if (HEAPU8[$1_1 + 1054688 | 0] != 1) {
     break block231
    }
    $1_1 = $1_1 + 1054200 | 0;
    HEAP8[$1_1 + 495 | 0] = 0;
    HEAP32[$1_1 + 72 >> 2] = 0;
    HEAP32[$1_1 + 76 >> 2] = -1074790400;
    HEAP32[$1_1 + 64 >> 2] = 0;
    HEAP32[$1_1 + 68 >> 2] = 0;
    HEAP8[$1_1 + 488 | 0] = 21;
    HEAP32[$1_1 + 248 >> 2] = 0;
    HEAP32[$1_1 + 252 >> 2] = 0;
   }
   $11();
   global$0 = $10 + 48 | 0;
   return;
  }
  $1($0_1, 2, 1049048);
  wasm2js_trap();
 }
 
 function $75() {
  return 5939480;
 }
 
 function $76() {
  return 5941528;
 }
 
 function $77($0_1, $1_1) {
  $0_1 = +$0_1;
  $1_1 = +$1_1;
  return $9($0_1, $1_1) & 255;
 }
 
 function $78($0_1, $1_1) {
  if ($0_1) {
   $79($0_1, $1_1);
   wasm2js_trap();
  }
  $82(1052800, 35, 1052820);
  wasm2js_trap();
 }
 
 function $79($0_1, $1_1) {
  HEAP8[6208240] = 1;
  wasm2js_trap();
 }
 
 function $82($0_1, $1_1, $2_1) {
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
   $90($1_1, 1053120, HEAPU8[HEAP32[$0_1 + 8 >> 2] + 8 | 0]);
   wasm2js_trap();
  }
  HEAP32[$1_1 >> 2] = -1;
  HEAP32[$1_1 + 12 >> 2] = $0_1;
  $90($1_1, 1053148, HEAPU8[HEAP32[$0_1 + 8 >> 2] + 8 | 0]);
  wasm2js_trap();
 }
 
 function $83($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0;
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
       $10 = $7_1 + $8_1 | 0;
       $6_1 = $10 & 3;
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
        $2_1 = ($10 & 2147483644) + $3_1 | 0;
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
       $6_1 = $10 >>> 2 | 0;
       $4_1 = $0_1 + $5_1 | 0;
       while (1) {
        $5_1 = $3_1;
        if (!$6_1) {
         break block6
        }
        $10 = $6_1 >>> 0 >= 192 ? 192 : $6_1;
        $12_1 = $10 & 3;
        $13_1 = $10 << 2;
        $0_1 = $13_1 & 1008;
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
        $6_1 = $6_1 - $10 | 0;
        $3_1 = $5_1 + $13_1 | 0;
        $4_1 = $4_1 + (Math_imul(($2_1 >>> 8 & 16711935) + ($2_1 & 16711935) | 0, 65537) >>> 16 | 0) | 0;
        if (!$12_1) {
         continue
        }
        break;
       };
       $2_1 = (($10 & 252) << 2) + $5_1 | 0;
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
 
 function $85($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10 = 0, $11_1 = 0;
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
   $10 = HEAP32[$1_1 + 12 >> 2];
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
        if (!(FUNCTION_TABLE[$10 | 0]($0_1, $5_1, $4_1) | 0)) {
         $2_1 = $4_1 + $5_1 | 0;
         break block8;
        }
        $5_1 = 1;
        break block2;
       }
       $4_1 = $2_1 + 3 | 0;
       $2_1 = HEAPU8[$2_1 + 1 | 0] | HEAPU8[$2_1 + 2 | 0] << 8;
       if (!(FUNCTION_TABLE[$10 | 0]($0_1, $4_1, $2_1) | 0)) {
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
 
 function $86($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $9_1 = global$0 - 16 | 0;
  global$0 = $9_1;
  $3_1 = 10;
  $10 = HEAP32[$0_1 >> 2];
  $2_1 = $10;
  if ($2_1 >>> 0 >= 1e3) {
   while (1) {
    $0_1 = $2_1;
    $2_1 = ($2_1 >>> 0) / 1e4 | 0;
    $5_1 = $3_1 + ($9_1 + 6 | 0) | 0;
    $6_1 = $5_1 - 4 | 0;
    $7_1 = $0_1 - Math_imul($2_1, 1e4) | 0;
    $4_1 = (($7_1 & 65535) >>> 0) / 100 | 0;
    $8_1 = $4_1 << 1;
    $8_1 = HEAPU8[$8_1 + 1052836 | 0] | HEAPU8[$8_1 + 1052837 | 0] << 8;
    HEAP8[$6_1 | 0] = $8_1;
    HEAP8[$6_1 + 1 | 0] = $8_1 >>> 8;
    $6_1 = $5_1 - 2 | 0;
    $4_1 = ($7_1 - Math_imul($4_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1052836 | 0] | HEAPU8[$4_1 + 1052837 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1052836 | 0] | HEAPU8[$2_1 + 1052837 | 0] << 8;
   HEAP8[$4_1 | 0] = $2_1;
   HEAP8[$4_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!(!$0_1 & ($10 | 0) != 0)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($9_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1052837 | 0];
  }
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  $2_1 = $0_1 & 2097152;
  $10 = $2_1 ? 43 : -1;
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
      $13_1 = HEAP32[$1_1 + 8 >> 2];
      HEAP32[$1_1 + 8 >> 2] = $13_1 & -1612709888 | 536870960;
      $0_1 = 1;
      $2_1 = HEAP32[$1_1 >> 2];
      $5_1 = HEAP32[$1_1 + 4 >> 2];
      if ($87($2_1, $5_1, $10, $8_1)) {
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
     if ($87($2_1, $5_1, $10, $8_1)) {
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
    HEAP32[$1_1 + 8 >> 2] = $13_1;
    HEAP32[$1_1 + 12 >> 2] = $6_1;
    $0_1 = 0;
    break block11;
   }
   $0_1 = 1;
   $3_1 = HEAP32[$1_1 >> 2];
   $2_1 = HEAP32[$1_1 + 4 >> 2];
   if ($87($3_1, $2_1, $10, $8_1)) {
    break block11
   }
   $0_1 = FUNCTION_TABLE[HEAP32[$2_1 + 12 >> 2]]($3_1, $12_1, $11_1) | 0;
  }
  global$0 = $9_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $87($0_1, $1_1, $2_1, $3_1) {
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
 
 function $88($0_1, $1_1) {
  $82($0_1, 93, $1_1);
  wasm2js_trap();
 }
 
 function $90($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  $3_1 = HEAP32[1551946];
  HEAP32[1551946] = $3_1 + 1;
  block4 : {
   block3 : {
    block : {
     if (($3_1 | 0) < 0) {
      break block
     }
     block2 : {
      if (!HEAPU8[6207776]) {
       HEAP8[6207776] = 1;
       HEAP32[1551943] = HEAP32[1551943] + 1;
       $3_1 = HEAP32[1551945];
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
       HEAP32[$0_1 >> 2] = 1053336;
       HEAP32[$0_1 + 8 >> 2] = $0_1;
       HEAP32[$0_1 + 12 >> 2] = 2;
       $82(1048629, $0_1 + 8 | 0, 1053364);
       wasm2js_trap();
      }
      FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($4_1 + 8 | 0, $0_1);
      wasm2js_trap();
     }
     HEAP32[1551945] = $1_1 - 1;
     if (($1_1 | 0) <= 0) {
      break block3
     }
     HEAP8[6207776] = 0;
     if ($2_1) {
      break block4
     }
    }
    wasm2js_trap();
   }
   $82(1053412, 77, 1053452);
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $92($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  block26 : {
   block2 : {
    if ($0_1 >>> 0 <= 244) {
     block8 : {
      block12 : {
       block3 : {
        $3_1 = HEAP32[1552049];
        $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
        $1_1 = $5_1 >>> 3 | 0;
        $0_1 = $3_1 >>> $1_1 | 0;
        if (!($0_1 & 3)) {
         if (HEAPU32[1552051] >= $5_1 >>> 0) {
          break block2
         }
         if ($0_1) {
          break block3
         }
         $0_1 = HEAP32[1552050];
         if (!$0_1) {
          break block2
         }
         $2_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 6207788 >> 2];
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
           $2_1 = (HEAP32[$3_1 + 28 >> 2] << 2) + 6207788 | 0;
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
        $5_1 = $0_1 + 6207932 | 0;
        $1_1 = HEAP32[$0_1 + 6207940 >> 2];
        $2_1 = HEAP32[$1_1 + 8 >> 2];
        block15 : {
         if (($5_1 | 0) != ($2_1 | 0)) {
          HEAP32[$2_1 + 12 >> 2] = $5_1;
          HEAP32[$5_1 + 8 >> 2] = $2_1;
          break block15;
         }
         (wasm2js_i32$0 = 6208196, wasm2js_i32$1 = __wasm_rotl_i32($4_1) & $3_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
       $2_1 = $1_1 + 6207932 | 0;
       $0_1 = HEAP32[$1_1 + 6207940 >> 2];
       $4_1 = HEAP32[$0_1 + 8 >> 2];
       block17 : {
        if (($2_1 | 0) != ($4_1 | 0)) {
         HEAP32[$4_1 + 12 >> 2] = $2_1;
         HEAP32[$2_1 + 8 >> 2] = $4_1;
         break block17;
        }
        (wasm2js_i32$0 = 6208196, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $3_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
       }
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $3_1 = $0_1 + $5_1 | 0;
       $5_1 = $1_1 - $5_1 | 0;
       HEAP32[$3_1 + 4 >> 2] = $5_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $5_1;
       $2_1 = HEAP32[1552051];
       if ($2_1) {
        $1_1 = HEAP32[1552053];
        $4_1 = HEAP32[1552049];
        $6_1 = 1 << ($2_1 >>> 3);
        block20 : {
         if (!($4_1 & $6_1)) {
          HEAP32[1552049] = $4_1 | $6_1;
          $2_1 = ($2_1 & -8) + 6207932 | 0;
          $4_1 = $2_1;
          break block20;
         }
         $2_1 = $2_1 & -8;
         $4_1 = $2_1 + 6207932 | 0;
         $2_1 = HEAP32[$2_1 + 6207940 >> 2];
        }
        HEAP32[$4_1 + 8 >> 2] = $1_1;
        HEAP32[$2_1 + 12 >> 2] = $1_1;
        HEAP32[$1_1 + 12 >> 2] = $4_1;
        HEAP32[$1_1 + 8 >> 2] = $2_1;
       }
       HEAP32[1552053] = $3_1;
       HEAP32[1552051] = $5_1;
       return $0_1 + 8 | 0;
      }
      (wasm2js_i32$0 = 6208200, wasm2js_i32$1 = HEAP32[1552050] & __wasm_rotl_i32(HEAP32[$3_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block25 : {
      block22 : {
       if ($1_1 >>> 0 >= 16) {
        HEAP32[$3_1 + 4 >> 2] = $5_1 | 3;
        $2_1 = $3_1 + $5_1 | 0;
        HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
        HEAP32[$1_1 + $2_1 >> 2] = $1_1;
        $4_1 = HEAP32[1552051];
        if (!$4_1) {
         break block22
        }
        $0_1 = HEAP32[1552053];
        $6_1 = HEAP32[1552049];
        $7_1 = 1 << ($4_1 >>> 3);
        block24 : {
         if (!($6_1 & $7_1)) {
          HEAP32[1552049] = $6_1 | $7_1;
          $4_1 = ($4_1 & -8) + 6207932 | 0;
          $6_1 = $4_1;
          break block24;
         }
         $4_1 = $4_1 & -8;
         $6_1 = $4_1 + 6207932 | 0;
         $4_1 = HEAP32[$4_1 + 6207940 >> 2];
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
      HEAP32[1552053] = $2_1;
      HEAP32[1552051] = $1_1;
     }
     $0_1 = $3_1 + 8 | 0;
     if (!$0_1) {
      break block2
     }
     break block26;
    }
    $1_1 = $0_1 + 11 | 0;
    $5_1 = $1_1 & -8;
    $8_1 = HEAP32[1552050];
    if (!$8_1) {
     break block2
    }
    $7_1 = 31;
    if ($0_1 >>> 0 < 16777205) {
     $0_1 = Math_clz32($1_1 >>> 8 | 0);
     $7_1 = (($5_1 >>> 38 - $0_1 & 1) - ($0_1 << 1) | 0) + 62 | 0;
    }
    $1_1 = 0 - $5_1 | 0;
    $3_1 = HEAP32[($7_1 << 2) + 6207788 >> 2];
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
       $0_1 = HEAP32[(__wasm_ctz_i32($0_1) << 2) + 6207788 >> 2];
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
    $0_1 = HEAP32[1552051];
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
      $3_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 6207788 | 0;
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
     (wasm2js_i32$0 = 6208200, wasm2js_i32$1 = HEAP32[1552050] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
        $0_1 = HEAP32[1552049];
        $4_1 = 1 << ($1_1 >>> 3);
        block50 : {
         if (!($0_1 & $4_1)) {
          HEAP32[1552049] = $0_1 | $4_1;
          $0_1 = ($1_1 & 248) + 6207932 | 0;
          $1_1 = $0_1;
          break block50;
         }
         $0_1 = $1_1 & 248;
         $1_1 = $0_1 + 6207932 | 0;
         $0_1 = HEAP32[$0_1 + 6207940 >> 2];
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
     $4_1 = ($0_1 << 2) + 6207788 | 0;
     $6_1 = 1 << $0_1;
     if (!($6_1 & HEAP32[1552050])) {
      HEAP32[$4_1 >> 2] = $3_1;
      HEAP32[$3_1 + 24 >> 2] = $4_1;
      HEAP32[$3_1 + 12 >> 2] = $3_1;
      HEAP32[$3_1 + 8 >> 2] = $3_1;
      HEAP32[1552050] = $6_1 | HEAP32[1552050];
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
        $0_1 = HEAP32[1552051];
        if ($0_1 >>> 0 < $5_1 >>> 0) {
         $0_1 = HEAP32[1552052];
         if ($0_1 >>> 0 <= $5_1 >>> 0) {
          $0_1 = 0;
          $2_1 = HEAPU8[6207768];
          HEAP8[6207768] = 1;
          $3_1 = 6208256;
          block59 : {
           block58 : {
            $4_1 = $5_1 + 65583 | 0;
            $1_1 = $4_1 & -65536;
            if ($1_1 >>> 0 > 17664) {
             break block58
            }
            if ($2_1 & 255) {
             break block58
            }
            $6_1 = 17664;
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
          $0_1 = $6_1 + HEAP32[1552055] | 0;
          HEAP32[1552055] = $0_1;
          $1_1 = HEAP32[1552056];
          HEAP32[1552056] = $0_1 >>> 0 > $1_1 >>> 0 ? $0_1 : $1_1;
          block62 : {
           block61 : {
            $1_1 = HEAP32[1552054];
            if ($1_1) {
             $0_1 = 6207916;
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
            $0_1 = HEAP32[1552058];
            if (!(($0_1 | 0) != 0 & $0_1 >>> 0 <= $3_1 >>> 0)) {
             HEAP32[1552058] = $3_1
            }
            HEAP32[1552059] = 4095;
            HEAP32[1551980] = $6_1;
            HEAP32[1551979] = $3_1;
            HEAP32[1551986] = 6207932;
            HEAP32[1551988] = 6207940;
            HEAP32[1551985] = 6207932;
            HEAP32[1551990] = 6207948;
            HEAP32[1551987] = 6207940;
            HEAP32[1551992] = 6207956;
            HEAP32[1551989] = 6207948;
            HEAP32[1551994] = 6207964;
            HEAP32[1551991] = 6207956;
            HEAP32[1551996] = 6207972;
            HEAP32[1551993] = 6207964;
            HEAP32[1551998] = 6207980;
            HEAP32[1551995] = 6207972;
            HEAP32[1552e3] = 6207988;
            HEAP32[1551997] = 6207980;
            HEAP32[1551982] = 0;
            HEAP32[1552002] = 6207996;
            HEAP32[1551999] = 6207988;
            HEAP32[1552001] = 6207996;
            HEAP32[1552004] = 6208004;
            HEAP32[1552003] = 6208004;
            HEAP32[1552006] = 6208012;
            HEAP32[1552005] = 6208012;
            HEAP32[1552008] = 6208020;
            HEAP32[1552007] = 6208020;
            HEAP32[1552010] = 6208028;
            HEAP32[1552009] = 6208028;
            HEAP32[1552012] = 6208036;
            HEAP32[1552011] = 6208036;
            HEAP32[1552014] = 6208044;
            HEAP32[1552013] = 6208044;
            HEAP32[1552016] = 6208052;
            HEAP32[1552015] = 6208052;
            HEAP32[1552018] = 6208060;
            HEAP32[1552020] = 6208068;
            HEAP32[1552017] = 6208060;
            HEAP32[1552022] = 6208076;
            HEAP32[1552019] = 6208068;
            HEAP32[1552024] = 6208084;
            HEAP32[1552021] = 6208076;
            HEAP32[1552026] = 6208092;
            HEAP32[1552023] = 6208084;
            HEAP32[1552028] = 6208100;
            HEAP32[1552025] = 6208092;
            HEAP32[1552030] = 6208108;
            HEAP32[1552027] = 6208100;
            HEAP32[1552032] = 6208116;
            HEAP32[1552029] = 6208108;
            HEAP32[1552034] = 6208124;
            HEAP32[1552031] = 6208116;
            HEAP32[1552036] = 6208132;
            HEAP32[1552033] = 6208124;
            HEAP32[1552038] = 6208140;
            HEAP32[1552035] = 6208132;
            HEAP32[1552040] = 6208148;
            HEAP32[1552037] = 6208140;
            HEAP32[1552042] = 6208156;
            HEAP32[1552039] = 6208148;
            HEAP32[1552044] = 6208164;
            HEAP32[1552041] = 6208156;
            HEAP32[1552046] = 6208172;
            HEAP32[1552043] = 6208164;
            HEAP32[1552048] = 6208180;
            HEAP32[1552045] = 6208172;
            $0_1 = $3_1 + 15 & -8;
            $1_1 = $0_1 - 8 | 0;
            HEAP32[1552054] = $1_1;
            HEAP32[1552047] = 6208180;
            $2_1 = $3_1 - $0_1 | 0;
            $0_1 = $6_1 - 40 | 0;
            $2_1 = ($2_1 + $0_1 | 0) + 8 | 0;
            HEAP32[1552052] = $2_1;
            HEAP32[$1_1 + 4 >> 2] = $2_1 | 1;
            HEAP32[($0_1 + $3_1 | 0) + 4 >> 2] = 40;
            HEAP32[1552057] = 2097152;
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
          $0_1 = HEAP32[1552058];
          HEAP32[1552058] = $0_1 >>> 0 < $3_1 >>> 0 ? $0_1 : $3_1;
          $2_1 = $3_1 + $6_1 | 0;
          $0_1 = 6207916;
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
           $0_1 = 6207916;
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
           HEAP32[1552054] = $4_1;
           $7_1 = $3_1 - $0_1 | 0;
           $0_1 = $6_1 - 40 | 0;
           $7_1 = ($7_1 + $0_1 | 0) + 8 | 0;
           HEAP32[1552052] = $7_1;
           HEAP32[$4_1 + 4 >> 2] = $7_1 | 1;
           HEAP32[($0_1 + $3_1 | 0) + 4 >> 2] = 40;
           HEAP32[1552057] = 2097152;
           $0_1 = ($2_1 - 32 & -8) - 8 | 0;
           $4_1 = $1_1 + 16 >>> 0 > $0_1 >>> 0 ? $1_1 : $0_1;
           HEAP32[$4_1 + 4 >> 2] = 27;
           $7_1 = 0;
           $9_1 = HEAP32[$7_1 + 6207916 >> 2];
           $8_1 = HEAP32[$7_1 + 6207920 >> 2];
           $7_1 = HEAP32[$7_1 + 6207928 >> 2];
           $0_1 = $4_1 + 16 | 0;
           HEAP32[$0_1 >> 2] = HEAP32[0 + 6207924 >> 2];
           HEAP32[$0_1 + 4 >> 2] = $7_1;
           $0_1 = $4_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $9_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[1551980] = $6_1;
           HEAP32[1551979] = $3_1;
           HEAP32[1551981] = $0_1;
           HEAP32[1551982] = 0;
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
            $116($1_1, $0_1);
            break block65;
           }
           $2_1 = HEAP32[1552049];
           $3_1 = 1 << ($0_1 >>> 3);
           block74 : {
            if (!($2_1 & $3_1)) {
             HEAP32[1552049] = $2_1 | $3_1;
             $0_1 = ($0_1 & 248) + 6207932 | 0;
             $2_1 = $0_1;
             break block74;
            }
            $0_1 = $0_1 & 248;
            $2_1 = $0_1 + 6207932 | 0;
            $0_1 = HEAP32[$0_1 + 6207940 >> 2];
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
          if (HEAP32[1552054] == ($2_1 | 0)) {
           break block75
          }
          if (HEAP32[1552053] == ($2_1 | 0)) {
           break block76
          }
          $5_1 = HEAP32[$2_1 + 4 >> 2];
          if (($5_1 & 3) == 1) {
           $5_1 = $5_1 & -8;
           $107($2_1, $5_1);
           $1_1 = $1_1 + $5_1 | 0;
           $2_1 = $2_1 + $5_1 | 0;
           $5_1 = HEAP32[$2_1 + 4 >> 2];
          }
          HEAP32[$2_1 + 4 >> 2] = $5_1 & -2;
          HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $1_1;
          if ($1_1 >>> 0 >= 256) {
           $116($0_1, $1_1);
           break block79;
          }
          $5_1 = HEAP32[1552049];
          $2_1 = 1 << ($1_1 >>> 3);
          block81 : {
           if (!($5_1 & $2_1)) {
            HEAP32[1552049] = $2_1 | $5_1;
            $1_1 = ($1_1 & 248) + 6207932 | 0;
            $5_1 = $1_1;
            break block81;
           }
           $1_1 = $1_1 & 248;
           $5_1 = $1_1 + 6207932 | 0;
           $1_1 = HEAP32[$1_1 + 6207940 >> 2];
          }
          HEAP32[$5_1 + 8 >> 2] = $0_1;
          HEAP32[$1_1 + 12 >> 2] = $0_1;
          HEAP32[$0_1 + 12 >> 2] = $5_1;
          HEAP32[$0_1 + 8 >> 2] = $1_1;
          break block79;
         }
         $1_1 = $0_1 - $5_1 | 0;
         HEAP32[1552052] = $1_1;
         $0_1 = HEAP32[1552054];
         $2_1 = $5_1 + $0_1 | 0;
         HEAP32[1552054] = $2_1;
         HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
         $0_1 = $0_1 + 8 | 0;
         break block26;
        }
        $1_1 = HEAP32[1552053];
        $2_1 = $0_1 - $5_1 | 0;
        block83 : {
         if ($2_1 >>> 0 <= 15) {
          HEAP32[1552053] = 0;
          HEAP32[1552051] = 0;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 3;
          $0_1 = $0_1 + $1_1 | 0;
          HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
          break block83;
         }
         HEAP32[1552051] = $2_1;
         $3_1 = $1_1 + $5_1 | 0;
         HEAP32[1552053] = $3_1;
         HEAP32[$3_1 + 4 >> 2] = $2_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $2_1;
         HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
        }
        return $1_1 + 8 | 0;
       }
       HEAP32[$0_1 + 4 >> 2] = $4_1 + $6_1;
       $0_1 = HEAP32[1552054];
       $1_1 = $0_1 + 15 & -8;
       $2_1 = $1_1 - 8 | 0;
       HEAP32[1552054] = $2_1;
       $3_1 = $0_1 - $1_1 | 0;
       $1_1 = $6_1 + HEAP32[1552052] | 0;
       $3_1 = ($3_1 + $1_1 | 0) + 8 | 0;
       HEAP32[1552052] = $3_1;
       HEAP32[$2_1 + 4 >> 2] = $3_1 | 1;
       HEAP32[($0_1 + $1_1 | 0) + 4 >> 2] = 40;
       HEAP32[1552057] = 2097152;
       break block65;
      }
      HEAP32[1552054] = $0_1;
      $1_1 = $1_1 + HEAP32[1552052] | 0;
      HEAP32[1552052] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      break block79;
     }
     HEAP32[1552053] = $0_1;
     $1_1 = $1_1 + HEAP32[1552051] | 0;
     HEAP32[1552051] = $1_1;
     HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $1_1;
    }
    return $3_1 + 8 | 0;
   }
   $0_1 = 0;
   $1_1 = HEAP32[1552052];
   if ($5_1 >>> 0 >= $1_1 >>> 0) {
    break block26
   }
   $1_1 = $1_1 - $5_1 | 0;
   HEAP32[1552052] = $1_1;
   $0_1 = HEAP32[1552054];
   $2_1 = $5_1 + $0_1 | 0;
   HEAP32[1552054] = $2_1;
   HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
   HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
   return $0_1 + 8 | 0;
  }
  return $0_1;
 }
 
 function $93($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $94($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $1_1 = 0;
  $2_1 = HEAP32[$1_1 + 1053184 >> 2];
  $1_1 = HEAP32[$1_1 + 1053188 >> 2];
  HEAP32[$0_1 + 8 >> 2] = $2_1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = 0;
  $2_1 = HEAP32[$1_1 + 1053176 >> 2];
  $1_1 = HEAP32[$1_1 + 1053180 >> 2];
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $98($0_1) {
  $0_1 = $0_1 | 0;
  wasm2js_trap();
 }
 
 function $100($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $85(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $101($0_1, $1_1) {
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
   $85($2_1 + 16 | 0, 1053096, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  $1_1 = $92(12);
  if (!$1_1) {
   $79(4, 12);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $4_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = 1053396;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $102($0_1, $1_1) {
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
   $85($2_1 + 20 | 0, 1053096, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  HEAP32[$0_1 + 4 >> 2] = 1053396;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $103($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10 = 0, $11_1 = 0;
  $10 = global$0 - 16 | 0;
  global$0 = $10;
  $1_1 = $1_1 + $2_1 | 0;
  if ($1_1 >>> 0 < $2_1 >>> 0) {
   $78(0, 0);
   wasm2js_trap();
  }
  $11_1 = $10 + 4 | 0;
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
              if (HEAP32[1552054] == ($3_1 | 0)) {
               break block10
              }
              if (($3_1 | 0) != HEAP32[1552053]) {
               $9_1 = HEAP32[$3_1 + 4 >> 2];
               if ($9_1 & 2) {
                break block7
               }
               $9_1 = $9_1 & -8;
               $5_1 = $5_1 + $9_1 | 0;
               if ($6_1 >>> 0 > $5_1 >>> 0) {
                break block7
               }
               $107($3_1, $9_1);
               $3_1 = $5_1 - $6_1 | 0;
               if ($3_1 >>> 0 >= 16) {
                HEAP32[$8_1 >> 2] = HEAP32[$8_1 >> 2] & 1 | $6_1 | 2;
                $6_1 = $4_1 + $6_1 | 0;
                HEAP32[$6_1 + 4 >> 2] = $3_1 | 3;
                $5_1 = $4_1 + $5_1 | 0;
                HEAP32[$5_1 + 4 >> 2] = HEAP32[$5_1 + 4 >> 2] | 1;
                $108($6_1, $3_1);
                break block13;
               }
               HEAP32[$8_1 >> 2] = HEAP32[$8_1 >> 2] & 1 | $5_1 | 2;
               $6_1 = $4_1 + $5_1 | 0;
               HEAP32[$6_1 + 4 >> 2] = HEAP32[$6_1 + 4 >> 2] | 1;
               break block13;
              }
              $5_1 = $5_1 + HEAP32[1552051] | 0;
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
              HEAP32[1552053] = $6_1;
              HEAP32[1552051] = $3_1;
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
             $108($6_1, $5_1);
             break block13;
            }
            $5_1 = $5_1 + HEAP32[1552052] | 0;
            if ($6_1 >>> 0 < $5_1 >>> 0) {
             break block16
            }
            break block7;
           }
           $6_1 = $92($1_1);
           if ($6_1) {
            break block8
           }
           break block17;
          }
          $88(1053208, 1053256);
          wasm2js_trap();
         }
         $88(1053272, 1053320);
         wasm2js_trap();
        }
        HEAP32[$8_1 >> 2] = $9_1 & 1 | $6_1 | 2;
        $3_1 = $4_1 + $6_1 | 0;
        $6_1 = $5_1 - $6_1 | 0;
        HEAP32[$3_1 + 4 >> 2] = $6_1 | 1;
        HEAP32[1552052] = $6_1;
        HEAP32[1552054] = $3_1;
       }
       if (!$4_1) {
        break block7
       }
       $6_1 = $7_1;
       break block8;
      }
      $6_1 = $92($1_1);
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
      __inlined_func$99$122 : {
       block : {
        if ($8_1 & 1) {
         break block
        }
        if (!($8_1 & 2)) {
         break __inlined_func$99$122
        }
        $8_1 = HEAP32[$4_1 >> 2];
        $3_1 = $3_1 + $8_1 | 0;
        $4_1 = $4_1 - $8_1 | 0;
        if (($4_1 | 0) == HEAP32[1552053]) {
         if ((HEAP32[$7_1 + 4 >> 2] & 3) != 3) {
          break block
         }
         HEAP32[1552051] = $3_1;
         HEAP32[$7_1 + 4 >> 2] = HEAP32[$7_1 + 4 >> 2] & -2;
         HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
         HEAP32[$7_1 >> 2] = $3_1;
         break __inlined_func$99$122;
        }
        $107($4_1, $8_1);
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
               if (HEAP32[1552054] == ($7_1 | 0)) {
                break block4
               }
               if (HEAP32[1552053] == ($7_1 | 0)) {
                break block55
               }
               $8_1 = $8_1 & -8;
               $107($7_1, $8_1);
               $3_1 = $3_1 + $8_1 | 0;
               HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
               HEAP32[$3_1 + $4_1 >> 2] = $3_1;
               if (HEAP32[1552053] != ($4_1 | 0)) {
                break block6
               }
               HEAP32[1552051] = $3_1;
               break __inlined_func$99$122;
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
            HEAP32[1552054] = $4_1;
            $3_1 = $3_1 + HEAP32[1552052] | 0;
            HEAP32[1552052] = $3_1;
            HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
            if (($4_1 | 0) == HEAP32[1552053]) {
             HEAP32[1552051] = 0;
             HEAP32[1552053] = 0;
            }
            $8_1 = HEAP32[1552057];
            if ($8_1 >>> 0 >= $3_1 >>> 0) {
             break __inlined_func$99$122
            }
            $3_1 = HEAP32[1552054];
            if (!$3_1) {
             break __inlined_func$99$122
            }
            $5_1 = HEAP32[1552052];
            if ($5_1 >>> 0 < 41) {
             break block112
            }
            $4_1 = 6207916;
            while (1) {
             $7_1 = HEAP32[$4_1 >> 2];
             if ($7_1 >>> 0 <= $3_1 >>> 0 & HEAP32[$4_1 + 4 >> 2] + $7_1 >>> 0 > $3_1 >>> 0) {
              break block112
             }
             $4_1 = HEAP32[$4_1 + 8 >> 2];
             continue;
            };
           }
           HEAP32[1552053] = $4_1;
           $3_1 = $3_1 + HEAP32[1552051] | 0;
           HEAP32[1552051] = $3_1;
           HEAP32[$4_1 + 4 >> 2] = $3_1 | 1;
           HEAP32[$3_1 + $4_1 >> 2] = $3_1;
           break __inlined_func$99$122;
          }
          $7_1 = HEAP32[1552049];
          $8_1 = 1 << ($3_1 >>> 3);
          block14 : {
           if (!($7_1 & $8_1)) {
            HEAP32[1552049] = $7_1 | $8_1;
            $3_1 = ($3_1 & 248) + 6207932 | 0;
            $7_1 = $3_1;
            break block14;
           }
           $3_1 = $3_1 & 248;
           $7_1 = $3_1 + 6207932 | 0;
           $3_1 = HEAP32[$3_1 + 6207940 >> 2];
          }
          HEAP32[$7_1 + 8 >> 2] = $4_1;
          HEAP32[$3_1 + 12 >> 2] = $4_1;
          HEAP32[$4_1 + 12 >> 2] = $7_1;
          HEAP32[$4_1 + 8 >> 2] = $3_1;
          break __inlined_func$99$122;
         }
         $7_1 = Math_clz32($3_1 >>> 8 | 0);
         $7_1 = ($3_1 >>> 38 - $7_1 & 1 | $7_1 << 1) ^ 62;
         break block9;
        }
        $3_1 = HEAP32[1551981];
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
        HEAP32[1552059] = $7_1;
        if ($5_1 >>> 0 <= $8_1 >>> 0) {
         break __inlined_func$99$122
        }
        HEAP32[1552057] = -1;
        break __inlined_func$99$122;
       }
       HEAP32[$4_1 + 16 >> 2] = 0;
       HEAP32[$4_1 + 20 >> 2] = 0;
       HEAP32[$4_1 + 28 >> 2] = $7_1;
       $8_1 = ($7_1 << 2) + 6207788 | 0;
       $5_1 = 1 << $7_1;
       block18 : {
        if (!($5_1 & HEAP32[1552050])) {
         HEAP32[$8_1 >> 2] = $4_1;
         HEAP32[$4_1 + 24 >> 2] = $8_1;
         HEAP32[$4_1 + 12 >> 2] = $4_1;
         HEAP32[$4_1 + 8 >> 2] = $4_1;
         HEAP32[1552050] = $5_1 | HEAP32[1552050];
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
       $4_1 = HEAP32[1552059] - 1 | 0;
       HEAP32[1552059] = $4_1;
       if ($4_1) {
        break __inlined_func$99$122
       }
       $3_1 = HEAP32[1551981];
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
       HEAP32[1552059] = $7_1;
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
  if (HEAP32[$10 + 4 >> 2] == 1) {
   $78(HEAP32[$10 + 8 >> 2], HEAP32[$10 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$10 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $10 + 16 | 0;
 }
 
 function $106($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $1_1 = 0;
  $2_1 = HEAP32[$1_1 + 1053200 >> 2];
  $1_1 = HEAP32[$1_1 + 1053204 >> 2];
  HEAP32[$0_1 + 8 >> 2] = $2_1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = 0;
  $2_1 = HEAP32[$1_1 + 1053192 >> 2];
  $1_1 = HEAP32[$1_1 + 1053196 >> 2];
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $107($0_1, $1_1) {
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
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 6207788 | 0;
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
     (wasm2js_i32$0 = 6208196, wasm2js_i32$1 = HEAP32[1552049] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
  (wasm2js_i32$0 = 6208200, wasm2js_i32$1 = HEAP32[1552050] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $108($0_1, $1_1) {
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
       if (($0_1 | 0) == HEAP32[1552053]) {
        if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
         break block
        }
        HEAP32[1552051] = $1_1;
        HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
        HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
        HEAP32[$2_1 >> 2] = $1_1;
        return;
       }
       $107($0_1, $3_1);
      }
      block4 : {
       $3_1 = HEAP32[$2_1 + 4 >> 2];
       block6 : {
        if (!($3_1 & 2)) {
         if (HEAP32[1552054] == ($2_1 | 0)) {
          break block4
         }
         if (HEAP32[1552053] == ($2_1 | 0)) {
          break block5
         }
         $3_1 = $3_1 & -8;
         $107($2_1, $3_1);
         $1_1 = $1_1 + $3_1 | 0;
         HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $1_1;
         if (HEAP32[1552053] != ($0_1 | 0)) {
          break block6
         }
         HEAP32[1552051] = $1_1;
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
       $2_1 = HEAP32[1552049];
       $3_1 = 1 << ($1_1 >>> 3);
       block11 : {
        if (!($2_1 & $3_1)) {
         HEAP32[1552049] = $2_1 | $3_1;
         $1_1 = ($1_1 & 248) + 6207932 | 0;
         $2_1 = $1_1;
         break block11;
        }
        $1_1 = $1_1 & 248;
        $2_1 = $1_1 + 6207932 | 0;
        $1_1 = HEAP32[$1_1 + 6207940 >> 2];
       }
       HEAP32[$2_1 + 8 >> 2] = $0_1;
       HEAP32[$1_1 + 12 >> 2] = $0_1;
       HEAP32[$0_1 + 12 >> 2] = $2_1;
       HEAP32[$0_1 + 8 >> 2] = $1_1;
       return;
      }
      HEAP32[1552054] = $0_1;
      $1_1 = $1_1 + HEAP32[1552052] | 0;
      HEAP32[1552052] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      if (HEAP32[1552053] != ($0_1 | 0)) {
       break block1
      }
      HEAP32[1552051] = 0;
      HEAP32[1552053] = 0;
     }
     return;
    }
    HEAP32[1552053] = $0_1;
    $1_1 = $1_1 + HEAP32[1552051] | 0;
    HEAP32[1552051] = $1_1;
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
  $3_1 = ($2_1 << 2) + 6207788 | 0;
  $4_1 = 1 << $2_1;
  if (!($4_1 & HEAP32[1552050])) {
   HEAP32[$3_1 >> 2] = $0_1;
   HEAP32[$0_1 + 24 >> 2] = $3_1;
   HEAP32[$0_1 + 12 >> 2] = $0_1;
   HEAP32[$0_1 + 8 >> 2] = $0_1;
   HEAP32[1552050] = $4_1 | HEAP32[1552050];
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
 
 function $109($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block2 : {
   block1 : {
    if ($2_1 >>> 0 > HEAP32[$0_1 >> 2] - $3_1 >>> 0) {
     $103($0_1, $3_1, $2_1);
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
 
 function $110($0_1, $1_1) {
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
   $103($0_1, $5_1, $3_1)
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
 
 function $111($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $85($0_1, 1053096, $1_1, $2_1) | 0;
 }
 
 function $112($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $113($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $92(8);
  if (!$1_1) {
   $79(4, 8);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1053380;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $114($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1053380;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $115($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $2_1;
 }
 
 function $116($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = 31;
  HEAP32[$0_1 + 16 >> 2] = 0;
  HEAP32[$0_1 + 20 >> 2] = 0;
  if ($1_1 >>> 0 < 16777216) {
   $2_1 = Math_clz32($1_1 >>> 8 | 0);
   $2_1 = ($1_1 >>> 38 - $2_1 & 1 | $2_1 << 1) ^ 62;
  }
  HEAP32[$0_1 + 28 >> 2] = $2_1;
  $3_1 = ($2_1 << 2) + 6207788 | 0;
  $4_1 = 1 << $2_1;
  if (!($4_1 & HEAP32[1552050])) {
   HEAP32[$3_1 >> 2] = $0_1;
   HEAP32[$0_1 + 24 >> 2] = $3_1;
   HEAP32[$0_1 + 12 >> 2] = $0_1;
   HEAP32[$0_1 + 8 >> 2] = $0_1;
   HEAP32[1552050] = $4_1 | HEAP32[1552050];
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
 
 function $119($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0, $7_1 = 0.0, $8_1 = 0, $9_1 = 0.0, $10 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0;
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
         $16_1 = HEAP32[263417];
         $3_1 = $1_1 != 0.0 ? 3 : $5_1 ? 2 : 1;
         $12_1 = $3_1 - 1 | 0;
         $8_1 = $16_1 + $12_1 | 0;
         $5_1 = ($6_1 >>> 20 | 0) - 1046 | 0;
         $6_1 = ($5_1 - 3 | 0) / 24 | 0;
         $18_1 = ($6_1 | 0) > 0 ? $6_1 : 0;
         $6_1 = $18_1 - $12_1 | 0;
         $10 = (($18_1 << 2) - ($3_1 << 2) | 0) + 1053684 | 0;
         $3_1 = 0;
         while (1) {
          HEAPF64[($3_1 << 3) + $2_1 >> 3] = ($6_1 | 0) < 0 ? 0.0 : +HEAP32[$10 >> 2];
          if ($3_1 >>> 0 < $8_1 >>> 0) {
           $10 = $10 + 4 | 0;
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
         $7_1 = ($26_1 ? ($23_1 ? Infinity : 8988465674311579538646525.0e283) : $25_1 ? ($24_1 ? 0.0 : 2.004168360008973e-292) : 1.0) * +wasm2js_scratch_load_f64();
         $32 = ($2_1 + ($16_1 << 2) | 0) + 476 | 0;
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
                  $17 = HEAP32[($2_1 + ($5_1 << 2) | 0) + 476 >> 2] >> 23;
                  break block11;
                 }
                 $17 = 2;
                 $3_1 = 0;
                 if (!($1_1 >= .5)) {
                  break block12
                 }
                 break block133;
                }
                $3_1 = ($2_1 + ($5_1 << 2) | 0) + 476 | 0;
                $10 = $3_1;
                $3_1 = HEAP32[$3_1 >> 2];
                $17 = $3_1;
                $3_1 = $3_1 >> $30_1;
                $8_1 = $17 - ($3_1 << $30_1) | 0;
                HEAP32[$10 >> 2] = $8_1;
                $20_1 = $3_1 + $20_1 | 0;
                $17 = $8_1 >> $33_1;
               }
               if (($17 | 0) <= 0) {
                break block14
               }
              }
              $8_1 = 1;
              block15 : {
               if (!$5_1) {
                break block15
               }
               $10 = 0;
               if (($5_1 | 0) != 1) {
                $35_1 = $5_1 & 1;
                $21_1 = $5_1 & 30;
                $3_1 = $2_1 + 480 | 0;
                while (1) {
                 $8_1 = HEAP32[$3_1 >> 2];
                 block20 : {
                  block19 : {
                   if ($10) {
                    $10 = 16777215
                   } else {
                    if (!$8_1) {
                     break block19
                    }
                    $10 = 16777216;
                   }
                   HEAP32[$3_1 >> 2] = $10 - $8_1;
                   $10 = 0;
                   break block20;
                  }
                  $10 = 1;
                 }
                 $22_1 = $3_1 + 4 | 0;
                 $8_1 = HEAP32[$22_1 >> 2];
                 block24 : {
                  block23 : {
                   if ($10) {
                    if (!$8_1) {
                     break block23
                    }
                    $10 = 16777216;
                   } else {
                    $10 = 16777215
                   }
                   HEAP32[$22_1 >> 2] = $10 - $8_1;
                   $8_1 = 0;
                   $10 = 1;
                   break block24;
                  }
                  $8_1 = 1;
                  $10 = 0;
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
               if ($10) {
                $10 = 16777215
               } else {
                $8_1 = 1;
                if (!$3_1) {
                 break block15
                }
                $10 = 16777216;
               }
               HEAP32[$6_1 >> 2] = $10 - $3_1;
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
              if (($17 | 0) == 2) {
               break block302
              }
             }
             $3_1 = $17;
             break block12;
            }
            $1_1 = 1.0 - $1_1;
            $1_1 = $8_1 ? $1_1 : $1_1 - $7_1;
            $3_1 = 2;
           }
           $21_1 = $3_1;
           if ($1_1 == 0.0) {
            $3_1 = $32;
            $6_1 = $5_1;
            block32 : {
             $8_1 = $5_1 - 1 | 0;
             if ($8_1 >>> 0 < $16_1 >>> 0) {
              break block32
             }
             $10 = 0;
             while (1) {
              block33 : {
               $10 = $10 | HEAP32[($2_1 + 480 | 0) + ($8_1 << 2) >> 2];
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
             if (!$10) {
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
            $10 = $5_1 + 1 | 0;
            while (1) {
             $8_1 = $12_1 + $10 | 0;
             HEAPF64[($8_1 << 3) + $2_1 >> 3] = HEAP32[($10 + $18_1 << 2) + 1053680 >> 2];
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
             HEAPF64[($2_1 + 320 | 0) + ($10 << 3) >> 3] = $1_1;
             $3_1 = ($6_1 >>> 0 > $10 >>> 0) + $10 | 0;
             if ($6_1 >>> 0 <= $10 >>> 0) {
              continue label8
             }
             $10 = $3_1;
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
         $17 = $5_1 + 1 | 0;
         $8_1 = ($2_1 + 320 | 0) + ($5_1 << 3) | 0;
         $3_1 = $5_1;
         while (1) {
          $10 = $3_1;
          $18_1 = $5_1 - $3_1 | 0;
          $3_1 = $16_1 >>> 0 < $18_1 >>> 0 ? $16_1 : $18_1;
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
             $1_1 = $1_1 + HEAPF64[$3_1 + 1053944 >> 3] * HEAPF64[$13_1 >> 3] + HEAPF64[$3_1 + 1053952 >> 3] * HEAPF64[$13_1 + 8 >> 3];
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
           $1_1 = $1_1 + HEAPF64[($12_1 << 3) + 1053944 >> 3] * HEAPF64[($2_1 + 320 | 0) + ($12_1 + $10 << 3) >> 3];
          }
          HEAPF64[($2_1 + 160 | 0) + ($18_1 << 3) >> 3] = $1_1;
          $8_1 = $8_1 - 8 | 0;
          $3_1 = $10 - 1 | 0;
          if ($10) {
           continue
          }
          break;
         };
         $13_1 = $17 & 3;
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
 
 function $120($0_1) {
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
         $119($5_1 + 8 | 0, $0_1);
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
 
 function $121($0_1) {
  var $1_1 = 0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0.0, $10 = 0.0;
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
        $1_1 = ~~($0_1 * 1.4426950408889634 + HEAPF64[($4_1 << 3) + 1054008 >> 3]);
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
   $10 = $0_1;
   $0_1 = $2_1 * $2_1;
   $0_1 = $2_1 - $0_1 * ($0_1 * ($0_1 * ($0_1 * ($0_1 * 4.1381367970572385e-08 + -1.6533902205465252e-06) + 6.613756321437934e-05) + -2.7777777777015593e-03) + .16666666666666602);
   $2_1 = $10 + ($2_1 * $0_1 / (2.0 - $0_1) - $9_1) + 1.0;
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
 
 function $123($0_1, $1_1) {
  var $2_1 = 0.0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10 = 0, $11_1 = 0.0, $12_1 = 0, $13_1 = 0, $14_1 = 0.0, $15_1 = 0.0, $16_1 = 0, $17 = 0.0, $18_1 = 0.0, $19_1 = 0.0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0, wasm2js_i32$2 = 0;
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
         $13_1 = $5_1 & 2147483647;
         if ($13_1 >>> 0 > 2146435072) {
          break block2
         }
         block4 : {
          if (($13_1 | 0) == 2146435072) {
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
        $10 = 2 - ($9_1 & 1) | 0;
        break block11;
       }
       $9_1 = 1075 - $9_1 | 0;
       $10 = $8_1 >>> $9_1 | 0;
       $16_1 = 0;
       if (($8_1 | 0) != $10 << $9_1) {
        break block8
       }
       $16_1 = 2 - ($10 & 1) | 0;
       break block8;
      }
      $16_1 = 0;
     }
     $10 = $16_1;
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
          if (!($7_1 | $13_1 - 1072693248)) {
           break block
          }
          if ($13_1 >>> 0 > 1072693247) {
           break block14
          }
          return ($3_1 | 0) >= 0 ? 0.0 : -$1_1;
         }
         $10 = $3_1;
         if (($3_1 | 0) < -1) {
          $3_1 = 1
         } else {
          $3_1 = ($10 | 0) < 0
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
      switch ($10 | 0) {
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
      $10 = wasm2js_scratch_load_i32(1) | 0;
      $5_1 = wasm2js_scratch_load_i32(0) | 0;
      wasm2js_scratch_store_f64(+$2_1);
      wasm2js_scratch_load_i32(1) | 0;
      $7_1 = $13_1 >>> 0 < 1048576;
      $5_1 = (wasm2js_i32$0 = $5_1, wasm2js_i32$1 = wasm2js_scratch_load_i32(0) | 0, wasm2js_i32$2 = $7_1, wasm2js_i32$2 ? wasm2js_i32$0 : wasm2js_i32$1);
      $12_1 = $7_1 ? $10 : $13_1;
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
      $19_1 = HEAPF64[$8_1 + 1054040 >> 3];
      $0_1 = HEAPF64[$8_1 + 1054024 >> 3];
      wasm2js_scratch_store_i32(0, $5_1 | 0);
      wasm2js_scratch_store_i32(1, $4_1 | 0);
      $11_1 = +wasm2js_scratch_load_f64();
      $2_1 = 1.0 / ($0_1 + $11_1);
      $15_1 = $2_1;
      wasm2js_scratch_store_i32(0, 0);
      wasm2js_scratch_store_i32(1, (($7_1 << 18) + ($4_1 >>> 1 | 0) | 0) + 537395200 | 0);
      $6_1 = $11_1 - $0_1;
      $18_1 = $6_1;
      $17 = +wasm2js_scratch_load_f64();
      $6_1 = $6_1 * $2_1;
      wasm2js_scratch_store_f64(+$6_1);
      $5_1 = wasm2js_scratch_load_i32(1) | 0;
      wasm2js_scratch_load_i32(0) | 0;
      wasm2js_scratch_store_i32(0, 0);
      wasm2js_scratch_store_i32(1, $5_1 | 0);
      $2_1 = +wasm2js_scratch_load_f64();
      $0_1 = $15_1 * ($18_1 - $17 * $2_1 - ($0_1 - $17 + $11_1) * $2_1);
      $15_1 = $0_1;
      $11_1 = $2_1 * $2_1;
      $18_1 = $0_1 * ($6_1 + $2_1);
      $0_1 = $6_1 * $6_1;
      $17 = $18_1 + $0_1 * $0_1 * ($0_1 * ($0_1 * ($0_1 * ($0_1 * ($0_1 * .20697501780033842 + .23066074577556175) + .272728123808534) + .33333332981837743) + .4285714285785502) + .5999999999999946);
      wasm2js_scratch_store_f64(+($11_1 + 3.0 + $17));
      $9_1 = wasm2js_scratch_load_i32(1) | 0;
      wasm2js_scratch_load_i32(0) | 0;
      wasm2js_scratch_store_i32(0, 0);
      wasm2js_scratch_store_i32(1, $9_1 | 0);
      $0_1 = +wasm2js_scratch_load_f64();
      $6_1 = $15_1 * $0_1 + $6_1 * ($17 - ($0_1 + -3.0 - $11_1));
      $2_1 = $2_1 * $0_1;
      wasm2js_scratch_store_f64(+($6_1 + $2_1));
      $5_1 = wasm2js_scratch_load_i32(1) | 0;
      wasm2js_scratch_load_i32(0) | 0;
      wasm2js_scratch_store_i32(0, 0);
      wasm2js_scratch_store_i32(1, $5_1 | 0);
      $0_1 = +wasm2js_scratch_load_f64();
      $2_1 = $19_1 + (($6_1 - ($0_1 - $2_1)) * .9617966939259756 + $0_1 * -7.028461650952758e-09);
      $15_1 = $2_1;
      $6_1 = HEAPF64[$8_1 + 1054056 >> 3];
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
   if (!($13_1 - 1072693248 | $10)) {
    $1_1 = $2_1 - $2_1;
    return $1_1 / $1_1;
   }
   return ($10 | 0) == 1 ? -$2_1 : $2_1;
  }
  return $2_1;
 }
 
 function $124($0_1) {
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
         $119($4_1 + 8 | 0, $0_1);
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
 
 function $125($0_1) {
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
 
 function $126($0_1) {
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
    $0_1 = HEAPF64[$2_1 + 1054072 >> 3] - ($0_1 * ($8_1 + $3_1) - HEAPF64[$2_1 + 1054104 >> 3] - $0_1);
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
 
 function $127($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0.0, $10 = 0, $11_1 = 0;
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
      return $126($0_1)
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
     $10 = $7_1 >>> 30 & 2;
     $3_1 = $5_1 | $10;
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
        return HEAPF64[($3_1 << 3) + 1054136 >> 3];
       }
       if (($2_1 | 0) == 2146435072) {
        break block9
       }
       if ($2_1 >>> 0 > $7_1 + 67108864 >>> 0) {
        break block9
       }
       block11 : {
        if ($10) {
         $9_1 = 0.0;
         if ($7_1 >>> 0 > $2_1 + 67108864 >>> 0) {
          break block11
         }
        }
        $9_1 = $126(Math_abs($0_1 / $1_1));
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
      $1_1 = HEAPF64[($3_1 << 3) + 1054168 >> 3];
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
 
 function $128($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7_1 = 0, $8_1 = 0, $9_1 = 0.0, $10 = 0.0, $11_1 = 0.0, $12_1 = 0.0, $13_1 = 0.0;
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
    $10 = $6_1 * .6931471803691238;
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
    $13_1 = $6_1;
    $9_1 = $0_1 * ($0_1 * .5);
    $6_1 = $6_1 * $6_1;
    $0_1 = $6_1 * $6_1;
    return $10 + ($11_1 + ($12_1 + $13_1 * ($9_1 + ($0_1 * ($0_1 * ($0_1 * .15313837699209373 + .22222198432149784) + .3999999999940942) + $6_1 * ($0_1 * ($0_1 * ($0_1 * .14798198605116586 + .1818357216161805) + .2857142874366239) + .6666666666666735))) - $9_1));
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
 var FUNCTION_TABLE = [null, $86, $83, $98, $109, $110, $111, $112, $113, $114, $115, $98, $100, $101, $102, $93, $94, $106];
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
  "bake": $48, 
  "base_at": $4, 
  "cheat": $50, 
  "checksum": $51, 
  "checksum_at": $52, 
  "clear_events": $53, 
  "dig_max": $54, 
  "dig_size": $55, 
  "digs_ptr": $56, 
  "event_count": $57, 
  "events": $58, 
  "far_ptr": $59, 
  "floor_at": $60, 
  "ground_at": $61, 
  "inputs": $62, 
  "lake_ptr": $63, 
  "load": $64, 
  "near_ptr": $65, 
  "rocks_ptr": $66, 
  "save": $67, 
  "set_rocks": $68, 
  "settle": $69, 
  "size": $70, 
  "slot_ptr": $71, 
  "start": $72, 
  "step": $73, 
  "tile_ptr": $75, 
  "view": $76, 
  "water_at": $77
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var bake = retasmFunc.bake;
export var base_at = retasmFunc.base_at;
export var cheat = retasmFunc.cheat;
export var checksum = retasmFunc.checksum;
export var checksum_at = retasmFunc.checksum_at;
export var clear_events = retasmFunc.clear_events;
export var dig_max = retasmFunc.dig_max;
export var dig_size = retasmFunc.dig_size;
export var digs_ptr = retasmFunc.digs_ptr;
export var event_count = retasmFunc.event_count;
export var events = retasmFunc.events;
export var far_ptr = retasmFunc.far_ptr;
export var floor_at = retasmFunc.floor_at;
export var ground_at = retasmFunc.ground_at;
export var inputs = retasmFunc.inputs;
export var lake_ptr = retasmFunc.lake_ptr;
export var load = retasmFunc.load;
export var near_ptr = retasmFunc.near_ptr;
export var rocks_ptr = retasmFunc.rocks_ptr;
export var save = retasmFunc.save;
export var set_rocks = retasmFunc.set_rocks;
export var settle = retasmFunc.settle;
export var size = retasmFunc.size;
export var slot_ptr = retasmFunc.slot_ptr;
export var start = retasmFunc.start;
export var step = retasmFunc.step;
export var tile_ptr = retasmFunc.tile_ptr;
export var view = retasmFunc.view;
export var water_at = retasmFunc.water_at;
