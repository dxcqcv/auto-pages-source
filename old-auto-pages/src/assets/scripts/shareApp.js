/**
 * 新版 JS 注入方式实现分享，仅支持 APP4.5 及以上
 * @method universalJSShare
 * @param  {[object]}     grouponParams [description]
 * @param  {[string]}     mgmMcId       [description]
 * @param  {[string]}     business      场景码
 * @param  {[string]}     type          0:普通分享 1:返利分享
 */
var oParams = {
        activityId:until.GetUrlParms()['activityId'],
        mcId:until.GetUrlParms()['mcId']
    };

function universalJSShare( business) {
    //分享成功回调
    window.handlerShareSuccess = function shareSuccess(){
        gotchance();
    };
    // 分享失败回调
    window.handlerShareFail = function shareFail(){

    };

    if (window.YiQianBao && window.YiQianBao.UniversalJSFunction) {
        var shareParameter = 'activityId=' + oParams.activityId +'&mcId=' + oParams.mcId;

        var shareParams = {
            business: business,
            success: "handlerShareSuccess()",
            fail: "handlerShareFail()",
            shareParameter: shareParameter 
        }
        window.YiQianBao.UniversalJSFunction('getSharePlugin', 'show', shareParams);
    }
}
