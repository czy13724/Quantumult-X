/*
项目名称： blued
项目作者： Sliverkiss
使用说明： 去除 Blued 登录后个人页面广告
使用声明： 仅供个人参考学习交流，勿用于其它用途

[rewrite_local]
^https:\/\/social\.blued\.cn\/users\/.+\/more\/ios\?v=2 url script-response-body https://raw.githubusercontent.com/czy13724/Quantumult-X/main/scripts/blued.js

[mitm]
hostname = social.blued.cn
*/

try {
  const levi = JSON.parse($response.body || '{}');
  if (levi && Array.isArray(levi.data) && levi.data[0]) {
    levi.data[0].banner = {};
    levi.data[0].service = [];
    levi.data[0].healthy = {};
    levi.data[0].healthy_banner = [];
    levi.data[0].emotions = [];
    $done({ body: JSON.stringify(levi) });
  } else {
    $done({});
  }
} catch (e) {
  $done({});
}
