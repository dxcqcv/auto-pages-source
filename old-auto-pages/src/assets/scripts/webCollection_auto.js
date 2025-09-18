// split from webCollection_auto
import ZeusDog from './ZeusDog.js'

var sver = "4.1.0";
var av = "4.0";
var i8jiFileVersion = "4.1.0";
var saStartTime = new Date().getTime();
var appParams = null;
var pageCallback = null;
var eventCallback = null;
var appUserInfo = "";
var buttonName = "";
var proPageUrl = null;
var ua = navigator.userAgent.toLowerCase();
// origin no var
var Agent = {
    sendPassiveLog: function(hashmap, referrer, enterUrl) {
        var gloabl = [];
        var total = {};
        var headers = {};
        var body = {};
        var log = {};
        var extra = {};
        var timestamp = new Date().getTime();
        var ts = timestamp;
        var enc = true;
        var avcookie = getC("appVersion");
        var ac = getC("channel");
        var sid = getC("sessionid");
        var lid = getC("logid");
        var enterid = getC("enterId");
        var t = getC("logType");
        var aid = getC("appid");
        var did = getC("deviceid");
        if(enterUrl != undefined && enterUrl != ""){
        	var url = enterUrl;
        }else{
        	var url = getC("enterUrl");
        }
        
        if(referrer != undefined && referrer != ""){
        	var ref = referrer;
        }else{
        	var ref = getC("referrer");
        }
        
        var uid = getC("userid");
        var extras = getC("extras");
        var lt = timestamp;
        if (aid == "") {
            return "invalid appid";
        }
        if (url == "") {
            url = document.URL;
        }
        if (avcookie != "") {
            av = avcookie;
        }
        var ip = "0.0.0.0";
        var network_type = "";
        log.lt = lt;
        log.sv = sver;
        log.sid = sid;
        log.lid = lid;
        log.t = t;
        log.ts = ts;
        log.aid = aid;
        log.did = did;
        log.uid = uid;
        log.av = av;
        log.ac = ac;
        log.nt = "";
        log.ip = ip;
        if (t == 3) {
            log.ref = ref;
            log.url = url;
            log.et = new Date().getTime();
        }
        if (t == 4) {
            log.url = url;
            log.ex = new Date().getTime();
            log.eid = enterid;
        }
        if (t == 5) {
            log.ref = ref;
            log.url = url;
            log.et = parseInt(saStartTime);
            log.ex = parseInt(timestamp);
            log.gp = getC("group");
            log.eid = getC("eventid");
        }
        if (extras != null && extras != "") {
            var strArray = extras.split(",");
            for (var i = 0; i < strArray.length; i++) {
                var subArray = strArray[i].split(":");
                if(subArray[0] != ""){
                	extra[subArray[0]] = subArray[1];
                }
            }
        }
        var keys = Auto_Collection.extra.keySet();
        for (var i in keys){
        	var key = keys[i];
        	if(typeof extra[key] == 'undefined' && keys.hasOwnProperty(i)){
        		extra[key] = Auto_Collection.extra.get(key);
        	}
        }
        
        if(hashmap instanceof HashMap){
        	keys = hashmap.keySet();
            for (var i in keys){
            	var key = keys[i];

            	if(keys.hasOwnProperty(i)){
            		extra[key] = hashmap.get(key);
            	}
            }
        } 
        
        extra["ua"] = ua;
        log.extra = extra;
        sendLog(log);
    },
    sendInitiativeLog: function() {
        var gloabl = [];
        var total = {};
        var headers = {};
        var body = {};
        var activeLog = {};
        var timestamp = new Date().getTime();
        var ua = navigator.userAgent;
        var macAndLan = this.getBrowserInfo().split("|");
        var lang = this.getLanguage();
        var manufacture = macAndLan[1];
        var model = macAndLan[0];
        var screen = window.screen.height + "*" + window.screen.width;
        var appid = getC("appid");
        var userid = getC("userid");
        var avcookie = getC("appVersion");
        if (appid == "") {
            return "invalid appid";
        }
        if (avcookie != "") {
            av = avcookie;
        }
        activeLog.av = av;
        activeLog.sv = sver;
        activeLog.sid = getC("sessionid");
        activeLog.lid = Math.lid();
        activeLog.t = getC("logType");
        activeLog.ac = getC("channel");
        activeLog.lt = timestamp;
        activeLog.aid = appid;
        activeLog.did = getC("deviceid");
        activeLog.uid = userid;
        activeLog.lg = lang;
        activeLog.mmc = 0;
        activeLog.mnc = 0;
        activeLog.lac = 0;
        activeLog.cid = 0;
        activeLog.imsi = "";
        activeLog.imei = "";
        activeLog.mac = "";
        activeLog.srn = screen;
        activeLog.maf = manufacture;
        activeLog.m = model;
        activeLog.sdk = "";
        activeLog.ua = ua;
        activeLog.cpu = "";
        activeLog.mem = "";
        activeLog.crk = 0;
        activeLog.nt = "";
        activeLog.ip = "0.0.0.0";
        activeLog.loc = "";
        sendLog(activeLog);
    },
    init: function(APPID, channnel) {
        addC("appid", APPID, 2);
        addC("channel", channnel, 2);
    },
    startSession: function() {
        addC("sessionid", Math.uuid(), 2);
        addC("logType", 1, 2);
        this.sendInitiativeLog();
    },
    enterPage: function(url, hashmap) {
        var sessionid = getC("sessionid");
        if (sessionid == "" || sessionid == null || sessionid == undefined) {
            this.startSession();
        }
        var deviceid = getC("deviceid");
        if (deviceid == "" || deviceid == null || deviceid == undefined) {
            addC("deviceid", Math.uuid(), 36);
        } else if (deviceid.length != 36) {
            delC("deviceid");
            addC("deviceid", Math.uuid(), 36);
        }
        var devicekey = getC("devicekey");
        if (devicekey == "" || devicekey == null || devicekey == undefined) {
            addC("devicekey", genDogId(), 36);
        }
        addC("enterId", getC("logid"), 2);
        //var mcId = GetQueryString("mcId");
        var str = "";
        var userIdParam = "";
        var userMCID = "";
        if (hashmap == null || hashmap == "" || hashmap == undefined) {
            hashmap = new HashMap();
            if (getC("devicekey") != null && getC("devicekey") != "") {
                hashmap.put("devicekey", getC("devicekey"));
            }
            if (getC("enterId") != null && getC("enterId") != "") {
                hashmap.put("enterId", getC("enterId"));
            }
            //hashmap.put("mcId", mcId);
            if (document.title == "" || document.title == null || document.title == undefined) {
                hashmap.put("pageName", "");
            } else {
                hashmap.put("pageName", document.title);
            }
            if (appParams != null) {
                if (appParams.get("appid") != null && appParams.get("appid") != "") {
                    hashmap.put("appid4App", appParams.get("appid"));
                }
                if (appParams.get("customerid") != null && appParams.get("customerid") != "") {
                    hashmap.put("customerid4App", appParams.get("customerid"));
                    addC("userid", appParams.get("customerid"), 2);
                }
                if (appParams.get("sessionid") != null && appParams.get("sessionid") != "") {
                    hashmap.put("sessionid4App", appParams.get("sessionid"));
                }
                if (appParams.get("appver") != null && appParams.get("appver") != "") {
                    hashmap.put("appver4App", appParams.get("appver"));
                }
                if (appParams.get("deviceid") != null && appParams.get("deviceid") != "") {
                    hashmap.put("deviceid4App", appParams.get("deviceid"));
                }
                if (appParams.get("channelid") != null && appParams.get("channelid") != "") {
                    hashmap.put("channelid4App", appParams.get("channelid"));
                }
            }
        }
        if (hashmap != null && hashmap != "") {
            userIdParam = hashmap.get("customerId");
            if (userIdParam != null && userIdParam != "") {
                addC("userid", userIdParam, 2);
            }
//            userMCID = hashmap.get("mcId");
//            if (userMCID == null || userMCID == "") {
//                hashmap.put("mcId", mcId);
//            }
            if (document.title == "" || document.title == null || document.title == undefined) {
                hashmap.put("pageName", "");
            } else {
                hashmap.put("pageName", document.title);
            }
            if (getC("enterId") != null && getC("enterId") != "") {
                hashmap.put("enterId", getC("enterId"));
            }
            if (getC("devicekey") != null && getC("devicekey") != "") {
                hashmap.put("devicekey", getC("devicekey"));
            }
            if (getC("promotionName") != null && getC("promotionName") != "") {
                hashmap.put("promotionName", getC("promotionName"));
            }
            if (getC("promotionId") != null && getC("promotionId") != "") {
                hashmap.put("promotionId", getC("promotionId"));
            }
            if (getC("pageName") != null && getC("pageName") != "") {
                hashmap.put("pageName", getC("pageName"));
            }
            if (appParams != null) {
                if (appParams.get("appid") != null && appParams.get("appid") != "") {
                    hashmap.put("appid4App", appParams.get("appid"));
                }
                if (appParams.get("customerid") != null && appParams.get("customerid") != "") {
                    hashmap.put("customerid4App", appParams.get("customerid"));
                    addC("userid", appParams.get("customerid"), 2);
                }
                if (appParams.get("sessionid") != null && appParams.get("sessionid") != "") {
                    hashmap.put("sessionid4App", appParams.get("sessionid"));
                }
                if (appParams.get("appver") != null && appParams.get("appver") != "") {
                    hashmap.put("appver4App", appParams.get("appver"));
                }
                if (appParams.get("deviceid") != null && appParams.get("deviceid") != "") {
                    hashmap.put("deviceid4App", appParams.get("deviceid"));
                }
                if (appParams.get("channelid") != null && appParams.get("channelid") != "") {
                    hashmap.put("channelid4App", appParams.get("channelid"));
                }
            }
        }
        str = parseHash(hashmap);
        addC("logid", Math.lid(), 2);
        addC("logType", 3, 2);
        addC("entry", new Date().getTime(), 2);
        if (document.referrer == null || document.referrer == "" || document.referrer == undefined) {
            addC("referrer", getC("enterUrl"), 2);
        } else {
            addC("referrer", document.referrer, 2);
        }
        if (url == null || url == "") {
            url = document.URL;
        }
        addC("enterUrl", url, 2);
        addC("extras", str, 2);
        this.sendPassiveLog();
    },
    enterPageWithCallback: function(url, hashmap, callback) {
        if (callback != null || callback != undefined) {
            pageCallback = callback;
        }
        this.enterPage(url, hashmap);
    },
    leavePage: function(url) {
        var sessionid = getC("sessionid");
        if (sessionid == "" || sessionid == null || sessionid == undefined) {
            this.startSession();
        }
        addC("closeDate", new Date().getTime(), 2);
        addC("leaveUrl", url, 2);
        addC("logType", 4, 2);
        addC("logid", Math.lid(), 2);
        this.sendPassiveLog();
    },
    clickEvent: function(eventid) {
        var params = new HashMap();
        params.put("eid", eventid);
        this.customizeEvent(eventid, params, '');
    },
    clickEventWithCallback: function(eventid, callback) {
        if (callback != null || callback != undefined) {
            eventCallback = callback;
        }
        var params = new HashMap();
        params.put("eid", eventid);
        this.customizeEvent(eventid, params, '');
    },
    clickPhoneEvent: function(eventid, phone) {
        var params = new HashMap();
        params.put("eid", eventid);
        params.put("phone", phone);
        this.customizeEvent(eventid, params, '');
    },
    customizeEventWithCallback: function(eventid, hashmap, group, callback) {
        if (callback != null || callback != undefined) {
            eventCallback = callback;
        }
        this.customizeEvent(eventid, hashmap, group);
    },
    customizeEvent: function(eventid, hashmap, group, referrer, enterUrl) {
    	if (eventid == "" || eventid == null || eventid == undefined) {
    		eventid = "Event_AUTO";
    	}
        var sessionid = getC("sessionid");
        if (sessionid == "" || sessionid == null || sessionid == undefined) {
            this.startSession();
        }
        var deviceid = getC("deviceid");
        if (deviceid == "" || deviceid == null || deviceid == undefined) {
            addC("deviceid", Math.uuid(), 36);
        }
        var devicekey = getC("devicekey");
        if (devicekey == "" || devicekey == null || devicekey == undefined) {
            addC("devicekey", genDogId(), 36);
        }
        var str = "";
        //var mcId = GetQueryString("mcId");
        var userMCID = "";
        var userEID = "";
        if (hashmap == null || hashmap == "" || hashmap == undefined) {
            hashmap = new HashMap();
            if (getC("devicekey") != null && getC("devicekey") != "") {
                hashmap.put("devicekey", getC("devicekey"));
            }
            if (getC("enterId") != null && getC("enterId") != "") {
                hashmap.put("enterId", getC("enterId"));
            }
            //hashmap.put("mcId", mcId);
            if (document.title == "" || document.title == null || document.title == undefined) {
                hashmap.put("pageName", "");
            } else {
                hashmap.put("pageName", document.title);
            }
            hashmap.put("eid", eventid);
            hashmap.put("buttonName", buttonName);
            if (appParams != null) {
                if (appParams.get("appid") != null && appParams.get("appid") != "") {
                    hashmap.put("appid4App", appParams.get("appid"));
                }
                if (appParams.get("customerid") != null && appParams.get("customerid") != "") {
                    hashmap.put("customerid4App", appParams.get("customerid"));
                    addC("userid", appParams.get("customerid"), 2);
                }
                if (appParams.get("sessionid") != null && appParams.get("sessionid") != "") {
                    hashmap.put("sessionid4App", appParams.get("sessionid"));
                }
                if (appParams.get("appver") != null && appParams.get("appver") != "") {
                    hashmap.put("appver4App", appParams.get("appver"));
                }
                if (appParams.get("deviceid") != null && appParams.get("deviceid") != "") {
                    hashmap.put("deviceid4App", appParams.get("deviceid"));
                }
                if (appParams.get("channelid") != null && appParams.get("channelid") != "") {
                    hashmap.put("channelid4App", appParams.get("channelid"));
                }
            }
        }
        if (hashmap != null && hashmap != "") {
            if (getC("devicekey") != null && getC("devicekey") != "") {
                hashmap.put("devicekey", getC("devicekey"));
            }
            if (getC("enterId") != null && getC("enterId") != "") {
                hashmap.put("enterId", getC("enterId"));
            }
            buttonN = hashmap.get("buttonName");
            if (buttonN == null || buttonN == "") {
                hashmap.put("buttonName", buttonName);
            }
            userEID = hashmap.get("eid");
            if (userEID == null || userEID == "") {
                hashmap.put("eid", eventid);
            }
//            userMCID = hashmap.get("mcId");
//            if (userMCID == null || userMCID == "") {
//                hashmap.put("mcId", mcId);
//            }
            if (document.title == "" || document.title == null || document.title == undefined) {
                hashmap.put("pageName", "");
            } else {
                hashmap.put("pageName", document.title);
            }
            if (getC("promotionName") != null && getC("promotionName") != "") {
                hashmap.put("promotionName", getC("promotionName"));
            }
            if (getC("promotionId") != null && getC("promotionId") != "") {
                hashmap.put("promotionId", getC("promotionId"));
            }
            if (getC("pageName") != null && getC("pageName") != "") {
                hashmap.put("pageName", getC("pageName"));
            }
            if (getC("eventName") != null && getC("eventName") != "") {
                hashmap.put("eventName", eventid);
            }
            if (appParams != null) {
                if (appParams.get("appid") != null && appParams.get("appid") != "") {
                    hashmap.put("appid4App", appParams.get("appid"));
                }
                if (appParams.get("customerid") != null && appParams.get("customerid") != "") {
                    hashmap.put("customerid4App", appParams.get("customerid"));
                    addC("userid", appParams.get("customerid"), 2);
                }
                if (appParams.get("sessionid") != null && appParams.get("sessionid") != "") {
                    hashmap.put("sessionid4App", appParams.get("sessionid"));
                }
                if (appParams.get("appver") != null && appParams.get("appver") != "") {
                    hashmap.put("appver4App", appParams.get("appver"));
                }
                if (appParams.get("deviceid") != null && appParams.get("deviceid") != "") {
                    hashmap.put("deviceid4App", appParams.get("deviceid"));
                }
                if (appParams.get("channelid") != null && appParams.get("channelid") != "") {
                    hashmap.put("channelid4App", appParams.get("channelid"));
                }
            }
        }
        str = parseHash(hashmap);
        if (group == null) {
            group = "";
        }
        if (getC("referrer") == null || getC("referrer") == "") {
            if (document.referrer == null || document.referrer == '' || document.referrer == undefined) {
                addC("referrer", getC("enterUrl"), 2);
            } else {
                addC("referrer", document.referrer, 2);
            }
        }
        addC("enterUrl", document.URL, 2);
        addC("logid", Math.lid(), 2);
        addC("extras", str, 2);
        addC("eventid", eventid, 2);
        addC("logType", 5, 2);
        addC("selfdefineentry", new Date().getTime(), 2);
        addC("selfdefineexit", new Date().getTime(), 2);
        addC("group", group, 2);
        this.sendPassiveLog(hashmap, referrer, enterUrl);
    },
    setContentType: function(contentType) {
        addC("contentType", contentType, 2);
        addC("logType", 3, 2);
    },
    setDeviceId: function(deviceid) {
        addC("deviceid", deviceid, 36);
    },
    setUserId: function(userid) {
        addC("userid", userid, 2);
    },
    setAppVersion: function(appVersion) {
        addC("appVersion", appVersion, 2);
    },
    setDebug: function(pFlag) {
        debugFlag = pFlag;
    },
    setChannelId: function(channel) {
        addC("channel", channel, 2);
    },
    setUrl: function(channel) {
        addC("enterUrl", channel, 2);
    },
    setPromotionName: function(promotionName) {
        addC("promotionName", promotionName, 2);
    },
    setPromotionId: function(promotionId) {
        addC("promotionId", promotionId, 2);
    },
    setSessionId: function(sessionId) {
        addC("sessionid", sessionId, 2);
    },
    setAppId: function(appid) {
        addC("appid", appid, 2);
    },
    setPageName: function(pageName) {
        addC("pageName", pageName, 2);
    },
    setEncryptStr: function(encryptStr) {
        var result = decryption(encryptStr);
        if (result != null & result != "") {
            appParams = new HashMap();
            var obj = JSON.parse(result);
            if (obj != null) {
                if (obj.appid != null && obj.appid != "") {
                    appParams.put("appid", obj.appid);
                }
                if (obj.customerid != null && obj.customerid != "") {
                    appParams.put("customerid", obj.customerid);
                }
                if (obj.sessionid != null && obj.sessionid != "") {
                    appParams.put("sessionid", obj.sessionid);
                }
                if (obj.appver != null && obj.appver != "") {
                    appParams.put("appver", obj.appver);
                }
                if (obj.deviceid != null && obj.deviceid != "") {
                    appParams.put("deviceid", obj.deviceid);
                }
                if (obj.channelid != null && obj.channelid != "") {
                    appParams.put("channelid", obj.channelid);
                }
            }
        }
    },
    getBrowserInfo: function() {
        var Sys = {};
        var agent = navigator.userAgent;
        var browser = {
            versions: function() {
                var u = navigator.userAgent;
                return {
                    mobile: !!u.match(/AppleWebKit.*Mobile.*/),
                    ios: !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/),
                    android: u.indexOf('Android') > -1 || u.indexOf('Linux') > -1,
                    iPhone: u.indexOf('iPhone') > -1 || u.indexOf('Mac') > -1,
                    iPad: u.indexOf('iPad') > -1
                };
            } ()
        };
        if (browser.versions.android) {
            return 'Android|Android';
        } else if (browser.versions.iPhone) {
            return 'iPhone|iPhone';
        } else if (browser.versions.iPad) {
            return 'iPad|iPad';
        }
        var ua = agent.toLowerCase();
        var s; (s = ua.match(/qqbrowser\/([\d.]+)/)) ? Sys.qq = s[1] : (s = ua.match(/msie ([\d.]+)/)) ? Sys.ie = s[1] : (s = ua.match(/firefox\/([\d.]+)/)) ? Sys.firefox = s[1] : (s = ua.match(/taobrowser\/([\d.]+)/)) ? Sys.tao = s[1] : (s = ua.match(/chrome\/([\d.]+)/)) ? Sys.chrome = s[1] : (s = ua.match(/opera.([\d.]+)/)) ? Sys.opera = s[1] : (s = ua.match(/version\/([\d.]+).*safari/)) ? Sys.safari = s[1] : 0;
        if (Sys.ie) {
            return 'IE' + s[1] + "|Microsoft";
        } else if (Sys.firefox) {
            return 'Firefox' + "|Mozilla";
        } else if (Sys.qq) {
            return 'QQ' + "|Tencent";
        } else if (Sys.tao) {
            return 'Tao' + "|Alibaba";
        } else if (Sys.chrome) {
            return 'Chrome' + "|Google";
        } else if (Sys.opera) {
            return 'Opera' + "|Opera";
        } else if (Sys.safari) {
            return 'Safari' + "|Apple";
        } else {
            return 'IE' + "|Micsoft";
        }
    },
    getLanguage: function() {
        if (navigator.appName == 'Netscape') var language = navigator.language;
        else var language = navigator.browserLanguage;
        if (language.indexOf('en') > -1) return 'EN';
        else if (language.indexOf('nl') > -1) return 'NL';
        else if (language.indexOf('fr') > -1) return 'FR';
        else if (language.indexOf('de') > -1) return 'DE';
        else if (language.indexOf('ja') > -1) return 'JA';
        else if (language.indexOf('it') > -1) return 'IT';
        else if (language.indexOf('pt') > -1) return 'PT';
        else if (language.indexOf('es') > -1) return 'ES';
        else if (language.indexOf('sv') > -1) return 'SV';
        else if (language.indexOf('zh') > -1) return 'ZH';
        else return 'EN';
    }
};
function sendLog(log) {
    var headers = {};
    var total = {};
    var gloabl = [];
    var transLog = JSON.stringify(log);
    if (isIE8()) {
        eval(" transLog = '" + transLog + "';");
    }
    var encTransLog = encryption(transLog);
    headers.ts = new Date().getTime();
    headers.h = "0.0.0.0";
    headers.enc = "true";
    total.headers = headers;
    total.body = encTransLog;
    gloabl.push(total);
    var finalData = JSON.stringify(gloabl);
    if (isIE8()) {
        eval(" finalData = '" + finalData + "';");
    }
    var url = getServerURL();
    if (log.t == 5) {
        var img = new Image();
        img.src = url + "?trace=" + urlEncode(encTransLog);
        if (debugFlag) {
            printLog(log);
        }
        if (log.t == 5 && eventCallback != null) {
            sendCallback(eventCallback);
            eventCallback = null;
        }
    } else {
        ajaxReq(finalData, transLog, url);
    }
}
function getServerURL() {
    var url = "https://ubasweb.1qianbao.com/";
    var pageUrl = document.URL;
    if (pageUrl != null) {
        if (pageUrl.indexOf("test") != -1 && pageUrl.indexOf("stg") != -1) {
            url = "https://ppe-ubasweb.1qianbao.com/";
        }
        if (pageUrl.indexOf("localhost") != -1 || pageUrl.indexOf("192.168") != -1) {
            url = "https://ppe-ubasweb.1qianbao.com/";
            //url = "http://10.59.34.208:40011";
        }
        if (pageUrl.indexOf("uat") != -1) {
            url = "https://ppe-ubasweb.1qianbao.com/";
        }
        if (pageUrl.indexOf("bigdata2") != -1 && pageUrl.indexOf("8082") != -1) {
            url = "https://ubasweb.1qianbao.com:8444/";
        }
    }
    if (isIE8()) {
        url = "ubasweb.1qianbao.com";
    }
    if (isIE8() && pageUrl.indexOf("localhost") != -1) {
        url = "ppe-ubasweb.1qianbao.com";
    }
    if (isIE8() && pageUrl.indexOf("test") != -1 && pageUrl.indexOf("stg") != -1) {
        url = "ppe-ubasweb.1qianbao.com";
    }
    return url;
}
function ajaxReq(data, transLog, url) {
    if (window.XMLHttpRequest) {
        // origin no var
        var xmlhttp = new XMLHttpRequest();
    } else if (window.ActiveXObject) {
        try {
        // origin no var
            var xmlhttp = new ActiveXObject("Msxml2.XMLHTTP");
        } catch(e) {
            try {
        // origin no var
              var  xmlhttp = new ActiveXObject("Microsoft.XMLHTTP");
            } catch(e) {}
        }
    }
    try {
        xmlhttp.open("POST", url, true);
        xmlhttp.timeout = 2000;
        xmlhttp.ontimeout = function() {
            if (xmlhttp) {
                xmlhttp.abort();
            }
        };
        xmlhttp.onreadystatechange = function() {
            var logObj;
            if (typeof(JSON) == 'undefined') {
                logObj = eval("(" + transLog + ")");
            } else {
                logObj = JSON.parse(transLog);
            }
            if (!isIE8()) {
                if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
                    if (debugFlag) {
                        printLog(logObj);
                    }
                    if (logObj.t == 3 && pageCallback != null) {
                        sendCallback(pageCallback);
                        pageCallback = null;
                    }
                    if (logObj.t == 5 && eventCallback != null) {
                        sendCallback(eventCallback);
                        eventCallback = null;
                    }
                }
            } else {
                if (debugFlag) {
                    printLog(logObj);
                }
                if (logObj.t == 3 && pageCallback != null) {
                    sendCallback(pageCallback);
                    pageCallback = null;
                }
                if (logObj.t == 5 && eventCallback != null) {
                    sendCallback(eventCallback);
                    eventCallback = null;
                }
            }
        };
        if (isIE8()) {
            xmlhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        } else {
            xmlhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        }
        var macAndLan = Agent.getBrowserInfo().split("|");
        var model = macAndLan[0];
        if (model != 'Firefox') {
            xmlhttp.send(data);
        } else {
            xmlhttp.overrideMimeType('text/plain');
            xmlhttp.send(data);
        }
    } catch(e) {
        xmlhttp.abort();
    }
}
var debugFlag = false;
function printLog(logObj) {
    if (logObj == null || logObj == undefined) {
        return;
    }
    var tStr = "";
    var alertInfo = "-----------------------------------------------------------------------------" + "\n";
    alertInfo += "发送成功: " + "\n";
    if (logObj.t == 1) {
        tStr = "初次访问";
    } else if (logObj.t == 3) {
        tStr = "进入页面";
    } else if (logObj.t == 4) {
        tStr = "离开页面";
    } else if (logObj.t == 5) {
        tStr = "事件";
    }

    var testest = JSON.stringify(logObj.extra);
    // origin is eval
    //eval(" var g_policy = '" + testest + "';");
    var g_policy = "'" + testest  + "';"
    alertInfo += "[消息类型]: " + tStr + "\n";
    alertInfo += "[AppId]: " + logObj.aid + "\n";
    alertInfo += "[ChannelId]: " + logObj.ac + "\n";
    alertInfo += "[Url]: " + logObj.url + "\n";
    alertInfo += "[事件Id]: " + (logObj.eid == undefined ? "": logObj.eid) + "\n";
    alertInfo += "[上级Url]: " + logObj.ref + "\n";
    alertInfo += "[扩展字段]: " + g_policy + "\n";
    alertInfo += "[CustomerId]: " + (logObj.uid == undefined ? "": logObj.uid) + "\n";
    alertInfo += "-----------------------------------------------------------------------------" + "\n";
    console.log(alertInfo);
}
function isIE8() {
    if (navigator.userAgent.indexOf('MSIE') >= 0) {
        var browser = navigator.appName;
        var b_version = navigator.appVersion;
        var version = b_version.split(";");
        var trim_Version = version[1].replace(/[ ]/g, "");
        if (browser == "Microsoft Internet Explorer" && trim_Version == "MSIE8.0") {
            return true;
        }
    }
    return false;
}
function sendCallback(callback) {
    callback();
}
//console.log(111)
//console.log(this.ZeusDog)
function genDogId() {
    var zd = new ZeusDog();
    var dogId = zd.get();
    if (dogId == "" || dogId == null || dogId == undefined) {
        dogId = Math.uuid();
    }
    return dogId;
}
function getQueryParam(name) {
    var reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)', 'i');
    var r = window.location.search.substr(1).match(reg);
    if (r != null) {
        return unescape(r[2]);
    }
    return null;
}
function decodeUnicode(str) {
    str = str.replace(/\\/g, "%");
    return unescape(str);
}
function urlEncode(sStr) {
    return escape(sStr).replace(/\+/g, '%2B').replace(/\"/g, '%22').replace(/\'/g, '%27').replace(/\//g, '%2F');
}
function GetQueryString(name) {
    var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)");
    var r = window.location.search.substr(1).match(reg);
    if (r != null) return unescape(r[2]);
    return null;
}
function parseHash(hashmap) {
    var str = "";
    if (hashmap != null) {
        var length = hashmap.size();
        var keys = hashmap.keySet();
        for (var i = 0; i < length; i++) {
            str += keys[i] + ":" + hashmap.get(keys[i]) + ",";
        }
    }
    return str;
}
function HashMap() {
    var length = 0;
    var obj = new Object();
    this.isEmpty = function() {
        return length == 0;
    };
    this.containsKey = function(key) {
        return (key in obj);
    };
    this.containsValue = function(value) {
        for (var key in obj) {
            if (obj[key] == value) {
                return true;
            }
        }
        return false;
    };
    this.put = function(key, value) {
        if (!this.containsKey(key)) {
            length++;
        }
        obj[key] = value;
    };
    this.get = function(key) {
        return this.containsKey(key) ? obj[key] : null;
    };
    this.remove = function(key) {
        if (this.containsKey(key) && (delete obj[key])) {
            length--;
        }
    };
    this.values = function() {
        var _values = new Array();
        for (var key in obj) {
        	if(obj.hasOwnProperty(key)){
        		_values.push(obj[key]);
        	}
        }
        return _values;
    };
    this.keySet = function() {
        var _keys = new Array();
        for (var key in obj) {
        	if(obj.hasOwnProperty(key)){
        		_keys.push(key);
        	}
        }
        return _keys;
    };
    this.size = function() {
        return length;
    };
    this.clear = function() {
        length = 0;
        obj = new Object();
    };
} (function() {
    var CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('');
    Math.lid = function() {
        var rnd = "";
        for (var i = 0; i < 9; i++) rnd += Math.floor(Math.random() * 10);
        return rnd;
    };
    Math.uuid = function(len, radix) {
        var chars = CHARS,
        uuid = [],
        i;
        radix = radix || chars.length;
        if (len) {
            for (i = 0; i < len; i++) uuid[i] = chars[0 | Math.random() * radix];
        } else {
            var r;
            uuid[8] = uuid[13] = uuid[18] = uuid[23] = '-';
            uuid[14] = '4';
            for (i = 0; i < 36; i++) {
                if (!uuid[i]) {
                    r = 0 | Math.random() * 16;
                    uuid[i] = chars[(i == 19) ? (r & 0x3) | 0x8: r];
                }
            }
        }
        return uuid.join('');
    };
})();
function addC(name, value, expireHours) {
    var ifhttps = document.location.protocol;
    var cookieString = "";
    if (ifhttps == "https:") {
        cookieString = name + "=" + escape(value) + ";secure=true";
    } else {
        cookieString = name + "=" + escape(value);
    }
    if (expireHours > 0) {
        if (expireHours > 5) {
            var date = new Date();
            date.setMonth(date.getMonth() + expireHours);
            cookieString = cookieString + ";expires=" + date.toGMTString() + ";path=/;";
        } else {
            cookieString = cookieString + ";path=/;";
        }
    }
    document.cookie = cookieString;
}
function getC(name) {
    var strcookie = document.cookie;
    var arrcookie = strcookie.split("; ");
    for (var i = 0; i < arrcookie.length; i++) {
        var arr = arrcookie[i].split("=");
        if (arr[0] == name) return unescape(arr[1]);
    }
    return "";
}
function delC(name) {
    var exp = new Date();
    exp.setTime(exp.getTime() - 1);
    var cval = getC(name);
    if (cval != null) document.cookie = name + "=" + cval + ";expires=" + exp.toGMTString();
}
function encryption(word) {
    var key = CryptoJS.enc.Utf8.parse("0102030405060708");
    var iv = CryptoJS.enc.Utf8.parse('0102030405060708');
    var srcs = CryptoJS.enc.Utf8.parse(word);
    var encrypted = CryptoJS.AES.encrypt(srcs, key, {
        iv: iv,
        mode: CryptoJS.mode.CBC
    });
    return encrypted.toString();
}
function decryption(encryptedStr) {
    var key = "P1ngan0P";
    var iv = "Zh1fup0y";
    var keyHex = CryptoJS4DES.enc.Utf8.parse(key);
    var ivHex = CryptoJS4DES.enc.Utf8.parse(iv);
    var decrypted = CryptoJS4DES.DES.decrypt({
        ciphertext: CryptoJS4DES.enc.Hex.parse(encryptedStr)
    },
    keyHex, {
        iv: ivHex,
        mode: CryptoJS4DES.mode.CBC,
        padding: CryptoJS4DES.pad.Pkcs7
    });
    var result = decrypted.toString(CryptoJS4DES.enc.Utf8);
    return result;
}
var CryptoJS = CryptoJS ||
function(u, p) {
    var d = {},
    l = d.lib = {},
    s = function() {},
    t = l.Base = {
        extend: function(a) {
            s.prototype = this;
            var c = new s;
            a && c.mixIn(a);
            c.hasOwnProperty("init") || (c.init = function() {
                c.$super.init.apply(this, arguments)
            });
            c.init.prototype = c;
            c.$super = this;
            return c
        },
        create: function() {
            var a = this.extend();
            a.init.apply(a, arguments);
            return a
        },
        init: function() {},
        mixIn: function(a) {
            for (var c in a) a.hasOwnProperty(c) && (this[c] = a[c]);
            a.hasOwnProperty("toString") && (this.toString = a.toString)
        },
        clone: function() {
            return this.init.prototype.extend(this)
        }
    },
    r = l.WordArray = t.extend({
        init: function(a, c) {
            a = this.words = a || [];
            this.sigBytes = c != p ? c: 4 * a.length
        },
        toString: function(a) {
            return (a || v).stringify(this)
        },
        concat: function(a) {
            var c = this.words,
            e = a.words,
            j = this.sigBytes;
            a = a.sigBytes;
            this.clamp();
            if (j % 4) for (var k = 0; k < a; k++) c[j + k >>> 2] |= (e[k >>> 2] >>> 24 - 8 * (k % 4) & 255) << 24 - 8 * ((j + k) % 4);
            else if (65535 < e.length) for (k = 0; k < a; k += 4) c[j + k >>> 2] = e[k >>> 2];
            else c.push.apply(c, e);
            this.sigBytes += a;
            return this
        },
        clamp: function() {
            var a = this.words,
            c = this.sigBytes;
            a[c >>> 2] &= 4294967295 << 32 - 8 * (c % 4);
            a.length = u.ceil(c / 4)
        },
        clone: function() {
            var a = t.clone.call(this);
            a.words = this.words.slice(0);
            return a
        },
        random: function(a) {
            for (var c = [], e = 0; e < a; e += 4) c.push(4294967296 * u.random() | 0);
            return new r.init(c, a)
        }
    }),
    w = d.enc = {},
    v = w.Hex = {
        stringify: function(a) {
            var c = a.words;
            a = a.sigBytes;
            for (var e = [], j = 0; j < a; j++) {
                var k = c[j >>> 2] >>> 24 - 8 * (j % 4) & 255;
                e.push((k >>> 4).toString(16));
                e.push((k & 15).toString(16))
            }
            return e.join("")
        },
        parse: function(a) {
            for (var c = a.length,
            e = [], j = 0; j < c; j += 2) e[j >>> 3] |= parseInt(a.substr(j, 2), 16) << 24 - 4 * (j % 8);
            return new r.init(e, c / 2)
        }
    },
    b = w.Latin1 = {
        stringify: function(a) {
            var c = a.words;
            a = a.sigBytes;
            for (var e = [], j = 0; j < a; j++) e.push(String.fromCharCode(c[j >>> 2] >>> 24 - 8 * (j % 4) & 255));
            return e.join("")
        },
        parse: function(a) {
            for (var c = a.length,
            e = [], j = 0; j < c; j++) e[j >>> 2] |= (a.charCodeAt(j) & 255) << 24 - 8 * (j % 4);
            return new r.init(e, c)
        }
    },
    x = w.Utf8 = {
        stringify: function(a) {
            try {
                return decodeURIComponent(escape(b.stringify(a)))
            } catch(c) {
                throw Error("Malformed UTF-8 data");
            }
        },
        parse: function(a) {
            return b.parse(unescape(encodeURIComponent(a)))
        }
    },
    q = l.BufferedBlockAlgorithm = t.extend({
        reset: function() {
            this._data = new r.init;
            this._nDataBytes = 0
        },
        _append: function(a) {
            "string" == typeof a && (a = x.parse(a));
            this._data.concat(a);
            this._nDataBytes += a.sigBytes
        },
        _process: function(a) {
            var c = this._data,
            e = c.words,
            j = c.sigBytes,
            k = this.blockSize,
            b = j / (4 * k),
            b = a ? u.ceil(b) : u.max((b | 0) - this._minBufferSize, 0);
            a = b * k;
            j = u.min(4 * a, j);
            if (a) {
                for (var q = 0; q < a; q += k) this._doProcessBlock(e, q);
                q = e.splice(0, a);
                c.sigBytes -= j
            }
            return new r.init(q, j)
        },
        clone: function() {
            var a = t.clone.call(this);
            a._data = this._data.clone();
            return a
        },
        _minBufferSize: 0
    });
    l.Hasher = q.extend({
        cfg: t.extend(),
        init: function(a) {
            this.cfg = this.cfg.extend(a);
            this.reset()
        },
        reset: function() {
            q.reset.call(this);
            this._doReset()
        },
        update: function(a) {
            this._append(a);
            this._process();
            return this
        },
        finalize: function(a) {
            a && this._append(a);
            return this._doFinalize()
        },
        blockSize: 16,
        _createHelper: function(a) {
            return function(b, e) {
                return (new a.init(e)).finalize(b)
            }
        },
        _createHmacHelper: function(a) {
            return function(b, e) {
                return (new n.HMAC.init(a, e)).finalize(b)
            }
        }
    });
    var n = d.algo = {};
    return d
} (Math); (function() {
    var u = CryptoJS,
    p = u.lib.WordArray;
    u.enc.Base64 = {
        stringify: function(d) {
            var l = d.words,
            p = d.sigBytes,
            t = this._map;
            d.clamp();
            d = [];
            for (var r = 0; r < p; r += 3) for (var w = (l[r >>> 2] >>> 24 - 8 * (r % 4) & 255) << 16 | (l[r + 1 >>> 2] >>> 24 - 8 * ((r + 1) % 4) & 255) << 8 | l[r + 2 >>> 2] >>> 24 - 8 * ((r + 2) % 4) & 255, v = 0; 4 > v && r + 0.75 * v < p; v++) d.push(t.charAt(w >>> 6 * (3 - v) & 63));
            if (l = t.charAt(64)) for (; d.length % 4;) d.push(l);
            return d.join("")
        },
        parse: function(d) {
            var l = d.length,
            s = this._map,
            t = s.charAt(64);
            t && (t = d.indexOf(t), -1 != t && (l = t));
            for (var t = [], r = 0, w = 0; w < l; w++) if (w % 4) {
                var v = s.indexOf(d.charAt(w - 1)) << 2 * (w % 4),
                b = s.indexOf(d.charAt(w)) >>> 6 - 2 * (w % 4);
                t[r >>> 2] |= (v | b) << 24 - 8 * (r % 4);
                r++
            }
            return p.create(t, r)
        },
        _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="
    }
})(); (function(u) {
    function p(b, n, a, c, e, j, k) {
        b = b + (n & a | ~n & c) + e + k;
        return (b << j | b >>> 32 - j) + n
    }
    function d(b, n, a, c, e, j, k) {
        b = b + (n & c | a & ~c) + e + k;
        return (b << j | b >>> 32 - j) + n
    }
    function l(b, n, a, c, e, j, k) {
        b = b + (n ^ a ^ c) + e + k;
        return (b << j | b >>> 32 - j) + n
    }
    function s(b, n, a, c, e, j, k) {
        b = b + (a ^ (n | ~c)) + e + k;
        return (b << j | b >>> 32 - j) + n
    }
    for (var t = CryptoJS,
    r = t.lib,
    w = r.WordArray,
    v = r.Hasher,
    r = t.algo,
    b = [], x = 0; 64 > x; x++) b[x] = 4294967296 * u.abs(u.sin(x + 1)) | 0;
    r = r.MD5 = v.extend({
        _doReset: function() {
            this._hash = new w.init([1732584193, 4023233417, 2562383102, 271733878])
        },
        _doProcessBlock: function(q, n) {
            for (var a = 0; 16 > a; a++) {
                var c = n + a,
                e = q[c];
                q[c] = (e << 8 | e >>> 24) & 16711935 | (e << 24 | e >>> 8) & 4278255360
            }
            var a = this._hash.words,
            c = q[n + 0],
            e = q[n + 1],
            j = q[n + 2],
            k = q[n + 3],
            z = q[n + 4],
            r = q[n + 5],
            t = q[n + 6],
            w = q[n + 7],
            v = q[n + 8],
            A = q[n + 9],
            B = q[n + 10],
            C = q[n + 11],
            u = q[n + 12],
            D = q[n + 13],
            E = q[n + 14],
            x = q[n + 15],
            f = a[0],
            m = a[1],
            g = a[2],
            h = a[3],
            f = p(f, m, g, h, c, 7, b[0]),
            h = p(h, f, m, g, e, 12, b[1]),
            g = p(g, h, f, m, j, 17, b[2]),
            m = p(m, g, h, f, k, 22, b[3]),
            f = p(f, m, g, h, z, 7, b[4]),
            h = p(h, f, m, g, r, 12, b[5]),
            g = p(g, h, f, m, t, 17, b[6]),
            m = p(m, g, h, f, w, 22, b[7]),
            f = p(f, m, g, h, v, 7, b[8]),
            h = p(h, f, m, g, A, 12, b[9]),
            g = p(g, h, f, m, B, 17, b[10]),
            m = p(m, g, h, f, C, 22, b[11]),
            f = p(f, m, g, h, u, 7, b[12]),
            h = p(h, f, m, g, D, 12, b[13]),
            g = p(g, h, f, m, E, 17, b[14]),
            m = p(m, g, h, f, x, 22, b[15]),
            f = d(f, m, g, h, e, 5, b[16]),
            h = d(h, f, m, g, t, 9, b[17]),
            g = d(g, h, f, m, C, 14, b[18]),
            m = d(m, g, h, f, c, 20, b[19]),
            f = d(f, m, g, h, r, 5, b[20]),
            h = d(h, f, m, g, B, 9, b[21]),
            g = d(g, h, f, m, x, 14, b[22]),
            m = d(m, g, h, f, z, 20, b[23]),
            f = d(f, m, g, h, A, 5, b[24]),
            h = d(h, f, m, g, E, 9, b[25]),
            g = d(g, h, f, m, k, 14, b[26]),
            m = d(m, g, h, f, v, 20, b[27]),
            f = d(f, m, g, h, D, 5, b[28]),
            h = d(h, f, m, g, j, 9, b[29]),
            g = d(g, h, f, m, w, 14, b[30]),
            m = d(m, g, h, f, u, 20, b[31]),
            f = l(f, m, g, h, r, 4, b[32]),
            h = l(h, f, m, g, v, 11, b[33]),
            g = l(g, h, f, m, C, 16, b[34]),
            m = l(m, g, h, f, E, 23, b[35]),
            f = l(f, m, g, h, e, 4, b[36]),
            h = l(h, f, m, g, z, 11, b[37]),
            g = l(g, h, f, m, w, 16, b[38]),
            m = l(m, g, h, f, B, 23, b[39]),
            f = l(f, m, g, h, D, 4, b[40]),
            h = l(h, f, m, g, c, 11, b[41]),
            g = l(g, h, f, m, k, 16, b[42]),
            m = l(m, g, h, f, t, 23, b[43]),
            f = l(f, m, g, h, A, 4, b[44]),
            h = l(h, f, m, g, u, 11, b[45]),
            g = l(g, h, f, m, x, 16, b[46]),
            m = l(m, g, h, f, j, 23, b[47]),
            f = s(f, m, g, h, c, 6, b[48]),
            h = s(h, f, m, g, w, 10, b[49]),
            g = s(g, h, f, m, E, 15, b[50]),
            m = s(m, g, h, f, r, 21, b[51]),
            f = s(f, m, g, h, u, 6, b[52]),
            h = s(h, f, m, g, k, 10, b[53]),
            g = s(g, h, f, m, B, 15, b[54]),
            m = s(m, g, h, f, e, 21, b[55]),
            f = s(f, m, g, h, v, 6, b[56]),
            h = s(h, f, m, g, x, 10, b[57]),
            g = s(g, h, f, m, t, 15, b[58]),
            m = s(m, g, h, f, D, 21, b[59]),
            f = s(f, m, g, h, z, 6, b[60]),
            h = s(h, f, m, g, C, 10, b[61]),
            g = s(g, h, f, m, j, 15, b[62]),
            m = s(m, g, h, f, A, 21, b[63]);
            a[0] = a[0] + f | 0;
            a[1] = a[1] + m | 0;
            a[2] = a[2] + g | 0;
            a[3] = a[3] + h | 0
        },
        _doFinalize: function() {
            var b = this._data,
            n = b.words,
            a = 8 * this._nDataBytes,
            c = 8 * b.sigBytes;
            n[c >>> 5] |= 128 << 24 - c % 32;
            var e = u.floor(a / 4294967296);
            n[(c + 64 >>> 9 << 4) + 15] = (e << 8 | e >>> 24) & 16711935 | (e << 24 | e >>> 8) & 4278255360;
            n[(c + 64 >>> 9 << 4) + 14] = (a << 8 | a >>> 24) & 16711935 | (a << 24 | a >>> 8) & 4278255360;
            b.sigBytes = 4 * (n.length + 1);
            this._process();
            b = this._hash;
            n = b.words;
            for (a = 0; 4 > a; a++) c = n[a],
            n[a] = (c << 8 | c >>> 24) & 16711935 | (c << 24 | c >>> 8) & 4278255360;
            return b
        },
        clone: function() {
            var b = v.clone.call(this);
            b._hash = this._hash.clone();
            return b
        }
    });
    t.MD5 = v._createHelper(r);
    t.HmacMD5 = v._createHmacHelper(r)
})(Math); (function() {
    var u = CryptoJS,
    p = u.lib,
    d = p.Base,
    l = p.WordArray,
    p = u.algo,
    s = p.EvpKDF = d.extend({
        cfg: d.extend({
            keySize: 4,
            hasher: p.MD5,
            iterations: 1
        }),
        init: function(d) {
            this.cfg = this.cfg.extend(d)
        },
        compute: function(d, r) {
            for (var p = this.cfg,
            s = p.hasher.create(), b = l.create(), u = b.words, q = p.keySize, p = p.iterations; u.length < q;) {
                n && s.update(n);
                var n = s.update(d).finalize(r);
                s.reset();
                for (var a = 1; a < p; a++) n = s.finalize(n),
                s.reset();
                b.concat(n)
            }
            b.sigBytes = 4 * q;
            return b
        }
    });
    u.EvpKDF = function(d, l, p) {
        return s.create(p).compute(d, l)
    }
})();
CryptoJS.lib.Cipher ||
function(u) {
    var p = CryptoJS,
    d = p.lib,
    l = d.Base,
    s = d.WordArray,
    t = d.BufferedBlockAlgorithm,
    r = p.enc.Base64,
    w = p.algo.EvpKDF,
    v = d.Cipher = t.extend({
        cfg: l.extend(),
        createEncryptor: function(e, a) {
            return this.create(this._ENC_XFORM_MODE, e, a)
        },
        createDecryptor: function(e, a) {
            return this.create(this._DEC_XFORM_MODE, e, a)
        },
        init: function(e, a, b) {
            this.cfg = this.cfg.extend(b);
            this._xformMode = e;
            this._key = a;
            this.reset()
        },
        reset: function() {
            t.reset.call(this);
            this._doReset()
        },
        process: function(e) {
            this._append(e);
            return this._process()
        },
        finalize: function(e) {
            e && this._append(e);
            return this._doFinalize()
        },
        keySize: 4,
        ivSize: 4,
        _ENC_XFORM_MODE: 1,
        _DEC_XFORM_MODE: 2,
        _createHelper: function(e) {
            return {
                encrypt: function(b, k, d) {
                    return ("string" == typeof k ? c: a).encrypt(e, b, k, d)
                },
                decrypt: function(b, k, d) {
                    return ("string" == typeof k ? c: a).decrypt(e, b, k, d)
                }
            }
        }
    });
    d.StreamCipher = v.extend({
        _doFinalize: function() {
            return this._process(!0)
        },
        blockSize: 1
    });
    var b = p.mode = {},
    x = function(e, a, b) {
        var c = this._iv;
        c ? this._iv = u: c = this._prevBlock;
        for (var d = 0; d < b; d++) e[a + d] ^= c[d]
    },
    q = (d.BlockCipherMode = l.extend({
        createEncryptor: function(e, a) {
            return this.Encryptor.create(e, a)
        },
        createDecryptor: function(e, a) {
            return this.Decryptor.create(e, a)
        },
        init: function(e, a) {
            this._cipher = e;
            this._iv = a
        }
    })).extend();
    q.Encryptor = q.extend({
        processBlock: function(e, a) {
            var b = this._cipher,
            c = b.blockSize;
            x.call(this, e, a, c);
            b.encryptBlock(e, a);
            this._prevBlock = e.slice(a, a + c)
        }
    });
    q.Decryptor = q.extend({
        processBlock: function(e, a) {
            var b = this._cipher,
            c = b.blockSize,
            d = e.slice(a, a + c);
            b.decryptBlock(e, a);
            x.call(this, e, a, c);
            this._prevBlock = d
        }
    });
    b = b.CBC = q;
    q = (p.pad = {}).Pkcs7 = {
        pad: function(a, b) {
            for (var c = 4 * b,
            c = c - a.sigBytes % c,
            d = c << 24 | c << 16 | c << 8 | c,
            l = [], n = 0; n < c; n += 4) l.push(d);
            c = s.create(l, c);
            a.concat(c)
        },
        unpad: function(a) {
            a.sigBytes -= a.words[a.sigBytes - 1 >>> 2] & 255
        }
    };
    d.BlockCipher = v.extend({
        cfg: v.cfg.extend({
            mode: b,
            padding: q
        }),
        reset: function() {
            v.reset.call(this);
            var a = this.cfg,
            b = a.iv,
            a = a.mode;
            if (this._xformMode == this._ENC_XFORM_MODE) var c = a.createEncryptor;
            else c = a.createDecryptor,
            this._minBufferSize = 1;
            this._mode = c.call(a, this, b && b.words)
        },
        _doProcessBlock: function(a, b) {
            this._mode.processBlock(a, b)
        },
        _doFinalize: function() {
            var a = this.cfg.padding;
            if (this._xformMode == this._ENC_XFORM_MODE) {
                a.pad(this._data, this.blockSize);
                var b = this._process(!0)
            } else b = this._process(!0),
            a.unpad(b);
            return b
        },
        blockSize: 4
    });
    var n = d.CipherParams = l.extend({
        init: function(a) {
            this.mixIn(a)
        },
        toString: function(a) {
            return (a || this.formatter).stringify(this)
        }
    }),
    b = (p.format = {}).OpenSSL = {
        stringify: function(a) {
            var b = a.ciphertext;
            a = a.salt;
            return (a ? s.create([1398893684, 1701076831]).concat(a).concat(b) : b).toString(r)
        },
        parse: function(a) {
            a = r.parse(a);
            var b = a.words;
            if (1398893684 == b[0] && 1701076831 == b[1]) {
                var c = s.create(b.slice(2, 4));
                b.splice(0, 4);
                a.sigBytes -= 16
            }
            return n.create({
                ciphertext: a,
                salt: c
            })
        }
    },
    a = d.SerializableCipher = l.extend({
        cfg: l.extend({
            format: b
        }),
        encrypt: function(a, b, c, d) {
            d = this.cfg.extend(d);
            var l = a.createEncryptor(c, d);
            b = l.finalize(b);
            l = l.cfg;
            return n.create({
                ciphertext: b,
                key: c,
                iv: l.iv,
                algorithm: a,
                mode: l.mode,
                padding: l.padding,
                blockSize: a.blockSize,
                formatter: d.format
            })
        },
        decrypt: function(a, b, c, d) {
            d = this.cfg.extend(d);
            b = this._parse(b, d.format);
            return a.createDecryptor(c, d).finalize(b.ciphertext)
        },
        _parse: function(a, b) {
            return "string" == typeof a ? b.parse(a, this) : a
        }
    }),
    p = (p.kdf = {}).OpenSSL = {
        execute: function(a, b, c, d) {
            d || (d = s.random(8));
            a = w.create({
                keySize: b + c
            }).compute(a, d);
            c = s.create(a.words.slice(b), 4 * c);
            a.sigBytes = 4 * b;
            return n.create({
                key: a,
                iv: c,
                salt: d
            })
        }
    },
    c = d.PasswordBasedCipher = a.extend({
        cfg: a.cfg.extend({
            kdf: p
        }),
        encrypt: function(b, c, d, l) {
            l = this.cfg.extend(l);
            d = l.kdf.execute(d, b.keySize, b.ivSize);
            l.iv = d.iv;
            b = a.encrypt.call(this, b, c, d.key, l);
            b.mixIn(d);
            return b
        },
        decrypt: function(b, c, d, l) {
            l = this.cfg.extend(l);
            c = this._parse(c, l.format);
            d = l.kdf.execute(d, b.keySize, b.ivSize, c.salt);
            l.iv = d.iv;
            return a.decrypt.call(this, b, c, d.key, l)
        }
    })
} (); (function() {
    for (var u = CryptoJS,
    p = u.lib.BlockCipher,
    d = u.algo,
    l = [], s = [], t = [], r = [], w = [], v = [], b = [], x = [], q = [], n = [], a = [], c = 0; 256 > c; c++) a[c] = 128 > c ? c << 1 : c << 1 ^ 283;
    for (var e = 0,
    j = 0,
    c = 0; 256 > c; c++) {
        var k = j ^ j << 1 ^ j << 2 ^ j << 3 ^ j << 4,
        k = k >>> 8 ^ k & 255 ^ 99;
        l[e] = k;
        s[k] = e;
        var z = a[e],
        F = a[z],
        G = a[F],
        y = 257 * a[k] ^ 16843008 * k;
        t[e] = y << 24 | y >>> 8;
        r[e] = y << 16 | y >>> 16;
        w[e] = y << 8 | y >>> 24;
        v[e] = y;
        y = 16843009 * G ^ 65537 * F ^ 257 * z ^ 16843008 * e;
        b[k] = y << 24 | y >>> 8;
        x[k] = y << 16 | y >>> 16;
        q[k] = y << 8 | y >>> 24;
        n[k] = y;
        e ? (e = z ^ a[a[a[G ^ z]]], j ^= a[a[j]]) : e = j = 1
    }
    var H = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54],
    d = d.AES = p.extend({
        _doReset: function() {
            for (var a = this._key,
            c = a.words,
            d = a.sigBytes / 4,
            a = 4 * ((this._nRounds = d + 6) + 1), e = this._keySchedule = [], j = 0; j < a; j++) if (j < d) e[j] = c[j];
            else {
                var k = e[j - 1];
                j % d ? 6 < d && 4 == j % d && (k = l[k >>> 24] << 24 | l[k >>> 16 & 255] << 16 | l[k >>> 8 & 255] << 8 | l[k & 255]) : (k = k << 8 | k >>> 24, k = l[k >>> 24] << 24 | l[k >>> 16 & 255] << 16 | l[k >>> 8 & 255] << 8 | l[k & 255], k ^= H[j / d | 0] << 24);
                e[j] = e[j - d] ^ k
            }
            c = this._invKeySchedule = [];
            for (d = 0; d < a; d++) j = a - d,
            k = d % 4 ? e[j] : e[j - 4],
            c[d] = 4 > d || 4 >= j ? k: b[l[k >>> 24]] ^ x[l[k >>> 16 & 255]] ^ q[l[k >>> 8 & 255]] ^ n[l[k & 255]]
        },
        encryptBlock: function(a, b) {
            this._doCryptBlock(a, b, this._keySchedule, t, r, w, v, l)
        },
        decryptBlock: function(a, c) {
            var d = a[c + 1];
            a[c + 1] = a[c + 3];
            a[c + 3] = d;
            this._doCryptBlock(a, c, this._invKeySchedule, b, x, q, n, s);
            d = a[c + 1];
            a[c + 1] = a[c + 3];
            a[c + 3] = d
        },
        _doCryptBlock: function(a, b, c, d, e, j, l, f) {
            for (var m = this._nRounds,
            g = a[b] ^ c[0], h = a[b + 1] ^ c[1], k = a[b + 2] ^ c[2], n = a[b + 3] ^ c[3], p = 4, r = 1; r < m; r++) var q = d[g >>> 24] ^ e[h >>> 16 & 255] ^ j[k >>> 8 & 255] ^ l[n & 255] ^ c[p++],
            s = d[h >>> 24] ^ e[k >>> 16 & 255] ^ j[n >>> 8 & 255] ^ l[g & 255] ^ c[p++],
            t = d[k >>> 24] ^ e[n >>> 16 & 255] ^ j[g >>> 8 & 255] ^ l[h & 255] ^ c[p++],
            n = d[n >>> 24] ^ e[g >>> 16 & 255] ^ j[h >>> 8 & 255] ^ l[k & 255] ^ c[p++],
            g = q,
            h = s,
            k = t;
            q = (f[g >>> 24] << 24 | f[h >>> 16 & 255] << 16 | f[k >>> 8 & 255] << 8 | f[n & 255]) ^ c[p++];
            s = (f[h >>> 24] << 24 | f[k >>> 16 & 255] << 16 | f[n >>> 8 & 255] << 8 | f[g & 255]) ^ c[p++];
            t = (f[k >>> 24] << 24 | f[n >>> 16 & 255] << 16 | f[g >>> 8 & 255] << 8 | f[h & 255]) ^ c[p++];
            n = (f[n >>> 24] << 24 | f[g >>> 16 & 255] << 16 | f[h >>> 8 & 255] << 8 | f[k & 255]) ^ c[p++];
            a[b] = q;
            a[b + 1] = s;
            a[b + 2] = t;
            a[b + 3] = n
        },
        keySize: 8
    });
    u.AES = p._createHelper(d)
})();
var CryptoJS4DES = CryptoJS ||
function(u, l) {
    var d = {},
    n = d.lib = {},
    p = function() {},
    s = n.Base = {
        extend: function(a) {
            p.prototype = this;
            var c = new p;
            a && c.mixIn(a);
            c.hasOwnProperty("init") || (c.init = function() {
                c.$super.init.apply(this, arguments)
            });
            c.init.prototype = c;
            c.$super = this;
            return c
        },
        create: function() {
            var a = this.extend();
            a.init.apply(a, arguments);
            return a
        },
        init: function() {},
        mixIn: function(a) {
            for (var c in a) a.hasOwnProperty(c) && (this[c] = a[c]);
            a.hasOwnProperty("toString") && (this.toString = a.toString)
        },
        clone: function() {
            return this.init.prototype.extend(this)
        }
    },
    q = n.WordArray = s.extend({
        init: function(a, c) {
            a = this.words = a || [];
            this.sigBytes = c != l ? c: 4 * a.length
        },
        toString: function(a) {
            return (a || v).stringify(this)
        },
        concat: function(a) {
            var c = this.words,
            m = a.words,
            f = this.sigBytes;
            a = a.sigBytes;
            this.clamp();
            if (f % 4) for (var t = 0; t < a; t++) c[f + t >>> 2] |= (m[t >>> 2] >>> 24 - 8 * (t % 4) & 255) << 24 - 8 * ((f + t) % 4);
            else if (65535 < m.length) for (t = 0; t < a; t += 4) c[f + t >>> 2] = m[t >>> 2];
            else c.push.apply(c, m);
            this.sigBytes += a;
            return this
        },
        clamp: function() {
            var a = this.words,
            c = this.sigBytes;
            a[c >>> 2] &= 4294967295 << 32 - 8 * (c % 4);
            a.length = u.ceil(c / 4)
        },
        clone: function() {
            var a = s.clone.call(this);
            a.words = this.words.slice(0);
            return a
        },
        random: function(a) {
            for (var c = [], m = 0; m < a; m += 4) c.push(4294967296 * u.random() | 0);
            return new q.init(c, a)
        }
    }),
    w = d.enc = {},
    v = w.Hex = {
        stringify: function(a) {
            var c = a.words;
            a = a.sigBytes;
            for (var m = [], f = 0; f < a; f++) {
                var t = c[f >>> 2] >>> 24 - 8 * (f % 4) & 255;
                m.push((t >>> 4).toString(16));
                m.push((t & 15).toString(16))
            }
            return m.join("")
        },
        parse: function(a) {
            for (var c = a.length,
            m = [], f = 0; f < c; f += 2) m[f >>> 3] |= parseInt(a.substr(f, 2), 16) << 24 - 4 * (f % 8);
            return new q.init(m, c / 2)
        }
    },
    b = w.Latin1 = {
        stringify: function(a) {
            var c = a.words;
            a = a.sigBytes;
            for (var m = [], f = 0; f < a; f++) m.push(String.fromCharCode(c[f >>> 2] >>> 24 - 8 * (f % 4) & 255));
            return m.join("")
        },
        parse: function(a) {
            for (var c = a.length,
            m = [], f = 0; f < c; f++) m[f >>> 2] |= (a.charCodeAt(f) & 255) << 24 - 8 * (f % 4);
            return new q.init(m, c)
        }
    },
    x = w.Utf8 = {
        stringify: function(a) {
            try {
                return decodeURIComponent(escape(b.stringify(a)))
            } catch(c) {
                throw Error("Malformed UTF-8 data");
            }
        },
        parse: function(a) {
            return b.parse(unescape(encodeURIComponent(a)))
        }
    },
    r = n.BufferedBlockAlgorithm = s.extend({
        reset: function() {
            this._data = new q.init;
            this._nDataBytes = 0
        },
        _append: function(a) {
            "string" == typeof a && (a = x.parse(a));
            this._data.concat(a);
            this._nDataBytes += a.sigBytes
        },
        _process: function(a) {
            var c = this._data,
            m = c.words,
            f = c.sigBytes,
            t = this.blockSize,
            b = f / (4 * t),
            b = a ? u.ceil(b) : u.max((b | 0) - this._minBufferSize, 0);
            a = b * t;
            f = u.min(4 * a, f);
            if (a) {
                for (var e = 0; e < a; e += t) this._doProcessBlock(m, e);
                e = m.splice(0, a);
                c.sigBytes -= f
            }
            return new q.init(e, f)
        },
        clone: function() {
            var a = s.clone.call(this);
            a._data = this._data.clone();
            return a
        },
        _minBufferSize: 0
    });
    n.Hasher = r.extend({
        cfg: s.extend(),
        init: function(a) {
            this.cfg = this.cfg.extend(a);
            this.reset()
        },
        reset: function() {
            r.reset.call(this);
            this._doReset()
        },
        update: function(a) {
            this._append(a);
            this._process();
            return this
        },
        finalize: function(a) {
            a && this._append(a);
            return this._doFinalize()
        },
        blockSize: 16,
        _createHelper: function(a) {
            return function(c, m) {
                return (new a.init(m)).finalize(c)
            }
        },
        _createHmacHelper: function(a) {
            return function(c, m) {
                return (new e.HMAC.init(a, m)).finalize(c)
            }
        }
    });
    var e = d.algo = {};
    return d
} (Math); (function() {
    var u = CryptoJS,
    l = u.lib.WordArray;
    u.enc.Base64 = {
        stringify: function(d) {
            var n = d.words,
            l = d.sigBytes,
            s = this._map;
            d.clamp();
            d = [];
            for (var q = 0; q < l; q += 3) for (var w = (n[q >>> 2] >>> 24 - 8 * (q % 4) & 255) << 16 | (n[q + 1 >>> 2] >>> 24 - 8 * ((q + 1) % 4) & 255) << 8 | n[q + 2 >>> 2] >>> 24 - 8 * ((q + 2) % 4) & 255, v = 0; 4 > v && q + 0.75 * v < l; v++) d.push(s.charAt(w >>> 6 * (3 - v) & 63));
            if (n = s.charAt(64)) for (; d.length % 4;) d.push(n);
            return d.join("")
        },
        parse: function(d) {
            var n = d.length,
            p = this._map,
            s = p.charAt(64);
            s && (s = d.indexOf(s), -1 != s && (n = s));
            for (var s = [], q = 0, w = 0; w < n; w++) if (w % 4) {
                var v = p.indexOf(d.charAt(w - 1)) << 2 * (w % 4),
                b = p.indexOf(d.charAt(w)) >>> 6 - 2 * (w % 4);
                s[q >>> 2] |= (v | b) << 24 - 8 * (q % 4);
                q++
            }
            return l.create(s, q)
        },
        _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="
    }
})(); (function(u) {
    function l(b, e, a, c, m, f, t) {
        b = b + (e & a | ~e & c) + m + t;
        return (b << f | b >>> 32 - f) + e
    }
    function d(b, e, a, c, m, f, t) {
        b = b + (e & c | a & ~c) + m + t;
        return (b << f | b >>> 32 - f) + e
    }
    function n(b, e, a, c, m, f, t) {
        b = b + (e ^ a ^ c) + m + t;
        return (b << f | b >>> 32 - f) + e
    }
    function p(b, e, a, c, m, f, t) {
        b = b + (a ^ (e | ~c)) + m + t;
        return (b << f | b >>> 32 - f) + e
    }
    for (var s = CryptoJS,
    q = s.lib,
    w = q.WordArray,
    v = q.Hasher,
    q = s.algo,
    b = [], x = 0; 64 > x; x++) b[x] = 4294967296 * u.abs(u.sin(x + 1)) | 0;
    q = q.MD5 = v.extend({
        _doReset: function() {
            this._hash = new w.init([1732584193, 4023233417, 2562383102, 271733878])
        },
        _doProcessBlock: function(r, e) {
            for (var a = 0; 16 > a; a++) {
                var c = e + a,
                m = r[c];
                r[c] = (m << 8 | m >>> 24) & 16711935 | (m << 24 | m >>> 8) & 4278255360
            }
            var a = this._hash.words,
            c = r[e + 0],
            m = r[e + 1],
            f = r[e + 2],
            t = r[e + 3],
            y = r[e + 4],
            q = r[e + 5],
            s = r[e + 6],
            w = r[e + 7],
            v = r[e + 8],
            u = r[e + 9],
            x = r[e + 10],
            z = r[e + 11],
            A = r[e + 12],
            B = r[e + 13],
            C = r[e + 14],
            D = r[e + 15],
            g = a[0],
            h = a[1],
            j = a[2],
            k = a[3],
            g = l(g, h, j, k, c, 7, b[0]),
            k = l(k, g, h, j, m, 12, b[1]),
            j = l(j, k, g, h, f, 17, b[2]),
            h = l(h, j, k, g, t, 22, b[3]),
            g = l(g, h, j, k, y, 7, b[4]),
            k = l(k, g, h, j, q, 12, b[5]),
            j = l(j, k, g, h, s, 17, b[6]),
            h = l(h, j, k, g, w, 22, b[7]),
            g = l(g, h, j, k, v, 7, b[8]),
            k = l(k, g, h, j, u, 12, b[9]),
            j = l(j, k, g, h, x, 17, b[10]),
            h = l(h, j, k, g, z, 22, b[11]),
            g = l(g, h, j, k, A, 7, b[12]),
            k = l(k, g, h, j, B, 12, b[13]),
            j = l(j, k, g, h, C, 17, b[14]),
            h = l(h, j, k, g, D, 22, b[15]),
            g = d(g, h, j, k, m, 5, b[16]),
            k = d(k, g, h, j, s, 9, b[17]),
            j = d(j, k, g, h, z, 14, b[18]),
            h = d(h, j, k, g, c, 20, b[19]),
            g = d(g, h, j, k, q, 5, b[20]),
            k = d(k, g, h, j, x, 9, b[21]),
            j = d(j, k, g, h, D, 14, b[22]),
            h = d(h, j, k, g, y, 20, b[23]),
            g = d(g, h, j, k, u, 5, b[24]),
            k = d(k, g, h, j, C, 9, b[25]),
            j = d(j, k, g, h, t, 14, b[26]),
            h = d(h, j, k, g, v, 20, b[27]),
            g = d(g, h, j, k, B, 5, b[28]),
            k = d(k, g, h, j, f, 9, b[29]),
            j = d(j, k, g, h, w, 14, b[30]),
            h = d(h, j, k, g, A, 20, b[31]),
            g = n(g, h, j, k, q, 4, b[32]),
            k = n(k, g, h, j, v, 11, b[33]),
            j = n(j, k, g, h, z, 16, b[34]),
            h = n(h, j, k, g, C, 23, b[35]),
            g = n(g, h, j, k, m, 4, b[36]),
            k = n(k, g, h, j, y, 11, b[37]),
            j = n(j, k, g, h, w, 16, b[38]),
            h = n(h, j, k, g, x, 23, b[39]),
            g = n(g, h, j, k, B, 4, b[40]),
            k = n(k, g, h, j, c, 11, b[41]),
            j = n(j, k, g, h, t, 16, b[42]),
            h = n(h, j, k, g, s, 23, b[43]),
            g = n(g, h, j, k, u, 4, b[44]),
            k = n(k, g, h, j, A, 11, b[45]),
            j = n(j, k, g, h, D, 16, b[46]),
            h = n(h, j, k, g, f, 23, b[47]),
            g = p(g, h, j, k, c, 6, b[48]),
            k = p(k, g, h, j, w, 10, b[49]),
            j = p(j, k, g, h, C, 15, b[50]),
            h = p(h, j, k, g, q, 21, b[51]),
            g = p(g, h, j, k, A, 6, b[52]),
            k = p(k, g, h, j, t, 10, b[53]),
            j = p(j, k, g, h, x, 15, b[54]),
            h = p(h, j, k, g, m, 21, b[55]),
            g = p(g, h, j, k, v, 6, b[56]),
            k = p(k, g, h, j, D, 10, b[57]),
            j = p(j, k, g, h, s, 15, b[58]),
            h = p(h, j, k, g, B, 21, b[59]),
            g = p(g, h, j, k, y, 6, b[60]),
            k = p(k, g, h, j, z, 10, b[61]),
            j = p(j, k, g, h, f, 15, b[62]),
            h = p(h, j, k, g, u, 21, b[63]);
            a[0] = a[0] + g | 0;
            a[1] = a[1] + h | 0;
            a[2] = a[2] + j | 0;
            a[3] = a[3] + k | 0
        },
        _doFinalize: function() {
            var b = this._data,
            e = b.words,
            a = 8 * this._nDataBytes,
            c = 8 * b.sigBytes;
            e[c >>> 5] |= 128 << 24 - c % 32;
            var m = u.floor(a / 4294967296);
            e[(c + 64 >>> 9 << 4) + 15] = (m << 8 | m >>> 24) & 16711935 | (m << 24 | m >>> 8) & 4278255360;
            e[(c + 64 >>> 9 << 4) + 14] = (a << 8 | a >>> 24) & 16711935 | (a << 24 | a >>> 8) & 4278255360;
            b.sigBytes = 4 * (e.length + 1);
            this._process();
            b = this._hash;
            e = b.words;
            for (a = 0; 4 > a; a++) c = e[a],
            e[a] = (c << 8 | c >>> 24) & 16711935 | (c << 24 | c >>> 8) & 4278255360;
            return b
        },
        clone: function() {
            var b = v.clone.call(this);
            b._hash = this._hash.clone();
            return b
        }
    });
    s.MD5 = v._createHelper(q);
    s.HmacMD5 = v._createHmacHelper(q)
})(Math); (function() {
    var u = CryptoJS,
    l = u.lib,
    d = l.Base,
    n = l.WordArray,
    l = u.algo,
    p = l.EvpKDF = d.extend({
        cfg: d.extend({
            keySize: 4,
            hasher: l.MD5,
            iterations: 1
        }),
        init: function(d) {
            this.cfg = this.cfg.extend(d)
        },
        compute: function(d, l) {
            for (var p = this.cfg,
            v = p.hasher.create(), b = n.create(), u = b.words, r = p.keySize, p = p.iterations; u.length < r;) {
                e && v.update(e);
                var e = v.update(d).finalize(l);
                v.reset();
                for (var a = 1; a < p; a++) e = v.finalize(e),
                v.reset();
                b.concat(e)
            }
            b.sigBytes = 4 * r;
            return b
        }
    });
    u.EvpKDF = function(d, l, n) {
        return p.create(n).compute(d, l)
    }
})();
CryptoJS.lib.Cipher ||
function(u) {
    var l = CryptoJS,
    d = l.lib,
    n = d.Base,
    p = d.WordArray,
    s = d.BufferedBlockAlgorithm,
    q = l.enc.Base64,
    w = l.algo.EvpKDF,
    v = d.Cipher = s.extend({
        cfg: n.extend(),
        createEncryptor: function(m, a) {
            return this.create(this._ENC_XFORM_MODE, m, a)
        },
        createDecryptor: function(m, a) {
            return this.create(this._DEC_XFORM_MODE, m, a)
        },
        init: function(m, a, b) {
            this.cfg = this.cfg.extend(b);
            this._xformMode = m;
            this._key = a;
            this.reset()
        },
        reset: function() {
            s.reset.call(this);
            this._doReset()
        },
        process: function(a) {
            this._append(a);
            return this._process()
        },
        finalize: function(a) {
            a && this._append(a);
            return this._doFinalize()
        },
        keySize: 4,
        ivSize: 4,
        _ENC_XFORM_MODE: 1,
        _DEC_XFORM_MODE: 2,
        _createHelper: function(m) {
            return {
                encrypt: function(f, b, e) {
                    return ("string" == typeof b ? c: a).encrypt(m, f, b, e)
                },
                decrypt: function(f, b, e) {
                    return ("string" == typeof b ? c: a).decrypt(m, f, b, e)
                }
            }
        }
    });
    d.StreamCipher = v.extend({
        _doFinalize: function() {
            return this._process(!0)
        },
        blockSize: 1
    });
    var b = l.mode = {},
    x = function(a, f, b) {
        var c = this._iv;
        c ? this._iv = u: c = this._prevBlock;
        for (var e = 0; e < b; e++) a[f + e] ^= c[e]
    },
    r = (d.BlockCipherMode = n.extend({
        createEncryptor: function(a, f) {
            return this.Encryptor.create(a, f)
        },
        createDecryptor: function(a, f) {
            return this.Decryptor.create(a, f)
        },
        init: function(a, f) {
            this._cipher = a;
            this._iv = f
        }
    })).extend();
    r.Encryptor = r.extend({
        processBlock: function(a, f) {
            var b = this._cipher,
            c = b.blockSize;
            x.call(this, a, f, c);
            b.encryptBlock(a, f);
            this._prevBlock = a.slice(f, f + c)
        }
    });
    r.Decryptor = r.extend({
        processBlock: function(a, b) {
            var c = this._cipher,
            e = c.blockSize,
            d = a.slice(b, b + e);
            c.decryptBlock(a, b);
            x.call(this, a, b, e);
            this._prevBlock = d
        }
    });
    b = b.CBC = r;
    r = (l.pad = {}).Pkcs7 = {
        pad: function(a, b) {
            for (var c = 4 * b,
            c = c - a.sigBytes % c,
            e = c << 24 | c << 16 | c << 8 | c,
            d = [], l = 0; l < c; l += 4) d.push(e);
            c = p.create(d, c);
            a.concat(c)
        },
        unpad: function(a) {
            a.sigBytes -= a.words[a.sigBytes - 1 >>> 2] & 255
        }
    };
    d.BlockCipher = v.extend({
        cfg: v.cfg.extend({
            mode: b,
            padding: r
        }),
        reset: function() {
            v.reset.call(this);
            var a = this.cfg,
            c = a.iv,
            a = a.mode;
            if (this._xformMode == this._ENC_XFORM_MODE) var b = a.createEncryptor;
            else b = a.createDecryptor,
            this._minBufferSize = 1;
            this._mode = b.call(a, this, c && c.words)
        },
        _doProcessBlock: function(a, c) {
            this._mode.processBlock(a, c)
        },
        _doFinalize: function() {
            var a = this.cfg.padding;
            if (this._xformMode == this._ENC_XFORM_MODE) {
                a.pad(this._data, this.blockSize);
                var c = this._process(!0)
            } else c = this._process(!0),
            a.unpad(c);
            return c
        },
        blockSize: 4
    });
    var e = d.CipherParams = n.extend({
        init: function(a) {
            this.mixIn(a)
        },
        toString: function(a) {
            return (a || this.formatter).stringify(this)
        }
    }),
    b = (l.format = {}).OpenSSL = {
        stringify: function(a) {
            var c = a.ciphertext;
            a = a.salt;
            return (a ? p.create([1398893684, 1701076831]).concat(a).concat(c) : c).toString(q)
        },
        parse: function(a) {
            a = q.parse(a);
            var c = a.words;
            if (1398893684 == c[0] && 1701076831 == c[1]) {
                var b = p.create(c.slice(2, 4));
                c.splice(0, 4);
                a.sigBytes -= 16
            }
            return e.create({
                ciphertext: a,
                salt: b
            })
        }
    },
    a = d.SerializableCipher = n.extend({
        cfg: n.extend({
            format: b
        }),
        encrypt: function(a, c, b, d) {
            d = this.cfg.extend(d);
            var l = a.createEncryptor(b, d);
            c = l.finalize(c);
            l = l.cfg;
            return e.create({
                ciphertext: c,
                key: b,
                iv: l.iv,
                algorithm: a,
                mode: l.mode,
                padding: l.padding,
                blockSize: a.blockSize,
                formatter: d.format
            })
        },
        decrypt: function(a, c, b, e) {
            e = this.cfg.extend(e);
            c = this._parse(c, e.format);
            return a.createDecryptor(b, e).finalize(c.ciphertext)
        },
        _parse: function(a, c) {
            return "string" == typeof a ? c.parse(a, this) : a
        }
    }),
    l = (l.kdf = {}).OpenSSL = {
        execute: function(a, c, b, d) {
            d || (d = p.random(8));
            a = w.create({
                keySize: c + b
            }).compute(a, d);
            b = p.create(a.words.slice(c), 4 * b);
            a.sigBytes = 4 * c;
            return e.create({
                key: a,
                iv: b,
                salt: d
            })
        }
    },
    c = d.PasswordBasedCipher = a.extend({
        cfg: a.cfg.extend({
            kdf: l
        }),
        encrypt: function(c, b, e, d) {
            d = this.cfg.extend(d);
            e = d.kdf.execute(e, c.keySize, c.ivSize);
            d.iv = e.iv;
            c = a.encrypt.call(this, c, b, e.key, d);
            c.mixIn(e);
            return c
        },
        decrypt: function(c, b, e, d) {
            d = this.cfg.extend(d);
            b = this._parse(b, d.format);
            e = d.kdf.execute(e, c.keySize, c.ivSize, b.salt);
            d.iv = e.iv;
            return a.decrypt.call(this, c, b, e.key, d)
        }
    })
} (); (function() {
    function u(b, a) {
        var c = (this._lBlock >>> b ^ this._rBlock) & a;
        this._rBlock ^= c;
        this._lBlock ^= c << b
    }
    function l(b, a) {
        var c = (this._rBlock >>> b ^ this._lBlock) & a;
        this._lBlock ^= c;
        this._rBlock ^= c << b
    }
    var d = CryptoJS,
    n = d.lib,
    p = n.WordArray,
    n = n.BlockCipher,
    s = d.algo,
    q = [57, 49, 41, 33, 25, 17, 9, 1, 58, 50, 42, 34, 26, 18, 10, 2, 59, 51, 43, 35, 27, 19, 11, 3, 60, 52, 44, 36, 63, 55, 47, 39, 31, 23, 15, 7, 62, 54, 46, 38, 30, 22, 14, 6, 61, 53, 45, 37, 29, 21, 13, 5, 28, 20, 12, 4],
    w = [14, 17, 11, 24, 1, 5, 3, 28, 15, 6, 21, 10, 23, 19, 12, 4, 26, 8, 16, 7, 27, 20, 13, 2, 41, 52, 31, 37, 47, 55, 30, 40, 51, 45, 33, 48, 44, 49, 39, 56, 34, 53, 46, 42, 50, 36, 29, 32],
    v = [1, 2, 4, 6, 8, 10, 12, 14, 15, 17, 19, 21, 23, 25, 27, 28],
    b = [{
        "0": 8421888,
        268435456 : 32768,
        536870912 : 8421378,
        805306368 : 2,
        1073741824 : 512,
        1342177280 : 8421890,
        1610612736 : 8389122,
        1879048192 : 8388608,
        2147483648 : 514,
        2415919104 : 8389120,
        2684354560 : 33280,
        2952790016 : 8421376,
        3221225472 : 32770,
        3489660928 : 8388610,
        3758096384 : 0,
        4026531840 : 33282,
        134217728 : 0,
        402653184 : 8421890,
        671088640 : 33282,
        939524096 : 32768,
        1207959552 : 8421888,
        1476395008 : 512,
        1744830464 : 8421378,
        2013265920 : 2,
        2281701376 : 8389120,
        2550136832 : 33280,
        2818572288 : 8421376,
        3087007744 : 8389122,
        3355443200 : 8388610,
        3623878656 : 32770,
        3892314112 : 514,
        4160749568 : 8388608,
        1 : 32768,
        268435457 : 2,
        536870913 : 8421888,
        805306369 : 8388608,
        1073741825 : 8421378,
        1342177281 : 33280,
        1610612737 : 512,
        1879048193 : 8389122,
        2147483649 : 8421890,
        2415919105 : 8421376,
        2684354561 : 8388610,
        2952790017 : 33282,
        3221225473 : 514,
        3489660929 : 8389120,
        3758096385 : 32770,
        4026531841 : 0,
        134217729 : 8421890,
        402653185 : 8421376,
        671088641 : 8388608,
        939524097 : 512,
        1207959553 : 32768,
        1476395009 : 8388610,
        1744830465 : 2,
        2013265921 : 33282,
        2281701377 : 32770,
        2550136833 : 8389122,
        2818572289 : 514,
        3087007745 : 8421888,
        3355443201 : 8389120,
        3623878657 : 0,
        3892314113 : 33280,
        4160749569 : 8421378
    },
    {
        "0": 1074282512,
        16777216 : 16384,
        33554432 : 524288,
        50331648 : 1074266128,
        67108864 : 1073741840,
        83886080 : 1074282496,
        100663296 : 1073758208,
        117440512 : 16,
        134217728 : 540672,
        150994944 : 1073758224,
        167772160 : 1073741824,
        184549376 : 540688,
        201326592 : 524304,
        218103808 : 0,
        234881024 : 16400,
        251658240 : 1074266112,
        8388608 : 1073758208,
        25165824 : 540688,
        41943040 : 16,
        58720256 : 1073758224,
        75497472 : 1074282512,
        92274688 : 1073741824,
        109051904 : 524288,
        125829120 : 1074266128,
        142606336 : 524304,
        159383552 : 0,
        176160768 : 16384,
        192937984 : 1074266112,
        209715200 : 1073741840,
        226492416 : 540672,
        243269632 : 1074282496,
        260046848 : 16400,
        268435456 : 0,
        285212672 : 1074266128,
        301989888 : 1073758224,
        318767104 : 1074282496,
        335544320 : 1074266112,
        352321536 : 16,
        369098752 : 540688,
        385875968 : 16384,
        402653184 : 16400,
        419430400 : 524288,
        436207616 : 524304,
        452984832 : 1073741840,
        469762048 : 540672,
        486539264 : 1073758208,
        503316480 : 1073741824,
        520093696 : 1074282512,
        276824064 : 540688,
        293601280 : 524288,
        310378496 : 1074266112,
        327155712 : 16384,
        343932928 : 1073758208,
        360710144 : 1074282512,
        377487360 : 16,
        394264576 : 1073741824,
        411041792 : 1074282496,
        427819008 : 1073741840,
        444596224 : 1073758224,
        461373440 : 524304,
        478150656 : 0,
        494927872 : 16400,
        511705088 : 1074266128,
        528482304 : 540672
    },
    {
        "0": 260,
        1048576 : 0,
        2097152 : 67109120,
        3145728 : 65796,
        4194304 : 65540,
        5242880 : 67108868,
        6291456 : 67174660,
        7340032 : 67174400,
        8388608 : 67108864,
        9437184 : 67174656,
        10485760 : 65792,
        11534336 : 67174404,
        12582912 : 67109124,
        13631488 : 65536,
        14680064 : 4,
        15728640 : 256,
        524288 : 67174656,
        1572864 : 67174404,
        2621440 : 0,
        3670016 : 67109120,
        4718592 : 67108868,
        5767168 : 65536,
        6815744 : 65540,
        7864320 : 260,
        8912896 : 4,
        9961472 : 256,
        11010048 : 67174400,
        12058624 : 65796,
        13107200 : 65792,
        14155776 : 67109124,
        15204352 : 67174660,
        16252928 : 67108864,
        16777216 : 67174656,
        17825792 : 65540,
        18874368 : 65536,
        19922944 : 67109120,
        20971520 : 256,
        22020096 : 67174660,
        23068672 : 67108868,
        24117248 : 0,
        25165824 : 67109124,
        26214400 : 67108864,
        27262976 : 4,
        28311552 : 65792,
        29360128 : 67174400,
        30408704 : 260,
        31457280 : 65796,
        32505856 : 67174404,
        17301504 : 67108864,
        18350080 : 260,
        19398656 : 67174656,
        20447232 : 0,
        21495808 : 65540,
        22544384 : 67109120,
        23592960 : 256,
        24641536 : 67174404,
        25690112 : 65536,
        26738688 : 67174660,
        27787264 : 65796,
        28835840 : 67108868,
        29884416 : 67109124,
        30932992 : 67174400,
        31981568 : 4,
        33030144 : 65792
    },
    {
        "0": 2151682048,
        65536 : 2147487808,
        131072 : 4198464,
        196608 : 2151677952,
        262144 : 0,
        327680 : 4198400,
        393216 : 2147483712,
        458752 : 4194368,
        524288 : 2147483648,
        589824 : 4194304,
        655360 : 64,
        720896 : 2147487744,
        786432 : 2151678016,
        851968 : 4160,
        917504 : 4096,
        983040 : 2151682112,
        32768 : 2147487808,
        98304 : 64,
        163840 : 2151678016,
        229376 : 2147487744,
        294912 : 4198400,
        360448 : 2151682112,
        425984 : 0,
        491520 : 2151677952,
        557056 : 4096,
        622592 : 2151682048,
        688128 : 4194304,
        753664 : 4160,
        819200 : 2147483648,
        884736 : 4194368,
        950272 : 4198464,
        1015808 : 2147483712,
        1048576 : 4194368,
        1114112 : 4198400,
        1179648 : 2147483712,
        1245184 : 0,
        1310720 : 4160,
        1376256 : 2151678016,
        1441792 : 2151682048,
        1507328 : 2147487808,
        1572864 : 2151682112,
        1638400 : 2147483648,
        1703936 : 2151677952,
        1769472 : 4198464,
        1835008 : 2147487744,
        1900544 : 4194304,
        1966080 : 64,
        2031616 : 4096,
        1081344 : 2151677952,
        1146880 : 2151682112,
        1212416 : 0,
        1277952 : 4198400,
        1343488 : 4194368,
        1409024 : 2147483648,
        1474560 : 2147487808,
        1540096 : 64,
        1605632 : 2147483712,
        1671168 : 4096,
        1736704 : 2147487744,
        1802240 : 2151678016,
        1867776 : 4160,
        1933312 : 2151682048,
        1998848 : 4194304,
        2064384 : 4198464
    },
    {
        "0": 128,
        4096 : 17039360,
        8192 : 262144,
        12288 : 536870912,
        16384 : 537133184,
        20480 : 16777344,
        24576 : 553648256,
        28672 : 262272,
        32768 : 16777216,
        36864 : 537133056,
        40960 : 536871040,
        45056 : 553910400,
        49152 : 553910272,
        53248 : 0,
        57344 : 17039488,
        61440 : 553648128,
        2048 : 17039488,
        6144 : 553648256,
        10240 : 128,
        14336 : 17039360,
        18432 : 262144,
        22528 : 537133184,
        26624 : 553910272,
        30720 : 536870912,
        34816 : 537133056,
        38912 : 0,
        43008 : 553910400,
        47104 : 16777344,
        51200 : 536871040,
        55296 : 553648128,
        59392 : 16777216,
        63488 : 262272,
        65536 : 262144,
        69632 : 128,
        73728 : 536870912,
        77824 : 553648256,
        81920 : 16777344,
        86016 : 553910272,
        90112 : 537133184,
        94208 : 16777216,
        98304 : 553910400,
        102400 : 553648128,
        106496 : 17039360,
        110592 : 537133056,
        114688 : 262272,
        118784 : 536871040,
        122880 : 0,
        126976 : 17039488,
        67584 : 553648256,
        71680 : 16777216,
        75776 : 17039360,
        79872 : 537133184,
        83968 : 536870912,
        88064 : 17039488,
        92160 : 128,
        96256 : 553910272,
        100352 : 262272,
        104448 : 553910400,
        108544 : 0,
        112640 : 553648128,
        116736 : 16777344,
        120832 : 262144,
        124928 : 537133056,
        129024 : 536871040
    },
    {
        "0": 268435464,
        256 : 8192,
        512 : 270532608,
        768 : 270540808,
        1024 : 268443648,
        1280 : 2097152,
        1536 : 2097160,
        1792 : 268435456,
        2048 : 0,
        2304 : 268443656,
        2560 : 2105344,
        2816 : 8,
        3072 : 270532616,
        3328 : 2105352,
        3584 : 8200,
        3840 : 270540800,
        128 : 270532608,
        384 : 270540808,
        640 : 8,
        896 : 2097152,
        1152 : 2105352,
        1408 : 268435464,
        1664 : 268443648,
        1920 : 8200,
        2176 : 2097160,
        2432 : 8192,
        2688 : 268443656,
        2944 : 270532616,
        3200 : 0,
        3456 : 270540800,
        3712 : 2105344,
        3968 : 268435456,
        4096 : 268443648,
        4352 : 270532616,
        4608 : 270540808,
        4864 : 8200,
        5120 : 2097152,
        5376 : 268435456,
        5632 : 268435464,
        5888 : 2105344,
        6144 : 2105352,
        6400 : 0,
        6656 : 8,
        6912 : 270532608,
        7168 : 8192,
        7424 : 268443656,
        7680 : 270540800,
        7936 : 2097160,
        4224 : 8,
        4480 : 2105344,
        4736 : 2097152,
        4992 : 268435464,
        5248 : 268443648,
        5504 : 8200,
        5760 : 270540808,
        6016 : 270532608,
        6272 : 270540800,
        6528 : 270532616,
        6784 : 8192,
        7040 : 2105352,
        7296 : 2097160,
        7552 : 0,
        7808 : 268435456,
        8064 : 268443656
    },
    {
        "0": 1048576,
        16 : 33555457,
        32 : 1024,
        48 : 1049601,
        64 : 34604033,
        80 : 0,
        96 : 1,
        112 : 34603009,
        128 : 33555456,
        144 : 1048577,
        160 : 33554433,
        176 : 34604032,
        192 : 34603008,
        208 : 1025,
        224 : 1049600,
        240 : 33554432,
        8 : 34603009,
        24 : 0,
        40 : 33555457,
        56 : 34604032,
        72 : 1048576,
        88 : 33554433,
        104 : 33554432,
        120 : 1025,
        136 : 1049601,
        152 : 33555456,
        168 : 34603008,
        184 : 1048577,
        200 : 1024,
        216 : 34604033,
        232 : 1,
        248 : 1049600,
        256 : 33554432,
        272 : 1048576,
        288 : 33555457,
        304 : 34603009,
        320 : 1048577,
        336 : 33555456,
        352 : 34604032,
        368 : 1049601,
        384 : 1025,
        400 : 34604033,
        416 : 1049600,
        432 : 1,
        448 : 0,
        464 : 34603008,
        480 : 33554433,
        496 : 1024,
        264 : 1049600,
        280 : 33555457,
        296 : 34603009,
        312 : 1,
        328 : 33554432,
        344 : 1048576,
        360 : 1025,
        376 : 34604032,
        392 : 33554433,
        408 : 34603008,
        424 : 0,
        440 : 34604033,
        456 : 1049601,
        472 : 1024,
        488 : 33555456,
        504 : 1048577
    },
    {
        "0": 134219808,
        1 : 131072,
        2 : 134217728,
        3 : 32,
        4 : 131104,
        5 : 134350880,
        6 : 134350848,
        7 : 2048,
        8 : 134348800,
        9 : 134219776,
        10 : 133120,
        11 : 134348832,
        12 : 2080,
        13 : 0,
        14 : 134217760,
        15 : 133152,
        2147483648 : 2048,
        2147483649 : 134350880,
        2147483650 : 134219808,
        2147483651 : 134217728,
        2147483652 : 134348800,
        2147483653 : 133120,
        2147483654 : 133152,
        2147483655 : 32,
        2147483656 : 134217760,
        2147483657 : 2080,
        2147483658 : 131104,
        2147483659 : 134350848,
        2147483660 : 0,
        2147483661 : 134348832,
        2147483662 : 134219776,
        2147483663 : 131072,
        16 : 133152,
        17 : 134350848,
        18 : 32,
        19 : 2048,
        20 : 134219776,
        21 : 134217760,
        22 : 134348832,
        23 : 131072,
        24 : 0,
        25 : 131104,
        26 : 134348800,
        27 : 134219808,
        28 : 134350880,
        29 : 133120,
        30 : 2080,
        31 : 134217728,
        2147483664 : 131072,
        2147483665 : 2048,
        2147483666 : 134348832,
        2147483667 : 133152,
        2147483668 : 32,
        2147483669 : 134348800,
        2147483670 : 134217728,
        2147483671 : 134219808,
        2147483672 : 134350880,
        2147483673 : 134217760,
        2147483674 : 134219776,
        2147483675 : 0,
        2147483676 : 133120,
        2147483677 : 2080,
        2147483678 : 131104,
        2147483679 : 134350848
    }],
    x = [4160749569, 528482304, 33030144, 2064384, 129024, 8064, 504, 2147483679],
    r = s.DES = n.extend({
        _doReset: function() {
            for (var b = this._key.words,
            a = [], c = 0; 56 > c; c++) {
                var d = q[c] - 1;
                a[c] = b[d >>> 5] >>> 31 - d % 32 & 1
            }
            b = this._subKeys = [];
            for (d = 0; 16 > d; d++) {
                for (var f = b[d] = [], l = v[d], c = 0; 24 > c; c++) f[c / 6 | 0] |= a[(w[c] - 1 + l) % 28] << 31 - c % 6,
                f[4 + (c / 6 | 0)] |= a[28 + (w[c + 24] - 1 + l) % 28] << 31 - c % 6;
                f[0] = f[0] << 1 | f[0] >>> 31;
                for (c = 1; 7 > c; c++) f[c] >>>= 4 * (c - 1) + 3;
                f[7] = f[7] << 5 | f[7] >>> 27
            }
            a = this._invSubKeys = [];
            for (c = 0; 16 > c; c++) a[c] = b[15 - c]
        },
        encryptBlock: function(b, a) {
            this._doCryptBlock(b, a, this._subKeys)
        },
        decryptBlock: function(b, a) {
            this._doCryptBlock(b, a, this._invSubKeys)
        },
        _doCryptBlock: function(e, a, c) {
            this._lBlock = e[a];
            this._rBlock = e[a + 1];
            u.call(this, 4, 252645135);
            u.call(this, 16, 65535);
            l.call(this, 2, 858993459);
            l.call(this, 8, 16711935);
            u.call(this, 1, 1431655765);
            for (var d = 0; 16 > d; d++) {
                for (var f = c[d], n = this._lBlock, p = this._rBlock, q = 0, r = 0; 8 > r; r++) q |= b[r][((p ^ f[r]) & x[r]) >>> 0];
                this._lBlock = p;
                this._rBlock = n ^ q
            }
            c = this._lBlock;
            this._lBlock = this._rBlock;
            this._rBlock = c;
            u.call(this, 1, 1431655765);
            l.call(this, 8, 16711935);
            l.call(this, 2, 858993459);
            u.call(this, 16, 65535);
            u.call(this, 4, 252645135);
            e[a] = this._lBlock;
            e[a + 1] = this._rBlock
        },
        keySize: 2,
        ivSize: 2,
        blockSize: 2
    });
    d.DES = n._createHelper(r);
    s = s.TripleDES = n.extend({
        _doReset: function() {
            var b = this._key.words;
            this._des1 = r.createEncryptor(p.create(b.slice(0, 2)));
            this._des2 = r.createEncryptor(p.create(b.slice(2, 4)));
            this._des3 = r.createEncryptor(p.create(b.slice(4, 6)))
        },
        encryptBlock: function(b, a) {
            this._des1.encryptBlock(b, a);
            this._des2.decryptBlock(b, a);
            this._des3.encryptBlock(b, a)
        },
        decryptBlock: function(b, a) {
            this._des3.decryptBlock(b, a);
            this._des2.encryptBlock(b, a);
            this._des1.decryptBlock(b, a)
        },
        keySize: 6,
        ivSize: 2,
        blockSize: 2
    });
    d.TripleDES = n._createHelper(s)
})();
if (typeof JSON !== 'object') {
    JSON = {}
} (function() {
    'use strict';
    var rx_one = /^[\],:{}\s]*$/,
    rx_two = /\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{4})/g,
    rx_three = /"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
    rx_four = /(?:^|:|,)(?:\s*\[)+/g,
    rx_escapable = /[\\\"\u0000-\u001f\u007f-\u009f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
    rx_dangerous = /[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g;
    function f(n) {
        return n < 10 ? '0' + n: n
    };
    function this_value() {
        return this.valueOf()
    };
    if (typeof Date.prototype.toJSON !== 'function') {
        Date.prototype.toJSON = function() {
            return isFinite(this.valueOf()) ? this.getUTCFullYear() + '-' + f(this.getUTCMonth() + 1) + '-' + f(this.getUTCDate()) + 'T' + f(this.getUTCHours()) + ':' + f(this.getUTCMinutes()) + ':' + f(this.getUTCSeconds()) + 'Z': null
        };
        Boolean.prototype.toJSON = this_value;
        Number.prototype.toJSON = this_value;
        String.prototype.toJSON = this_value
    };
    var gap, indent, meta, rep;
    function quote(string) {
        rx_escapable.lastIndex = 0;
        return rx_escapable.test(string) ? '"' + string.replace(rx_escapable,
        function(a) {
            var c = meta[a];
            return typeof c === 'string' ? c: '\\u' + ('0000' + a.charCodeAt(0).toString(16)).slice( - 4)
        }) + '"': '"' + string + '"'
    };
    function str(key, holder) {
        var i, k, v, length, mind = gap,
        partial, value = holder[key];
        if (value && typeof value === 'object' && typeof value.toJSON === 'function') {
            value = value.toJSON(key)
        };
        if (typeof rep === 'function') {
            value = rep.call(holder, key, value)
        };
        switch (typeof value) {
        case 'string':
            return quote(value);
        case 'number':
            return isFinite(value) ? String(value) : 'null';
        case 'boolean':
        case 'null':
            return String(value);
        case 'object':
            if (!value) {
                return 'null'
            };
            gap += indent;
            partial = [];
            if (Object.prototype.toString.apply(value) === '[object Array]') {
                length = value.length;
                for (i = 0; i < length; i += 1) {
                    partial[i] = str(i, value) || 'null'
                };
                v = partial.length === 0 ? '[]': gap ? '[\n' + gap + partial.join(',\n' + gap) + '\n' + mind + ']': '[' + partial.join(',') + ']';
                gap = mind;
                return v
            };
            if (rep && typeof rep === 'object') {
                length = rep.length;
                for (i = 0; i < length; i += 1) {
                    if (typeof rep[i] === 'string') {
                        k = rep[i];
                        v = str(k, value);
                        if (v) {
                            partial.push(quote(k) + (gap ? ': ': ':') + v)
                        }
                    }
                }
            } else {
                for (k in value) {
                    if (Object.prototype.hasOwnProperty.call(value, k)) {
                        v = str(k, value);
                        if (v) {
                            partial.push(quote(k) + (gap ? ': ': ':') + v)
                        }
                    }
                }
            };
            v = partial.length === 0 ? '{}': gap ? '{\n' + gap + partial.join(',\n' + gap) + '\n' + mind + '}': '{' + partial.join(',') + '}';
            gap = mind;
            return v
        }
    };
    if (typeof JSON.stringify !== 'function') {
        meta = {
            '\b': '\\b',
            '\t': '\\t',
            '\n': '\\n',
            '\f': '\\f',
            '\r': '\\r',
            '"': '\\"',
            '\\': '\\\\'
        };
        JSON.stringify = function(value, replacer, space) {
            var i;
            gap = '';
            indent = '';
            if (typeof space === 'number') {
                for (i = 0; i < space; i += 1) {
                    indent += ' '
                }
            } else if (typeof space === 'string') {
                indent = space
            };
            rep = replacer;
            if (replacer && typeof replacer !== 'function' && (typeof replacer !== 'object' || typeof replacer.length !== 'number')) {
                throw new Error('JSON.stringify')
            };
            return str('', {
                '': value
            })
        }
    };
    if (typeof JSON.parse !== 'function') {
        JSON.parse = function(text, reviver) {
            var j;
            function walk(holder, key) {
                var k, v, value = holder[key];
                if (value && typeof value === 'object') {
                    for (k in value) {
                        if (Object.prototype.hasOwnProperty.call(value, k)) {
                            v = walk(value, k);
                            if (v !== undefined) {
                                value[k] = v
                            } else {
                                delete value[k]
                            }
                        }
                    }
                };
                return reviver.call(holder, key, value)
            };
            text = String(text);
            rx_dangerous.lastIndex = 0;
            if (rx_dangerous.test(text)) {
                text = text.replace(rx_dangerous,
                function(a) {
                    return '\\u' + ('0000' + a.charCodeAt(0).toString(16)).slice( - 4)
                })
            };
            if (rx_one.test(text.replace(rx_two, '@').replace(rx_three, ']').replace(rx_four, ''))) {
                j = eval('(' + text + ')');
                return typeof reviver === 'function' ? walk({
                    '': j
                },
                '') : j
            };
            throw new SyntaxError('JSON.parse')
        }
    }
} ());
function toggleTile() {
    var undef = window.YiQianBao;
    if (undef == undefined) {
        undef = window.YiQianBao;
        return undef;
    } else {
        appUserInfo = window.YiQianBao.UniversalJSFunction("getUserTracker");
        Agent.setEncryptStr(appUserInfo);
        clearInterval(loadNavtiveTitle);
    }
}
if (ua.match(/1qianbao/i) == '1qianbao') {
    loadNavtiveTitle = setInterval("toggleTile()", 500);
}
var testurl = window.location.href;
proPageUrl = proPageUrl ? proPageUrl: 'first page';
window.onhashchange = function(e) {
    proPageUrl = testurl;
    saStartTime = new Date().getTime();
    Agent.leavePage(document.URL);
    console.log("onhashchange");
    //Agent.enterPage(document.URL, Auto_Collection.extra);
   
    Auto_Collection.uninit();
    setTimeout(function(){
		Auto_Collection.init();
	},300);
};
Agent.init("6fYG0kV6gd", "6LM7C59W15");
// Agent.enterPage(document.URL, null);
window.onbeforeunload = function() {
    Agent.leavePage(document.URL);
};
if (typeof window.addEventListener != "undefined") {
    document.addEventListener('mousedown',
    function(e) {
    	 var clickName = Auto_Collection.getDataEvent(e.target);
        if (clickName == null) {
            return;
        } else {
            var eventId = "Event_AUTO";
            hashmap = new HashMap();
            hashmap.put("clickName", clickName);
            Agent.customizeEvent(eventId, hashmap, null, document.referrer,document.URL);
            return;
        }
    });
    window.addEventListener('load',function(e){
    	console.log("load");
    	setTimeout(function(){
    		Auto_Collection.init();
    	},300);
    },false);
} else {
    document.attachEvent('onmousedown',
    function(e) {
    	var clickName1 = Auto_Collection.getDataEvent(e.srcElement);
        if (clickName1 == null) {
            return;
        } else {
            var eventId = "Event_AUTO";
            hashmap = new HashMap();
            var clickName = decodeUnicode(clickName1);
            hashmap.put("clickName", clickName);
            Agent.customizeEvent(eventId, hashmap, null, document.referrer,document.URL);
            return;
        }
    });
    window.attachEvent('onload',function(e){
    	console.log("onload");
    	setTimeout(function(){
    		Auto_Collection.init();
    	},300);
    	
    },false);
};

// origin no var
var Auto_Collection = {
	extra:new HashMap(),
	_initState:{
		pertime:300,
		retimes:10,
		app_times:0,
		web_times:0,
		app_inited:false,
		web_inited:false,
		sended:false
	},
	
    init : function(){
    	if(location.hostname.indexOf("stg.yqb") != -1 || location.hostname.indexOf("localhost") != -1){
    		debugFlag = true;
    	}
    	this.extra = this.getUrlValue();

    	if(this.getYQBNativeVersion() != false && this.getYQBNativeVersion().version != ""){
    		if(typeof(Auto_Collection.appInterval) != "undefined"){
        		clearInterval(Auto_Collection.appInterval);
        	}
    		this.appInterval = setInterval("Auto_Collection._getAppState();", Auto_Collection._initState.pertime);
    	}
    	
    	if(typeof(Auto_Collection.webInterval) != "undefined"){
    		clearInterval(Auto_Collection.webInterval);
    	}
    	this.webInterval = function(){
        	var undef = typeof(window._web_collection_data);
        	console.log("this.webInterval undef="+undef);
        	
        	if (undef == "undefined" || window._web_collection_data.initState != 1 ) {	
        		if(undef != "undefined" && typeof(window._web_collection_data.data) != "undefined"){
        			console.log("this.webInterval window._web_collection_data.data="+window._web_collection_data.data);
        			console.log("this.webInterval window._web_collection_data.initState="+window._web_collection_data.initState);
        			var extra = window._web_collection_data.data.extra;
        			console.log("this.webInterval window._web_collection_data.data.extra="+window._web_collection_data.data.extra);
        			for(var key in extra){
        				console.log("this.webInterval key="+key+","+"value="+extra[key]);
        				Auto_Collection.extra.put(key, extra[key]);
        			}
        		}
        		Auto_Collection._initState.web_inited = true;
        		return null;
        	}
        	
        	return setInterval("Auto_Collection._getWebState()", Auto_Collection._initState.pertime);
        }();
        
        this.onReaday();
    },
    uninit : function(){
    	Auto_Collection._initState.app_times = 0;
    	Auto_Collection._initState.web_times = 0;
    	Auto_Collection._initState.app_inited = false;
    	Auto_Collection._initState.web_inited = false;
    	Auto_Collection._initState.sended = false;
    	Auto_Collection.extra = new HashMap();
    },
    _getAppState : function(){
    	var undef = typeof(window.YiQianBao);
    	console.log("_getAppState:Auto_Collection._initState.app_times="+Auto_Collection._initState.app_times);
    	Auto_Collection._initState.app_times++;
        if (undef == "undefined" && Auto_Collection._initState.app_times <= 10) {
            return undef;
        } else {
        	Auto_Collection._initState.app_inited = true;
        	clearInterval(Auto_Collection.appInterval);
        	if(undef != "undefined"){
        		appUserInfo = window.YiQianBao.UniversalJSFunction("getUserTracker");
        		Agent.setEncryptStr(appUserInfo);
        	}
            Auto_Collection.onReaday();
        }
    },
    _getWebState : function(){ 	
    	var undef = typeof(window._web_collection_data);
    	Auto_Collection._initState.web_times++;
    	console.log("_getWebState:Auto_Collection._initState.web_times=" + Auto_Collection._initState.web_times);
    	if (undef == "undefined" || (Auto_Collection._initState.web_times <= 10 && window._web_collection_data.initState == 1)) {
    		//undef = window._web_collection_data;
            return undef;
    	}else{
    		if (undef != "undefined" && typeof(window._web_collection_data.data) != "undefined" && typeof(window._web_collection_data.data.extra) != "undefined") {
    			var extra = window._web_collection_data.data.extra;
    			for(var key in extra){
    				Auto_Collection.extra.put(key, extra[key]);
    			}
    		}
    		Auto_Collection._initState.web_inited = true;
    		clearInterval(Auto_Collection.webInterval);
    		Auto_Collection.onReaday();
    	}
    	
    },
    onReaday : function() {
    	var state = Auto_Collection._initState;
    	if((state.app_inited == true || this.getYQBNativeVersion() == false || this.getYQBNativeVersion().version == "")
    			&& state.web_inited == true && state.sended == false){
    		Agent.enterPage(document.URL, Auto_Collection.extra);
    		state.sended = true;
    		//发送成功后,修改window._web_collection_data.initState=1,解决onhashchange数据接收不等待导致的扩展参数丢失问题
//    	    var undef = typeof(window._web_collection_data)
//    		if (undef != "undefined" && window._web_collection_data.initState == 2 ) {
//    		    window._web_collection_data.initState = 1;
//    		}
    	}
    },
    getUrlValue : function(){
        var urlParam = new HashMap();
        if(location.href.indexOf('?') != -1){
        	url = location.href.substr(location.href.indexOf('?') + 1);
            parse = url.split(/\&|\;|\,/);
            for (var i = 0, len = parse.length; i < len; i++) {
            	urlParam.put(parse[i].split(/\=|\:/)[0], parse[i].split(/\=|\:/)[1]);
            }
        }
        return urlParam;
    },
    getYQBNativeVersion : function() {
    	   var ua = window.navigator.userAgent,
    	       androidRegExp = /1qianbao-android-(\d+)(\.\d+)+/,
    	       iosRegExp = /1qianbao-ios-(\d+)(\.\d+)+/,
    	       version = "",
    	       systemName = "";
    	   if (androidRegExp.test(ua)) {
    	       version = ua.match(androidRegExp)[0].replace(/1qianbao-android-/, "");
    	       systemName = "android";
    	   } else if (iosRegExp.test(ua)) {
    	       version = ua.match(iosRegExp)[0].replace(/1qianbao-ios-/, "");
    	       systemName = "ios";
    	   } else {
    	       return false;
    	   }
    	   return {
    	       system: systemName,
    	       version: version
    	   };
    },
    getDataEvent : function(node){
    	var parentNode = node.parentNode;
    	for(var i = 1; i <= 5; i++){
    		if(typeof node == "undefined" || typeof node.getAttribute == "undefined"){
    			return null;
    		}
    		if (node.getAttribute("data-event") == null ) {
    			node = parentNode;
            }else{
            	return node.getAttribute("data-event");
            }
    	}
        return null;
    }
};
