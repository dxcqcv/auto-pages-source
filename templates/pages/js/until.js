(function(root, factory) {
	if (typeof exports === 'object') {
		factory(exports);
	} else if (typeof define === 'function' && define.amd) {
		define(['exports'], factory);
	} else {
		factory(root);
	}
}(this, function(exports) {

	var version = 'v1.0.0';

	var Until = function() {
		this.mpt = '';
	};

	Until.prototype = {
		// 环境变量
		envir: function() {
			var tag = {
				//pro
				"d.1qianbao.com": "https://mobile.1qianbao.com",
				"ms.1qianbao.com": "https://mobile.1qianbao.com",
				"static.1qianbao.com": "https://mobile.1qianbao.com",
				"ms2.1qianbao.com": "https://mobile.1qianbao.com",
				"p1.jkimg.net": "https://mobile.1qianbao.com",
				// uat
				"d-uat.1qianbao.com": "https://mobile-uat.1qianbao.com",
				"ms-uat.1qianbao.com": "https://mobile.uat.1qianbao.com",
				"static-uat.1qianbao.com": "https://mobile-uat.1qianbao.com",
				"ms2-uat.1qianbao.com": "https://mobile-uat.1qianbao.com",
				"p1-uat.jkimg.net": "https://mobile-uat.1qianbao.com",
				// stg1
				"test-d2.stg.1qianbao.com": "https://test-mobile.stg.1qianbao.com",
				"test-ms.stg.1qianbao.com:1443": "https://test-ms.stg.1qianbao.com:8443",
				"test-ms2.stg.1qianbao.com:1443": "https://test-ms.stg.1qianbao.com:8443",
				"test-ms2.stg.1qianbao.com:1080": "https://test-ms.stg.1qianbao.com:8443",
				// stg2
				"test2-d2.stg.1qianbao.com": "https://test2-mobile.stg.1qianbao.com",
				"test2-ms.stg.1qianbao.com:2080": "https://test2-mobile.stg.1qianbao.com",
				"test2-ms.stg.1qianbao.com:2443": "https://test2-mobile.stg.1qianbao.com",
				"test2-ms2.stg.1qianbao.com:2443": "https://test2-mobile.stg.1qianbao.com",
				"test2-ms2.stg.1qianbao.com:2080": "https://test2-mobile.stg.1qianbao.com",
				// stg3
				"test3-d2.stg.1qianbao.com": "https://test3-mobile.stg.1qianbao.com",
				"test3-d.stg.1qianbao.com:8092": "https://test3-mobile.stg.1qianbao.com:8449",
				"test3-d.stg.1qianbao.com:8451": "https://test3-mobile.stg.1qianbao.com:8449",
				"test3-static.stg.1qianbao.com:8092": "https://test3-mobile.stg.1qianbao.com:8449",
				"test3-static.stg.1qianbao.com:8451": "https://test3-mobile.stg.1qianbao.com:8449",
				"test3-ms.stg.1qianbao.com:8451": "https://test3-mobile.stg.1qianbao.com:8449",
				"test3-ms2.stg.1qianbao.com:8451": "https://test3-mobile.stg.1qianbao.com:8449",
				"test3-ms2.stg.1qianbao.com:8092": "https://test3-mobile.stg.1qianbao.com:8449",
				// stg5
				"test5-d2.stg.1qianbao.com": "https://test5-mobile.stg.1qianbao.com",
				"test-ms.stg.1qianbao.com:48080": "https://test-ms.stg.1qianbao.com:11380",
				"test-ms.stg.1qianbao.com:48443": "https://test-ms.stg.1qianbao.com:11380",
				"test-ms2.stg.1qianbao.com:48443": "https://test-ms.stg.1qianbao.com:11380",
				"test-ms2.stg.1qianbao.com:48080": "https://test-ms.stg.1qianbao.com:11380",
				// dev

				"172.20.28.192:20000": "https://test2-mobile.stg.1qianbao.com"
			};

			this.mpt = tag;
			return this.mpt[window.location.host];
		},
		getMTPURL: function() {
			return this.envir();
		},
		// 获取url参数，支持？#
		GetUrlParms: function() {
			var args = new Object();
			var query = location.search.substring(1);
			if (query == "") {
				query = location.hash.substring(1);
			}
			var pairs = query.split("&");
			for (var i = 0; i < pairs.length; i++) {
				var pos = pairs[i].indexOf('=');
				if (pos == -1) continue;
				var argname = pairs[i].substring(0, pos);
				var value = pairs[i].substring(pos + 1);
				args[argname] = unescape(value);
			}

			return args;
		},
		isBrowser: function() {
			var ua = navigator.userAgent.toLowerCase();

			if (/micromessenger/i.test(ua) || /qq/i.test(ua)) {
				return 'wx';
			} else if (/android/i.test(ua)) {
				return 'android';
			} else if (/ipad|ipod|iphone/i.test(ua)) {
				return 'ios';
			} else {
				return 'pc';
			}
		}
	}

	exports.until = new Until();
	return until;
}));