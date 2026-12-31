import{createRequire as __cr}from'node:module';const require=__cr(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "node_modules/ws/lib/constants.js"(exports, module) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: /* @__PURE__ */ Symbol("kIsForOnEventAttribute"),
      kListener: /* @__PURE__ */ Symbol("kListener"),
      kStatusCode: /* @__PURE__ */ Symbol("status-code"),
      kWebSocket: /* @__PURE__ */ Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/ws/lib/buffer-util.js"(exports, module) {
    "use strict";
    var { websocketMask, websocketUnmask } = __require("http");
    var {
      types: { isAnyArrayBuffer }
    } = __require("util");
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function concatSlow(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) {
        const buf = list[0];
        if (buf.length === buf.buffer.byteLength) return buf;
        const target2 = Buffer.allocUnsafeSlow(buf.length);
        target2.set(buf);
        return target2;
      }
      const target = Buffer.allocUnsafeSlow(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (isAnyArrayBuffer(data)) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module.exports = {
      concat,
      concatSlow,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (websocketMask) {
      module.exports.mask = function(source, mask, output, offset, length) {
        if (length < 24) _mask(source, mask, output, offset, length);
        else websocketMask(source, mask, output, offset, length);
      };
      module.exports.unmask = function(buffer, mask) {
        if (buffer.length < 24) _unmask(buffer, mask);
        else websocketUnmask(buffer, mask);
      };
    } else if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = __require("bufferutil");
        module.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/ws/lib/limiter.js"(exports, module) {
    "use strict";
    var kDone = /* @__PURE__ */ Symbol("kDone");
    var kRun = /* @__PURE__ */ Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module.exports = Limiter;
  }
});

// node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/ws/lib/permessage-deflate.js"(exports, module) {
    "use strict";
    var zlib = __require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode, NOOP } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = /* @__PURE__ */ Symbol("permessage-deflate");
    var kTotalLength = /* @__PURE__ */ Symbol("total-length");
    var kCallback = /* @__PURE__ */ Symbol("callback");
    var kBuffers = /* @__PURE__ */ Symbol("buffers");
    var windowBitsRegex = /^(?:[89]|1[0-5])$/;
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        if (response.length > 1) {
          throw new Error("Multiple extension negotiation responses");
        }
        const params = response[0];
        if (!params.client_no_context_takeover) {
          if (this._options.clientNoContextTakeover) {
            params.client_no_context_takeover = true;
          }
        } else if (this._options.clientNoContextTakeover === false) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (this._options.serverNoContextTakeover && !params.server_no_context_takeover) {
          throw new Error('Missing parameter "server_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        if (typeof this._options.serverMaxWindowBits === "number" && (!params.server_max_window_bits || params.server_max_window_bits > this._options.serverMaxWindowBits)) {
          throw new Error('Missing or invalid parameter "server_max_window_bits"');
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                if (!windowBitsRegex.test(value)) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = +value;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              if (!windowBitsRegex.test(value)) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = +value;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          if (!this._inflate) {
            return;
          }
          const concat = fin ? bufferUtil.concat : bufferUtil.concatSlow;
          const data2 = concat(this._inflate[kBuffers], this._inflate[kTotalLength]);
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module.exports = PerMessageDeflate2;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this.removeListener("data", inflateOnData);
      this.removeListener("error", inflateOnError);
      this.on("error", NOOP);
      this.close();
      this[kPerMessageDeflate]._inflate = null;
      const err = new RangeError("Max payload size exceeded");
      err.code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      err[kStatusCode] = 1009;
      this[kCallback](err);
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/ws/lib/validation.js"(exports, module) {
    "use strict";
    var { isUtf8 } = __require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = __require("utf-8-validate");
        module.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/ws/lib/receiver.js"(exports, module) {
    "use strict";
    var { Writable } = __require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._headIndex = 0;
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._errored || this._opcode === 8 && this._state === GET_INFO) {
          cb();
          return;
        }
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        const head = this._buffers[this._headIndex];
        if (n === head.length) {
          this._headIndex++;
          if (!this._fin && !this._compressed && this._state === GET_DATA && head.length !== head.buffer.byteLength) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(head);
            return dst2;
          }
          return head;
        }
        if (n < head.length) {
          this._buffers[this._headIndex] = new FastBuffer(
            head.buffer,
            head.byteOffset + n,
            head.length - n
          );
          if (!this._fin && !this._compressed && this._state === GET_DATA) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(new Uint8Array(head.buffer, head.byteOffset, n));
            return dst2;
          }
          return new FastBuffer(head.buffer, head.byteOffset, n);
        }
        let dst;
        if (!this._fin && !this._compressed && this._state === GET_DATA) {
          dst = Buffer.allocUnsafeSlow(n);
        } else {
          dst = Buffer.allocUnsafe(n);
        }
        do {
          const buf = this._buffers[this._headIndex];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(buf, offset);
            this._headIndex++;
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[this._headIndex] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Flushes already consumed buffers.
       *
       * @private
       */
      flushConsumedBuffers() {
        if (this._headIndex === 0) return;
        this._buffers.splice(0, this._headIndex);
        this._headIndex = 0;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this.flushConsumedBuffers();
              this._loop = false;
              return;
          }
        } while (this._loop);
        this.flushConsumedBuffers();
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        let buf = this._buffers[this._headIndex];
        if (buf.length > 2) {
          this._bufferedBytes -= 2;
          this._buffers[this._headIndex] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + 2,
            buf.length - 2
          );
        } else {
          buf = this.consume(2);
        }
        if ((buf[0] & 48) !== 0) {
          const error = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (!this._fragmented) {
            const error = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error);
            return;
          }
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error);
            return;
          }
        } else {
          const error = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error);
            return;
          }
        } else if (this._masked) {
          const error = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num = buf.readUInt32BE(0);
        if (num > Math.pow(2, 53 - 32) - 1) {
          const error = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error);
          return;
        }
        this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        this._mask = void 0;
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module.exports = Receiver2;
  }
});

// node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/ws/lib/sender.js"(exports, module) {
    "use strict";
    var { Duplex } = __require("stream");
    var { randomFillSync } = __require("crypto");
    var {
      types: { isUint8Array }
    } = __require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = /* @__PURE__ */ Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) {
          return dataLength ? [target, data] : [target];
        }
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (!dataLength) return [target];
        if (skipMasking) return [target, data];
        if (merge) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/ws/lib/event-target.js"(exports, module) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = /* @__PURE__ */ Symbol("kCode");
    var kData = /* @__PURE__ */ Symbol("kData");
    var kError = /* @__PURE__ */ Symbol("kError");
    var kMessage = /* @__PURE__ */ Symbol("kMessage");
    var kReason = /* @__PURE__ */ Symbol("kReason");
    var kTarget = /* @__PURE__ */ Symbol("kTarget");
    var kType = /* @__PURE__ */ Symbol("kType");
    var kWasClean = /* @__PURE__ */ Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error) {
            const event = new ErrorEvent("error", {
              error,
              message: error.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/ws/lib/extension.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module.exports = { format, parse };
  }
});

// node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/ws/lib/websocket.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var https = __require("https");
    var http2 = __require("http");
    var net = __require("net");
    var querystring = __require("querystring");
    var tls = __require("tls");
    var { randomBytes: randomBytes3, createHash: createHash3 } = __require("crypto");
    var { Duplex, Readable: Readable2 } = __require("stream");
    var { URL: URL2 } = __require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = /* @__PURE__ */ Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket2 = class _WebSocket extends EventEmitter {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            if (!options || options.protocols === void 0) {
              protocols = [];
            } else if (Array.isArray(options.protocols)) {
              protocols = options.protocols;
            } else {
              protocols = [options.protocols];
            }
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              if (options.protocols === void 0) {
                protocols = [];
              } else if (Array.isArray(options.protocols)) {
                protocols = options.protocols;
              } else {
                protocols = [options.protocols];
              }
            } else {
              protocols = [protocols];
            }
          }
          options = initAsClient(this, address, protocols, options);
        } else {
          this._isServer = true;
        }
        if (options.autoPong) {
          this._autoPong = true;
          this._autoPongComplete = () => autoPongComplete(this);
          this._pendingAutoPongs = 0;
          this._maxPendingAutoPongs = options.maxPendingAutoPongs | 0;
        }
        this._closeTimeout = options.closeTimeout;
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        this._readyState = _WebSocket.CLOSING;
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket2, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket2.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket2.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket2.prototype.addEventListener = addEventListener;
    WebSocket2.prototype.removeEventListener = removeEventListener;
    module.exports = WebSocket2;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        maxPendingAutoPongs: 60,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        protocols: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL2) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL2(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
        parsedUrl = new URL2(parsedUrl);
        parsedUrl.protocol = parsedUrl.protocol === "http:" ? "ws:" : "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes3(16).toString("base64");
      const request = isSecure ? https.request : http2.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        const username = querystring.unescape(parsedUrl.username);
        const password = querystring.unescape(parsedUrl.password);
        opts.auth = `${username}:${password}`;
      }
      if (isIpcUrl) {
        const i = opts.path.indexOf(":");
        if (i === -1) {
          opts.socketPath = opts.path;
          opts.path = "";
        } else {
          opts.socketPath = opts.path.slice(0, i);
          opts.path = opts.path.slice(i + 1);
        }
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        try {
          req = websocket._req = request(opts);
        } catch (err) {
          if (websocket._redirects === 0) throw err;
          emitErrorAndClose(websocket, err);
          return;
        }
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("information", (info) => {
        if (req[kAborted]) return;
        abortHandshake(
          websocket,
          req,
          `Unexpected server response: ${info.statusCode}`
        );
      });
      req.on("response", (res) => {
        if (req[kAborted]) return;
        const location = res.headers.location;
        const statusCode = res.statusCode;
        if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL2(location, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        if (req[kAborted]) return;
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket2.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash3("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
      return opts;
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket2.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket2.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeCode = code;
      if (reason.length === 0) {
        websocket._closeMessage = EMPTY_BUFFER;
      } else {
        websocket._closeMessage = Buffer.allocUnsafeSlow(reason.length);
        websocket._closeMessage.set(reason);
      }
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong && websocket.readyState === WebSocket2.OPEN) {
        if (websocket._maxPendingAutoPongs > 0 && websocket._pendingAutoPongs >= websocket._maxPendingAutoPongs) {
          websocket.terminate();
        } else {
          websocket._pendingAutoPongs++;
          websocket.pong(data, !this._isServer, websocket._autoPongComplete);
        }
      }
      websocket.emit("ping", data);
    }
    function autoPongComplete(websocket) {
      websocket._pendingAutoPongs--;
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket2.CLOSED) return;
      if (websocket.readyState === WebSocket2.OPEN) {
        websocket._readyState = WebSocket2.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket2.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket2.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket2.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/ws/lib/stream.js"(exports, module) {
    "use strict";
    var WebSocket2 = require_websocket();
    var { Duplex } = __require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module.exports = createWebSocketStream2;
  }
});

// node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/ws/lib/subprotocol.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module.exports = { parse };
  }
});

// node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/ws/lib/websocket-server.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var http2 = __require("http");
    var { Duplex } = __require("stream");
    var { createHash: createHash3 } = __require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket2 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
       *     pending automatic pongs
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          maxPendingAutoPongs: 60,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket2,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http2.createServer((req, res) => {
            const body = http2.STATUS_CODES[426];
            res.writeHead(426, {
              Connection: "Upgrade",
              "Content-Length": body.length,
              "Content-Type": "text/plain",
              Upgrade: "websocket"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server2 = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server2.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version = req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message, {
            Allow: "GET"
          });
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version !== "13" && version !== "8") {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version === "8" ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash3("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module.exports = WebSocketServer2;
    function addListeners(server2, map) {
      for (const event of Object.keys(map)) server2.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server2.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server2) {
      server2._state = CLOSED;
      server2.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http2.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http2.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server2, req, socket, code, message, headers) {
      if (server2.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server2.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// ../meitounao/src/server.js
import http from "node:http";
import { readFileSync as readFileSync2 } from "node:fs";
import { gzipSync } from "node:zlib";
import { randomBytes as randomBytes2, createHash as createHash2 } from "node:crypto";
import { fileURLToPath } from "node:url";

// node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);

// ../meitounao/src/dota.js
var DOTA = [
  [
    "dota_hero",
    "Dota 2 英雄",
    "⚔️",
    {
      a: "我的主属性是力量吗？|力量",
      b: "我的主属性是敏捷吗？|敏捷",
      c: "我的主属性是智力吗？|智力",
      d: "我是全才英雄吗？|全才",
      e: "我是近战英雄吗？|近战/!远程",
      f: "我有「核心」定位吗？|核心/大哥/一号位",
      g: "我有「辅助」定位吗？|辅助/酱油",
      h: "我有「先手」定位吗？|先手/开团",
      i: "我有「逃生」定位吗？|逃生/逃跑/位移",
      j: "我有「耐久」定位吗？|耐久/肉/坦克",
      k: "我有「推进」定位吗？|推进/推塔",
      l: "我是女性角色吗？|女/!男"
    },
    `@h/antimage@敌法师:befi @h/axe@斧王:aefhj @h/bane@祸乱之源:dgj @h/bloodseeker@血魔:befh @h/crystal_maiden@水晶室女:cgl @h/drow_ranger@卓尔游侠:bfkl @h/earthshaker@撼地者:aegh @h/juggernaut@主宰:befik @h/mirana@米拉娜:bfgil @h/morphling@变体精灵:bfij @h/nevermore@影魔:bf @h/phantom_lancer@幻影长矛手:befik @h/puck@帕克:chi @h/pudge@帕吉:aehj @h/razor@雷泽:bfjk @h/sand_king@沙王:deghi @h/storm_spirit@风暴之灵:cfhi @h/sven@斯温:aefhj @h/tiny@小小:aefhjk @h/vengefulspirit@复仇之魂:bghil @h/windrunner@风行者:dfgil @h/zuus@宙斯:cf @h/kunkka@昆卡:aefghj @h/lina@莉娜:cfgl @h/lion@莱恩:cgh @h/shadow_shaman@暗影萨满:cghk @h/slardar@斯拉达:aefhij @h/tidehunter@潮汐猎人:aefhj @h/witch_doctor@巫医:cg @h/lich@巫妖:cg @h/riki@力丸:befi @h/enigma@谜团:dhk @h/tinker@修补匠:cfk @h/sniper@狙击手:bf @h/necrolyte@瘟疫法师:cfj @h/warlock@术士:cgh @h/beastmaster@兽王:dehj @h/queenofpain@痛苦女王:cfil @h/venomancer@剧毒术士:dghk @h/faceless_void@虚空假面:befhij @h/skeleton_king@冥魂大帝:aefghj @h/death_prophet@死亡先知:dfkl @h/phantom_assassin@幻影刺客:befil @h/pugna@帕格纳:ck @h/templar_assassin@圣堂刺客:bfil @h/viper@冥界亚龙:bfhj @h/luna@露娜:bfkl @h/dragon_knight@龙骑士:aefhjk @h/dazzle@戴泽:dg @h/rattletrap@发条技师:aehj @h/leshrac@拉席克:cfgk @h/furion@自然先知:dfik @h/life_stealer@噬魂鬼:aefij @h/dark_seer@黑暗贤者:cehi @h/clinkz@克林克兹:bfik @h/omniknight@全能骑士:aegj @h/enchantress@魅惑魔女:cgjkl @h/huskar@哈斯卡:afhj @h/night_stalker@暗夜魔王:aefhj @h/broodmother@育母蜘蛛:befikl @h/bounty_hunter@赏金猎人:bei @h/weaver@编织者:bfi @h/jakiro@杰奇洛:cgk @h/batrider@蝙蝠骑士:dhi @h/chen@陈:cgk @h/spectre@幽鬼:befijl @h/ancient_apparition@远古冰魄:cg @h/doom_bringer@末日使者:aefhj @h/ursa@熊战士:befj @h/spirit_breaker@裂魂人:aefhij @h/gyrocopter@矮人直升机:bf @h/alchemist@炼金术士:aefghj @h/invoker@祈求者:cfik @h/silencer@沉默术士:cfgh @h/obsidian_destroyer@殁境神蚀者:cf @h/lycan@狼人:aefijk @h/brewmaster@酒仙:defhj @h/shadow_demon@暗影恶魔:cgh @h/lone_druid@独行德鲁伊:bfjk @h/chaos_knight@混沌骑士:aefhjk @h/meepo@米波:defhik @h/treant@树精卫士:aeghij @h/ogre_magi@食人魔魔法师:aeghj @h/undying@不朽尸王:aegj @h/rubick@拉比克:cg @h/disruptor@干扰者:cgh @h/nyx_assassin@司夜刺客:dehi @h/naga_siren@娜迦海妖:befghikl @h/keeper_of_the_light@光之守卫:cg @h/wisp@艾欧:dgi @h/visage@维萨吉:dgjk @h/slark@斯拉克:befi @h/medusa@美杜莎:bfjl @h/troll_warlord@巨魔战将:bfjk @h/centaur@半人马战行者:aehij @h/magnataur@马格纳斯:dehi @h/shredder@伐木机:aeij @h/bristleback@钢背兽:aefhj @h/tusk@巨牙海民:aeh @h/skywrath_mage@天怒法师:cg @h/abaddon@亚巴顿:defgj @h/elder_titan@上古巨神:aehj @h/legion_commander@军团指挥官:aefhjl @h/techies@工程师:d @h/ember_spirit@灰烬之灵:befhi @h/earth_spirit@大地之灵:aehij @h/abyssal_underlord@孽主:aegij @h/terrorblade@恐怖利刃:befk @h/phoenix@凤凰:aghi @h/oracle@神谕者:cgi @h/winter_wyvern@寒冬飞龙:cgl @h/arc_warden@天穹守望者:dfi @h/monkey_king@齐天大圣:befhi @h/dark_willow@邪影芳灵:cgil @h/pangolier@石鳞剑士:defhij @h/grimstroke@天涯墨客:cgi @h/hoodwink@森海飞霞:bgil @h/void_spirit@虚无之灵:defi @h/snapfire@电炎绝手:dgil @h/mars@玛尔斯:aefhj @h/ringmaster@百戏大王:cgi @h/dawnbreaker@破晓辰星:aefjl @h/marci@玛西:defghil @h/primal_beast@獸:aehj @h/muerta@琼英碧灵:cfl @h/kez@凯:befi @h/bex@贝格至友:cghjk @h/largo@朗戈:aegj`
  ],
  [
    "dota_item",
    "Dota 2 物品",
    "🛡️",
    {
      a: "我是由小件合成的吗？|合成",
      b: "我的价格在 4000 以上吗？|4000/四千/大件",
      c: "我的价格低于 1000 吗？|1000/一千/便宜",
      d: "我可以主动使用吗？|主动/使用",
      e: "我是鞋子吗？|鞋",
      f: "我是消耗品吗？|消耗",
      g: "我加攻击力吗？|攻击力",
      h: "我加护甲吗？|护甲",
      i: "我加力量、敏捷或智力吗？|属性/力量/敏捷/智力",
      j: "我的名字听起来像武器吗？|武器",
      k: "我在神秘商店出售吗？|神秘商店"
    },
    `@i/blink@闪烁匕首:d @i/overwhelming_blink@盛势闪光:abdi @i/swift_blink@迅疾闪光:abdi @i/arcane_blink@秘奥闪光:abdi @i/blades_of_attack@攻击之爪:cgj @i/broadsword@阔剑:gj @i/chainmail@锁子甲:ch @i/splintmail@片甲:ch @i/claymore@大剑:gj @i/helm_of_iron_will@铁意头盔:ch @i/mithril_hammer@秘银锤:gj @i/platemail@板甲:hk @i/quarterstaff@短棍:cgj @i/quelling_blade@压制之刃:cdgj @i/faerie_fire@仙灵之火:cdfg @i/infused_raindrop@凝魂之露:c @i/wind_lace@风灵之纹:c @i/ring_of_protection@守护指环:ch @i/moon_shard@银月之晶:abdf @i/gauntlets@力量手套:ci @i/slippers@敏捷便鞋:ci @i/mantle@智力斗篷:ci @i/branches@铁树枝干:cdi @i/belt_of_strength@力量腰带:ci @i/boots_of_elves@精灵布带:ci @i/robe@法师长袍:ci @i/circlet@圆环:ci @i/crown@王冠:ci @i/diadem@宝冕:i @i/ogre_axe@食人魔之斧:ij @i/blade_of_alacrity@欢欣之刃:ij @i/staff_of_wizardry@魔力法杖:ij @i/ultimate_orb@极限法球:ik @i/gloves@加速手套:c @i/blitz_knuckles@闪电指套: @i/lifesteal@吸血面具:c @i/voodoo_mask@巫毒面具:c @i/ring_of_regen@回复戒指:c @i/sobi_mask@贤者面罩:c @i/boots@速度之靴:ce @i/gem@真视宝石:c @i/shawl@披巾:c @i/cloak@抗魔斗篷:c @i/talisman_of_evasion@闪避护符:k @i/cheese@奶酪:df @i/magic_stick@魔棒:cdj @i/magic_wand@魔杖:acdij @i/ghost@幽魂权杖:dij @i/clarity@净化药水:cdf @i/enchanted_mango@魔法芒果:cdf @i/blood_grenade@血腥榴弹:cdf @i/bloodslinger@血腥投带:acdi @i/flask@治疗药膏:cdf @i/dust@显影之尘:cdf @i/bottle@魔瓶:cd @i/ward_observer@侦察守卫:df @i/ward_sentry@岗哨守卫:cdf @i/tango@树之祭祀:cdf @i/tpscroll@回城卷轴:cdf @i/travel_boots@远行鞋:ae @i/phase_boots@相位鞋:adegh @i/demon_edge@恶魔刀锋:gjk @i/eagle@鹰歌弓:ijk @i/reaver@掠夺者之斧:ijk @i/relic@圣者遗物:gk @i/hyperstone@振奋宝石:k @i/ring_of_health@治疗指环:ck @i/ring_of_tarrasque@恐鳌之戒:k @i/void_stone@虚无宝石:ck @i/tiara_of_selemene@赛莉蒙妮之冠:k @i/mystic_staff@神秘法杖:ijk @i/energy_booster@能量之球:ck @i/point_booster@精气之球:k @i/vitality_booster@活力之球:k @i/fluffy_hat@毛毛帽:ck @i/wizard_hat@巫师帽:c @i/power_treads@动力鞋:ade @i/phylactery@灵匣:ai @i/caduceus@双蛇杖:abdij @i/hand_of_midas@迈达斯之手:ad @i/oblivion_staff@空明杖:aij @i/witch_blade@巫师之刃:ahij @i/pers@坚韧球:a @i/bracer@护腕:aci @i/wraith_band@怨灵系带:achi @i/null_talisman@空灵挂件:aci @i/mekansm@梅肯斯姆:adh @i/vladmir@弗拉迪米尔的祭品:agh @i/ristuls_devotion@瑞斯图尔的奉献:agh @i/buckler@玄冥盾牌:ach @i/ring_of_basilius@王者之戒:ac @i/holy_locket@圣洁吊坠:adi @i/pipe@洞察烟斗:ad @i/urn_of_shadows@影之灵龛:acdhi @i/headdress@恢复头巾:ac @i/sheepstick@邪恶镰刀:abdij @i/orchid@紫怨:adgi @i/bloodthorn@血棘:abdgi @i/echo_sabre@回音战刃:agij @i/cyclone@Eul的神圣法杖:adij @i/wind_waker@风之杖:abdij @i/aether_lens@以太透镜:a @i/force_staff@原力法杖:adij @i/hurricane_pike@飓风长戟:abdij @i/dagon@达贡之神力:adi @i/ultimate_scepter@阿哈利姆神杖:abij @i/ultimate_scepter_2@阿哈利姆福佑:ab @i/aghanims_shard@阿哈利姆魔晶: @i/refresher@刷新球:abd @i/assault@强袭胸甲:abh @i/heart@恐鳌之心:abi @i/black_king_bar@黑皇杖:abdgij @i/aegis@不朽之守护: @i/shivas_guard@希瓦的守护:abdh @i/bloodstone@血精石:abdi @i/sphere@林肯法球:abdi @i/lotus_orb@清莲宝珠:adh @i/meteor_hammer@陨星锤:adij @i/starforge@锻星炉:abdi @i/nullifier@否决坠饰:abdgh @i/aeon_disk@永恒之盘:a @i/kaya@慧光:ai @i/refresher_shard@刷新球碎片:df @i/spirit_vessel@魂之灵瓮:adhi @i/essence_distiller@精之灵器:adhi @i/vanguard@先锋盾:a @i/crimson_guard@赤红甲:adh @i/blade_mail@刃甲:adghj @i/soul_booster@振魂石:a @i/consecrated_wraps@圣化护服:ai @i/crellas_crozier@克莱拉牧杖:abdij @i/rapier@圣剑:abdgj @i/monkey_king_bar@金箍棒:abgj @i/radiance@辉耀:abdg @i/butterfly@蝴蝶:abgi @i/greater_crit@代达罗斯之殇:abg @i/basher@碎颅锤:agij @i/bfury@狂战斧:adgj @i/manta@幻影斧:abdij @i/lesser_crit@水晶剑:agj @i/dragon_lance@魔龙枪:aij @i/armlet@莫尔迪基安的臂章:adgh @i/invis_sword@影刃:adgj @i/silver_edge@白银之锋:abdg @i/sange_and_yasha@散夜对剑:abij @i/kaya_and_sange@散慧对剑:abij @i/yasha_and_kaya@慧夜对剑:abij @i/satanic@撒旦之邪力:abdgi @i/mjollnir@雷神之锤:abdgj @i/skadi@斯嘉蒂之眼:abi @i/sange@散华:ai @i/helm_of_the_dominator@支配头盔:adhi @i/maelstrom@漩涡:ag @i/gungir@缚灵索:abdi @i/desolator@黯灭:ag @i/yasha@夜叉:aij @i/mask_of_madness@疯狂面具:adg @i/diffusal_blade@净魂之刃:adij @i/disperser@散魂剑:abdij @i/ethereal_blade@虚灵之刃:abdij @i/soul_ring@灵魂之戒:acdhi @i/arcane_boots@奥术鞋:ade @i/octarine_core@玲珑心:ab @i/orb_of_venom@淬毒之珠:c @i/blight_stone@枯萎之珠:c @i/orb_of_corrosion@腐蚀之珠:aci @i/orb_of_frost@冰霜之珠:c @i/falcon_blade@猎鹰战刃:agj @i/mage_slayer@法师克星:ag @i/ancient_janggo@韧鼓:adi @i/boots_of_bearing@宽容之靴:abdei @i/solar_crest@炎阳纹章:adh @i/pavise@长盾:adh @i/smoke_of_deceit@诡计之雾:cdf @i/veil_of_discord@纷争面纱:adi @i/devastator@圣斧:abhij @i/guardian_greaves@卫士胫甲:abdeh @i/rod_of_atos@阿托斯之棍:adij @i/abyssal_blade@深渊之刃:abdgij @i/heavens_halberd@天堂之戟:adhij @i/skypiercer@破天之矛:abdhij @i/tranquil_boots@静谧之鞋:ace @i/shadow_amulet@暗影护符:cd @i/glimmer_cape@微光披风:ad @i/harpoon@鱼叉:abdgij @i/roshans_banner@肉山的战旗:dfg @i/horn_of_battle_greater@大战斗号角:df @i/specialists_array@行家阵列:a @i/hydras_breath@怪蛇之息:ab @i/chasm_stone@裂隙之石:c @i/berserkers_sabatons@莫尔迪基安的护足:abdegh`
  ]
];

// ../meitounao/src/packs.js
var RAW = [
  [
    "animal",
    "动物世界",
    "🐯",
    {
      a: "我是哺乳动物吗？|哺乳",
      b: "我吃肉吗？|吃肉/肉食",
      c: "我比人大吗？|比人大/体型大",
      d: "人们会把我当宠物或家畜养吗？|宠物/家畜/家养",
      e: "我身上有条纹或斑点吗？|条纹/斑点/花纹",
      f: "我有长长的尾巴吗？|尾巴",
      g: "我头上长角吗？|角",
      h: "我擅长爬树吗？|爬树/树上"
    },
    `🐯老虎:abcef 🦁狮子:abcf 🐘大象:ac 🦒长颈鹿:acefg 🦓斑马:acef 🐼熊猫:ach 🐻棕熊:abch 🐵猴子:afh 🦍大猩猩:ac 🐺狼:abf 🦊狐狸:abf 🐰兔子:ad 🐱猫:abdfh 🐶狗:abdf 🐴马:acdf 🐮奶牛:acdefg 🐷猪:ad 🐑绵羊:ad 🐐山羊:adg 🦌鹿:ag 🐫骆驼:acd 🦏犀牛:acg 🦛河马:ac 🐨考拉:ah 🦘袋鼠:acf 🐹仓鼠:ad 🐿️松鼠:afh 🦔刺猬:a 🦇蝙蝠:a 🐆豹子:abefh 🦝浣熊:abefh 🦥树懒:ah 🐊鳄鱼:bcf 🐍蛇:bfh 🐢乌龟:d 🦎蜥蜴:bfh`
  ],
  [
    "bugbird",
    "飞鸟与小虫",
    "🦋",
    {
      a: "我是鸟吗？|鸟",
      b: "我会飞吗？|飞",
      c: "我是昆虫吗？|昆虫/虫",
      d: "我会叮人、咬人或蜇人吗？|咬/叮/蜇",
      e: "我会发出好听或响亮的叫声吗？|叫/唱歌/声音",
      f: "我颜色很鲜艳吗？|鲜艳/颜色",
      g: "我常在夜里活动吗？|夜/晚上",
      h: "我喜欢待在水边或水里吗？|水"
    },
    `🦅老鹰:ab 🦉猫头鹰:abeg 🦆鸭子:abeh 🦢天鹅:abh 🦜鹦鹉:abef 🦚孔雀:abf 🐧企鹅:ah 🦩火烈鸟:abfh 🐔公鸡:aef 🦃火鸡:ae 🕊️鸽子:ab @game-icons/sparrow@麻雀:abe 🐦‍⬛乌鸦:abe 🪿大鹅:adeh @game-icons/ostrich@鸵鸟:a 🐤小鸡:a 🦋蝴蝶:bcf 🐝蜜蜂:bcd 🐞瓢虫:bcf 🐜蚂蚁:cd 🦟蚊子:bcdg 🪰苍蝇:bc 🪳蟑螂:bcg 🦗蟋蟀:ceg 🪲甲虫:bc 🕷️蜘蛛:d 🦂蝎子:dg 🐌蜗牛: 🐛毛毛虫:c 🪱蚯蚓: @nodo/firefly@萤火虫:bcg @uix/cicada@知了:bce @game-icons/praying-mantis@螳螂:bc @game-icons/dragonfly@蜻蜓:bcfh @game-icons/centipede@蜈蚣:dg @nodo/moth@飞蛾:bcg`
  ],
  [
    "ocean",
    "海洋馆",
    "🐙",
    {
      a: "我是鱼类吗？|鱼类/是鱼",
      b: "我有硬壳吗？|壳",
      c: "我比人大吗？|比人大/体型大",
      d: "人们常把我端上餐桌吗？|好吃/餐桌/能吃",
      e: "我对人有危险吗？|危险/毒/攻击",
      f: "我需要浮上水面呼吸吗？|呼吸/哺乳",
      g: "我有触手或很多条腿吗？|触手/腿",
      h: "我几乎不怎么移动吗？|移动/不动"
    },
    `🐙章鱼:dg 🦑鱿鱼:dg 🦀螃蟹:bdg 🦞龙虾:bdg 🦐虾:bdg 🐡河豚:ade @game-icons/clownfish@小丑鱼:a @game-icons/salmon@三文鱼:ad 🦈大白鲨:ace 🐬海豚:cf 🐳蓝鲸:cf 🐋座头鲸:cf 🦭海豹:f 🐚海螺:bdh 🦪生蚝:bdh 🪼水母:eg 🪸珊瑚:h @game-icons/sea-turtle@海龟:bf 🦦海獭:f @game-icons/seahorse@海马:a 🐠热带鱼:a @game-icons/sea-star@海星:h @game-icons/sea-urchin@海胆:bdh @game-icons/giant-squid@大王乌贼:ceg @game-icons/nautilus-shell@鹦鹉螺:bg @game-icons/manta-ray@蝠鲼:ac @own/sperm-whale@抹香鲸:cf @game-icons/angler-fish@鮟鱇鱼:a 🐧企鹅:f @game-icons/algae@海藻:dh @game-icons/oyster-pearl@珍珠贝:bh @game-icons/walrus-head@海象:cef @game-icons/eel@鳗鱼:ad @game-icons/scallop@扇贝:bd`
  ],
  [
    "fruitveg",
    "果蔬摊",
    "🍓",
    {
      a: "我是水果吗？|水果",
      b: "我的外皮是红色的吗？|红",
      c: "我的外皮是绿色的吗？|绿",
      d: "吃我之前通常要剥皮或削皮吗？|皮",
      e: "我通常要煮熟才吃吗？|熟/煮/炒",
      f: "我长在地下吗？|地下/土里",
      g: "我的味道是甜的吗？|甜",
      h: "我比拳头小吗？|拳头/小"
    },
    `🍎苹果:abg 🍐梨:ag 🍊橘子:adgh 🍋柠檬:ah 🍌香蕉:adg 🍉西瓜:acg 🍇葡萄:agh 🍓草莓:abgh 🫐蓝莓:agh 🍈哈密瓜:adg 🍒樱桃:abgh 🍑桃子:ag 🥭芒果:adg 🍍菠萝:adg 🥥椰子:ag 🥝猕猴桃:adgh 🍅番茄:b 🍆茄子:e 🥑牛油果:acd 🥦西兰花:ce 🥬小白菜:ce 🥒黄瓜:c 🌶️辣椒:be 🌽玉米:deg 🥕胡萝卜:ef 🧄大蒜:dfh 🧅洋葱:def 🥔土豆:def 🍠红薯:defg 🍄蘑菇:eh 🫛豌豆:cegh 🫚生姜:fh @game-icons/pumpkin@南瓜:eg 🫑青椒:c 🥜花生:fh 🌰栗子:deh 🫒橄榄:ah 🍋‍🟩青柠:acdh @game-icons/cabbage@卷心菜:ce`
  ],
  [
    "food",
    "深夜食堂",
    "🍜",
    {
      a: "我是中国菜吗？|中国/中餐",
      b: "我是主食吗？|主食/饱",
      c: "我通常带汤吗？|汤",
      d: "我里面有肉吗？|肉",
      e: "我是油炸或煎出来的吗？|炸/煎",
      f: "吃我可以直接用手拿吗？|手",
      g: "我通常是辣的吗？|辣",
      h: "我是快餐店常见的吗？|快餐"
    },
    `🍜拉面:bcd 🍣寿司:bf 🍕披萨:bfh 🍔汉堡:bdefh 🍟薯条:efh 🌭热狗:bdfh 🌮墨西哥塔可:bdfg 🌯墨西哥卷饼:bdfg 🍝意大利面:b 🥟饺子:abd 🍤炸虾:ef 🍗炸鸡腿:defh 🥩牛排:de 🍲火锅:acdg 🍚白米饭:ab 🥣粥:abc 🥖法棍:bf 🍢关东煮:cf 🍛咖喱饭:bdg 🥪三明治:bfh 🥗蔬菜沙拉:h 🍙饭团:bf 🍱便当:bd 🦞大龙虾:f 🦀大闸蟹:adf 🍞吐司:bf 🍳煎蛋:e 🧆炸丸子:ef 🥓培根:de 🧀奶酪: 🥙中东口袋饼:bdf 🥯贝果:bf 🍥鱼板:c 🥠幸运饼干:f 🥘西班牙海鲜饭:bd @iconito/tofu@豆腐:a @iconito/sausage@香肠:def @iconito/ham@火腿:d @nodo/skewer@烤串:adfg`
  ],
  [
    "dessert",
    "甜品与饮料",
    "🧋",
    {
      a: "我是喝的吗？|喝/饮料",
      b: "我通常是冰的吗？|冰/冷",
      c: "我含有牛奶吗？|奶",
      d: "我里面有巧克力吗？|巧克力",
      e: "我能让人提神吗？|提神/咖啡因/茶",
      f: "我含酒精吗？|酒",
      g: "我是烤出来的吗？|烤",
      h: "小朋友特别喜欢我吗？|小孩/小朋友"
    },
    `🧋珍珠奶茶:abceh 🍦冰淇淋:bch 🍨圣代:bch 🍰草莓蛋糕:cgh 🎂生日蛋糕:cgh 🍫巧克力:cdh 🍩甜甜圈:h 🍪曲奇饼干:gh 🍮焦糖布丁:cgh 🍭棒棒糖:h 🍬糖果:h 🍯蜂蜜: ☕热咖啡:ae 🍵绿茶:ae 🥛牛奶:ach 🧃果汁:abh 🥤可乐:abeh 🍺啤酒:abf 🍷红酒:af 🍸鸡尾酒:abf 🍾香槟:abf 🥃威士忌:af 🧊冰块:b 🍧刨冰:bh 🥧派:g 🧁纸杯蛋糕:gh 🍡三色团子:h 🥮月饼:g 🥐可颂:g 🥞松饼:ch 🧇华夫饼:cg 🍶清酒:af 🍿爆米花:h 🫖一壶红茶:ae 🧉马黛茶:ae @own/cotton-candy@棉花糖:h @game-icons/candy-canes@拐杖糖:h @game-icons/jelly@果冻:h @iconito/cheesecake@芝士蛋糕:cg @iconito/brownie@布朗尼:dg @iconito/smoothie@水果奶昔:abch`
  ],
  [
    "job",
    "各行各业",
    "👩‍🚒",
    {
      a: "我工作时要穿制服吗？|制服",
      b: "我的工作有危险吗？|危险",
      c: "我主要在室内工作吗？|室内/办公室",
      d: "我的工作和艺术或表演有关吗？|艺术/表演",
      e: "我需要救人或帮助病人吗？|救/病人",
      f: "我需要开交通工具吗？|开车/驾驶",
      g: "我经常要用电脑吗？|电脑",
      h: "我需要很好的体力吗？|体力/力气"
    },
    `👨‍⚕️医生:ace 👩‍🚒消防员:abefh 👮警察:abefh 👨‍🏫老师:cg 👨‍🍳厨师:ach 👨‍🌾农民:fh 👷建筑工人:abh 👨‍✈️飞行员:abf 👩‍🚀宇航员:abfh 👨‍⚖️法官:acg 👩‍💻程序员:cg 👨‍🔬科学家:acg 👩‍🎨画家:cd 👩‍🎤摇滚歌手:cd 💃舞蹈演员:cdh 👨‍🔧修理工:ah 🕵️侦探:b 💂皇家卫兵:ab 🤡小丑:adh 🤠牛仔:bh 🥷忍者:abh 👨‍🏭焊接工人:abh 👩‍💼白领:cg 🤹杂技演员:dh 🏇赛马骑师:abh 🚴自行车手:ah 🏋️举重运动员:h 🧑‍🎓大学生:cg @game-icons/miner@矿工:abh @game-icons/pirate-captain@海盗船长:bf @game-icons/blacksmith@铁匠:bch @game-icons/lucky-fisherman@渔夫:bfh @hugeicons/waiter@服务员:ac`
  ],
  [
    "country",
    "环游世界",
    "🌍",
    {
      a: "我在亚洲吗？|亚洲",
      b: "我在欧洲吗？|欧洲",
      c: "我在美洲吗？|美洲",
      d: "我在南半球吗？|南半球",
      e: "我是岛国吗？|岛",
      f: "我的国旗上有红色吗？|红/国旗",
      g: "我办过夏季奥运会吗？|奥运",
      h: "我的官方语言有英语吗？|英语"
    },
    `🇨🇳中国:afg 🇯🇵日本:aefg 🇰🇷韩国:afg 🇹🇭泰国:af 🇻🇳越南:af 🇮🇳印度:ah 🇸🇬新加坡:aefh 🇮🇩印度尼西亚:adef 🇲🇾马来西亚:af 🇵🇭菲律宾:aefh 🇦🇺澳大利亚:dfgh 🇳🇿新西兰:defh 🇬🇧英国:befgh 🇫🇷法国:bfg 🇩🇪德国:bfg 🇮🇹意大利:bfg 🇪🇸西班牙:bfg 🇵🇹葡萄牙:bf 🇬🇷希腊:bg 🇨🇭瑞士:bf 🇳🇱荷兰:bfg 🇸🇪瑞典:bg 🇳🇴挪威:bf 🇫🇮芬兰:bg 🇮🇸冰岛:bef 🇷🇺俄罗斯:bfg 🇹🇷土耳其:af 🇪🇬埃及:f 🇿🇦南非:dfh 🇰🇪肯尼亚:dfh 🇺🇸美国:cfgh 🇨🇦加拿大:cfgh 🇲🇽墨西哥:cfg 🇧🇷巴西:cdg 🇦🇷阿根廷:cd 🇨🇺古巴:cef`
  ],
  [
    "place",
    "名胜地标",
    "🗼",
    {
      a: "我是人建造的吗？|人造/建造/建筑",
      b: "我在亚洲吗？|亚洲",
      c: "我在欧洲吗？|欧洲",
      d: "我有几百年以上的历史吗？|历史/古",
      e: "我很高吗？|高",
      f: "我是自然景观吗？|自然/风景",
      g: "我是一个具体的著名景点吗？|著名/具体/景点",
      h: "我和水有关吗？|水/海/河"
    },
    `@icon-park/eiffel-tower@埃菲尔铁塔:aceg 🗽自由女神像:aegh @icon-park/great-wall@长城:abdg @own/pyramid@金字塔:adeg 🗻富士山:befg @icon-park/taj-mahal@泰姬陵:abdg @hugeicons/colosseum@罗马斗兽场:acdg @game-icons/sydney-opera-house@悉尼歌剧院:agh @game-icons/clock-tower@伦敦大本钟:aceg @game-icons/tower-bridge@伦敦塔桥:acegh 🗼东京塔:abeg @mingcute/temple-of-heaven-fill@天坛:abdg @game-icons/rialto-bridge@威尼斯里亚托桥:acdgh @icon-park/tower-of-pisa@比萨斜塔:acdeg @game-icons/louvre-pyramid@卢浮宫:acdg @mingcute/burj-khalifa-tower-fill@哈利法塔:abeg @mingcute/burj-al-arab-fill@迪拜帆船酒店:abegh @mingcute/christ-the-redeemer-fill@里约基督像:aeg 🗿复活节岛石像:adgh @game-icons/saint-basil-cathedral@圣瓦西里大教堂:acdg @game-icons/greek-temple@帕特农神庙:acdg @game-icons/egyptian-sphinx@狮身人面像:adg @game-icons/dolmen@巨石阵:acdg 🏜️沙漠:f 🏝️热带小岛:fh 🌋火山:ef @mdi/waterfall@瀑布:fh ⛩️神社鸟居:abd 🏰城堡:ade 🎡摩天轮:ae @icon-park/pagoda@宝塔:abde @game-icons/windmill@荷兰风车:ace 🏔️雪山:ef @noto/lighthouse@灯塔:aeh ⛲喷泉:ah 🏟️体育场:a`
  ],
  [
    "vehicle",
    "交通工具",
    "🚀",
    {
      a: "我在天上飞吗？|飞/天上",
      b: "我在水里走吗？|水",
      c: "我有轮子吗？|轮",
      d: "我需要油或电才能动吗？|油/电/动力",
      e: "我能坐十个人以上吗？|多人/十个人/很多人",
      f: "我属于公共交通吗？|公共",
      g: "我用于紧急救援吗？|救援/紧急",
      h: "普通人家里会有我吗？|家里"
    },
    `🚗小轿车:cdh 🚌公交车:cdef 🚕出租车:cdf 🚲自行车:ch 🛵电动车:cdh 🏍️摩托车:cdh 🚂蒸汽火车:cde 🚄高铁:cdef 🚇地铁:cdef 🚋有轨电车:cdef ✈️客机:acdef 🚁直升机:ad 🚀火箭:ad @game-icons/air-balloon@热气球:ad ⛵帆船:b 🚢邮轮:bde 🛶独木舟:b 🚤快艇:bd 🚑救护车:cdg 🚒消防车:cdg 🚓警车:cdg 🚜拖拉机:cd 🚚货车:cd 🛴滑板车:ch 🛹滑板:ch 🛸飞碟:ad 🚡缆车:de 🏎️赛车:cd 🚐面包车:cd 🛷雪橇: @game-icons/old-wagon@马车:c 🪂降落伞:a ⛴️渡轮:bdef @mdi/submarine@潜水艇:bde @mdi/excavator@挖掘机:d @icon-park/boy-stroller@婴儿车:ch`
  ],
  [
    "sport",
    "运动场",
    "⚽",
    {
      a: "我需要用球吗？|球",
      b: "我是团队项目吗？|团队/队",
      c: "我需要在水里或冰雪上进行吗？|水/冰/雪",
      d: "我有身体对抗吗？|对抗/打架",
      e: "我要用拍子、杆子或棍子吗？|拍/杆/棍",
      f: "我通常在室内进行吗？|室内",
      g: "一个人也能玩我吗？|一个人/单人",
      h: "我是夏季奥运会项目吗？|奥运"
    },
    `⚽足球:abdh 🏀篮球:abdfh 🏐排球:abfh 🏈美式橄榄球:abd ⚾棒球:abe 🎾网球:aeh 🏓乒乓球:aefh 🏸羽毛球:efh ⛳高尔夫:aegh 🎳保龄球:afg 🎱台球:aefg 🏒冰球:bcdef 🏊游泳:cgh 🤿潜水:cg 🏄冲浪:cgh ⛷️滑雪:ceg ⛸️花样滑冰:cfg 🥊拳击:dfh 🥋跆拳道:dfh 🤼摔跤:dfh 🤺击剑:fh 🏹射箭:gh 🏋️举重:fgh 🤸体操:fgh 🏃跑步:gh 🚴公路自行车:gh 🧗攀岩:gh 🏇赛马:  🛹滑板:gh 🎯飞镖:fg 🧘瑜伽:fg 🚣划艇:bceh 🏉英式橄榄球:abdh 🏏板球:abeh 🤾手球:abdfh 🥏飞盘:b 🏂单板滑雪:cg 🤽水球:abcdfh 🥌冰壶:bcf @mdi/jump-rope@跳绳:g`
  ],
  [
    "space",
    "科学与太空",
    "🪐",
    {
      a: "我在太空里吗？|太空/宇宙",
      b: "我是人造的吗？|人造/发明",
      c: "我是行星吗？|行星",
      d: "肉眼能看见我吗？|肉眼/看见",
      e: "我会发光或发热吗？|发光/发热/热",
      f: "我比地球大吗？|比地球大",
      g: "实验室里常见到我吗？|实验室",
      h: "我和人体或生命有关吗？|人体/生命/生物"
    },
    `☀️太阳:adef 🌕月亮:ad 🌍地球:acdh 🪐土星:acdf @game-icons/jupiter@木星:acdf @nodo/black-hole@黑洞:af ☄️彗星:ad 🌠流星:ade 🌌银河系:adef 🛰️人造卫星:ab 🚀火箭:bde 🔭天文望远镜:bd 🔬显微镜:bdg 🧪试管:bdg 🧲磁铁:dg 🧬基因:gh 🦠细菌:gh 🩸血液:dgh 🧠大脑:dh 🫀心脏:dh 🦴骨头:dh ⚛️原子:g 💡电灯泡:bde ⚡闪电:de 🌈彩虹:de 🌋火山:de @nodo/fossil@化石:dh 🤖机器人:bdg 🔋电池:bdg 🌡️温度计:bdg @mdi/space-station@空间站:abd 👩‍🚀宇航员:adh 👽外星人:ah 🛸飞碟:ad 🫁肺:dh 👁️眼球:dh 💊药片:bdgh 💉注射器:bdgh 🧫培养皿:bdgh 🧯灭火器:bdg 🥽护目镜:bdg`
  ],
  [
    "music",
    "乐器与音乐",
    "🎸",
    {
      a: "我是一件乐器吗？|乐器",
      b: "我有弦吗？|弦",
      c: "我要用嘴吹吗？|吹/嘴",
      d: "我是靠敲打或摇晃发声的吗？|敲/打/摇",
      e: "我有琴键吗？|键",
      f: "我是用来播放或录下声音的吗？|播放/听歌/录",
      g: "我大到很难随身带吗？|大/搬/带",
      h: "摇滚乐队里常有我吗？|摇滚/乐队"
    },
    `@game-icons/grand-piano@三角钢琴:abeg 🎹电子琴:aeh 🎸电吉他:abh 🪕班卓琴:ab 🎻小提琴:ab @iconoven/cello@大提琴:abg @own/erhu@二胡:ab @iconoven/lute@鲁特琴:ab 🪉竖琴:abg @uix/bass-guitar@贝斯:abh 🎺小号:ac 🎷萨克斯:ac @game-icons/french-horn@圆号:ac @game-icons/tuba@大号:acg @game-icons/clarinet@单簧管:ac 🪈长笛:ac @game-icons/pan-flute@排箫:ac @iconoven/harmonica@口琴:ac @game-icons/ocarina@陶笛:ac @game-icons/bagpipes@风笛:ac 🪗手风琴:ae @game-icons/drum-kit@架子鼓:adgh 🥁小军鼓:adh 🪘手鼓:ad 🪇沙锤:ad @game-icons/tambourine@铃鼓:ad @game-icons/gong@锣:ad @game-icons/xylophone@木琴:ad @uix/cymbal@钹:adh 🔔铃铛:ad 🎤麦克风:fh 🎧耳机:f 💿光盘:f 📻收音机:f 🎼乐谱: @nodo/gramophone@留声机:fg @streamline-ultimate-color/vinyl-record-player@黑胶唱机:f @game-icons/metronome@节拍器:`
  ],
  [
    "daily",
    "居家日常",
    "🛋️",
    {
      a: "我需要用电吗？|电",
      b: "我通常放在厨房吗？|厨房",
      c: "我通常放在卫生间吗？|卫生间/厕所/浴室",
      d: "一只手能拿起我吗？|手/拿/轻",
      e: "我是用来清洁的吗？|清洁/洗/干净",
      f: "我是家具吗？|家具",
      g: "人们每天都会用到我吗？|每天",
      h: "我和睡觉或休息有关吗？|睡/休息"
    },
    `🛋️沙发:fgh 🛏️床:fgh 🪑椅子:fg 🚪门:g 🪟窗户:g 🧻卫生纸:cdeg 🚽马桶:cg 🛁浴缸:ch 🚿淋浴:ceg 🪥牙刷:cdeg 🧼肥皂:cdeg 🧴洗发水:cdeg 🪞镜子:cg 🧹扫帚:de 🧺洗衣篮:d 🗑️垃圾桶:g @iconoven/frying-pan@平底锅:bd 🔪菜刀:bd 🥢筷子:bdg 🥄勺子:bdg 🫖茶壶:bd @icon-park/refrigerator@冰箱:abg 📺电视机:a @icon-park/desk-lamp@台灯:ad ⏰闹钟:adgh 🔑钥匙:dg ☂️雨伞:d 🕯️蜡烛:d 🧸毛绒玩具:dh 📱手机:adg 🔌电源插头:ad @icon-park/washing-machine@洗衣机:ae @icon-park/hair-dryer@吹风机:acd @nodo/fan@电风扇:a @game-icons/rice-cooker@电饭煲:ab @mdi/robot-vacuum@扫地机器人:ae`
  ],
  [
    "school",
    "校园与办公室",
    "✏️",
    {
      a: "我是用来写字或画画的吗？|写/画",
      b: "我是纸做的吗？|纸",
      c: "我需要用电吗？|电",
      d: "我能放进铅笔盒吗？|铅笔盒/小",
      e: "我是一门课吗？|课/科目",
      f: "我是一个地方吗？|地方/场所",
      g: "我和考试有关吗？|考试",
      h: "学生都不太喜欢我吗？|喜欢/讨厌"
    },
    `✏️铅笔:adg 🖊️圆珠笔:adg 🖍️蜡笔:ad 🖌️画笔:ad @noto/eraser@橡皮:dg 📏直尺:dg 📐三角板:dg ✂️剪刀:d 📎回形针:d 📌图钉:d 📚一摞书:bg 📓笔记本:b 📖打开的书:b 📝试卷:bgh 📅日历:b 🎒书包:  🖥️电脑:c 🖨️打印机:c @icon-park/projector@投影仪:c @flat-color-icons/calculator@计算器:cdg ➗数学:egh 🔤英语:eg ⚗️化学:eg ⚛️物理:egh 🎨美术:e 🎵音乐课:e ⚽体育课:e 🏫教学楼:fg @flat-color-icons/library@图书馆:f 🍽️食堂:f @mdi/bunk-bed@宿舍:f 🌍地理:eg 🗒️便签本:b @icon-park/certificate@毕业证书:b 🧮算盘: @icon-park/stapler@订书机: @icon-park/blackboard@黑板:a 🏆奖杯: 🎓学士帽: 📋写字板夹:`
  ],
  [
    "myth",
    "神话与童话",
    "🐉",
    {
      a: "我长得像人吗？|人形/人的样子/是人/像人",
      b: "我是女性吗？|女",
      c: "我是一件物品吗？|物品/东西/道具",
      d: "我会法术或带有魔力吗？|法术/魔法/魔力/超能力",
      e: "我是坏人或怪物吗？|坏/反派/怪物",
      f: "我来自希腊神话吗？|希腊",
      g: "我会飞吗？|飞",
      h: "我是动物或半人半兽吗？|动物/兽"
    },
    `🐉中国龙:dgh 🐲喷火龙:degh 🦄独角兽:dh 🐦‍🔥凤凰:dgh 🧜‍♀️美人鱼:abh 👸公主:ab 🤴王子:a 🧛吸血鬼:adeg 🧟僵尸:ae 🧚小仙女:abdg 🧙巫师:ad 🎅圣诞老人:adg 🧞灯神:adg 🧝精灵弓手:ad 👻幽灵:deg 👹赤鬼:ade 👺天狗:adeg 🧌山怪:ae 💀骷髅兵:ae 👼小天使:adg @game-icons/medusa-head@美杜莎:abdefh @game-icons/minotaur@牛头人:aefh @game-icons/pegasus@飞马:dfgh @game-icons/centaur@半人马:afh @game-icons/cyclops@独眼巨人:aef @game-icons/hydra@九头蛇:efh @game-icons/kraken-tentacle@北海巨妖:eh @game-icons/werewolf@狼人:eh @game-icons/anubis@阿努比斯:adh @game-icons/frankenstein-creature@科学怪人:ae @game-icons/rock-golem@石头巨人:ae 🔱海神三叉戟:cdf @game-icons/thor-hammer@雷神之锤:cdg @game-icons/sword-in-stone@石中剑:cd @game-icons/magic-lamp@阿拉丁神灯:cd @game-icons/beanstalk@魔豆藤:d 🪄魔杖:cd 🔮水晶球:cd`
  ],
  [
    "history",
    "历史人物",
    "📜",
    {
      a: "我是中国人吗？|中国",
      b: "我是女性吗？|女",
      c: "我当过国君或国家领导人吗？|皇帝/国王/领导/总统",
      d: "我是科学家或发明家吗？|科学/发明",
      e: "我是作家、诗人或思想家吗？|作家/诗人/思想/文学",
      f: "我是画家或音乐家吗？|画家/音乐/艺术",
      g: "我打过仗吗？|打仗/将军/战争",
      h: "我活在最近三百年内吗？|近代/三百年/现代"
    },
    `@icon-park/great-wall@(秦·始皇帝)秦始皇:ac @game-icons/cavalry@(蒙古·大汗)成吉思汗:cg @game-icons/jewel-crown@(唐·女皇)武则天:abc @game-icons/scroll-unfurled@(春秋·思想家)孔子:ae 🍶(唐·诗仙)李白:ae @game-icons/hut@(唐·诗圣)杜甫:ae @own/feather-fan@(三国·丞相)诸葛亮:ag @own/guandao@(三国·武将)关羽:ag @own/wei-flag@(三国·魏王)曹操:aceg 🌕(宋·词人)苏轼:ae @uix-solid/chrysanthemum@(宋·女词人)李清照:abe @game-icons/lamellar@(北朝·女将)花木兰:abg @own/junk-ship@(明·航海家)郑和:a @game-icons/pestle-mortar@(明·医学家)李时珍:ad @own/seismoscope@(汉·科学家)张衡:ade @own/writing-brush@(现代·作家)鲁迅:aeh @game-icons/grain-bundle@(现代·农学家)袁隆平:adh @game-icons/shiny-apple@(英国·物理学家)牛顿:dh @own/emc2@(德裔·物理学家)爱因斯坦:dh @game-icons/radioactive@(波兰裔·化学家)居里夫人:bdh @game-icons/light-bulb@(美国·发明家)爱迪生:dh @own/tesla-coil@(塞尔维亚裔·发明家)特斯拉:dh @game-icons/tortoise@(英国·生物学家)达尔文:deh @game-icons/telescope@(意大利·天文学家)伽利略:d @game-icons/vitruvian-man@(文艺复兴·全才)达芬奇:df @game-icons/sunflower@(荷兰·画家)梵高:fh @game-icons/grand-piano@(德国·作曲家)贝多芬:fh @game-icons/musical-score@(奥地利·作曲家)莫扎特:fh @game-icons/drama-masks@(英国·剧作家)莎士比亚:e @game-icons/jeweled-chalice@(古希腊·哲学家)苏格拉底:eg @own/bicorne@(法国·皇帝)拿破仑:cgh @game-icons/cleopatra@(古埃及·女王)埃及艳后:bc @game-icons/caesar@(古罗马·统帅)凯撒大帝:ceg @game-icons/top-hat@(美国·总统)林肯:cgh @game-icons/caravel@(意大利·航海家)哥伦布: @game-icons/old-lantern@(英国·护士)南丁格尔:bh`
  ],
  [
    "fashion",
    "衣橱与饰品",
    "👗",
    {
      a: "我是穿在上半身的吗？|上身/上半身",
      b: "我是穿在脚上的吗？|脚/鞋",
      c: "我是戴在头上或脸上的吗？|头/脸",
      d: "我主要是冬天用的吗？|冬/冷/保暖",
      e: "我主要是夏天用的吗？|夏/热",
      f: "我是首饰或配饰吗？|首饰/配饰/饰品",
      g: "我属于正式场合的打扮吗？|正式",
      h: "我是成对的吗？|对/双"
    },
    `👕T恤:ae 👔衬衫领带:ag 🧥大衣:ad 🤵礼服西装:ag 👗连衣裙:ae 👖牛仔裤: 🩳短裤:e 👙比基尼:ae 🩱连体泳衣:ae 🧦袜子:bh 👟运动鞋:bh 👠高跟鞋:bgh 👢长筒靴:bdh 🥾登山靴:bdh 🩴人字拖:beh 👞皮鞋:bgh 🥿平底鞋:bh 🩰芭蕾舞鞋:bh 🧤手套:dh 🧣围巾:df 🎩礼帽:cg 🧢棒球帽:c 👒草帽:ce 🕶️墨镜:cef 👓近视眼镜:c 💍戒指:f @icon-park/diamond-necklace@项链:fg @game-icons/earrings@耳环:cfh ⌚手表:f 👑皇冠:cfg 🎀蝴蝶结:cf 👜手提包:f 🎒双肩包: 👛钱包: 👘和服:ag 🥻纱丽:g @icon-park/necktie@领带:fg @nodo/sweater@毛衣:ad @ph/hoodie-fill@连帽卫衣:a @nodo/pajamas@睡衣: @icon-park/belt@腰带:f @icon-park/short-skirt@短裙:e 🥼白大褂:a 🎽运动背心:ae`
  ],
  [
    "fun",
    "娱乐与玩具",
    "🎡",
    {
      a: "我是玩具或游戏吗？|玩具/游戏",
      b: "我在游乐园里能见到吗？|游乐园",
      c: "我和电影有关吗？|电影",
      d: "我是现场表演的一部分吗？|表演/舞台",
      e: "我需要用电吗？|电",
      f: "我能一只手拿起来吗？|手/拿/小",
      g: "我需要两个人以上一起玩吗？|两个人/一起",
      h: "我通常在室外吗？|室外/户外"
    },
    `🎬电影场记板:cf 🎟️门票:bcf 🍿爆米花:bcf 🥤大杯可乐:bcf 📽️电影放映机:ce 🎥摄影机:ce 🎞️电影胶片:cf 🎪马戏团帐篷:bdh 🎩魔术师的帽子:df 🎭戏剧面具:df 🎮游戏手柄:aef 🕹️街机摇杆:ae 🎰老虎机:ae 🎡摩天轮:beh 🎠旋转木马:beh 🎢过山车:beh 🎲骰子:afg 🧩拼图:af ♟️国际象棋:afg 🃏扑克牌:afg 🀄麻将:afg 🎯飞镖盘:a 🪁风筝:ah 🪀悠悠球:af 🧸毛绒小熊:af 🪅彩罐:h 🎳保龄球:a 📺电视节目:e 🪩迪斯科球:de 🤹杂耍:d 🪄魔术棒:df 🎆烟花表演:bh ⛲音乐喷泉:beh ⛺露营:h 🎣钓鱼:h 🛝滑梯:abh 🪆俄罗斯套娃:af 🎈气球:abf 🤖玩具机器人:ae`
  ],
  [
    "festival",
    "节庆与天气",
    "🎆",
    {
      a: "我和节日或庆祝有关吗？|节日/庆祝",
      b: "我是一种天气或自然现象吗？|天气/自然",
      c: "我是中国传统的东西吗？|中国/传统",
      d: "我和寒冷有关吗？|冷/冬",
      e: "我能吃吗？|吃/食物",
      f: "我会带来危险吗？|危险/灾",
      g: "人们会拿我当礼物送吗？|礼物/送",
      h: "我会发出很大的声音吗？|吵/声音/响"
    },
    `🧧红包:acg 🏮红灯笼:ac 🎆烟花:afh 🧨鞭炮:acfh 🎄圣诞树:ad 🎁礼物盒:ag 🎅圣诞老人:ad 🎃南瓜灯:a 🎂生日蛋糕:aeg 🎈气球:ag 🎉礼花筒:ah 🎊彩球:a 🥮月饼:aceg 🎏鲤鱼旗:a 🎍新年门松:a 💒婚礼教堂:a 💐花束:ag 💌情书:ag 🥂碰杯庆祝:a 🎎人偶娃娃:ag @iconoven/lion-dance@舞狮:ach @uix/dragon-boat@龙舟:ach 🧦圣诞袜:ad 🌧️下雨:b ⛈️雷阵雨:bfh 🌨️下雪:bd ❄️雪花:bd ⛄雪人:d 🌪️龙卷风:bfh 🌫️大雾:bf 🌈彩虹:b ☀️晴天:b ☁️多云:b 🌀台风:bfh ⚡闪电:bf 🌋火山喷发:bfh 🌊巨浪:bfh 🍁红叶:b 🌸樱花:b ☔雨伞:g 🌙弯月:b`
  ]
];
RAW.unshift(...DOTA);
function parseCards(str) {
  return str.trim().split(/\s+/).map((tok) => {
    const m = tok.match(/^(?:@([^@]+)@|([^\u4e00-\u9fffA-Za-z@(]+))(?:\(([^)]+)\))?(.+):(\w*)$/u);
    if (!m) throw new Error("题库格式有误：" + tok);
    const [, k, emo, sub, name, tags] = m, d = k?.match(/^([hi])\/(.+)$/), c = { name, tags };
    if (d) c.url = (d[1] === "h" ? "heroes/icons/" : "items/") + d[2] + ".png";
    else c.k = k || emo;
    if (sub) c.sub = sub;
    return c;
  });
}
var PACKS = RAW.map(([id, name, icon, qs, cards]) => ({
  id,
  name,
  icon,
  qs: Object.entries(qs).map(([k, v]) => {
    const [text, kw] = v.split("|");
    return { k, text, kw: kw.split("/") };
  }),
  cards: parseCards(cards)
}));

// ../meitounao/src/engine.js
var LOOKS = 12;
var MAX_PLAYERS = 8;
var BOARD = 24;
var BOT_NAMES = ["豆包仔", "毛线团", "阿呆", "小纽扣", "胖丁当", "棉花球", "打盹侠"];
var rnd = (n) => Math.floor(Math.random() * n);
var shuffle = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = rnd(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
var clean = (s, n) => Array.from(String(s ?? "").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g, "").trim()).slice(0, n).join("");
var T = { deal: 5e3, answer: 25e3, talk: 6e4, result: 4500, decide: 15e3, drum: 3200, show: 4e3, roundEnd: 2e4 };
function judge(text, card, pack) {
  let m = text.match(/名字里有「(.+?)」/);
  if (m) return card.name.includes(m[1]) ? "y" : "n";
  m = text.match(/名字是 ?(\d+) ?个字/);
  if (m) return [...card.name].length === +m[1] ? "y" : "n";
  if (pack.qs) {
    for (const q of pack.qs) if (q.text === text) return card.tags.includes(q.k) ? "y" : "n";
  }
  m = text.match(/^我(?:就)?是[「“"]?(.+?)[」”"]?(?:吗|吧|么)?[?？!！]?$/);
  if (m && pack.cards.some((c) => c.name === m[1])) return card.name === m[1] ? "y" : "n";
  const said = pack.cards.map((c) => c.name).filter((n) => n.length > 1 && text.includes(n)).sort((a, b) => b.length - a.length)[0];
  if (said) return card.name === said ? "y" : "n";
  if (/[不没无非]/.test(text)) return "u";
  if (pack.qs) for (const q of pack.qs) for (const k of q.kw) {
    const inv = k[0] === "!";
    if (text.includes(inv ? k.slice(1) : k)) return card.tags.includes(q.k) !== inv ? "y" : "n";
  }
  return "u";
}
var DECK_MIN = 8;
var DECK_MAX = 120;
var DECKS_PER_ROOM = 6;
var ICON = /^[a-z][a-z0-9-]{0,30}\/[a-z0-9-]{1,60}$/;
var DOTA_URL = /^(?:heroes\/icons|items)\/[a-z0-9_]{2,40}\.png$/;
var IMG = /^data:image\/(?:webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/;
function checkCard(c) {
  const name = clean(c?.name, 12);
  if (!name) return null;
  const o = { name, tags: "" }, k = c.k ?? c.icon;
  if (typeof c.img === "string" && c.img.length < 4e4 && IMG.test(c.img)) o.img = c.img;
  else if (typeof c.url === "string" && DOTA_URL.test(c.url)) o.url = c.url;
  else if (typeof k === "string" && k) {
    if (ICON.test(k)) o.k = k;
    else if (!/[<>&"'\w\s]/.test(k.replace(/[0-9#*]\ufe0f?\u20e3/g, ""))) o.k = Array.from(k).slice(0, 10).join("");
  }
  if (Number.isInteger(c.hue) && c.hue >= 0 && c.hue < 360) o.hue = c.hue;
  return o;
}
function checkDeck(d, min = DECK_MIN) {
  if (!d || !Array.isArray(d.cards)) return null;
  const seen = /* @__PURE__ */ new Set(), cards = [];
  let size = 0;
  for (const c of d.cards.slice(0, DECK_MAX)) {
    const o = checkCard(c);
    if (!o || seen.has(o.name) || (size += o.img?.length ?? 0) > 3e6) continue;
    seen.add(o.name);
    cards.push(o);
  }
  return cards.length >= min ? { name: clean(d.name, 14) || "没起名的词库", icon: "🎨", qs: null, cards } : null;
}
var CAN_PAUSE = ["deal", "ask", "answer", "result", "final", "roundEnd"];
var Room = class {
  constructor(code, onEmpty = () => {
  }) {
    Object.assign(this, {
      code,
      onEmpty,
      players: [],
      phase: "lobby",
      hostId: null,
      seq: 0,
      timer: null,
      ends: 0,
      round: 0,
      lap: 1,
      turn: null,
      order: [],
      cards: [],
      pack: null,
      q: null,
      qid: 0,
      turnId: 0,
      guess: null,
      hist: [],
      first: 0,
      top: 0,
      customs: [],
      lastPack: null,
      last: null,
      idle: 0,
      aimed: false,
      paused: null,
      want: null,
      settings: { packs: ["animal"], rounds: 3, laps: 6, askSec: 60, unique: false },
      dead: false
    });
  }
  get(id) {
    return this.players.find((p) => p.id === id);
  }
  packOf(id) {
    return this.customs.find((c) => c.id === id) || PACKS.find((p) => p.id === id);
  }
  humans() {
    return this.players.filter((p) => !p.bot && p.on);
  }
  add({ name, look, send, bot = false, token = "" }) {
    if (this.players.length >= MAX_PLAYERS) return null;
    const used = new Set(this.players.map((p2) => p2.look));
    look = Number.isInteger(look) && look >= 0 && look < LOOKS ? look : 0;
    if (used.has(look)) look = [...Array(LOOKS).keys()].find((i) => !used.has(i)) ?? look;
    name = clean(name, 10) || "无名玩偶";
    const base = name;
    let k = 2;
    while (this.players.some((p2) => p2.name === name)) name = base + k++;
    const p = {
      id: "p" + ++this.seq,
      name,
      look,
      bot,
      send,
      token,
      on: true,
      score: 0,
      solved: false,
      dead: false,
      card: null,
      out: /* @__PURE__ */ new Set(),
      vote: null,
      spect: this.phase !== "lobby",
      voice: "off",
      gain: 0,
      fxAt: 0,
      right: 0,
      wrong: 0
    };
    this.players.push(p);
    if (!bot && !this.get(this.hostId)) this.hostId = p.id;
    if (!bot && this.cards.length) this.sendCards(p);
    this.sync();
    return p;
  }
  rejoin(token, send) {
    const p = token && this.players.find((p2) => p2.token === token);
    if (!p) return null;
    p.send = send;
    p.on = true;
    clearTimeout(p.gone);
    if (this.cards.length) this.sendCards(p);
    if (this.last && this.last !== p.id && this.todo(p) && ["ask", "final"].includes(this.phase)) {
      this.last = null;
      if (this.phase === "final") {
        this.advance();
        return p;
      }
    }
    this.sync();
    return p;
  }
  drop(id) {
    const p = this.get(id);
    if (!p) return;
    p.on = false;
    p.send = null;
    p.voice = "off";
    clearTimeout(p.gone);
    p.gone = setTimeout(() => this.remove(id), 9e4);
    if (this.hostId === id) this.hostId = this.humans()[0]?.id ?? id;
    if (this.last === id && ["ask", "final"].includes(this.phase)) {
      const n = this.turnId;
      setTimeout(() => !this.dead && !p.on && this.last === id && this.turnId === n && ["ask", "final"].includes(this.phase) && this.endRound(), 15e3);
      this.sync();
    } else if (this.turn === id && ["ask", "result"].includes(this.phase)) this.advance();
    else {
      this.checkVotes();
      this.sync();
    }
  }
  remove(id) {
    const p = this.get(id);
    if (!p) return;
    clearTimeout(p.gone);
    this.players = this.players.filter((x) => x !== p);
    if (this.hostId === id) this.hostId = (this.humans()[0] ?? this.players.find((x) => !x.bot))?.id ?? null;
    if (!this.players.some((x) => !x.bot)) return this.destroy();
    if (this.phase !== "lobby" && this.phase !== "gameOver") {
      if (this.players.length < 2) return this.toLobby();
      if (this.guess?.by === id || this.turn === id && this.phase !== "guess") {
        this.guess = null;
        if (this.phase !== "roundEnd" && this.phase !== "deal") return this.advance();
      }
      this.checkVotes();
    }
    this.sync();
  }
  destroy() {
    this.dead = true;
    clearTimeout(this.timer);
    this.players.forEach((p) => clearTimeout(p.gone));
    this.onEmpty(this.code);
  }
  /* ---------- 下发 ---------- */
  cast(msg, except) {
    for (const p of this.players) if (p.id !== except) p.send?.(msg);
  }
  sendCards(p) {
    p.send?.({ t: "cards", pack: { name: this.pack.name, icon: this.pack.icon }, cards: this.cards.map(({ name, img, k, sub, url, hue }) => ({ name, img, k, sub, url, hue })) });
  }
  sync() {
    if (!this.dead) for (const p of this.players) p.send?.(this.view(p));
  }
  view(me) {
    const open = this.phase === "roundEnd" || this.phase === "gameOver", g = this.guess;
    return {
      t: "state",
      me: me.id,
      code: this.code,
      phase: this.phase,
      host: this.hostId,
      settings: this.settings,
      round: this.round,
      lap: this.lap,
      turn: this.turn,
      last: this.last,
      paused: this.paused && { by: this.paused.by },
      want: !!this.want,
      left: this.paused ? this.paused.left : this.timer ? Math.max(0, this.ends - Date.now()) : 0,
      dur: this.dur,
      top: this.top,
      rank: this.first,
      customs: this.customs.map((c) => ({ id: c.id, name: c.name, n: c.cards.length })),
      q: this.q,
      guess: g && { by: g.by, card: g.card, stage: g.stage, ok: g.stage === "show" ? g.ok : null, gain: g.stage === "show" ? g.gain : null, rank: g.stage === "show" ? g.rank : null },
      out: [...me.out],
      hist: this.hist,
      players: this.players.map((p) => ({
        id: p.id,
        name: p.name,
        look: p.look,
        bot: p.bot,
        on: p.on,
        score: p.score,
        solved: p.solved,
        dead: p.dead,
        spect: p.spect,
        vote: p.vote,
        voice: p.voice,
        gain: p.gain,
        right: p.right,
        wrong: p.wrong,
        left: this.cards.length - p.out.size,
        card: p.id === me.id && !p.solved && !p.dead && !open ? null : p.card
      }))
    };
  }
  /* ---------- 流程 ---------- */
  go(phase, ms, cb, dur = ms) {
    clearTimeout(this.timer);
    this.paused = null;
    this.phase = phase;
    this.cb = cb;
    this.dur = dur;
    this.ends = Date.now() + ms;
    this.timer = ms ? setTimeout(() => {
      this.timer = null;
      cb();
    }, ms) : null;
    this.sync();
    if (this.want && phase !== "guess") {
      const by = this.want;
      this.want = null;
      if (CAN_PAUSE.includes(phase)) this.pause(by);
    }
  }
  /* 暂停：所有计时停住，除了说话、设置、离开，什么都不能做 */
  pause(by) {
    if (this.paused || !this.timer) return;
    clearTimeout(this.timer);
    this.timer = null;
    this.paused = { by, left: Math.max(0, this.ends - Date.now()) };
    this.sync();
  }
  resume() {
    if (!this.paused) return;
    const { left } = this.paused, t = this.get(this.turn);
    this.paused = null;
    if (["ask", "answer", "result", "final"].includes(this.phase) && (!t || !t.on && this.phase !== "answer" || this.phase === "final" && !this.last)) return this.advance();
    this.go(this.phase, Math.max(left, 3e3), this.cb, this.dur);
    this.checkVotes();
  }
  start() {
    if (this.players.length < 2) return;
    this.players.forEach((p) => {
      p.score = p.right = p.wrong = 0;
    });
    this.round = 0;
    this.lastPack = null;
    this.newRound();
  }
  newRound() {
    this.round++;
    const pool = this.settings.packs.map((id) => this.packOf(id)).filter(Boolean);
    let picks = pool.filter((p) => p !== this.lastPack);
    if (!picks.length) picks = pool.length ? pool : [PACKS[0]];
    this.pack = this.lastPack = picks[rnd(picks.length)];
    this.cards = shuffle(this.pack.cards).slice(0, BOARD);
    const s_unique = this.settings.unique, deal = shuffle(this.cards.map((_, i) => i));
    this.players.forEach((p, i) => Object.assign(p, { card: s_unique ? deal[i] : rnd(this.cards.length), out: /* @__PURE__ */ new Set(), solved: false, dead: false, vote: null, spect: false, gain: 0 }));
    this.top = this.players.length;
    if (s_unique) {
      for (const b of this.players) if (b.bot) this.players.forEach((p) => p !== b && b.out.add(p.card));
    }
    this.order = this.players.map((p) => p.id);
    const k = (this.round - 1) % this.order.length;
    this.order = [...this.order.slice(k), ...this.order.slice(0, k)];
    this.lap = 1;
    this.turn = null;
    this.q = null;
    this.guess = null;
    this.hist = [];
    this.first = 0;
    this.last = null;
    this.idle = 0;
    this.players.forEach((p) => this.sendCards(p));
    this.pos = -1;
    this.go("deal", T.deal, () => this.advance());
  }
  todo(p) {
    return p && !p.solved && !p.dead && !p.spect && p.on;
  }
  // 只剩一个在线的人还没猜（其他人都猜过了）：返回这个人
  lone() {
    const a = this.players.filter((p) => this.todo(p));
    return a.length === 1 && this.players.some((p) => p.solved || p.dead) ? a[0] : null;
  }
  advance() {
    if (this.paused) return this.sync();
    this.q = null;
    this.guess = null;
    this.players.forEach((p) => p.vote = null);
    const n = this.players.filter((p) => this.todo(p)).length;
    if (!n || this.last) return this.endRound();
    const one = this.lone();
    if (one) return this.lastTurn(one);
    if (!this.settings.laps && this.idle >= n * 2) return this.endRound();
    for (let i = 0; i <= this.order.length; i++) {
      if (++this.pos >= this.order.length) {
        this.pos = 0;
        if (++this.lap > this.settings.laps && this.settings.laps) {
          this.lap = this.settings.laps;
          return this.endRound();
        }
      }
      const p = this.get(this.order[this.pos]);
      if (this.todo(p)) {
        this.turn = p.id;
        const tid = ++this.turnId;
        this.go("ask", this.settings.askSec * 1e3, () => {
          this.idle++;
          this.advance();
        });
        if (p.bot) this.later(2200 + rnd(1800), () => this.turnId === tid && this.phase === "ask", () => this.botAsk(p));
        return;
      }
    }
    this.endRound();
  }
  // 最后一个人：只能再问一个问题，问完必须猜，不能跳过。猜完或时间到，本回合结束
  lastTurn(p) {
    this.last = this.turn = p.id;
    const tid = ++this.turnId;
    this.go("ask", this.settings.askSec * 1e3, () => this.finalGuess());
    if (p.bot) this.later(2200 + rnd(1800), () => this.turnId === tid && this.phase === "ask", () => this.botAsk(p));
  }
  finalGuess() {
    const p = this.get(this.last);
    if (!this.todo(p)) return this.endRound();
    this.q = null;
    this.players.forEach((x) => x.vote = null);
    this.pick = null;
    this.go("final", this.settings.askSec * 1e3, () => this.todo(p) && this.cards[this.pick] ? this.tryGuess(p, this.pick) : this.endRound());
    if (p.bot) this.later(1800 + rnd(1500), () => this.phase === "final" && this.last === p.id, () => {
      const c = this.cand(p);
      this.tryGuess(p, c[rnd(c.length)]);
    });
  }
  later(ms, ok, fn) {
    setTimeout(() => {
      if (this.dead) return;
      if (this.phase === "guess" || this.paused) return this.later(900, ok, fn);
      if (ok()) fn();
    }, ms);
  }
  ask(p, text) {
    if (this.phase !== "ask" || this.turn !== p.id) return;
    text = clean(text, 40);
    this.idle = 0;
    this.q = { by: p.id, text };
    const id = ++this.qid;
    this.players.forEach((x) => x.vote = null);
    this.go("answer", this.players.some((p2) => p2 !== this.get(this.q.by) && this.talks(p2)) ? T.talk : T.answer, () => this.settle());
    for (const b of this.players) if (b.bot && b !== p) this.later(900 + rnd(2200), () => this.qid === id && this.phase === "answer" && !b.vote, () => {
      this.vote(b, text ? judge(text, this.cards[p.card], this.pack) : "u");
    });
    this.checkVotes();
  }
  vote(p, v) {
    if (this.phase !== "answer" || !this.q || p.id === this.q.by || !["y", "n", "u"].includes(v)) return;
    p.vote = v;
    this.sync();
    this.checkVotes();
  }
  talks(p) {
    return !p.bot && p.on && p.voice !== "off";
  }
  // 开着语音的玩家直接开口回答，不用点选项
  checkVotes() {
    if (this.paused) return;
    if (this.phase !== "answer" || !this.get(this.q.by)?.bot && this.players.some((p) => p.id !== this.q.by && this.talks(p))) return;
    if (this.players.every((p) => p.vote || !p.on || p.id === this.q.by || this.talks(p))) this.settle();
  }
  log() {
    const c = { y: 0, n: 0, u: 0 };
    this.players.forEach((p2) => p2.vote && c[p2.vote]++);
    const n = c.y + c.n + c.u;
    if (n || this.q.text) this.hist = [...this.hist, { by: this.q.by, text: this.q.text, lap: this.lap, ...c }].slice(-60);
    const p = this.get(this.q.by);
    if (p?.bot) this.botLearn(p, this.q.text, c);
    return n;
  }
  settle() {
    const n = this.log(), p = this.get(this.q.by);
    this.aimed = false;
    this.go("result", n && !this.last && p?.on && !p.bot && this.todo(p) ? T.decide : n ? T.result : 1200, () => this.last ? this.finalGuess() : this.advance());
  }
  tryGuess(p, card) {
    if (this.turn !== p.id || !["ask", "answer", "result", "final"].includes(this.phase) || p.solved || p.dead || p.spect || !Number.isInteger(card) || !this.cards[card]) return;
    this.idle = 0;
    this.guess = { by: p.id, card, stage: "drum", ok: card === p.card };
    this.go("guess", T.drum, () => {
      const g = this.guess, ok = g.ok;
      g.stage = "show";
      if (ok) {
        p.solved = true;
        p.right++;
        g.gain = Math.max(1, this.top - this.first);
        g.rank = ++this.first;
      } else {
        g.gain = 0;
        p.dead = true;
        p.wrong++;
      }
      p.score += g.gain;
      p.gain += g.gain;
      this.go("guess", T.show, () => this.advance());
    });
  }
  endRound() {
    if (this.paused) return;
    this.q = null;
    this.guess = null;
    this.turn = null;
    this.players.forEach((p) => p.vote = null);
    this.go("roundEnd", T.roundEnd, () => this.next());
  }
  next() {
    if (this.phase !== "roundEnd") return;
    this.round >= this.settings.rounds ? this.go("gameOver", 0) : this.newRound();
  }
  toLobby() {
    this.turn = this.q = this.guess = null;
    this.players.forEach((p) => {
      p.spect = p.solved = p.dead = false;
      p.vote = null;
      p.card = null;
      p.out = /* @__PURE__ */ new Set();
    });
    this.cards = [];
    this.go("lobby", 0);
  }
  /* ---------- 机器人 ---------- */
  cand(p) {
    let c = this.cards.map((_, i) => i).filter((i) => !p.out.has(i));
    if (!c.length) {
      p.out = /* @__PURE__ */ new Set();
      c = this.cards.map((_, i) => i);
    }
    return c;
  }
  botAsk(p) {
    const c = this.cand(p);
    if (c.length === 1 || c.length <= 5 && this.lap === this.settings.laps && !this.last || c.length === 2 && !this.last && Math.random() < 0.35 || !this.settings.laps && !this.last && Math.random() < (this.lap - 6) * 0.15) return this.tryGuess(p, c[rnd(c.length)]);
    const texts = new Set((this.pack.qs ?? []).map((q) => q.text));
    for (const i of c) {
      const n = [...this.cards[i].name];
      texts.add(`我的名字是 ${n.length} 个字吗？`);
      n.forEach((ch) => texts.add(`我的名字里有「${ch}」字吗？`));
    }
    let best = null, bs = 1e9;
    for (const t of texts) {
      const y = c.filter((i) => judge(t, this.cards[i], this.pack) === "y").length;
      if (!y || y === c.length) continue;
      const s = Math.abs(y - c.length / 2) + (t.includes("名字") ? 3 : 0) + Math.random() * 2.5;
      if (s < bs) {
        bs = s;
        best = t;
      }
    }
    this.ask(p, best ?? "我是不是很可爱？");
  }
  botLearn(p, text, { y, n }) {
    if (y === n || !text) return;
    const a = y > n ? "y" : "n";
    this.cards.forEach((c, i) => {
      const j = judge(text, c, this.pack);
      if (j !== "u" && j !== a) p.out.add(i);
    });
  }
  /* ---------- 玩家消息 ---------- */
  handle(id, m) {
    const p = this.get(id);
    if (!p || !m || typeof m !== "object") return;
    const host = id === this.hostId;
    if (this.paused && ["ask", "vote", "heard", "guess", "pick", "skip", "aim", "flip", "seen"].includes(m.t)) return;
    switch (m.t) {
      case "pause": {
        const now = Date.now();
        if (now - (p.pauseAt || 0) < 500) return;
        p.pauseAt = now;
        if (m.on) {
          if (this.paused || !CAN_PAUSE.includes(this.phase) && this.phase !== "guess") return;
          if (this.phase === "guess") {
            this.want ??= id;
            return this.sync();
          }
          return this.pause(id);
        }
        if (this.want && (host || this.want === id)) {
          this.want = null;
          return this.sync();
        }
        if (this.paused && (host || this.paused.by === id || !this.get(this.paused.by)?.on)) this.resume();
        return;
      }
      case "ask":
        return this.ask(p, m.text);
      case "vote":
        return this.vote(p, m.v);
      case "heard":
        if (this.turn === id && this.phase === "answer") this.settle();
        return;
      case "guess":
        return this.tryGuess(p, m.card);
      case "pick":
        if (this.last === id && this.phase === "final" && Number.isInteger(m.card)) this.pick = m.card;
        return;
      case "skip": {
        if (this.turn !== id || !["ask", "answer", "result"].includes(this.phase)) return;
        this.idle = 0;
        if (this.last) return this.phase === "answer" ? this.settle() : this.finalGuess();
        if (this.phase === "answer") this.log();
        return this.advance();
      }
      case "aim": {
        if (this.turn !== id || this.phase !== "result" || this.last || this.aimed) return;
        this.aimed = true;
        if (this.ends - Date.now() < T.decide) this.go("result", T.decide, this.cb);
        return;
      }
      case "peek": {
        const d = this.customs.find((c) => c.id === m.id), now = Date.now();
        if (!d || now - (p.peekAt || 0) < 700) return;
        p.peekAt = now;
        return p.send?.({ t: "peek", id: d.id, cards: d.cards.map(({ name, img, k, url, hue }) => ({ name, img, k, url, hue })) });
      }
      case "flip":
        if (Number.isInteger(m.i) && this.cards[m.i] && !p.solved && !p.dead) {
          (typeof m.out === "boolean" ? m.out : !p.out.has(m.i)) ? p.out.add(m.i) : p.out.delete(m.i);
          this.sync();
        }
        return;
      // 直接说明要推倒还是立起，不会因为丢消息而颠倒
      case "seen": {
        if (!this.settings.unique || p.solved || p.dead || !this.cards.length) return;
        this.players.forEach((x) => x !== p && x.card != null && !x.spect && p.out.add(x.card));
        return this.sync();
      }
      case "look":
        if (this.phase === "lobby" && Number.isInteger(m.look) && m.look >= 0 && m.look < LOOKS && !this.players.some((x) => x.look === m.look)) {
          p.look = m.look;
          this.sync();
        }
        return;
      case "voice":
        if (["off", "open", "ptt"].includes(m.v)) {
          p.voice = m.v;
          this.sync();
          this.checkVotes();
        }
        return;
      case "lv":
        return this.cast({ t: "lv", id, v: Math.max(0, Math.min(1, +m.v || 0)) }, id);
      case "fx": {
        const now = Date.now();
        if (now - p.fxAt < 250 || !["paper", "whistle", "spill", "popcorn", "cat"].includes(m.k)) return;
        p.fxAt = now;
        return this.cast({ t: "fx", k: m.k, id, to: this.get(m.to)?.id ?? null });
      }
    }
    if (!host) return;
    switch (m.t) {
      case "set": {
        if (this.phase !== "lobby") return;
        const s = this.settings;
        if (Array.isArray(m.packs)) {
          const ok = [...new Set(m.packs)].filter((x) => this.packOf(x));
          if (ok.length) s.packs = ok;
        }
        const num = (k, a, b) => {
          if (Number.isFinite(m[k])) s[k] = Math.max(a, Math.min(b, Math.round(m[k])));
        };
        num("rounds", 1, 7);
        num("laps", 0, 99);
        num("askSec", 10, 600);
        if (typeof m.unique === "boolean") s.unique = m.unique;
        return this.sync();
      }
      case "deck": {
        if (this.phase !== "lobby") return;
        const d = checkDeck(m.deck), key = String(m.id || "").replace(/[^\w-]/g, "").slice(0, 24);
        if (!d || !key) return;
        d.id = "c:" + key;
        const i = this.customs.findIndex((c) => c.id === d.id);
        if (i >= 0) this.customs[i] = d;
        else {
          if (this.customs.length >= DECKS_PER_ROOM) return p.send?.({ t: "note", msg: `一个房间最多带 ${DECKS_PER_ROOM} 个自制词库，先移除一个` });
          this.customs.push(d);
        }
        this.settings.packs = [.../* @__PURE__ */ new Set([...this.settings.packs.filter((x) => x.startsWith("c:")), d.id])];
        return this.sync();
      }
      case "undeck": {
        if (this.phase !== "lobby") return;
        this.customs = this.customs.filter((c) => c.id !== m.id);
        this.settings.packs = this.settings.packs.filter((x) => this.packOf(x));
        if (!this.settings.packs.length) this.settings.packs = ["animal"];
        return this.sync();
      }
      case "bot":
        if (this.phase === "lobby") {
          const n = BOT_NAMES.find((n2) => !this.players.some((p2) => p2.name === n2)) ?? "机器人";
          this.add({ name: n, look: rnd(LOOKS), bot: true });
        }
        return;
      case "kick": {
        const x = this.get(m.id);
        if (x && x !== p) {
          x.send?.({ t: "kicked" });
          this.remove(x.id);
        }
        return;
      }
      case "start":
        if (this.phase === "lobby") this.start();
        return;
      case "next":
        if (this.phase === "roundEnd") this.next();
        return;
      case "lobby":
        if (this.phase === "gameOver") this.toLobby();
        return;
    }
  }
};

// ../meitounao/src/shopd.js
import { readFileSync, mkdirSync, writeFileSync, renameSync } from "node:fs";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { gzip } from "node:zlib";
import { join } from "node:path";
var MAX = 1e3;
var MAX_BYTES = 8e7;
var MINE = 40;
var BODY = 4e6;
var A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
var sha = (s) => createHash("sha256").update(String(s)).digest("hex");
var same = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
var word = (s, n) => Array.from(String(s ?? "").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g, "").trim()).slice(0, n).join("");
function createShop(dir, seed, admin) {
  const all = /* @__PURE__ */ new Map(), hits = /* @__PURE__ */ new Map(), file2 = join(dir, "shop.json");
  let bytes = 0, timer = null, warned = false;
  const put = (d) => {
    bytes += (d.size = JSON.stringify(d.cards).length) - (all.get(d.id)?.size ?? 0);
    all.set(d.id, d);
  };
  const drop = (id) => {
    bytes -= all.get(id)?.size ?? 0;
    all.delete(id);
  };
  for (const src of [seed, file2]) try {
    for (const x of JSON.parse(readFileSync(src, "utf8")).packs) {
      const d = checkDeck(x);
      if (d && /^[A-Z0-9]{6}$/.test(x.id) && !(all.get(x.id)?.at > x.at)) put({ id: x.id, name: d.name, by: word(x.by, 10), cards: d.cards, at: +x.at || 0, uses: +x.uses || 0, own: String(x.own || "") });
    }
  } catch (e) {
    if (e.code !== "ENOENT") console.error("工坊存档读取失败", e.message);
  }
  const dump = () => JSON.stringify({ packs: [...all.values()].map(({ size, ...d }) => d) });
  const save = () => {
    timer ??= setTimeout(() => {
      timer = null;
      try {
        mkdirSync(dir, { recursive: true });
        writeFileSync(file2 + ".tmp", dump());
        renameSync(file2 + ".tmp", file2);
      } catch (e) {
        if (!warned) {
          warned = true;
          console.error("工坊存档写入失败，重启后会丢失：", e.message);
        }
      }
    }, 1500);
  };
  for (const s of ["SIGTERM", "SIGINT"]) process.once(s, () => {
    if (timer) try {
      clearTimeout(timer);
      mkdirSync(dir, { recursive: true });
      writeFileSync(file2, dump());
    } catch {
    }
    process.exit(0);
  });
  setInterval(() => hits.clear(), 6e5).unref();
  const isAdmin = (k) => !!admin && typeof k === "string" && same(sha(k), sha(admin));
  return async function(req, res, path) {
    const out = (code, o) => {
      const b = Buffer.from(typeof o === "string" ? o : JSON.stringify(o)), h = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
      if (b.length > 2e3 && /gzip/.test(req.headers["accept-encoding"] || "")) return gzip(b, (e, z) => {
        if (e) {
          res.writeHead(500);
          return res.end();
        }
        res.writeHead(code, { ...h, "content-encoding": "gzip" });
        res.end(z);
      });
      res.writeHead(code, h);
      res.end(b);
    }, no = (code, msg) => out(code, { err: msg });
    const [id, op] = path.split("/");
    if (req.method === "GET") {
      if (!id) return out(200, { admin: !!admin, packs: [...all.values()].map((d3) => ({ id: d3.id, name: d3.name, by: d3.by, n: d3.cards.length, at: d3.at, uses: d3.uses, cover: d3.cards.slice(0, 4).map(({ img, tags, ...c }) => c) })) });
      const d2 = all.get(id);
      return d2 ? out(200, { id: d2.id, name: d2.name, by: d2.by, at: d2.at, uses: d2.uses, cards: d2.cards }) : no(404, "工坊里没有这个编号，可能已经被删除");
    }
    if (req.method !== "POST") return no(405, "不支持的操作");
    const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket.remoteAddress, n = (hits.get(ip) || 0) + 1;
    hits.set(ip, n);
    if (n > 120) return no(429, "操作太频繁，过几分钟再试");
    let m;
    try {
      const parts = [];
      let len = 0;
      for await (const c of req) {
        if ((len += c.length) > BODY) return no(413, "词库太大了，请减少图片");
        parts.push(c);
      }
      m = JSON.parse(Buffer.concat(parts));
    } catch {
      return no(400, "内容格式不对");
    }
    if (!m || typeof m !== "object") return no(400, "内容格式不对");
    if (op === "use") {
      const d2 = all.get(id);
      if (d2) {
        d2.uses++;
        save();
      }
      return out(200, {});
    }
    if (id === "export") return isAdmin(m.key) ? out(200, dump()) : no(403, "管理密码不对");
    if (typeof m.key !== "string" || m.key.length < 1 || m.key.length > 200) return no(400, "缺少钥匙");
    const own2 = sha(m.key);
    if (op === "del") {
      const d2 = all.get(id);
      if (!d2) return out(200, {});
      if (!same(d2.own, own2) && !isAdmin(m.key)) return no(403, "只有发布的人能删除");
      drop(id);
      save();
      return out(200, {});
    }
    if (id) return no(404, "没有这个操作");
    if (m.key.length < 20) return no(400, "钥匙太短");
    const d = checkDeck(m.deck);
    if (!d) return no(400, "至少要有 8 张卡");
    const old = all.get(m.id);
    if (old && !same(old.own, own2)) return no(403, "只有发布的人能更新");
    if (!old) {
      if (all.size >= MAX || bytes > MAX_BYTES) return no(507, "工坊已经放满了");
      let c = 0;
      for (const x of all.values()) if (x.own === own2) c++;
      if (c >= MINE) return no(400, `每人最多发布 ${MINE} 个词库`);
    }
    let nid = old?.id ?? (/^[A-Z0-9]{6}$/.test(m.id) ? m.id : "");
    while (!nid || !old && all.has(nid)) nid = [...randomBytes(6)].map((b) => A[b % A.length]).join("");
    put({ id: nid, name: d.name, by: word(m.by, 10) || "匿名", cards: d.cards, at: Date.now(), uses: old?.uses ?? 0, own: own2 });
    save();
    return out(200, { id: nid });
  };
}

// ../meitounao/src/tunnel.js
import { spawn, execFileSync } from "node:child_process";
import { existsSync, mkdirSync as mkdirSync2, chmodSync, renameSync as renameSync2, rmSync, createWriteStream } from "node:fs";
import { networkInterfaces } from "node:os";
import { join as join2 } from "node:path";
import { Readable } from "node:stream";
import { finished } from "node:stream/promises";
var WIN = process.platform === "win32";
var MAC = process.platform === "darwin";
var FROM = process.env.CLOUDFLARED_URL || "https://github.com/cloudflare/cloudflared/releases/latest/download/";
var ASSET = WIN ? "cloudflared-windows-amd64.exe" : MAC ? `cloudflared-darwin-${process.arch === "arm64" ? "arm64" : "amd64"}.tgz` : `cloudflared-linux-${process.arch === "arm64" ? "arm64" : "amd64"}`;
function createTunnel(port, dir) {
  const s = { state: "off", url: "", pct: 0, err: "" }, bin = join2(dir, WIN ? "cloudflared.exe" : "cloudflared");
  let child = null, busy = false;
  const works = (c) => {
    try {
      execFileSync(c, ["--version"], { stdio: "ignore", timeout: 15e3, windowsHide: true });
      return true;
    } catch {
      return false;
    }
  };
  const find = () => existsSync(bin) && works(bin) ? bin : works("cloudflared") ? "cloudflared" : null;
  async function download() {
    s.state = "download";
    s.pct = 0;
    mkdirSync2(dir, { recursive: true });
    const r = await fetch(FROM + ASSET, { signal: AbortSignal.timeout(6e5) });
    if (!r.ok) throw new Error("下载失败，" + r.status);
    const total = +r.headers.get("content-length") || 0, tmp = join2(dir, MAC ? "cloudflared.tgz" : "cloudflared.part");
    let n = 0;
    const body = Readable.fromWeb(r.body);
    body.on("data", (c) => {
      n += c.length;
      if (total) s.pct = Math.floor(n / total * 100);
    });
    await finished(body.pipe(createWriteStream(tmp)));
    if (MAC) {
      execFileSync("tar", ["-xzf", tmp, "-C", dir]);
      rmSync(tmp, { force: true });
    } else renameSync2(tmp, bin);
    if (!WIN) chmodSync(bin, 493);
    if (!works(bin)) throw new Error("小工具下载好了，但打不开，可能被安全软件拦住了");
    return bin;
  }
  async function start() {
    if (busy || s.state === "up") return;
    busy = true;
    s.err = "";
    s.url = "";
    try {
      s.state = "check";
      const exe = find() || await download();
      s.state = "start";
      child = spawn(exe, ["tunnel", "--no-autoupdate", "--url", `http://localhost:${port}`], { stdio: ["ignore", "pipe", "pipe"], windowsHide: true });
      const me = child, url = await new Promise((ok, no) => {
        let log = "";
        const see = (b) => {
          log = (log + b).slice(-8e3);
          const m = log.match(/https:\/\/(?!api\.)[a-z0-9-]+\.trycloudflare\.com/);
          if (m) ok(m[0]);
        };
        me.stdout.on("data", see);
        me.stderr.on("data", see);
        me.on("error", no);
        me.on("exit", () => {
          no(new Error("连接没有建立成功，请检查网络后再试"));
          if (child === me) {
            child = null;
            s.state = "off";
            s.url = "";
          }
        });
        setTimeout(() => no(new Error("等了 40 秒还没有连上，请检查网络后再试")), 4e4);
      });
      s.state = "wait";
      for (let i = 0; i < 25; i++) {
        try {
          const j = await (await fetch(url + "/health", { signal: AbortSignal.timeout(5e3) })).json();
          if (j.app === "meitounao") break;
        } catch {
        }
        await new Promise((f) => setTimeout(f, 1200));
      }
      if (!child) throw new Error("连接断开了，请再试一次");
      s.url = url;
      s.state = "up";
      console.log(`
  联机链接： ${url}
`);
    } catch (e) {
      child?.kill();
      child = null;
      s.state = "off";
      s.err = /fetch failed|ENOTFOUND|ETIMEDOUT|timeout/i.test(e.message) ? "网络连不上 Cloudflare 或 GitHub，请检查网络后再试" : e.message;
    } finally {
      busy = false;
    }
  }
  const stop = () => {
    child?.kill();
    child = null;
  };
  process.on("exit", stop);
  const lan = () => Object.values(networkInterfaces()).flat().filter((a) => a && a.family === "IPv4" && !a.internal && /^(192\.168|10\.|172\.(1[6-9]|2\d|3[01]))/.test(a.address)).map((a) => `http://${a.address}:${port}/`).slice(0, 2);
  const mine = (req) => /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(req.headers.host || "") && /^(::1|127\.|::ffff:127\.)/.test(req.socket.remoteAddress || "") && !req.headers["cf-connecting-ip"];
  return { start, mine, info: () => ({ state: s.state, url: s.url, pct: s.pct, err: s.err, lan: lan() }) };
}

// ../meitounao/src/server.js
var PORT = process.env.PORT || 3e3;
var file = (n) => {
  let b;
  try {
    b = readFileSync2(new URL("./" + n, import.meta.url));
  } catch {
    console.error(`
  缺少文件 ${n}，请把它和 server.mjs 放在同一个文件夹（仓库）里。
`);
    process.exit(1);
  }
  return { b, z: gzipSync(b) };
};
var FILES = { "/": ["index.html", "text/html; charset=utf-8", "no-cache"], "/characters.bin": ["characters.bin", "application/octet-stream", "public, max-age=86400"] };
for (const k in FILES) FILES[k] = { ...file(FILES[k][0]), type: FILES[k][1], cache: FILES[k][2] };
FILES["/index.html"] = FILES["/"];
var bgm = {};
for (const k of ["ost", "main"]) try {
  const b = readFileSync2(new URL(`./${k}.mp3`, import.meta.url));
  FILES[`/${k}.mp3`] = { b, type: "audio/mpeg", cache: "public, max-age=31536000, immutable" };
  bgm[k] = createHash2("sha1").update(b).digest("hex").slice(0, 10);
} catch {
  console.log(`  没有找到 ${k}.mp3，${k === "ost" ? "大厅" : "对局"}里不会有背景音乐`);
}
var own = [];
for (const k of ["wait", "right", "wrong"]) for (const [e, type] of [["mp3", "audio/mpeg"], ["ogg", "audio/ogg"], ["wav", "audio/wav"], ["m4a", "audio/mp4"]]) {
  let b;
  try {
    b = readFileSync2(new URL(`./${k}.${e}`, import.meta.url));
  } catch {
    continue;
  }
  if (b.length > 5e6) {
    console.error(`  ${k}.${e} 超过 5 MB，没有使用`);
    continue;
  }
  FILES["/sfx/" + k] = { b, z: gzipSync(b), type, cache: "no-cache" };
  own.push(k);
  console.log(`  已换成你的音效：${k}.${e}`);
  break;
}
var DOTA2 = process.env.DOTA_CDN ? [process.env.DOTA_CDN] : ["cdn.cloudflare", "cdn.akamai", "cdn"].map((h) => `https://${h}.steamstatic.com/apps/dota2/images/dota_react/`);
var dota = /* @__PURE__ */ new Map();
async function grab(name) {
  for (const base of DOTA2) try {
    const r = await fetch(base + name, { signal: AbortSignal.timeout(5e3) });
    if (!r.ok || !/^image\//.test(r.headers.get("content-type") || "")) continue;
    const b = Buffer.from(await r.arrayBuffer());
    if (b.length && b.length < 3e5) return b;
  } catch {
  }
  throw new Error("dota icon " + name);
}
async function relay(name, res) {
  try {
    if (!dota.has(name)) {
      if (dota.size > 700) dota.clear();
      const p = grab(name);
      dota.set(name, p);
      p.catch(() => dota.delete(name));
    }
    const b = await dota.get(name);
    res.writeHead(200, { "content-type": "image/png", "cache-control": "public, max-age=604800" });
    res.end(b);
  } catch {
    res.writeHead(404);
    res.end();
  }
}
var ice = [{ urls: ["stun:stun.l.google.com:19302", "stun:stun.cloudflare.com:3478"] }];
if (process.env.TURN_URL) ice.push({ urls: process.env.TURN_URL.split(","), username: process.env.TURN_USER, credential: process.env.TURN_PASS });
var shop = createShop(process.env.DATA_DIR || fileURLToPath(new URL("./data/", import.meta.url)), new URL("./shop.json", import.meta.url), process.env.ADMIN_KEY);
var tunnel = createTunnel(PORT, fileURLToPath(new URL("./tools/", import.meta.url)));
var rooms = /* @__PURE__ */ new Map();
var newCode = () => {
  const A2 = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  for (; ; ) {
    const c = [...randomBytes2(5)].map((b) => A2[b % A2.length]).join("");
    if (!rooms.has(c)) return c;
  }
};
var server = http.createServer((req, res) => {
  const path = req.url.split("?")[0];
  if (path === "/health") {
    res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" });
    return res.end(JSON.stringify({ app: "meitounao", ice, sfx: own, bgm, ...tunnel.mine(req) && { net: tunnel.info() } }));
  }
  if (path === "/tunnel") {
    const ok = req.method === "POST" && req.headers["x-meitounao"] === "1" && tunnel.mine(req);
    if (ok) tunnel.start();
    res.writeHead(ok ? 200 : 403, { "content-type": "application/json", "cache-control": "no-store" });
    return res.end(JSON.stringify(ok ? tunnel.info() : {}));
  }
  const d = path.match(/^\/dota\/((?:heroes\/icons|items)\/[a-z0-9_]{2,40}\.png)$/);
  if (d) return relay(d[1], res);
  if (path === "/shop" || path.startsWith("/shop/")) return shop(req, res, path.slice(6));
  const f = FILES[path];
  if (!f) {
    res.writeHead(404);
    return res.end("404");
  }
  const z = f.z && /gzip/.test(req.headers["accept-encoding"] || "");
  res.writeHead(200, { "content-type": f.type, "cache-control": f.cache, vary: "accept-encoding", "x-size": f.b.length, ...z && { "content-encoding": "gzip" } });
  res.end(z ? f.z : f.b);
});
var wss = new import_websocket_server.default({ server, path: "/ws", maxPayload: 4 * 1024 * 1024 });
wss.on("connection", (ws) => {
  let room = null, id = null, n = 0;
  ws.alive = true;
  const send = (m) => {
    if (ws.readyState === 1) ws.send(JSON.stringify(m));
  };
  const quota = setInterval(() => {
    n = 0;
  }, 1e3);
  const enter = (r, p) => {
    room = r;
    id = p.id;
    p.ws = ws;
    send({ t: "joined", code: r.code, id, token: p.token });
    r.sync();
    if (r.cards.length) r.sendCards(p);
  };
  ws.on("pong", () => {
    ws.alive = true;
  });
  ws.on("error", () => {
  });
  ws.on("message", (buf) => {
    if (++n > 60) return;
    let m;
    try {
      m = JSON.parse(buf);
    } catch {
      return;
    }
    if (!m || typeof m !== "object") return;
    if (!room) {
      if (m.t === "create") {
        if (rooms.size > 2e3) return send({ t: "err", msg: "服务器房间已满，请稍后再试" });
        const r = new Room(newCode(), (c) => rooms.delete(c));
        rooms.set(r.code, r);
        return enter(r, r.add({ name: m.name, look: m.look, send, token: randomBytes2(12).toString("hex") }));
      }
      if (m.t === "join") {
        const r = rooms.get(String(m.code || "").toUpperCase());
        if (!r) return send({ t: "err", code: "noroom", msg: "没有找到这个房间，请检查房间代码" });
        const old = typeof m.token === "string" && r.players.find((p2) => p2.token === m.token);
        if (old) {
          const o = old.ws;
          if (o && o !== ws) {
            o.replaced = true;
            o.close(4001);
          }
          return enter(r, r.rejoin(m.token, send));
        }
        const p = r.add({ name: m.name, look: m.look, send, token: randomBytes2(12).toString("hex") });
        return p ? enter(r, p) : send({ t: "err", msg: "房间已经坐满 8 人了" });
      }
      return;
    }
    if (m.t === "leave") {
      const r = room;
      room = null;
      r.remove(id);
      return ws.close();
    }
    if (m.t === "rtc") {
      const p = room.get(m.to);
      if (p && p.id !== id) p.send?.({ t: "rtc", from: id, d: m.d });
      return;
    }
    room.handle(id, m);
  });
  ws.on("close", () => {
    clearInterval(quota);
    if (room && !ws.replaced) room.drop(id);
  });
});
setInterval(() => wss.clients.forEach((ws) => {
  if (!ws.alive) return ws.terminate();
  ws.alive = false;
  ws.ping();
}), 2e4);
server.listen(PORT, () => console.log(`
  没头脑 meitounao 已启动： http://localhost:${PORT}
`));
