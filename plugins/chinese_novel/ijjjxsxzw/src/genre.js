load("config.js");
function execute() {
    var g = [["最新上传", "/txt/"], ["穿越", "/txt/chuanyue/"], ["重生", "/txt/chongshengxiaoshuo/"], ["架空", "/txt/lsjs/"], ["总裁", "/txt/qinggan/"], ["现言", "/txt/young/"], ["仙侠", "/txt/wuxia/"], ["纯美", "/txt/dmtr/"], ["百合", "/txt/glbh/"], ["同人", "/txt/tongrenxiaoshuo/"], ["无限流", "/txt/wuxianliu/"], ["无CP", "/txt/wucp/"], ["玄幻", "/txt/xuanhuan/"], ["历史", "/txt/tiexue/"], ["都市", "/txt/dushi/"], ["网游", "/txt/juben/"], ["惊悚", "/txt/kongbu/"], ["名著", "/txt/gdmz/"]];
    return Response.success(g.map(function (x) {
        return { title: x[0], input: x[1], script: "gen.js" };
    }));
}
